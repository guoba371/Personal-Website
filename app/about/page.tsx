import type { Metadata } from "next";
import { siteConfig, withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于",
  description: "关于这个网站、AI 产品探索与公开构建的方式。",
  alternates: { canonical: withBasePath("/about") },
};

const aboutLines = [
  { label: "正在做", text: "用 AI 做真实可用的产品，从 AI 工具站开始，之后想试试游戏、小工具和情绪体验。" },
  { label: "怎么做", text: "先找到值得解决的具体问题，再决定产品形态和技术。" },
  { label: "怎么记录", text: "公开进展、收获和踩坑，不把未完成的想法包装成成果。" },
  { label: "这个网站", text: "所有项目和构建记录的总入口，也是我长期维护的个人主页。" },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <header className="page-header">
        <p className="section-kicker">About</p>
        <h1>保持好奇，<br />动手构建。</h1>
        <p>一个正在学习如何用 AI 做产品的人，<br />和一份持续更新的公开构建记录。</p>
      </header>
      <div className="about-content">
        <section>
          <h2>你好，我是洛克Sammy。</h2>
          <p className="about-lead">正在学习用 AI 做产品，喜欢把想法做成真正能用的东西。</p>
          <p>比起追逐每一个新概念，我更关心它能不能解决一个具体的问题。所以这里不会预设专家身份，也不急着把构想包装成成果，只把每一步真实的过程留下来。</p>
        </section>
        <section className="about-lines" aria-label="关于我的几件事">
          {aboutLines.map((line) => (
            <div className="about-line" key={line.label}>
              <h3>{line.label}</h3>
              <p>{line.text}</p>
            </div>
          ))}
        </section>
        <section className="contact-section">
          <div>
            <h2>一起交流。</h2>
            <p>如果你也在用 AI 构建产品，或者对这里的项目有想法，欢迎来 GitHub 找我。</p>
          </div>
          <div className="contact-links">
            {siteConfig.github && <a className="button button-primary" href={siteConfig.github} target="_blank" rel="noreferrer">在 GitHub 找到我 <span aria-hidden="true">↗</span></a>}
            {siteConfig.email && <a className="text-link" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
          </div>
        </section>
      </div>
    </div>
  );
}
