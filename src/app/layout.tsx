import type { Metadata } from "next";
import { Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/layout/Navbar";

const sans = Space_Grotesk({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fadhilnoufal.my.id"),
  title: "Fadhil Noufal Isdy | Software Developer",
  description:
    "Portofolio Fadhil Noufal Isdy, software developer dari Bandar Lampung. Lihat proyek web, aplikasi mobile, dan sistem yang saya bangun.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Fadhil Noufal Isdy | Software Developer",
    description:
      "Portofolio proyek web, aplikasi mobile, dan sistem oleh Fadhil Noufal Isdy.",
    url: "https://fadhilnoufal.my.id",
    siteName: "Fadhil Noufal Isdy",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-canvas text-text-primary font-sans selection:bg-led-green selection:text-bg-canvas">
        <MotionProvider>
          <LanguageProvider>
            <Navbar />
            {children}
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
