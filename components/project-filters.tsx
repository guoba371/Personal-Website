"use client";

import { useMemo, useState } from "react";
import { getPublishedProjects, type ProjectCategory, type ProjectStatus } from "@/lib/projects";
import { ProjectRow } from "@/components/project";

type Filter = "全部" | ProjectCategory | ProjectStatus;
const filters: { value: Filter; label: string }[] = [
  { value: "全部", label: "全部项目" },
  { value: "AI 工具", label: "AI 工具" },
  { value: "AI 游戏", label: "AI 游戏" },
  { value: "AI 小工具", label: "AI 小工具" },
  { value: "AI 情绪产品", label: "AI 情绪产品" },
  { value: "idea", label: "构想中" },
  { value: "building", label: "构建中" },
  { value: "live", label: "已上线" },
];

export function ProjectFilters() {
  const [filter, setFilter] = useState<Filter>("全部");
  const projects = getPublishedProjects();
  const filtered = useMemo(() => projects.filter((project) =>
    filter === "全部" || project.category === filter || project.status === filter
  ), [projects, filter]);

  return (
    <section className="projects-catalog" aria-label="项目列表">
      <div className="filter-bar">
        <div className="filter-options" role="group" aria-label="筛选项目">
          {filters.map((item) => (
            <button key={item.value} type="button" className={filter === item.value ? "is-active" : ""} aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>{item.label}</button>
          ))}
        </div>
        <span className="result-count" aria-live="polite">{filtered.length} 个项目</span>
      </div>
      {filtered.length ? (
        <div className="project-grid">{filtered.map((project) => <ProjectRow key={project.slug} project={project} />)}</div>
      ) : (
        <div className="empty-state">
          <p>这个分类还没有项目。</p>
          <span>只有真正开始的项目，才会出现在这里。</span>
          <button className="text-link" type="button" onClick={() => setFilter("全部")}>查看全部项目</button>
        </div>
      )}
    </section>
  );
}
