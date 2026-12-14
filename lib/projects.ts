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
    tagline: "用 AI 做真正帮上忙的小工具，先从找到一个值得解决的问题开始。",
    description:
      "这是接下来准备持续探索的第一个产品方向：把 AI 做成真正能用起来的小工具。具体解决什么问题、给谁用，仍在梳理中；定下来之后，会在这里公开真实的构建过程。",
    category: "AI 工具",
    status: "idea",
    featured: true,
    openSource: "undecided",
    details: {
      problem: "还在找。想先确认一个自己也愿意反复使用的具体问题，再决定做不做、怎么做。",
      audience: "尚未确定。不会为了覆盖所有人，提前假设一个宽泛的用户群体。",
      progress: "方向已定，问题探索中。还没有功能和上线日期，第一条构建记录会从这里开始。",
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
