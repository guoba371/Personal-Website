import type { Metadata } from "next";
import { siteConfig, withBasePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于",
  description: "关于这个网站、AI 产品探索与公开构建的方式。",
  alternates: { canonical: withBasePath("/about") },
};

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
          <p>我正在学习如何用 AI 构建真实的产品，探索 AI 工具、游戏、小工具与情绪体验。比起追逐每一个新概念，我更关心它们能不能变成一个真正可用、能解决问题的作品。</p>
          <p>这个网站是我的长期主页，也是这些项目的总入口。我会在这里记录产品的进展、公开部分源码，并写下构建过程中的收获与踩坑。</p>
        </section>
        <section className="principles-section">
          <h2>我如何构建</h2>
          <div className="principle"><h3>从问题开始</h3><p>先找到值得解决的具体问题，再选择工具和技术。</p></div>
          <div className="principle"><h3>做出真实的东西</h3><p>不止于构想和演示，让产品能够被使用、被验证。</p></div>
          <div className="principle"><h3>公开真实的过程</h3><p>分享进展，也保留失败和修正，不包装未知的部分。</p></div>
        </section>
        <section className="contact-section">
          <div><h2>一起交流。</h2><p>如果你也在用 AI 构建产品，或者对这里的项目有想法，欢迎联系。</p></div>
          <div className="contact-links">
            {siteConfig.github ? <a className="button button-primary" href={siteConfig.github} target="_blank" rel="noreferrer">在 GitHub 找到我 ↗</a> : <div className="contact-placeholder"><strong>联系渠道待添加</strong><span>GitHub 与常用联系方式将在提供后展示。</span></div>}
            {siteConfig.email && <a className="text-link" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
          </div>
        </section>
      </div>
    </div>
  );
}
