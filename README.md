# Personal Website

一个极简、可持续维护的个人 Build in Public 网站。使用 Next.js、TypeScript 与 Tailwind CSS 构建，项目、动态和文章通过静态内容生成，不依赖数据库或后台管理系统。

## 本地运行

需要 Node.js 20.9 或更新版本。

```powershell
npm install
npm run dev
```

打开 `http://localhost:3000`。生产构建：

```powershell
npm run check
```

该命令依次执行 ESLint、内容测试与生产构建。

## 当前状态

- 首页、项目列表与详情、构建动态、文章模块、关于页。
- 浅色、深色与跟随系统主题，默认跟随系统；顶栏三段式背景色切换器可直接切换。
- 响应式导航、项目筛选、键盘焦点与减少动态效果支持。
- 每页规范链接、Open Graph 分享图、sitemap、robots 和 RSS。
- 文章存在时自动显示导航入口；草稿不进入页面、静态路由或 RSS。
- AI 工具站为真实的“构想中”项目，没有虚构功能、进度或上线链接。

**尚未提供的品牌名、GitHub 和联系方式保持占位状态。当前尚未部署公网。**

## 更新个人资料

编辑 `lib/site.ts`：

- `name`：公开网名或品牌名（当前为 `洛克Sammy`）。
- `isPlaceholderName`：替换品牌后改为 `false`（当前已完成）。
- `github`：完整 GitHub 地址。
- `email`：希望公开的联系邮箱；不公开则保留空字符串。
- `NEXT_PUBLIC_SITE_URL`：正式网站地址，用于 canonical、sitemap 和 RSS。

未提供社交链接时，页脚会明确显示待添加状态，不生成无效链接。正式上线前必须替换品牌名并添加至少一种有效联系渠道。

## 添加或更新项目

编辑 `lib/projects.ts`，每个项目包含：

- `slug`：稳定英文路径，例如 `ai-tools`。
- `name`、`tagline`、`description`：项目名称与真实介绍。
- `category`：AI 工具、AI 游戏、AI 小工具或 AI 情绪产品。
- `status`：`idea`、`building`、`live` 或 `archived`。
- `openSource`：`yes`、`no` 或 `undecided`。
- `url`：实际上线后填写，否则省略。
- `repository`：真实公开仓库地址，否则省略。
- `draft`：草稿项目设为 `true`，不进入网站。
- `details`：确认过的问题、目标用户与进度。

未上线项目不会显示体验按钮。项目视觉目前使用明确标注的文字状态图，后续应替换为真实截图或演示，不能用概念图冒充实机界面。

## 发布构建动态

在 `content/notes/` 新建英文文件名的 `.mdx` 文件：

```mdx
---
title: 第一条真实进展
description: 一句话说明这次更新。
date: 2026-12-11
project: ai-tools
---

正文使用 Markdown。`project` 可选，用于关联项目详情。
```

## 发布文章

在 `content/writing/` 新建 `.mdx` 文件，frontmatter 与动态相同，但不需要 `project`。发布后首页导航自动增加“文章”；没有已发布文章时，该入口隐藏。

草稿设置：

```mdx
draft: true
```

日期使用 `YYYY-MM-DD` 的真实发布日期，修改已有内容时可添加 `updated`。正文支持标准 Markdown；为避免粘贴的代码片段变成页面可执行代码，当前禁用原始 HTML 与 JSX 组件。正文中的 `<Tag>` 需要写成行内代码或 fenced code block。

## 部署到 GitHub Pages

站点是纯静态导出，由 GitHub Actions 发布到 Pages。

- 仓库：`https://github.com/guoba371/Personal-Website`
- 线上地址：`https://guoba371.github.io/Personal-Website/`
- 工作流：`.github/workflows/deploy-pages.yml`，推送到 `main` 自动构建部署。

构建时为项目站点设置两个变量：

```text
NEXT_PUBLIC_SITE_URL=https://guoba371.github.io
NEXT_PUBLIC_BASE_PATH=/Personal-Website
```

本地验证静态产物：

```powershell
$env:NEXT_PUBLIC_SITE_URL="https://guoba371.github.io"
$env:NEXT_PUBLIC_BASE_PATH="/Personal-Website"
npm run build
```

`out/` 即发布目录。`scripts/flatten-rsc.mjs` 在构建后补齐 RSC 预取载荷的扁平文件名，避免 GitHub Pages 没有服务端重写而产生 404。

如果以后绑定根域名，删除 `NEXT_PUBLIC_BASE_PATH` 并同步修改工作流即可；`next/link` 与 canonical 会跟随配置。

### 文章详情路由

静态导出要求动态路由至少生成一个页面。当前没有已发布文章，所以 `app/writing/[slug]` 未启用。发布第一篇文章后，把 `templates/writing-detail-page.tsx` 复制为 `app/writing/[slug]/page.tsx`；忘记启用时 `npm test` 会失败并提示。

## 内容目录

```text
app/                 页面、主题、SEO 与 RSS
components/          导航、项目、动态与内容渲染
content/notes/       短构建动态
content/writing/     完整文章与草稿
lib/                 网站资料、项目与内容模型
tests/               内容模型、草稿和 RSS 测试
```

## 内容边界

不公开密钥、私人资料、未验证的用户或收入数据。公开网站源码前检查 Git 历史与环境变量；各 AI 产品的开源状态和许可证单独决定。
