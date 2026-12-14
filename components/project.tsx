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

const stageIndex: Record<Project["status"], number> = { idea: 0, building: 2, live: 3, archived: 3 };
const stageLine: Record<Project["status"], string> = {
  idea: "先找到一个值得解决的真实问题。",
  building: "正在把想法做成可用的原型。",
  live: "已经上线，继续打磨真实体验。",
  archived: "项目已归档，过程仍然保留。",
};
const stageNote: Record<Project["status"], string> = {
  idea: "方向已定 / 问题探索中 / 尚未开发",
  building: "原型构建中 / 持续验证",
  live: "已上线 / 持续迭代",
  archived: "已归档 / 停止更新",
};
const steps = ["方向", "问题", "原型", "产品"];

export function ProjectVisual({ project }: { project: Project }) {
  const status = projectStatuses[project.status];
  const current = stageIndex[project.status];

  return (
    <div className="project-visual" role="img" aria-label={`${project.name}当前状态：${status.label}。${project.details.progress}`}>
      <div className="visual-toolbar">
        <span className="visual-name">{project.slug.toUpperCase()}</span>
        <span className="visual-state">{status.label}</span>
      </div>
      <div className="visual-center">
        <svg className="visual-mark" viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <rect x="16" y="16" width="48" height="48" rx="12" stroke="currentColor" />
          <path d="M40 27v26M27 40h26" stroke="currentColor" />
          <circle cx="40" cy="40" r="32" stroke="currentColor" strokeOpacity=".25" strokeDasharray="2 5" />
        </svg>
        <p>{stageLine[project.status]}</p>
        <span>{stageNote[project.status]}</span>
      </div>
      <div className="visual-progress">
        <div className="progress-line"><span style={{ width: `${(current + 1) * 23}%` }} /></div>
        <div className="progress-labels">
          {steps.map((step, index) => (
            <span key={step} className={index === current ? "is-current" : undefined}>{step}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
