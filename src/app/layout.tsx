import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";

import { CursorProvider } from "@/components/cursor/CursorProvider";
import { Header } from "@/components/layout/Header";
import { getNavItems, SITE_URL } from "@/lib/content";

import "./globals.css";

/**
 * Rethink Sans — the brand face, used across every level (§3.3).
 *
 * Served through next/font/google, which self-hosts the files at build time,
 * subsets them, and emits the preload links. No network request to Google at
 * runtime and no layout shift, so this beats hand-rolling @font-face.
 *
 * Variable axis 400–800 covers every weight the type spec calls for:
 * Regular 400 · SemiBold 600 · Bold 700.
 */
const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  variable: "--font-rethink-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

/**
 * Home's title and description live here as the defaults (Home sets none of
 * its own). Wording is from the content and SEO brief (2026-11-22): plain
 * words where search engines and link previews read, the jokes stay in the
 * headings. Updated 2026-12-30 to the motion positioning on Home's hero. Next copies each page's title and description into the Open
 * Graph and Twitter tags, so previews pick these up without a separate copy.
 */
export const metadata: Metadata = {
  title: {
    default: "Duminda Madushan · Motion designer for products, brands and broadcast",
    template: "%s · Duminda Madushan",
  },
  description:
    "2D and 3D animation, from the first storyboard to the final file. Director of Design at Precious Studio, Texas. 10+ years in, based in Sri Lanka.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Duminda Madushan",
  },
  // The share image is src/app/opengraph-image.png (1200×630), with its alt
  // text beside it. This makes X show it large, like WhatsApp and LinkedIn.
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const navItems = await getNavItems();

  return (
    <html lang="en" className={`${rethinkSans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {/*
          Skip link — must be the first focusable element (§11).
          Visually hidden until focused, then pinned top-left.
        */}
        <a
          href="#main"
          className="sr-only-focusable absolute top-(--spacing-4) left-(--spacing-4) z-(--z-lightbox) bg-ink px-(--spacing-4) py-(--spacing-3) text-(length:--text-body) text-paper"
        >
          Skip to content
        </a>

        {/*
          Single cursor instance for the whole app (§8.4.8), portalled to
          document.body. Never rendered per-page. Lenis joins here in the
          motion phase.
        */}
        <CursorProvider />

        <Header items={navItems} />
        {children}
      </body>
    </html>
  );
}
