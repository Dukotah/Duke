import type { MetadataRoute } from "next";
import { OFFICE_KINDS } from "@/content/compliance/open";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Copper Bay Tech",
    short_name: "Copper Bay Tech",
    description:
      `Written security plans and setup for small ${OFFICE_KINDS} offices in Sonoma and Marin.`,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#94501F",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/logos/logo-icon.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logos/logo-square.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
