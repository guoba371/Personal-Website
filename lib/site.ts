export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const siteConfig = {
  name: "洛克Sammy",
  isPlaceholderName: false,
  description:
    "学习并用 AI 构建真实产品，探索 AI 工具、游戏与情绪体验。公开项目进展、部分源码与构建过程中的收获。",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "zh-CN",
  email: "",
  github: "https://github.com/guoba371",
  navigation: [
    { label: "项目", href: "/projects" },
    { label: "动态", href: "/notes" },
    { label: "关于", href: "/about" },
  ],
} as const;

/** Prefix an app path with the deployment base path (e.g. /Personal-Website). */
export function withBasePath(path: string) {
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;
  if (!basePath) return normalized;
  return normalized === "/" ? `${basePath}/` : `${basePath}${normalized}`;
}

export function absoluteUrl(path = "") {
  return new URL(withBasePath(path), `${siteConfig.url.replace(/\/+$/, "")}/`).toString();
}
