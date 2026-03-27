import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MihecAI - Interaktivni tutor",
    short_name: "MihecAI",
    description:
      "Prijazen AI pomočnik za učenje za učence od 1. do 9. razreda osnovne šole.",
    start_url: "/",
    display: "standalone",
    background_color: "#e0e7ff",
    theme_color: "#6366f1",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
