import fs from "node:fs";
import path from "node:path";

export type ContentType = "notes" | "writing";

export type ContentFrontmatter = {
  title: string;
  description: string;
  date: string;
  updated?: string;
  draft?: boolean;
  project?: string;
};

export type ContentEntry = ContentFrontmatter & {
  slug: string;
  type: ContentType;
  body: string;
  readingTime: number;
};

const contentRoot = path.join(process.cwd(), "content");

export function getContentEntries(type: ContentType): ContentEntry[] {
  const directory = path.join(contentRoot, type);
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => parseContentFile(type, file))
    .filter((entry): entry is ContentEntry => Boolean(entry))
    .filter((entry) => !entry.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getContentEntry(type: ContentType, slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return undefined;
  if (!fs.existsSync(path.join(contentRoot, type, `${slug}.mdx`))) return undefined;
  return parseContentFile(type, `${slug}.mdx`);
}

function parseContentFile(type: ContentType, file: string): ContentEntry | undefined {
  const source = fs.readFileSync(path.join(contentRoot, type, file), "utf8");
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing frontmatter`);

  const data = parseFrontmatter(match[1], file);
  if (/<[A-Za-z][^>]*>/.test(match[2])) {
    throw new Error(`${file}: MDX components and raw HTML are disabled; use Markdown links.`);
  }

  const entry: ContentEntry = {
    title: requireText(data.title, file, "title"),
    description: requireText(data.description, file, "description"),
    date: requireDate(data.date, file),
    updated: data.updated ? requireDate(data.updated, file) : undefined,
    draft: data.draft === "true",
    project: data.project,
    slug: file.replace(/\.mdx$/, ""),
    type,
    body: match[2].trim(),
    readingTime: Math.max(1, Math.ceil(countWords(match[2]) / 400)),
  };

  if (entry.draft) return undefined;
  return entry;
}

function parseFrontmatter(source: string, file: string) {
  const result: Record<string, string> = {};
  for (const line of source.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const separator = line.indexOf(":");
    if (separator === -1) throw new Error(`${file}: invalid frontmatter line "${line}"`);
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    result[key] = value.replace(/^(["'])(.*)\1$/, "$2");
  }
  return result;
}

function requireText(value: string | undefined, file: string, field: string) {
  if (!value) throw new Error(`${file}: ${field} is required`);
  return value;
}

function requireDate(value: string | undefined, file: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(`${value}T00:00:00Z`)) || new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) !== value) {
    throw new Error(`${file}: date must be a valid YYYY-MM-DD value`);
  }
  return value;
}

function countWords(body: string) {
  const chineseCharacters = body.match(/[㐀-鿿]/g)?.length ?? 0;
  const latinWords = body.match(/[a-zA-Z0-9]+/g)?.length ?? 0;
  return chineseCharacters + latinWords;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
