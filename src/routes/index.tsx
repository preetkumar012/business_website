import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/agency/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Northstar Digital — From Ideas to Digital Reality" },
      { name: "description", content: "A complete digital growth partner for brand, design, websites, applications and business software." },
      { property: "og:title", content: "Northstar Digital — From Ideas to Digital Reality" },
      { property: "og:description", content: "Thoughtful digital experiences, from the first idea through design, development and growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
