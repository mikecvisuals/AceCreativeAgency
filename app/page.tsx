import type { Metadata } from "next";
import Link from "next/link";
import Hero, { HeroFeedMobiel } from "@/components/home/Hero";
import Cases, { type CaseItem } from "@/components/home/Cases";
import ReelWall from "@/components/home/ReelWall";
import LongForm, { type LongFormVideo } from "@/components/home/LongForm";
import Reviews from "@/components/home/Reviews";
import Band from "@/components/site/Marquee";
import Lines from "@/components/site/Lines";
import { Pijl } from "@/components/site/icons";
import { projects } from "@/data/projects";
import { credits, reelSlides, reviews } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Ace Creative Agency — Video, edit & foto uit Roosendaal",
  },
  description:
    "Creatief bureau in Roosendaal voor videoproductie, video editing en fotografie. Actief voor merken, content creators en influencers door heel Nederland.",
  alternates: { canonical: "https://acecreativeagency.nl" },
  openGraph: {
    title: "Ace Creative Agency — Video, edit & foto uit Roosendaal",
    description:
      "Videoproductie, video editing en fotografie voor merken, creators en influencers door heel Nederland.",
    url: "https://acecreativeagency.nl",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ace Creative Agency, video, edit en foto uit Roosendaal" }],
  },
};

const aggregateRatingSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Ace Creative Agency",
  url: "https://acecreativeagency.nl",
  email: "mike@acecreativeagency.nl",
  image: "https://acecreativeagency.nl/logo.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Roosendaal",
    addressRegion: "Noord-Brabant",
    addressCountry: "NL",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 51.5302,
    longitude: 4.4632,
  },
  areaServed: "NL",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "5",
    bestRating: "5",
    worstRating: "1",
  },
  review: [
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      author: { "@type": "Person", name: "Sabrina de Bruijn" },
      reviewBody: "Mike heeft al meerdere shoots voor ons gedaan en we zijn elke keer super tevreden. Hij werkt nauwkeurig, denkt mee en luistert echt naar wat je wilt.",
    },
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      author: { "@type": "Person", name: "Dennis Elst" },
      reviewBody: "Hele mooie professionele foto's laten maken door Mike tijdens het trainen. De foto's zijn erg gedetailleerd. Ik ben zeer tevreden over het eind resultaat.",
    },
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      author: { "@type": "Person", name: "Ashley Timmers" },
      reviewBody: "Tijdje geleden een gezinsshoot gedaan bij Mike. Er hing een super relaxte sfeer en hij hielp ons ook heel goed met poses etc. De foto's waren uiteindelijk zo ontzettend mooi geworden.",
    },
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      author: { "@type": "Person", name: "Robbert Groot" },
      reviewBody: "Wij werken inmiddels al een aantal maanden samen met Mike, bij wie wij onze short-form video edits uit handen geven voor een aantal klanten. Als je iemand zoekt die snel kan schakelen, super flexibel en kwaliteitsgedreven is, dan ben je bij Mike zeker aan het juiste adres!",
    },
    {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      author: { "@type": "Person", name: "Fleur Hogenkamp" },
      reviewBody: "Sinds een paar maanden werk ik met ACE samen en ik ben er heel tevreden over! Snelle communicatie, denkt goed mee en levert alles op tijd aan. Erg fijn!",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wat doet Ace Creative Agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ace Creative Agency is een creatief bureau in Roosendaal gespecialiseerd in videoproductie, video editing, fotografie en social media management. We werken voor merken, content creators en influencers door heel Nederland.",
      },
    },
    {
      "@type": "Question",
      name: "In welke regio werkt Ace Creative Agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ons bureau is gevestigd in Roosendaal (Noord-Brabant), maar we werken door heel Nederland. We zijn actief in West-Brabant, maar ook landelijk inzetbaar voor video- en fotoproducties.",
      },
    },
    {
      "@type": "Question",
      name: "Welke diensten biedt Ace Creative Agency aan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wij bieden videoproductie, professionele video editing, fotografie (portret, sport, bedrijf) en social media management aan. Ook short-form video voor YouTube Shorts, TikTok en Instagram Reels en long-form YouTube-video's horen tot ons specialisme.",
      },
    },
    {
      "@type": "Question",
      name: "Hoe kan ik contact opnemen met Ace Creative Agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Je kunt contact opnemen via het contactformulier op onze website (acecreativeagency.nl/contact) of via e-mail op mike@acecreativeagency.nl. We reageren doorgaans binnen 24 uur.",
      },
    },
  ],
};


