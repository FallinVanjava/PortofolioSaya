"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { getCategoryLabel, type Project } from "@/data/projects";
import { pick, useLang, ui } from "@/lib/i18n";
import { DRAWER_TRANSITION, FAST_TRANSITION } from "@/lib/motion";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const { lang } = useLang();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const panelVariants = isDesktop
    ? {
        initial: { x: "100%", y: 0 },
        animate: { x: 0, y: 0 },
        exit: { x: "100%", y: 0 },
      }
    : {
        initial: { y: "100%", x: 0 },
        animate: { y: 0, x: 0 },
        exit: { y: "100%", x: 0 },
      };

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50" role="presentation">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={FAST_TRANSITION}
            onClick={onClose}
            className="fixed inset-0 bg-text-primary/35"
            aria-hidden="true"
          />

          <m.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            initial={panelVariants.initial}
            animate={panelVariants.animate}
            exit={panelVariants.exit}
            transition={DRAWER_TRANSITION}
            className="fixed inset-x-0 bottom-0 flex max-h-[85svh] flex-col border-t border-border-subtle bg-bg-canvas shadow-xl md:inset-y-0 md:right-0 md:left-auto md:max-h-none md:w-full md:max-w-lg md:rounded-none md:border-t-0 md:border-l"
          >
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                <span>{getCategoryLabel(project.category)}</span>
                {project.year && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{project.year}</span>
                  </>
                )}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={ui.drawer.close[lang]}
                className="hover-surface inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border-subtle bg-bg-surface text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
              <h2
                id="drawer-project-title"
                className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-text-muted">{project.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {pick(lang, project.summary)}
              </p>

              <div className="mt-6 space-y-5 border-t border-border-subtle pt-5">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {ui.drawer.problem[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {pick(lang, project.problem)}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {ui.drawer.solution[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {pick(lang, project.solution)}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {ui.drawer.decisions[lang]}
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-text-secondary">
                    {project.decisions[lang].map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    Tech Stack
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border-subtle bg-bg-surface px-2.5 py-1 font-mono text-xs text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-border-subtle bg-bg-surface px-5 py-4 sm:px-6">
              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="led-bg inline-flex min-h-[44px] min-w-[44px] flex-1 items-center justify-center bg-accent-primary px-4 py-2.5 text-sm font-medium text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                {ui.drawer.readCase[lang]}
              </Link>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={project.slug === "pengingat-tugas" ? "pengingat-tugas.apk" : undefined}
                  className="hover-surface inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 border border-border-subtle bg-bg-canvas px-4 py-2.5 text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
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
                  className="hover-surface inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 border border-border-subtle bg-bg-canvas px-4 py-2.5 text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                </a>
              )}
            </div>
          </m.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
