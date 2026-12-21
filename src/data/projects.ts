import type { Localized } from "@/lib/i18n";

export type Category = "web" | "mobile" | "ai-ml" | "ui-ux" | "systems";

export interface Project {
  slug: string;
  title: string;
  tagline: Localized;
  category: Category;
  featured?: boolean;
  year?: number;
  role: string;
  stack: string[];
  liveUrl?: string;
  repoUrl: string;
  summary: Localized;
  problem: Localized;
  solution: Localized;
  decisions: { id: string[]; en: string[] };
}

export const projects: Project[] = [
  {
    slug: "kainara",
    title: "KAINARA",
    tagline: {
      id: "Portal edukasi motif tapis Lampung dan panel administrasi konten.",
      en: "Lampung tapis motif education portal and content admin panel.",
    },
    category: "web",
    featured: true,
    role: "Website & Admin Panel",
    liveUrl: "https://kainara-web.vercel.app/",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Zod", "Recharts"],
    repoUrl: "https://github.com/FallinVanjava/KAINARA",
    summary: {
      id: "Website publik untuk pengenalan motif tapis Lampung, kuis matching interaktif, dan informasi fitur, bersama panel admin untuk mengelola motif, outfit, dan pengguna melalui Supabase. Aplikasi Flutter untuk scan motif dan skintone berada di repository terpisah dan belum diasumsikan terhubung ke website.",
      en: "Public website for introducing Lampung tapis motifs, interactive matching quiz, and feature overview, paired with an admin panel to manage motifs, outfits, and users via Supabase. The Flutter app for motif and skintone scanning lives in a separate repository and is not assumed connected to the web.",
    },
    problem: {
      id: "Peminat dan wisatawan membutuhkan cara mudah untuk mempelajari motif tapis Lampung, sementara admin butuh panel terpusat untuk mengelola konten dan akun pengguna.",
      en: "Enthusiasts and visitors needed an accessible way to learn Lampung tapis motifs, while admins needed a central panel to manage content and user accounts.",
    },
    solution: {
      id: "Membangun website Next.js dengan landing publik, kuis interaktif sisi klien, dan panel admin terintegrasi Supabase Auth, PostgreSQL, dan Row Level Security.",
      en: "Built a Next.js site with a public landing page, client-side interactive quiz, and an admin panel backed by Supabase Auth, PostgreSQL, and Row Level Security.",
    },
    decisions: {
      id: [
        "Pisahkan repository web dan Flutter mobile; tidak mengasumsikan integrasi mobile sudah terhubung hanya karena ada kontrak Supabase",
        "Gunakan Server Components untuk shell landing dan klien untuk interaktivitas kuis",
        "Terapkan pemeriksaan requireAdmin() dan RLS sebelum operasi admin atau penggunaan service role",
      ],
      en: [
        "Keep web and Flutter mobile in separate repositories; avoid assuming mobile integration exists just because a Supabase contract is present",
        "Use Server Components for the landing shell and client components for interactive quiz state",
        "Enforce requireAdmin() checks and RLS before admin mutations or service role usage",
      ],
    },
  },
  {
    slug: "dompetku",
    title: "DompetKu",
    tagline: {
      id: "Aplikasi catatan keuangan pribadi Android, offline-first dengan database lokal terenkripsi.",
      en: "Offline-first Android personal finance tracker with encrypted local storage.",
    },
    category: "mobile",
    role: "Android Offline-First App",
    liveUrl: "https://github.com/FallinVanjava/DompetKu/releases/download/v1.0.0/app-release.apk",
    stack: ["Flutter", "Dart", "Material 3", "Riverpod", "go_router", "Drift", "SQLite", "Android Keystore"],
    repoUrl: "https://github.com/FallinVanjava/DompetKu",
    summary: {
      id: "Aplikasi pencatatan keuangan pribadi untuk satu pengguna yang mencatat pemasukan, pengeluaran, target tabungan, dan anggaran bulanan. Data utama tersimpan di database lokal terenkripsi dengan backup otomatis terenkripsi ke Google Drive appDataFolder.",
      en: "Single-user personal finance app tracking income, expenses, savings goals, and monthly budgets. Primary data stays in an encrypted local database with encrypted auto-backup to Google Drive appDataFolder.",
    },
    problem: {
      id: "Pengguna ingin mencatat transaksi tanpa koneksi internet dan menjaga data keuangan tetap aman di perangkat, tanpa terhubung langsung ke rekening bank.",
      en: "Users want to record transactions offline and keep financial data secure on-device without linking bank accounts.",
    },
    solution: {
      id: "Membangun aplikasi Android Flutter yang offline-first, dengan database lokal Drift + SQLite terenkripsi, kunci melalui Android Keystore, dan kunci aplikasi PIN maupun biometrik.",
      en: "Built an offline-first Flutter Android app using encrypted Drift + SQLite storage, keys managed via Android Keystore, and PIN/biometric app lock.",
    },
    decisions: {
      id: [
        "Database transaksi utama selalu berada di perangkat lokal terenkripsi; Google Drive hanya untuk backup, bukan sinkronisasi dua arah",
        "Cadangan file dienkripsi di perangkat sebelum diunggah, dengan password pemulihan terpisah dari PIN aplikasi",
        "Satu dompet utama, mata uang IDR, tanpa fitur pembayaran atau transfer sungguhan",
      ],
      en: [
        "Primary transaction database always remains encrypted locally on device; Google Drive is backup-only, not two-way sync",
        "Backup files are encrypted on-device before upload using a recovery password separate from the app PIN",
        "Single primary wallet in IDR, with no real payment or transfer flows",
      ],
    },
  },
  {
    slug: "todoo",
    title: "Todoo",
    tagline: {
      id: "Aplikasi manajemen tugas dan target produktivitas Android & iOS dengan autentikasi Supabase dan dukungan bahasa Indonesia.",
      en: "Android & iOS task and goal productivity app with Supabase auth and bilingual support.",
    },
    category: "mobile",
    role: "Android & iOS App",
    liveUrl: "https://github.com/FallinVanjava/todoo.apk/releases/download/v1.0.0/Todoo.apk",
    stack: ["Flutter", "Dart", "Supabase", "SharedPreferences", "provider"],
    repoUrl: "https://github.com/FallinVanjava/todoo.apk",
    summary: {
      id: "Aplikasi manajemen tugas dan pelacakan target untuk Android & iOS dengan sistem login dan registrasi Supabase, opsi mode tamu offline, serta ganti bahasa Inggris dan Bahasa Indonesia yang disimpan secara lokal.",
      en: "Task management and goal-tracking app for Android & iOS featuring Supabase authentication, offline guest mode, and locally persisted English and Indonesian switching.",
    },
    problem: {
      id: "Pengguna butuh aplikasi tugas sederhana yang dapat digunakan langsung tanpa akun atau koneksi internet, dengan dukungan bahasa Indonesia dan sinkronisasi cloud opsional saat online.",
      en: "Users needed a lightweight task app usable right away without an account or internet connection, with Indonesian support and optional cloud sync when online.",
    },
    solution: {
      id: "Membangun aplikasi Flutter dengan Supabase Auth dan Database, SharedPreferences untuk preferensi bahasa, dan opsi Continue as Guest untuk mencoba aplikasi secara instan.",
      en: "Built a Flutter app combining Supabase Auth and Database, SharedPreferences for language persistence, and a Continue as Guest mode for instant onboarding.",
    },
    decisions: {
      id: [
        "Preferensi bahasa disimpan melalui SharedPreferences dan diterapkan ulang secara reaktif di seluruh UI",
        "Operasi CRUD tugas dan target tersinkronkan otomatis ke Supabase saat online",
        "Tabel profiles, tasks, dan goals dilindungi dengan Row Level Security per pengguna",
      ],
      en: [
        "Persist language preference via SharedPreferences and reapply reactively across the UI",
        "Sync task and goal CRUD operations automatically to Supabase when online",
        "Protect profiles, tasks, and goals tables with per-user Row Level Security",
      ],
    },
  },
  {
    slug: "idxsaham-indo",
    title: "Saham Indonesia Live",
    tagline: {
      id: "Pantau daftar saham IDX Indonesia dengan sinyal teknikal Beli/Jual dan auto-refresh.",
      en: "Monitor Indonesia IDX stocks with Buy/Sell technical signals and auto-refresh.",
    },
    category: "systems",
    role: "IDX Stock Tracker",
    stack: ["React", "TypeScript", "Vite", "Express", "Node.js"],
    liveUrl: "https://idxsaham-indo.vercel.app/",
    repoUrl: "https://github.com/FallinVanjava/idxsaham-indo",
    summary: {
      id: "Tracker saham Indonesia (IDX) yang menampilkan daftar saham naik, turun, dan stagnan, dilengkapi sinyal teknikal Beli/Jual, filter swing berbasis RSI, dan auto-refresh setiap 60 detik.",
      en: "Indonesia stock (IDX) tracker showing gainers, losers, and flat tickers with Buy/Sell technical signals, RSI-based swing filtering, and 60-second auto-refresh.",
    },
    problem: {
      id: "Pemantauan saham IDX membutuhkan data yang diperbarui secara berkala serta filter berbasis sinyal teknikal untuk membedakan peluang beli, jual, dan swing.",
      en: "Tracking IDX stocks requires periodic market updates and technical-signal filters to separate buy, sell, and swing setups.",
    },
    solution: {
      id: "Membangun frontend React + Vite dengan backend Express yang menyediakan data saham, filter gain/loss/flat dan sinyal teknikal, serta auto-refresh tiap 60 detik.",
      en: "Built a React + Vite frontend with an Express backend serving stock feeds, gain/loss/flat and signal filters, plus 60-second polling.",
    },
    decisions: {
      id: [
        "Nonaktifkan React Compiler untuk menjaga performa dev dan build",
        "Polling data saham setiap 60 detik dengan AbortController dan timeout 20 detik",
        "Filter swing berdasarkan RSI agar tidak terlalu overbought",
      ],
      en: [
        "Disable React Compiler to keep dev and build times predictable",
        "Poll stock data every 60 seconds with AbortController and a 20-second timeout",
        "Filter swing setups using RSI thresholds to avoid overbought entries",
      ],
    },
  },
  {
    slug: "pengingat-tugas",
    title: "Pengingat Tugas",
    tagline: {
      id: "Aplikasi pengingat tugas harian dengan Smart Alarm Engine, nada MP3 kustom, login biometrik, dan kalender interaktif.",
      en: "Daily task reminder app with Smart Alarm Engine, custom MP3 ringtones, biometric login, and interactive calendar.",
    },
    category: "mobile",
    role: "Android & iOS App",
    liveUrl: "https://pengingat-tugas-eight.vercel.app/pengingat-tugas.apk",
    stack: ["Flutter", "Dart", "Material 3", "local_auth", "crypto", "Hive", "flutter_local_notifications", "audioplayers", "table_calendar", "shared_preferences", "provider"],
    repoUrl: "https://github.com/FallinVanjava/pengingat-tugas.apk",
    summary: {
      id: "Aplikasi pengingat tugas harian untuk pelajar, mahasiswa, dan profesional. Dilengkapi Smart Alarm Engine dengan 8 lapisan fallback agar alarm tetap berbunyi saat perangkat terkunci atau tidur, nada dering MP3 kustom dari galeri, login biometrik (sidik jari / Face ID), enkripsi password SHA-256, dan kalender interaktif berbahasa Indonesia. Dirilis sebagai APK Android.",
      en: "Daily task reminder app for students and professionals. Smart Alarm Engine with an 8-layer fallback so alarms still ring when the device is locked or sleeping, custom MP3 ringtones from the gallery, biometric login (fingerprint / Face ID), SHA-256 password encryption, and an interactive Indonesian calendar. Released as an Android APK.",
    },
    problem: {
      id: "Pengguna sering melewati batas waktu tugas karena lupa deadline dan alarm pengingat mati akibat manajemen baterai agresif pada Android modern.",
      en: "Users often miss task deadlines because they forget due dates and reminder alarms are killed by aggressive battery management on modern Android devices.",
    },
    solution: {
      id: "Membangun aplikasi Flutter offline-first dengan Smart Alarm Engine (8-tingkat fallback, Full Screen Intent, Exact Alarm), nada MP3 kustom dengan live preview, login biometrik, dan enkripsi SHA-256.",
      en: "Built an offline-first Flutter app with Smart Alarm Engine (8-level fallback, Full Screen Intent, Exact Alarm), custom MP3 ringtones with live preview, biometric login, and SHA-256 encryption.",
    },
    decisions: {
      id: [
        "Smart Alarm Engine menggunakan 8 lapisan fallback untuk menjamin alarm berbunyi meskipun sistem Android membatasi aplikasi latar belakang",
        "Data disimpan lokal menggunakan Hive dan dienkripsi SHA-256 untuk keamanan password",
        "Login biometrik via local_auth untuk akses cepat dan aman",
      ],
      en: [
        "Smart Alarm Engine uses an 8-layer fallback to guarantee alarms ring even when Android restricts background apps",
        "Data stored locally using Hive with SHA-256 encryption for password security",
        "Biometric login via local_auth for fast and secure access",
      ],
    },
  },
];

// hanya kategori yang benar-benar punya proyek; tambahkan saat proyeknya masuk
export const CATEGORY_FILTERS = [
  { id: "all", label: { id: "Semua", en: "All" } },
  { id: "web", label: { id: "Web", en: "Web" } },
  { id: "mobile", label: { id: "Mobile", en: "Mobile" } },
  { id: "systems", label: { id: "Systems", en: "Systems" } },
] as const;

export const categories = CATEGORY_FILTERS.map(({ label }) => label);

export type CategoryFilter = (typeof CATEGORY_FILTERS)[number]["id"];

export const categoryLabel = getCategoryLabel;

export function getCategoryLabel(category: Category): string {
  const labels: Record<Category, string> = {
    web: "Web",
    mobile: "Mobile",
    "ai-ml": "AI/ML",
    "ui-ux": "UI/UX",
    systems: "Systems",
  };
  return labels[category];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