const uitgelicht: { id: string; video?: string; poster?: string }[] = [
  { id: "hanwe" },
  { id: "raoul" },
  { id: "vi-coaching", video: "/videos/vi-coaching/VICOACHING_SEPTEMBER_AD4_V2.mp4", poster: "/vi-coaching-ad4-thumbnail.jpg" },
  { id: "russo" },
  { id: "itv-studios", poster: "/itv-img-1.jpg" },
  { id: "portrait-series", poster: "/web/sdb-mik08824.jpg" },
];

const langeVideos: LongFormVideo[] = [
  { youtubeId: "E-sCQVOi4_g", titel: "VROUWEN zijn GESCHOKT door wat ze zien... #8", kanaal: "Hanwe", project: "hanwe" },
  { youtubeId: "x-H8C4LtNmI", titel: "Blind daten met relatietherapeut", kanaal: "Marco Spadaro", project: "marco-spadaro" },
  { youtubeId: "C03HgITyxGk", titel: "Snelle mealprep voor vetverlies, Yap&Prep afl. 1", kanaal: "Vet Fit met Fleur", project: "vetfitmetfleur" },
  { youtubeId: "TDQBdMxhlog", titel: "Back on track na de vakantie als gymgirl", kanaal: "Demi van Thuil", project: "demi-van-thuil" },
];

const diensten = [
  {
    titel: "Video editing",
    tekst: "Short-form voor TikTok, Reels en Shorts, en long-form YouTube-video's. Tempo, timing en een opening waardoor mensen blijven kijken. Ondertiteling en thumbnails horen erbij.",
    beeld: "/vetfitmetfleur-thumbnail.jpg",
  },
  {
    titel: "Videoproductie",
    tekst: "Van concept tot oplevering. Op locatie, in de studio of live, met de ervaring van producties voor BNNVARA en ITV Studios.",
    beeld: "/itv-img-1.jpg",
  },
  {
    titel: "Fotografie",
    tekst: "Events, sport, bedrijven en gezinnen. Ontspannen shoots zonder opgelegde poses, zodat de foto's echt voelen.",
    beeld: "/web/Gezin Shoot/MIK00421.jpeg",
  },
  {
    titel: "Social media",
    tekst: "Lange video's ombouwen tot korte content en die op het juiste moment online zetten, zodat je kanalen blijven lopen.",
    beeld: "/flevonautica/7651922264752934177.jpg",
  },
];

