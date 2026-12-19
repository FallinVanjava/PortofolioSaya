import type { Localized } from "@/lib/i18n";
import { projects } from "./projects";

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: Localized;
}

export interface StackGroup {
  domain: string;
  items: string[];
}

export interface Profile {
  name: string;
  handle: string;
  headline: Localized;
  specialtySummary: Localized;
  bio: Localized;
  availability: {
    open: boolean;
    label: string;
  };
  location: string;
  timezone: string;
  email: string;
  resumeUrl: string;
  links: {
    github: string;
    linkedin: string;
  };
  stackMatrix: StackGroup[];
  experience: ExperienceItem[];
  education: ExperienceItem[];
}

export const profile: Profile = {
  name: "Fadhil Noufal Isdy",
  handle: "Fadhil Noufal Isdy",
  headline: {
    id: "Pengembang perangkat lunak yang membangun aplikasi web dan mobile",
    en: "Software developer building web and mobile applications",
  },
  specialtySummary: {
    id: "Proyek aplikasi mobile Flutter, pengembangan web Next.js, dan alat data berbasis React",
    en: "Projects across Flutter mobile apps, Next.js web development, and React-based data tools",
  },
  bio: {
    id: "Saya mengembangkan aplikasi web dan mobile, termasuk portal edukasi tapis Lampung, aplikasi produktivitas dan keuangan, serta alat pemantauan saham Indonesia",
    en: "I build web and mobile applications, including Lampung tapis education portal, productivity and finance apps, and Indonesia stock monitoring tools",
  },
  availability: {
    open: false,
    label: "",
  },
  location: "Indonesia, Bandar Lampung",
  timezone: "UTC+7",
  email: "fadhilnoufal7@gmail.com",
  resumeUrl: "",
  links: {
    github: "https://github.com/FallinVanjava",
    linkedin: "",
  },
  stackMatrix: [
    {
      domain: "Web",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Vite",
        "Express",
      ],
    },
    {
      domain: "Mobile",
      items: ["Flutter", "Dart", "Riverpod", "SQLite", "Supabase"],
    },
  ],
  experience: projects.map((project) => ({
    period: "",
    role: project.role,
    organization: project.title,
    summary: project.tagline,
  })),
  education: [],
};
