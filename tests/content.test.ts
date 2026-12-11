import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import path from "node:path";
import { getContentEntries, getContentEntry, formatDate } from "../lib/content.ts";
import { getProject, getPublishedProjects } from "../lib/projects.ts";
import { generateRss } from "../lib/rss.ts";

test("published notes have valid metadata and chronological order", () => {
  const notes = getContentEntries("notes");
  assert.ok(notes.length > 0);
  for (const note of notes) {
    assert.match(note.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.match(note.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(note.title.length > 0);
    assert.ok(note.description.length > 0);
    assert.ok(note.body.length > 0);
    if (note.project) assert.ok(getProject(note.project), `Missing project: ${note.project}`);
  }
  assert.deepEqual(notes.map((note) => note.date), notes.map((note) => note.date).sort().reverse());
});

test("draft content is excluded from lists, direct routes and RSS", () => {
  assert.equal(getContentEntries("writing").length, 0);
  assert.equal(getContentEntry("writing", "example-draft"), undefined);
  assert.doesNotMatch(generateRss(), /草稿示例/);
});

test("published articles require the writing detail route", () => {
  if (getContentEntries("writing").length === 0) return;
  const route = path.join(process.cwd(), "app", "writing", "[slug]", "page.tsx");
  assert.ok(
    fs.existsSync(route),
    "Published articles exist but app/writing/[slug]/page.tsx is missing. Copy templates/writing-detail-page.tsx there.",
  );
});

test("invalid and traversal-like content slugs return no content", () => {
  assert.equal(getContentEntry("notes", "../projects"), undefined);
  assert.equal(getContentEntry("notes", "missing"), undefined);
});

test("project slugs are unique and every status is known", () => {
  const projects = getPublishedProjects();
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);
  for (const project of projects) {
    assert.ok(["idea", "building", "live", "archived"].includes(project.status));
    if (project.repository) assert.equal(project.openSource, "yes");
    if (project.status !== "live") assert.equal(project.url, undefined);
  }
});

test("Markdown dates are formatted in a stable UTC timezone", () => {
  assert.equal(formatDate("2026-12-10"), "2026年12月10日");
  const file = path.join(process.cwd(), "content", "notes", "starting-in-public.mdx");
  assert.ok(fs.readFileSync(file, "utf8").includes("date: 2026-12-10"));
});
