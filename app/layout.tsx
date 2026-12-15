import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Motion from "@/components/site/Motion";
import Intro from "@/components/site/Intro";
import SocialTest from "@/components/site/SocialTest";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "wdth"],
});

// Draait vóór de eerste paint: markeert JS, en bepaalt of de intro getoond wordt
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');var seen=true;try{seen=!!sessionStorage.getItem('ace-intro')}catch(e){}if(location.pathname!=='/'||seen||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-seen')}else{d.classList.add('intro-on')}})();`;

const baseUrl = "https://acecreativeagency.nl";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Ace Creative Agency — Video, edit & foto uit Roosendaal",
    template: "%s | Ace Creative Agency",
  },
  description:
    "Creatief bureau in Roosendaal voor video editing, videoproductie en fotografie. Voor merken, content creators en influencers door heel Nederland.",
  keywords: [
    "videoproductie",
    "video editing",
    "fotografie",
    "content creator",
    "social media management",
    "Roosendaal",
    "Noord-Brabant",
    "West-Brabant",
    "Nederland",
    "short form video",
    "YouTube",
    "Instagram",
    "videoproductie Roosendaal",
    "fotograaf Roosendaal",
    "video editor Noord-Brabant",
    "creatief bureau Roosendaal",
  ],
  authors: [{ name: "Mike Bogers", url: baseUrl }],
  creator: "Mike Bogers",
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: baseUrl,
    siteName: "Ace Creative Agency",
    title: "Ace Creative Agency — Video, edit & foto uit Roosendaal",
    description:
      "Creatief bureau voor videoproductie, video editing en fotografie. Wij werken voor merken, content creators en influencers door heel Nederland.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ace Creative Agency, video, edit en foto uit Roosendaal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ace Creative Agency — Video, edit & foto uit Roosendaal",
    description:
      "Creatief bureau voor videoproductie, video editing en fotografie.",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ace Creative Agency",
  url: baseUrl,
  email: "mike@acecreativeagency.nl",
  logo: `${baseUrl}/logo.png`,
  image: `${baseUrl}/logo.png`,
  founder: { "@type": "Person", name: "Mike Bogers" },
  description:
    "Creatief bureau gespecialiseerd in videoproductie, video editing en fotografie.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Roosendaal",
    addressRegion: "Noord-Brabant",
    addressCountry: "NL",
  },
  areaServed: "NL",
  serviceType: [
    "Videoproductie",
    "Video editing",
    "Fotografie",
    "Social media management",
  ],
  sameAs: ["https://www.instagram.com/Ace.Creative.Agency"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Intro />
        <Navbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
        <Motion />
        <SocialTest />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
