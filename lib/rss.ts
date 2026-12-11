import { getContentEntries } from "./content.ts";
import { absoluteUrl, siteConfig } from "./site.ts";

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (character) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;",
  })[character] ?? character);
}

export function generateRss() {
  const entries = [...getContentEntries("notes"), ...getContentEntries("writing")]
    .sort((a, b) => b.date.localeCompare(a.date));
  const items = entries.map((entry) => `
    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${absoluteUrl(`/${entry.type}/${entry.slug}/`)}</link>
      <guid isPermaLink="true">${absoluteUrl(`/${entry.type}/${entry.slug}/`)}</guid>
      <description>${escapeXml(entry.description)}</description>
      <pubDate>${new Date(`${entry.date}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`).join("");

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${items}
  </channel>
</rss>`;
}
