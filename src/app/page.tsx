"use client";

import { HeroSection } from "@/components/portfolio/HeroSection";
import { ProjectDirectory } from "@/components/portfolio/ProjectDirectory";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";
import { useLang, pick, ui } from "@/lib/i18n";

export default function Page() {
  const { lang } = useLang();

  return (
    <main className="relative">
      <HeroSection />
      <ProjectDirectory />

      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-b border-border-subtle bg-bg-canvas py-16 sm:py-20"
      >
        <div className="reveal mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
              {ui.about.eyebrow[lang]}
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-sans text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl"
            >
              {ui.about.heading[lang]}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary">
              {profile.bio[lang]}
            </p>
            <p className="mt-4 font-mono text-sm text-text-muted">
              {profile.location} · {profile.timezone}
            </p>
          </div>

          <div className="space-y-10 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {ui.about.stack[lang]}
              </h3>
              <div className="mt-4 border-y border-border-subtle border-l-2 border-border-strong pl-4">
                {profile.stackMatrix.map((group) => (
                  <div key={group.domain} className="py-4 border-b border-border-subtle last:border-b-0">
                    <p className="font-mono text-sm text-text-secondary">
                      {group.domain}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-sm text-text-secondary">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {ui.about.projects[lang]}
              </h3>
              <ul className="mt-4 border-y border-border-subtle border-l-2 border-border-strong pl-4">
                {profile.experience.map((item) => (
                  <li key={item.organization} className="py-4 border-b border-border-subtle last:border-b-0">
                    <p className="font-mono text-sm text-text-secondary">
                      {item.organization}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {pick(lang, item.summary)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-bg-surface py-16 sm:py-20"
      >
        <div className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
            {ui.contact.eyebrow[lang]}
          </p>
          <h2
            id="contact-heading"
            className="mt-4 font-sans text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl"
          >
            {ui.contact.heading[lang]}
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="hover-lift inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border-subtle bg-bg-canvas px-5 py-2.5 font-sans text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                {profile.email}
              </a>
            )}
            {profile.links.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-lift inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border-subtle bg-bg-canvas px-5 py-2.5 font-sans text-sm font-medium text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                GitHub
              </a>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
