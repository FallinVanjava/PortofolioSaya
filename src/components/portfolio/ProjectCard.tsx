"use client";

import { m } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { getCategoryLabel } from "@/data/projects";
import { pick, useLang, ui } from "@/lib/i18n";
import { FAST_TRANSITION, STANDARD_SPRING } from "@/lib/motion";
import { SevenSegmentReadout } from "./SevenSegment";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project, triggerEl: HTMLElement | null) => void;
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const { lang } = useLang();
  const slot = String(index + 1).padStart(2, "0");
  const led =
    project.category === "mobile"
      ? "var(--led-cyan)"
      : project.category === "systems"
        ? "var(--led-amber)"
        : "var(--led-green)";

  return (
    <m.article
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ layout: STANDARD_SPRING, opacity: FAST_TRANSITION }}
      className="hover-surface hover-lift relative flex flex-col justify-between border border-border-subtle bg-bg-surface p-5"
    >
      <div>
        <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
              {ui.projects.slot[lang]} / {getCategoryLabel(project.category)}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-text-primary">
              <button
                type="button"
                onClick={(event) => onOpen(project, event.currentTarget)}
                className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary after:absolute after:inset-0 after:content-['']"
              >
                {project.title}
              </button>
            </h3>
          </div>
          <SevenSegmentReadout
            value={slot}
            color={led}
            size="md"
            label={`${ui.projects.slot[lang]} ${slot}`}
          />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-text-secondary">
          {pick(lang, project.tagline)}
        </p>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="border border-border-subtle bg-bg-canvas px-2 py-1 font-mono text-xs text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={project.slug === "pengingat-tugas" ? "pengingat-tugas.apk" : undefined}
              onClick={(event) => event.stopPropagation()}
              className="hover-surface inline-flex min-h-[44px] min-w-[44px] flex-1 items-center justify-center gap-1.5 border border-border-subtle bg-bg-canvas px-3 py-2 text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              <span>{["pengingat-tugas", "dompetku", "todoo"].includes(project.slug) ? (lang === "id" ? "Unduh APK" : "Download APK") : ui.projects.liveDemo[lang]}</span>
              <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="hover-surface inline-flex min-h-[44px] min-w-[44px] flex-1 items-center justify-center gap-1.5 border border-border-subtle bg-bg-canvas px-3 py-2 text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </m.article>
  );
}
