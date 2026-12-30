import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vision Solutions — Software Sob Encomenda",
    short_name: "Vision Solutions",
    description:
      "Engenharia de software sob encomenda, sistemas internos proprietários e integrações fiscais SEFAZ.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F4F1",
    theme_color: "#F4F4F1",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
