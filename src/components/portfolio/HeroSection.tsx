"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { getCategoryLabel, projects, type Category } from "@/data/projects";
import { HeroCanvasLoader } from "@/components/three/HeroCanvasLoader";
import { SevenSegmentReadout } from "./SevenSegment";
import { useLang, ui } from "@/lib/i18n";

const SLOT_COLORS: Record<Category, string> = {
  web: "var(--led-green)",
  mobile: "var(--led-cyan)",
  systems: "var(--led-amber)",
  "ai-ml": "var(--led-coral)",
  "ui-ux": "var(--led-cyan)",
};

interface HeroSectionProps {
  onOpenSearch?: () => void;
}

export function HeroSection({ onOpenSearch }: HeroSectionProps) {
  const { lang } = useLang();

  const handleQuickSearch = () => {
    if (onOpenSearch) {
      onOpenSearch();
      return;
    }
    window.dispatchEvent(new CustomEvent("portfolio:open-search"));
  };

  return (
    <section
      id="hero"
      aria-label={ui.hero.intro[lang]}
      className="relative min-h-[100svh] border-b border-border-subtle bg-bg-canvas"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-6xl grid-cols-1 items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
        <div className="flex flex-col items-start text-left lg:col-span-6">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-text-muted">
            <span className="h-2 w-2 rounded-full bg-led-green" aria-hidden="true" />
            <span>{profile.location} · {profile.timezone}</span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            {profile.headline[lang]}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {profile.specialtySummary[lang]}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="led-bg inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-accent-primary bg-accent-primary px-6 py-3 font-mono text-sm font-semibold text-accent-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              {ui.hero.inspect[lang]}
            </a>
            <button
              type="button"
              onClick={handleQuickSearch}
              aria-keyshortcuts="Control+K Meta+K"
              className="hover-surface inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2.5 rounded-sm border border-border-subtle bg-bg-surface px-5 py-3 font-mono text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              <span>{ui.hero.quickSearch[lang]}</span>
              <kbd className="rounded-sm border border-border-strong bg-bg-canvas px-1.5 py-0.5 font-mono text-xs text-text-muted">
                Ctrl+K
              </kbd>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="rounded-md border border-border-strong bg-bg-surface p-5">
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-widest text-text-muted">
                  {ui.hero.slots[lang]}
                </h2>
                <p className="mt-1 text-sm text-text-secondary">
                  {ui.hero.slotsHint[lang]}
                </p>
              </div>
              <SevenSegmentReadout
                value={String(projects.length).padStart(2, "0")}
                size="lg"
                label={`${projects.length} ${ui.hero.activeProjects[lang]}`}
              />
            </div>

            <ul className="mt-2 divide-y divide-border-subtle">
              {projects.map((project, index) => {
                const slotNum = String(index + 1).padStart(2, "0");
                const ledColor = SLOT_COLORS[project.category];
                return (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover-surface -mx-2 flex min-h-[48px] items-center justify-between gap-3 rounded-sm px-2 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <SevenSegmentReadout
                          value={slotNum}
                          color={ledColor}
                          size="sm"
                        />
                        <span className="truncate font-medium text-text-primary">
                          {project.title}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-text-muted">
                        <span>{getCategoryLabel(project.category)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="h-[170px] w-full rounded-md border border-border-subtle bg-bg-surface/60 sm:h-[200px]">
            <HeroCanvasLoader />
          </div>
        </div>
      </div>
    </section>
  );
}
