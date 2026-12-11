# 个人网站实施与上线记录

## 已确认的产品边界

个人网站是长期品牌总站，AI 工具站是独立项目。首版中文，以真实项目、短构建动态和文章为主，不引入用户系统、评论、订阅、CMS 或第三方统计。

## 已完成

- Next.js + TypeScript + Tailwind CSS 静态网站。
- 首页、项目列表/筛选/详情、动态、文章能力、关于页。
- 深色/浅色/跟随系统主题、响应式导航、键盘焦点、减少动态效果。
- 本地内容模型、草稿过滤、Markdown 渲染、相关项目链接。
- canonical、Open Graph、sitemap、robots、RSS。
- 项目与联系方式的占位状态，无虚假上线功能。

## 部署

- GitHub 仓库：`guoba371/Personal-Website`
- GitHub Pages：`https://guoba371.github.io/Personal-Website/`
- 推送 `main` 后由 `.github/workflows/deploy-pages.yml` 自动构建发布。
- 静态导出使用 `NEXT_PUBLIC_BASE_PATH=/Personal-Website`；本地开发不设置该变量。
- 首次部署需仓库管理员在 Settings → Pages 将 Source 设为 GitHub Actions；Actions 令牌无权代开 Pages 站点。

## 上线前必须处理

- [ ] 提供真实网名，替换 `lib/site.ts` 中的 `Your Name`。
- [ ] 提供 GitHub 与一种常用联系方式，移除占位文案。
- [ ] 检查公网移动端、链接、RSS 和分享图。
- [ ] 品牌确定后购买并绑定独立域名，同时移除子路径配置。

## 后续内容原则

只有真实启动的项目才新增条目；文章没有内容时不显示导航入口。项目截图必须来自真实产品。AI 工具站当前只有方向，其用户、问题、功能与日期均待确认。
