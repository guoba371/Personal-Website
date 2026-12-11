import type { MetadataRoute } from "next";
import { getContentEntries } from "@/lib/content";
import { getPublishedProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string) => absoluteUrl(path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`);
  const notes = getContentEntries("notes").map((note) => ({
    url: page(`/notes/${note.slug}`),
    lastModified: new Date(`${note.updated ?? note.date}T00:00:00Z`),
  }));
  const writing = getContentEntries("writing").map((entry) => ({
    url: page(`/writing/${entry.slug}`),
    lastModified: new Date(`${entry.updated ?? entry.date}T00:00:00Z`),
  }));
  return [
    { url: page("/") },
    { url: page("/projects") },
    ...getPublishedProjects().map((project) => ({ url: page(`/projects/${project.slug}`) })),
    { url: page("/notes") },
    { url: page("/about") },
    ...notes,
    ...writing,
  ];
}
