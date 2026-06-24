import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/landing-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LAFIT — Vista sua evolução" },
      { name: "description", content: "Roupas fitness premium da LAFIT: performance, conforto e estilo para acompanhar cada etapa da sua jornada." },
      { property: "og:title", content: "LAFIT — Vista sua evolução" },
      { property: "og:description", content: "Performance, conforto e estilo para acompanhar cada etapa da sua jornada." },
    ],
  }),
  component: LandingPage,
});
