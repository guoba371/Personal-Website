import Link from "next/link";
import { getContentEntries } from "@/lib/content";
import { getFeaturedProject } from "@/lib/projects";
import { NoteList } from "@/components/note-list";
import { ProjectVisual, StatusBadge } from "@/components/project";
import { SectionHeading } from "@/components/section-heading";

export default function Home() {
  const project = getFeaturedProject();
  const notes = getContentEntries("notes");

  return (
    <>
      <section className="hero">
        <div className="hero-availability"><span className="availability-dot" aria-hidden="true" />公开构建中</div>
        <h1>你好，我是<br /><span>洛克Sammy。</span></h1>
        <p className="hero-role"><span className="hero-role-en">Building with AI</span>正在学习用 AI 做产品</p>
        <p className="hero-intro">从一个真实问题出发，做出真正可用的小工具、游戏与情绪体验。<br className="desktop-break" />这里记录项目的每一步进展，也写下过程中的收获与踩坑。</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/projects">看看当前项目 <span aria-hidden="true">↗</span></Link>
          <Link className="button button-secondary" href="/notes">读构建动态</Link>
        </div>
        <div className="hero-coordinate" aria-hidden="true"><span />从一个想法，到真正可用的产品。</div>
      </section>

      {project && (
        <section className="home-section featured-section" aria-labelledby="featured-heading">
          <SectionHeading title="正在探索" href="/projects" linkLabel="全部项目" />
          <div className="featured-project">
            <div className="featured-copy">
              <div className="featured-meta"><span>{project.category}</span><StatusBadge status={project.status} /></div>
              <h3 id="featured-heading"><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
              <p>{project.tagline}</p>
              <Link className="text-link" href={`/projects/${project.slug}`}>了解这个项目 <span aria-hidden="true">↗</span></Link>
            </div>
            <ProjectVisual project={project} />
          </div>
        </section>
      )}

      <section className="home-section notes-section">
        <SectionHeading title="构建动态" href="/notes" linkLabel="全部动态" />
        <NoteList notes={notes} limit={3} />
      </section>

      <section className="home-section about-preview">
        <div className="about-preview-heading">
          <p className="section-kicker">关于这个网站</p>
          <h2>不展示捷径，<br />只留下过程。</h2>
        </div>
        <div className="about-preview-copy">
          <p>我相信学习一件事最好的方式之一，是用它做出真实的东西。</p>
          <p>这里会收录我用 AI 构建的产品、公开构建的记录，以及一些值得留下的经验。不预设专家身份，也不把未完成的想法包装成成果。</p>
          <Link className="text-link" href="/about">更多关于我 <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
