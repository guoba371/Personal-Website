import { MDXRemote } from "next-mdx-remote/rsc";
import type { ContentEntry } from "@/lib/content";
import { formatDate } from "@/lib/content";

export function MdxContent({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote
        source={source}
        options={{ blockJS: false, blockDangerousJS: true }}
      />
    </div>
  );
}

export function ContentMeta({ entry }: { entry: ContentEntry }) {
  return (
    <div className="content-meta">
      <time dateTime={entry.date}>{formatDate(entry.date)}</time>
      <span>{entry.readingTime} 分钟阅读</span>
    </div>
  );
}

// Markdown articles have no embedded components. Parsing rejects raw HTML/JSX
// so pasted AI snippets cannot become executable page code.