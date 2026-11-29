import type { Metadata } from "next";

/**
 * The address the site is served from, used for canonical links and social
 * previews. It defaults to the live GitHub Pages address; when the site moves
 * to its own domain, set NEXT_PUBLIC_SITE_URL (e.g. https://thandora.agency)
 * at build time and every canonical follows.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://webdeveloper-maker.github.io/thandoraagency-website"
).replace(/\/+$/, "");

/** Absolute URL of a page path ("/services/" → SITE_URL + "/services/"). */
export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Keywords shared by every page. */
export const baseKeywords = [
  "Thandora",
  "digital marketing agency",
  "digital marketing agency in Chennai",
  "branding agency Chennai",
  "brand building agency",
  "creative agency Tamil Nadu",
  "SEO services",
  "social media marketing",
  "website design and development",
  "Google Ads",
  "PPC marketing",
];

/**
 * Per-page metadata: title, description, keywords, canonical link, robots
 * "index, follow" and matching Open Graph / Twitter previews.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title?: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title ? `${title} · Thandora` : "Thandora — Make Your Brand heard, Make Your Business Grow.";
  return {
    ...(title ? { title } : {}),
    description,
    keywords: [...keywords, ...baseKeywords],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", siteName: "Thandora", url, title: fullTitle, description },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
