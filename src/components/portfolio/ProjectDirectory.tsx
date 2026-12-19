"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  CATEGORY_FILTERS,
  projects,
  type CategoryFilter,
  type Project,
} from "@/data/projects";
import { STANDARD_SPRING } from "@/lib/motion";
import { useLang, ui } from "@/lib/i18n";
import { ProjectCard } from "./ProjectCard";
import { ProjectDrawer } from "./ProjectDrawer";

export function ProjectDirectory() {
  const { lang } = useLang();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleOpenProject = (project: Project, triggerEl: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  const handleCloseDrawer = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border-subtle bg-bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl"
            >
              {ui.projects.heading[lang]}
            </h2>
          </div>
          <p className="max-w-md text-sm text-text-secondary">
            {ui.projects.hint[lang]}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={ui.projects.filterLabel[lang]}
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center border px-4 py-2 font-mono text-sm font-medium uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary ${
                  isActive
                    ? "border-accent-primary text-accent-on-primary"
                    : "hover-surface border-border-subtle bg-bg-surface text-text-secondary"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="activeCategoryTab"
                    transition={STANDARD_SPRING}
                    className="absolute inset-0 rounded-[5px] bg-accent-primary"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{filter.label[lang]}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={projects.indexOf(project)}
                onOpen={handleOpenProject}
              />
            ))}
          </AnimatePresence>
        </div>
        {filteredProjects.length === 0 && (
          <div className="mt-8 border border-border-subtle bg-bg-surface p-6 text-sm text-text-secondary">
            <p>{ui.projects.empty[lang]}</p>
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className="hover-surface mt-3 inline-flex min-h-[44px] items-center border border-border-subtle bg-bg-canvas px-4 py-2 font-mono text-xs uppercase tracking-wider text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              {ui.projects.showAll[lang]}
            </button>
          </div>
        )}
      </div>

      <ProjectDrawer project={selectedProject} onClose={handleCloseDrawer} />
    </section>
  );
}
