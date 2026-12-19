"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { getCategoryLabel, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { FAST_TRANSITION } from "@/lib/motion";
import { pick, useLang, ui } from "@/lib/i18n";

const QUICK_LINKS = [
  { label: ui.search.directory, href: "/#projects", external: false },
  { label: ui.search.about, href: "/#about", external: false },
  { label: ui.search.contact, href: "/#contact", external: false },
  ...(profile.links.github
    ? [{ label: ui.search.githubProfile, href: profile.links.github, external: true }]
    : []),
  ...(profile.email
    ? [
        {
          label: ui.search.resume,
          href: `mailto:${profile.email}?subject=Resume%20Request`,
          external: false,
        },
      ]
    : []),
];

export function CommandSearch() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openModal = () => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  };

  const restoreFocus = () => {
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  };

  const closeModal = () => {
    setOpen(false);
    setQuery("");
    restoreFocus();
  };

  // Keep Tab / Shift+Tab inside the dialog while it is open.
  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const dialog = event.currentTarget;
    const focusables = dialog.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (!dialog.contains(active)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            previousFocusRef.current = document.activeElement as HTMLElement | null;
            return true;
          }
          setQuery("");
          restoreFocus();
          return false;
        });
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
        setQuery("");
        restoreFocus();
      }
    };

    const handleOpenEvent = () => openModal();

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("portfolio:open-search", handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("portfolio:open-search", handleOpenEvent);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const filteredProjects = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return projects;
    return projects.filter((project) => {
      const category = getCategoryLabel(project.category).toLowerCase();
      return (
        project.title.toLowerCase().includes(term) ||
        category.includes(term) ||
        project.summary.id.toLowerCase().includes(term) ||
        project.summary.en.toLowerCase().includes(term) ||
        project.tagline.id.toLowerCase().includes(term) ||
        project.tagline.en.toLowerCase().includes(term) ||
        project.stack.some((tech) => tech.toLowerCase().includes(term))
      );
    });
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={FAST_TRANSITION}
            onClick={closeModal}
            className="fixed inset-0 bg-text-primary/35"
            aria-hidden="true"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={ui.search.dialog[lang]}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={FAST_TRANSITION}
            onKeyDown={handleDialogKeyDown}
            className="relative z-10 flex max-h-[75svh] w-full max-w-xl flex-col overflow-hidden border border-border-subtle bg-bg-canvas shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={ui.search.placeholder[lang]}
                aria-label={ui.search.label[lang]}
                className="min-h-[44px] w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={closeModal}
                aria-label={ui.search.close[lang]}
                className="hover-surface inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border-subtle bg-bg-surface text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-3 sm:p-4">
              <div>
                <p className="px-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                  {ui.search.projects[lang]} ({filteredProjects.length})
                </p>
                {filteredProjects.length === 0 ? (
                  <p className="px-2 py-4 text-sm text-text-muted">
                    {ui.search.noResults[lang]} &ldquo;{query}&rdquo;. {ui.search.noResultsHint[lang]}
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1">
                    {filteredProjects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          onClick={closeModal}
                          className="hover-surface flex min-h-[44px] items-center justify-between gap-3 border border-transparent px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                        >
                          <div>
                            <p className="text-sm font-medium text-text-primary">
                              {project.title}
                            </p>
                            <p className="text-xs text-text-secondary">
                              {pick(lang, project.tagline)}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-xs uppercase text-text-muted">
                            {getCategoryLabel(project.category)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-4 border-t border-border-subtle pt-4">
                <p className="px-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                  {ui.search.quickJump[lang]}
                </p>
                <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {QUICK_LINKS.map((item) => (
                    <li key={item.href}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeModal}
                          className="hover-surface flex min-h-[44px] items-center justify-between border border-transparent px-3 py-2 text-sm text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                        >
                          <span>{pick(lang, item.label)}</span>
                          <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={closeModal}
                          className="hover-surface flex min-h-[44px] items-center border border-transparent px-3 py-2 text-sm text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                        >
                          {pick(lang, item.label)}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
