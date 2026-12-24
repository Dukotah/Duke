import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";

/** Title, description, canonical and social text for one page. Give the full title: no suffix is added. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const url = `${SITE_URL}${path}`;
  const images = [{ url: "/og-image.png", width: 1200, height: 630, alt: "Copper Bay Tech" }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Copper Bay Tech", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

/** For a page people can open by its address but shouldn't find: no search listing, no menu, no sitemap. */
export function unlistedMetadata(page: { path: string; title: string; description: string }): Metadata {
  return { ...pageMetadata(page), robots: { index: false, follow: true } };
}
