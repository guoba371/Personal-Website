import Link from "next/link";
import { projectStatuses, type Project } from "@/lib/projects";

export function StatusBadge({ status }: { status: Project["status"] }) {
  const item = projectStatuses[status];
  return <span className={`status-badge status-${item.tone}`}><span aria-hidden="true" />{item.label}</span>;
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="project-row">
      <div className="project-row-top">
        <span className="project-category">{project.category}</span>
        <StatusBadge status={project.status} />
      </div>
      <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
      <p>{project.tagline}</p>
      <Link className="text-link project-row-link" href={`/projects/${project.slug}`} aria-label={`了解${project.name}`}>
        了解这个项目 <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="project-visual" role="img" aria-label={`${project.name}当前状态：${projectStatuses[project.status].label}。方向已确定，正在寻找值得解决的具体问题，尚未开始开发。`}>
      <div className="visual-toolbar">
        <span className="visual-name">AI TOOLS · 01</span>
        <span className="visual-state">探索中</span>
      </div>
      <div className="visual-center">
        <svg className="visual-mark" viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <rect x="16" y="16" width="48" height="48" rx="12" stroke="currentColor" />
          <path d="M40 27v26M27 40h26" stroke="currentColor" />
          <circle cx="40" cy="40" r="32" stroke="currentColor" strokeOpacity=".25" strokeDasharray="2 5" />
        </svg>
        <p>先找到一个值得解决的真实问题。</p>
        <span>方向已定 / 问题探索中 / 尚未开发</span>
      </div>
      <div className="visual-progress">
        <div className="progress-line"><span /></div>
        <div className="progress-labels">
          <span className="is-current">方向</span>
          <span>问题</span>
          <span>原型</span>
          <span>产品</span>
        </div>
      </div>
    </div>
  );
}
