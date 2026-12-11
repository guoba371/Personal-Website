import type { Metadata } from "next";
import Link from "next/link";
import { getContentEntries } from "@/lib/content";
import { NoteList } from "@/components/note-list";
import { withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "构建动态",
  description: "公开记录 AI 项目的进展、问题与下一步。",
  alternates: { canonical: withBasePath("/notes") },
};

export default function NotesPage() {
  const notes = getContentEntries("notes");
  return (
    <div className="listing-page notes-page">
      <header className="page-header">
        <p className="section-kicker">Build log</p>
        <h1>过程，也是作品<br />的一部分。</h1>
        <p>记录正在发生的事情：项目进展、遇到的问题，<br />以及下一步准备尝试什么。</p>
      </header>
      <NoteList notes={notes} />
      <div className="rss-note"><span>想不错过新的进展？</span><Link className="text-link" href="/feed.xml">通过 RSS 订阅 ↗</Link></div>
    </div>
  );
}
