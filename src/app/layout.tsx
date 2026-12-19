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
  title: "Fadhil Noufal Isdy · Portofolio",
  description:
    "Portofolio bilingual Fadhil Noufal Isdy. Proyek perangkat lunak: KAINARA, DompetKu, Todoo, dan Saham Indonesia Live.",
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
