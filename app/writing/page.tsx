import type { Metadata } from "next";
import Link from "next/link";
import { getContentEntries, formatDate } from "@/lib/content";
import { withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "文章",
  description: "关于 AI 产品构建的复盘、教程与思考。",
  alternates: { canonical: withBasePath("/writing") },
};

export default function WritingPage() {
  const entries = getContentEntries("writing");
  return (
    <div className="listing-page">
      <header className="page-header"><p className="section-kicker">Writing</p><h1>把经验留下来。</h1><p>关于 AI 产品构建的完整复盘、教程与思考。</p></header>
      {entries.length ? <div className="note-list">{entries.map((entry) => <article className="note-row" key={entry.slug}><time dateTime={entry.date}>{formatDate(entry.date)}</time><div><h3><Link href={`/writing/${entry.slug}`}>{entry.title}</Link></h3><p>{entry.description}</p></div><Link className="note-arrow" href={`/writing/${entry.slug}`} aria-label={`阅读：${entry.title}`}>↗</Link></article>)}</div> : <div className="empty-state"><p>还没有发布文章。</p><span>有值得完整记录的经验时，第一篇文章会出现在这里。</span><Link className="text-link" href="/notes">先看看构建动态 ↗</Link></div>}
    </div>
  );
}
