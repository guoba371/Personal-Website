import type { Metadata } from "next";
import Link from "next/link";
import { getContentEntries, formatDate } from "@/lib/content";
import { getProject, getPublishedProjects, projectStatuses } from "@/lib/projects";
import { withBasePath } from "@/lib/site";
import { ProjectVisual, StatusBadge } from "@/components/project";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "AI 工具站",
  description: "AI 工具站的项目构想、当前状态与真实构建记录。",
  alternates: { canonical: withBasePath("/projects/ai-tools") },
  openGraph: { images: [{ url: withBasePath("/opengraph-image"), width: 1200, height: 630 }] },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const notes = getContentEntries("notes").filter((note) => note.project === project.slug);

  return (
    <article className="detail-page">
      <Link className="back-link" href="/projects">← 全部项目</Link>
      <header className="project-detail-header">
        <div className="project-detail-meta"><span>{project.category}</span><StatusBadge status={project.status} /></div>
        <h1>{project.name}</h1>
        <p>{project.tagline}</p>
        <div className="project-detail-actions">
          {project.url ? <a className="button button-primary" href={project.url} target="_blank" rel="noreferrer">体验产品 ↗</a> : <span className="unavailable-action">产品尚未上线</span>}
          {project.repository && <a className="button button-secondary" href={project.repository} target="_blank" rel="noreferrer">查看源码 ↗</a>}
        </div>
      </header>
      <ProjectVisual project={project} />
      <div className="detail-body">
        <section>
          <p className="section-kicker">项目说明</p>
          <h2>先找到问题，<br />再构建答案。</h2>
          <p className="detail-description">{project.description}</p>
        </section>
        <dl className="project-facts">
          <div><dt>要解决的问题</dt><dd>{project.details.problem}</dd></div>
          <div><dt>目标用户</dt><dd>{project.details.audience}</dd></div>
          <div><dt>当前进度</dt><dd>{project.details.progress}</dd></div>
          <div><dt>项目状态</dt><dd>{projectStatuses[project.status].label}</dd></div>
          <div><dt>源码开放</dt><dd>{project.openSource === "yes" ? "已开源" : project.openSource === "no" ? "暂不开源" : "尚未决定"}</dd></div>
        </dl>
      </div>
      <section className="detail-notes">
        <div className="section-heading"><h2>构建记录</h2><span>{notes.length} 条动态</span></div>
        {notes.length ? notes.map((note) => (
          <Link className="related-note" href={`/notes/${note.slug}`} key={note.slug}>
            <time dateTime={note.date}>{formatDate(note.date)}</time>
            <span>{note.title}</span><span aria-hidden="true">↗</span>
          </Link>
        )) : <p className="empty-state">第一条构建记录正在准备中。</p>}
      </section>
    </article>
  );
}
