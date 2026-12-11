export const projectStatuses = {
  idea: { label: "构想中", tone: "muted" },
  building: { label: "构建中", tone: "blue" },
  live: { label: "已上线", tone: "green" },
  archived: { label: "已归档", tone: "muted" },
} as const;

export type ProjectStatus = keyof typeof projectStatuses;
export type ProjectCategory = "AI 工具" | "AI 游戏" | "AI 小工具" | "AI 情绪产品";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  openSource: "yes" | "no" | "undecided";
  startedAt?: string;
  url?: string;
  repository?: string;
  draft?: boolean;
  details: {
    problem: string;
    audience: string;
    progress: string;
  };
};

// Only record confirmed information here. Do not invent launches, users or progress.
export const projects: Project[] = [
  {
    slug: "ai-tools",
    name: "AI 工具站",
    tagline: "从一个真实问题出发，探索 AI 如何真正帮上忙。",
    description:
      "这是接下来准备持续探索的第一个产品方向。目标用户、要解决的核心问题与具体功能仍在梳理中，之后会在这里公开真实的构建过程。",
    category: "AI 工具",
    status: "idea",
    featured: true,
    openSource: "undecided",
    details: {
      problem: "尚在探索。先找到一个值得解决的具体问题，再决定产品形态。",
      audience: "尚未确定。不会为了覆盖所有人，提前假设一个宽泛的用户群体。",
      progress: "目前只有产品方向，尚未开始功能开发，也没有预设上线日期。",
    },
  },
];

export function getPublishedProjects() {
  return projects.filter((project) => !project.draft);
}

export function getProject(slug: string) {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getFeaturedProject() {
  return getPublishedProjects().find((project) => project.featured);
}
