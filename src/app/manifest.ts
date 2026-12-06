import type { MetadataRoute } from "next";
import { brandColors } from "@/components/brand/geometry";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    start_url: "/",
    display: "browser",
    background_color: brandColors.plaster,
    theme_color: brandColors.dusk,
    icons: [
      { src: "/assets/images/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/images/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/assets/images/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
