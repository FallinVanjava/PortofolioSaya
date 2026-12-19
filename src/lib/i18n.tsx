"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "id" | "en";
export type Localized = { id: string; en: string };

type LangContextValue = { lang: Lang; setLang: (lang: Lang) => void };

const LangContext = createContext<LangContextValue>({
  lang: "id",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    if (saved === "id" || saved === "en") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate saved preference once after mount
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("lang", next);
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function pick(lang: Lang, value: Localized): string {
  return value[lang];
}

export const ui = {
  nav: {
    projects: { id: "01 / Proyek", en: "01 / Projects" },
    about: { id: "02 / Tentang", en: "02 / About" },
    contact: { id: "03 / Kontak", en: "03 / Contact" },
    openSearch: { id: "Buka pencarian cepat", en: "Open quick search" },
    search: { id: "Cari", en: "Search" },
    primary: { id: "Navigasi utama", en: "Primary navigation" },
    switchLang: { id: "Ganti bahasa ke English", en: "Switch language to Bahasa Indonesia" },
  },
  hero: {
    intro: { id: "Pengenalan", en: "Introduction" },
    inspect: { id: "Lihat Direktori Proyek", en: "Browse Project Directory" },
    quickSearch: { id: "Pencarian Cepat", en: "Quick Search" },
    slots: { id: "Slot Proyek Aktif", en: "Active Project Slots" },
    slotsHint: { id: "Pilih slot untuk membuka studi kasus", en: "Select a slot to open its case study" },
    activeProjects: { id: "proyek aktif", en: "active projects" },
  },
  projects: {
    heading: { id: "Direktori Proyek", en: "Project Directory" },
    hint: {
      id: "Saring berdasarkan kategori atau pilih kartu untuk melihat ringkasan arsitektur dan tautan langsung.",
      en: "Filter by discipline or select any card for architecture notes and direct links.",
    },
    filterLabel: { id: "Saring proyek berdasarkan kategori", en: "Filter projects by category" },
    empty: { id: "Belum ada proyek untuk kategori ini.", en: "No projects in this category yet." },
    showAll: { id: "Tampilkan Semua Proyek", en: "Show All Projects" },
    slot: { id: "Slot proyek", en: "Project slot" },
    liveDemo: { id: "Demo Langsung", en: "Live Demo" },
    github: { id: "GitHub", en: "GitHub" },
  },
  drawer: {
    close: { id: "Tutup pratinjau proyek", en: "Close project preview" },
    problem: { id: "Masalah", en: "Problem" },
    solution: { id: "Solusi", en: "Solution" },
    decisions: { id: "Keputusan Teknis Utama", en: "Key Technical Decisions" },
    readCase: { id: "Baca Studi Kasus", en: "Read Case Study" },
  },
  search: {
    dialog: { id: "Cari proyek dan navigasi", en: "Search projects and navigation" },
    placeholder: {
      id: "Cari proyek berdasarkan judul, kategori, atau stack...",
      en: "Search projects by title, category, or stack...",
    },
    label: { id: "Cari proyek", en: "Search projects" },
    close: { id: "Tutup pencarian", en: "Close search" },
    projects: { id: "Proyek", en: "Projects" },
    noResults: { id: "Tidak ada proyek yang cocok untuk", en: "No matching projects for" },
    noResultsHint: {
      id: "Coba nama proyek, kategori, atau teknologi lain.",
      en: "Try a project name, category, or technology.",
    },
    quickJump: { id: "Akses Cepat", en: "Quick Jump" },
    directory: { id: "Direktori Proyek", en: "Projects Directory" },
    about: { id: "Tentang & Kemampuan", en: "About & Capabilities" },
    contact: { id: "Kontak", en: "Contact" },
    githubProfile: { id: "Profil GitHub", en: "GitHub Profile" },
    resume: { id: "Minta CV (Email)", en: "Request Resume (Email)" },
  },
  about: {
    eyebrow: { id: "Catatan Ringkas", en: "At a Glance" },
    heading: { id: "Tentang & Kemampuan", en: "About & Capabilities" },
    stack: { id: "Fokus Teknologi", en: "Technical Focus" },
    projects: { id: "Daftar Proyek", en: "Project List" },
  },
  contact: {
    eyebrow: { id: "Kontak", en: "Contact" },
    heading: { id: "Hubungi Saya", en: "Get in Touch" },
  },
  caseStudy: {
    back: { id: "Kembali ke Proyek", en: "Back to Projects" },
    overview: { id: "Ringkasan", en: "Overview" },
    problem: { id: "Masalah", en: "Problem" },
    solution: { id: "Solusi", en: "Solution" },
    decisions: { id: "Keputusan Teknis Utama", en: "Key Technical Decisions" },
    source: { id: "Kode Sumber", en: "Source Code" },
    notFound: { id: "Proyek Tidak Ditemukan", en: "Project Not Found" },
  },
  footer: {
    nav: { id: "Navigasi footer", en: "Footer navigation" },
    projects: { id: "Proyek", en: "Projects" },
    about: { id: "Tentang", en: "About" },
  },
} as const;
