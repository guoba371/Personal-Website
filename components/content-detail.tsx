import Link from "next/link";
import { ContentMeta, MdxContent } from "@/components/mdx-content";
import { getContentEntries, getContentEntry, type ContentType } from "@/lib/content";
import { getProject } from "@/lib/projects";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { withBasePath } from "@/lib/site";

const labels: Record<ContentType, { plural: string; singular: string }> = {
  notes: { plural: "构建动态", singular: "动态" },
  writing: { plural: "文章", singular: "文章" },
};

export function contentStaticParams(type: ContentType) {
  return getContentEntries(type).map((entry) => ({ slug: entry.slug }));
}

export async function contentMetadata(type: ContentType, params: Promise<{ slug: string }>): Promise<Metadata> {
  const { slug } = await params;
  const entry = getContentEntry(type, slug);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: withBasePath(`/${type}/${entry.slug}`) },
    openGraph: { type: "article", title: entry.title, description: entry.description, publishedTime: entry.date, images: [{ url: withBasePath("/opengraph-image"), width: 1200, height: 630 }] },
  };
}

export default async function ContentDetail({ type, params }: { type: ContentType; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getContentEntry(type, slug);
  if (!entry) notFound();
  const project = entry.project ? getProject(entry.project) : undefined;

  return (
    <article className="content-page">
      <Link className="back-link" href={`/${type}`}>← {labels[type].plural}</Link>
      <header>
        <div className="content-type">{labels[type].singular}</div>
        <h1>{entry.title}</h1>
        <ContentMeta entry={entry} />
      </header>
      <MdxContent source={entry.body} />
      <footer className="content-footer">
        {project && <Link href={`/projects/${project.slug}`}>查看相关项目：{project.name} <span aria-hidden="true">↗</span></Link>}
        <Link href={`/${type}`}>返回全部{labels[type].plural}</Link>
      </footer>
    </article>
  );
}
