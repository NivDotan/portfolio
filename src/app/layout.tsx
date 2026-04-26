import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Niv Dotan — Backend & Data Engineer",
  description:
    "I build autonomous data systems — from 3M-record ETL pipelines to vision-guided robotic arms. Backend & Data Engineer based in Israel.",
  openGraph: {
    title: "Niv Dotan — Backend & Data Engineer",
    description:
      "Backend & Data Engineer building production data systems and autonomous robotics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col" style={{ background: "var(--bg)", color: "var(--text)" }}>
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="border-t py-8 px-6 text-center" style={{ borderColor: "var(--border)", color: "var(--text-muted)", fontFamily: "var(--font-geist-mono)" }}>
          <p className="text-sm">
            Built by Niv Dotan · {new Date().getFullYear()}
          </p>
        </footer>
      </body>
    </html>
  );
}
