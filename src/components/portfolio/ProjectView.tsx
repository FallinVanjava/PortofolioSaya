"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getCategoryLabel, type Project } from "@/data/projects";
import { pick, useLang, ui } from "@/lib/i18n";

interface ProjectViewProps {
  project: Project;
}

export function ProjectView({ project }: ProjectViewProps) {
  const { lang } = useLang();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6">
      <Link
        href="/#projects"
        className="hover-surface inline-flex min-h-[44px] min-w-[44px] items-center gap-2 border border-border-subtle bg-bg-surface px-3.5 py-2 text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
      >
        <ArrowLeft className="h-4 w-4 text-text-muted" aria-hidden="true" />
        <span>{ui.caseStudy.back[lang]}</span>
      </Link>

      <header className="mt-8 border-b border-border-subtle pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-text-muted">
          <span>{getCategoryLabel(project.category)}</span>
          {project.year && (
            <>
              <span aria-hidden="true">/</span>
              <span>{project.year}</span>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span>{project.role}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-text-secondary">
          {pick(lang, project.tagline)}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-border-subtle bg-bg-surface px-2.5 py-1 font-mono text-xs text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={project.slug === "pengingat-tugas" ? "pengingat-tugas.apk" : undefined}
                className="led-bg inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 bg-accent-primary px-5 py-2.5 text-sm font-medium text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <span>{["pengingat-tugas", "dompetku", "todoo"].includes(project.slug) ? (lang === "id" ? "Unduh APK" : "Download APK") : ui.projects.liveDemo[lang]}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-surface inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 border border-border-subtle bg-bg-surface px-5 py-2.5 text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <span>{ui.caseStudy.source[lang]}</span>
                <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </header>

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-text-muted">
            {ui.caseStudy.overview[lang]}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-text-secondary">
            {pick(lang, project.summary)}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-text-muted">
            {ui.caseStudy.problem[lang]}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-text-secondary">
            {pick(lang, project.problem)}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-text-muted">
            {ui.caseStudy.solution[lang]}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-text-secondary">
            {pick(lang, project.solution)}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-text-muted">
            {ui.caseStudy.decisions[lang]}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-text-secondary">
            {project.decisions[lang].map((decision) => (
              <li key={decision}>{decision}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
