import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Copper Bay Tech",
    short_name: "Copper Bay Tech",
    description:
      "Local tech help for small businesses in Sonoma and Marin.",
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
        sizes: "250x250",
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