export default function Home() {
  const cases: CaseItem[] = uitgelicht.flatMap(({ id, video, poster }) => {
    const p = projects.find((x) => x.id === id);
    return p ? [{ ...p, video, poster }] : [];
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Hero />
      <HeroFeedMobiel />

      <Band woorden={["Short-form", "YouTube edits", "Thumbnails", "Videoproductie", "Fotografie", "Spotify Canvas", "Live registratie"]} />

      {/* Credits */}
      <section className="section-tight">
        <div className="kader credits">
          <p className="eyebrow" data-reveal>Gewerkt met en voor</p>
          <ul className="credits-namen" data-reveal style={{ "--d": 100 } as React.CSSProperties}>
            {credits.map((c) => (
              <li key={c.naam}>{c.id ? <Link href={`/portfolio/${c.id}`}>{c.naam}</Link> : c.naam}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Uitgelicht werk */}
      <section className="section rule">
        <div className="kader">
          <div className="koprij">
            <Lines className="h-lg" lines={["Werk waar we", <>trots op zijn<span className="dot">.</span></>]} />
            <div data-reveal style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14, maxWidth: 360 }}>
              <p className="muted">Van tv-producties voor BNNVARA en ITV tot shorts voor bekende creators.</p>
              <Link href="/portfolio" className="link-pijl accent">
                <span>Alle {projects.length} projecten</span>
                <Pijl size={14} />
              </Link>
            </div>
          </div>
          <Cases items={cases} />
        </div>
      </section>

      {/* Cijfers */}
      <section className="section-tight">
        <div className="kader">
          <div className="cijfers" data-reveal>
            <div className="cijfer"><b><span data-count="100">100</span><sup>+</sup></b><span>projecten opgeleverd</span></div>
            <div className="cijfer"><b><span data-count="5">5</span><sup>+</sup></b><span>jaar ervaring</span></div>
            <div className="cijfer"><b><span data-count="50">50</span><sup>+</sup></b><span>tevreden klanten</span></div>
            <div className="cijfer"><b><span data-count="24">24</span><sup>u</sup></b><span>reactietijd</span></div>
          </div>
        </div>
      </section>

      {/* Diensten */}
      <section className="section">
        <div className="kader">
          <div className="koprij">
            <Lines className="h-lg" lines={[<>Wat we doen<span className="dot">.</span></>]} />
            <p className="lead" data-reveal>
              Je kunt ons inhuren voor één onderdeel, of voor alles van idee tot publicatie.
            </p>
          </div>
          <div className="rijen">
            {diensten.map((d, i) => (
              <Link href="/contact" className="rij" key={d.titel} data-reveal style={{ "--d": i * 80 } as React.CSSProperties}>
                <span className="rij-nr">0{i + 1}</span>
                <h3 className="rij-titel display h-sm">{d.titel}</h3>
                <p className="rij-tekst">{d.tekst}</p>
                <span className="rij-pijl" aria-hidden="true"><Pijl /></span>
                <span className="rij-clip" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.beeld} alt="" loading="lazy" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reels */}
      <section className="section rule" style={{ overflow: "hidden" }}>
        <div className="kader">
          <div className="koprij">
            <div>
              <p className="eyebrow" data-reveal style={{ marginBottom: 20 }}>Short-form</p>
              <Lines className="h-lg" lines={["Gemaakt om niet", <>weg te swipen<span className="dot">.</span></>]} />
            </div>
            <p className="lead" data-reveal>
              Een greep uit de shorts, reels en ads die we monteerden. Klik om te kijken.
            </p>
          </div>
        </div>
        <div data-reveal style={{ "--d": 150 } as React.CSSProperties}>
          <ReelWall slides={reelSlides} />
        </div>
      </section>

      {/* Long-form */}
      <section className="section">
        <div className="kader">
          <div className="koprij">
            <div>
              <p className="eyebrow" data-reveal style={{ marginBottom: 20 }}>Long-form</p>
              <Lines className="h-lg" lines={["En video's die je", <>afkijkt<span className="dot">.</span></>]} />
            </div>
            <p className="lead" data-reveal>
              {"YouTube-video's voor creators. Een verhaal dat blijft lopen, een opbouw die kijkers vasthoudt tot het eind en een thumbnail die de klik oplevert."}
            </p>
          </div>
          <LongForm videos={langeVideos} />
        </div>
      </section>

      {/* Over */}
      <section className="section">
        <div className="kader over">
          <div className="over-foto" data-reveal="scale">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mike-bogers-team.jpg" alt="Mike Bogers, oprichter van Ace Creative Agency" loading="lazy" data-parallax="0.08" style={{ objectPosition: "center top" }} />
            <span className="over-sticker">
              <b>Mike Bogers</b>
              <span>Oprichter, editor &amp; content creator</span>
            </span>
          </div>
          <div className="over-tekst">
            <p className="eyebrow" data-reveal>Over Ace</p>
            <Lines className="h-md" lines={["Vernoemd naar", <>mijn zoontje<span className="dot">.</span></>]} />
            <p data-reveal>
              De naam Ace komt niet uit een merknaam-generator of brainstormsessie. Hij is vernoemd naar mijn zoontje.{" "}
              <strong>Als ik iets bouw, wil ik dat het zijn naam waardig is.</strong>
            </p>
            <p data-reveal>
              Ik begon in 2020, vlak na het Grafisch Lyceum in Rotterdam. Overdag leerde ik het vak bij BNNVARA en later ITV
              Studios, &apos;s avonds werkte ik voor mijn eigen klanten. Inmiddels doen we dat met een klein team voor merken
              en creators door heel Nederland.
            </p>
            <div data-reveal style={{ marginTop: 32 }}>
              <Link href="/about" className="btn btn-ghost">
                Lees het hele verhaal
                <span className="btn-pijl"><Pijl /></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reviews reviews={reviews} />

    </>
  );
}
