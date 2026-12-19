"use client";

import Link from "next/link";
import { profile } from "@/data/profile";
import { useLang, ui } from "@/lib/i18n";

export function Footer() {
  const { lang } = useLang();

  return (
    <footer className="border-t border-border-subtle bg-bg-canvas px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-led-green" aria-hidden="true" />
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {profile.name}
          </p>
        </div>
        <nav aria-label={ui.footer.nav[lang]} className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-wider text-text-secondary">
          <Link
            href="/#projects"
            className="led-text inline-flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            {ui.footer.projects[lang]}
          </Link>
          <Link
            href="/#about"
            className="led-text inline-flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            {ui.footer.about[lang]}
          </Link>
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="led-text inline-flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              Email
            </a>
          )}
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="led-text inline-flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              GitHub
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
