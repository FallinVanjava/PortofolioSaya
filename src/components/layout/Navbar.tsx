"use client";

import Link from "next/link";
import { Search, Moon, Sun } from "lucide-react";
import { profile } from "@/data/profile";
import { useLang, ui } from "@/lib/i18n";
import { CommandSearch } from "@/components/portfolio/CommandSearch";

export function Navbar() {
  const { lang, setLang } = useLang();
  const isEN = lang === "en";

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent("portfolio:open-search"));
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-glass">
        <nav
          aria-label={ui.nav.primary[lang]}
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8"
        >
          <Link
            href="/"
            className="led-text inline-flex min-h-[44px] items-center gap-2 font-mono text-sm font-semibold tracking-widest text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary sm:text-base"
          >
            <span className="h-2 w-2 rounded-full bg-led-green" aria-hidden="true" />
            {profile.handle.toUpperCase()}
          </Link>

          <div className="hidden items-center gap-6 font-mono text-xs uppercase tracking-wider text-text-secondary md:flex">
            <Link
              href="/#projects"
              className="led-text inline-flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              {ui.nav.projects[lang]}
            </Link>
            <Link
              href="/#about"
              className="led-text inline-flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              {ui.nav.about[lang]}
            </Link>
            <Link
              href="/#contact"
              className="led-text inline-flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              {ui.nav.contact[lang]}
            </Link>
          </div>

          <button
            type="button"
            onClick={openSearch}
            aria-label={ui.nav.openSearch[lang]}
            aria-keyshortcuts="Control+K Meta+K"
            className="hover-surface inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-sm border border-border-subtle bg-bg-surface px-3 py-2 font-mono text-xs text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <Search className="h-4 w-4 text-text-muted" aria-hidden="true" />
            <span className="hidden sm:inline">{ui.nav.search[lang]}</span>
            <kbd className="hidden rounded-sm border border-border-strong bg-bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-text-muted sm:inline">
              Ctrl+K
            </kbd>
          </button>

          {/* Language toggle */}
          <button
            type="button"
            onClick={() => setLang(lang === "id" ? "en" : "id")}
            aria-label={ui.nav.switchLang[lang]}
            className={`hover-surface inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-sm border border-border-subtle bg-bg-surface px-3 py-2 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary transition-colors duration-150 ${
              isEN ? "text-led-amber" : "text-text-primary"
            }`}
          >
            {isEN ? (
              <>
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">EN</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">ID</span>
              </>
            )}
          </button>
        </nav>
      </header>
      <CommandSearch />
    </>
  );
}
