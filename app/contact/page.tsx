import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact: video & foto in Roosendaal",
  description:
    "Neem contact op met Ace Creative Agency voor video editing, videoproductie of fotografie. Uit Roosendaal, actief in heel Nederland. Reactie binnen 24 uur.",
  alternates: { canonical: "https://acecreativeagency.nl/contact" },
  openGraph: {
    title: "Contact — Ace Creative Agency",
    description:
      "Neem contact op voor videoproductie, video editing of fotografie. Gebaseerd in Roosendaal, actief door heel Nederland.",
    url: "https://acecreativeagency.nl/contact",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ace Creative Agency, video, edit en foto uit Roosendaal" }],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
