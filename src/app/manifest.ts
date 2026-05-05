import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rapyder GenAI Solutions",
    short_name: "Rapyder GenAI",
    description:
      "Production-ready Generative AI services in India, built on secure AWS cloud architecture.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    categories: ["business", "productivity", "technology"],
  };
}
