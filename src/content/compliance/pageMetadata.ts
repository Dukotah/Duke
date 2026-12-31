import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";

/** The social image for general pages. /og-image.png is the one for security plans. */
export const GENERAL_IMAGE = "/og/general.png";

/** Title, description, canonical and social text for one page. Give the full title: no suffix is added. */
export function pageMetadata({ path, title, description, image = "/og-image.png" }: { path: string; title: string; description: string; image?: string }): Metadata {
  const url = `${SITE_URL}${path}`;
  const images = [{ url: image, width: 1200, height: 630, alt: "Copper Bay Tech" }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Copper Bay Tech", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** For a page people can open by its address but shouldn't find: no search listing, no menu, no sitemap. */
export function unlistedMetadata(page: Parameters<typeof pageMetadata>[0]): Metadata {
  return { ...pageMetadata(page), robots: { index: false, follow: true } };
}
