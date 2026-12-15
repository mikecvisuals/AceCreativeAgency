import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio: video, edits & fotografie",
  description:
    "Edits, videoproducties en fotoshoots voor creators, merken en tv, zoals Hanwe, Raoul (Bankzitters), VI Coaching en ITV Studios. Bekijk ons werk.",
  alternates: { canonical: "https://acecreativeagency.nl/portfolio" },
  openGraph: {
    title: "Portfolio — Ace Creative Agency",
    description:
      "Videoproductie, fotografie en creatieve concepten voor merken en content creators. Bekijk ons werk.",
    url: "https://acecreativeagency.nl/portfolio",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ace Creative Agency, video, edit en foto uit Roosendaal" }],
  },
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
