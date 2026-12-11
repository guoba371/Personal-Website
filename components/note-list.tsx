import Link from "next/link";
import { formatDate, type ContentEntry } from "@/lib/content";

export function NoteList({ notes, limit }: { notes: ContentEntry[]; limit?: number }) {
  return (
    <div className="note-list">
      {notes.slice(0, limit).map((note) => (
        <article className="note-row" key={note.slug}>
          <time dateTime={note.date}>{formatDate(note.date)}</time>
          <div>
            <h3><Link href={`/notes/${note.slug}`}>{note.title}</Link></h3>
            <p>{note.description}</p>
          </div>
          <Link className="note-arrow" href={`/notes/${note.slug}`} aria-label={`阅读：${note.title}`}><span aria-hidden="true">↗</span></Link>
        </article>
      ))}
    </div>
  );
}
