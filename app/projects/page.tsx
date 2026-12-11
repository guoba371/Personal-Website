import type { Metadata } from "next";
import { ProjectFilters } from "@/components/project-filters";
import { withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "项目",
  description: "用 AI 构建的真实产品，以及它们背后的构建过程。",
  alternates: { canonical: withBasePath("/projects") },
};

export default function ProjectsPage() {
  return (
    <div className="listing-page">
      <header className="page-header">
        <p className="section-kicker">Projects</p>
        <h1>想法的价值，<br />在于被做出来。</h1>
        <p>从 AI 工具开始，持续探索真正有用的产品。<br />这里记录每个项目的真实状态，而不是一份完成清单。</p>
      </header>
      <ProjectFilters />
    </div>
  );
}
