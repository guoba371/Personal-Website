import Link from "next/link";

export function SectionHeading({ title, href, linkLabel }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {href && <Link className="text-link" href={href}>{linkLabel ?? "查看全部"} <span aria-hidden="true">↗</span></Link>}
    </div>
  );
}
