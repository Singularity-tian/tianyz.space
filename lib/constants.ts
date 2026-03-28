export const siteMetadata = {
  name: "Tianyi (Tian) Zhang",
  shortName: "tz",
  title: "Tianyi Zhang",
  description: "I build, operate, and monitor AI agents.",
  url: "https://tianyz.space",
  github: "https://github.com/Singularity-tian",
  twitter: "https://x.com/Xtian5676",
  linkedin: "https://linkedin.com/in/tianyi-zhang-83b362239",
  email: "tianyizhang463@gmail.com",
};

export type ProjectStatus = "open source" | "saas" | "archived";

export interface ProjectMetric {
  value: string;
  label: string;
  live?: boolean;
  source?: "github";
  repo?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  name: string;
  status: ProjectStatus;
  statusColor: "green" | "blue" | "gray";
  description: string;
  metrics: ProjectMetric[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    name: "ButterGrow",
    status: "saas",
    statusColor: "blue",
    description:
      "Autonomous AI growth agents that run social media 100% automated.",
    metrics: [
      { value: "$2K", label: "MRR" },
    ],
    links: [{ label: "buttergrow.com", url: "https://buttergrow.com" }],
  },

  {
    name: "AiphaLab",
    status: "open source",
    statusColor: "green",
    description:
      "Stock market simulation platform where 100 AI trade",
    metrics: [
      {
        value: "247",
        label: "stars",
        live: true,
        source: "github",
        repo: "Singularity-tian/AiphaLab",
      },
    ],
    links: [
      { label: "github", url: "https://github.com/Singularity-tian/AiphaLab" },
      { label: "aiphalab.com", url: "https://aiphalab.com" },
    ],
  },
  {
    name: "AgentScore",
    status: "open source",
    statusColor: "green",
    description:
      "Alignment monitoring for AI agents. Detects when agents deviate from intended behavior, lie about actions, or pursue misaligned objectives.",
    metrics: [
      {
        value: "247",
        label: "stars",
        live: true,
        source: "github",
        repo: "Singularity-tian/agentscore",
      },
    ],
    links: [
      { label: "github", url: "https://github.com/Singularity-tian/agentscore" },
      { label: "getagentscore.com", url: "https://getagentscore.com" },
    ],
  },
  {
    name: "ReadyCall",
    status: "archived",
    statusColor: "gray",
    description:
      "NotePad with AI on demand, invisible recording, supports 25 languages. \n >: Stopped operating because meeting AI market are too crowded and only businesses pay you.",
    metrics: [
      { value: "100+", label: "users" },
    ],
    links: [{ label: "readycall.ai", url: "https://readycall.ai" }],
  },
  {
    name: "Bluelet",
    status: "archived",
    statusColor: "gray",
    description:
      "A sourcing agent that finds and contacts exactly who you want in minutes. \n >: Stopped operating because updating data is expensive, and AI is not the key, but data.",
    metrics: [
      { value: "10+", label: "customers" },
    ],
    links: [{ label: "bluelet.ai", url: "https://bluelet.ai/" }],
  },
];

export interface Experience {
  period: string;
  title: string;
  description: string;
}

export const experience: Experience[] = [
  {
    period: "2025 — now",
    title: "AI Agent Explorer",
    description:
      "Building and operating AI agent projects and businesses.",
  },
  {
    period: "2024",
    title: "AI4Science Research Intern — Shanghai AI Lab",
    description:
      "Worked on hybrid search system for chemistry reaction prediction.",
  },
  {
    period: "2024",
    title: "Game AI Engineer Intern — Tencent",
    description:
      "Designed reasoning architectures for game AI agents.",
  },
  {
    period: "2021 — 2026",
    title: "University of Waterloo",
    description: "BCS, Computer Science.",
  },
];

export const navLinks = [
  { label: "projects", href: "/#projects" },
  { label: "writing", href: "/#writing" },
  { label: "about", href: "/#about" },
];
