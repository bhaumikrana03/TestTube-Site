import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TestTube",
    short_name: "TestTube",
    description: "Bilingual mock tests for Indian government exams",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0C",
    theme_color: "#0A0A0C",
    icons: [
      {
        src: "/logo-dark.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}