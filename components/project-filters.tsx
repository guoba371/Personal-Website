"use client";

import { useState } from "react";
import { getPublishedProjects, projectStatuses, type ProjectCategory, type ProjectStatus } from "@/lib/projects";
import { ProjectRow } from "@/components/project";

type Filter = "全部" | ProjectCategory | ProjectStatus;

const projects = getPublishedProjects();
// Only offer filters that can return a project, so every option leads somewhere.
const filters: { value: Filter; label: string }[] = [
  { value: "全部", label: "全部项目" },
  ...Array.from(new Set(projects.map((project) => project.category))).map((category) => ({ value: category as Filter, label: category })),
  ...Array.from(new Set(projects.map((project) => project.status))).map((status) => ({ value: status as Filter, label: projectStatuses[status].label })),
];

export function ProjectFilters() {
  const [filter, setFilter] = useState<Filter>("全部");
  const filtered = projects.filter((project) =>
    filter === "全部" || project.category === filter || project.status === filter
  );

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
