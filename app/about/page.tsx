import type { Metadata } from "next";
import Link from "next/link";
import Lines from "@/components/site/Lines";
import Band from "@/components/site/Marquee";
import { Pijl } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Over Mike Bogers, video editor",
  description:
    "Mike Bogers is oprichter van Ace Creative Agency in Roosendaal. Video editor en content creator met ervaring bij BNNVARA en ITV Studios.",
  alternates: { canonical: "https://acecreativeagency.nl/about" },
  openGraph: {
    title: "Over Mike Bogers, video editor uit Roosendaal | Ace Creative Agency",
    description:
      "Mike Bogers — oprichter van Ace Creative Agency in Roosendaal. Video editor en content creator met ervaring bij BNNVARA en ITV Studios.",
    url: "https://acecreativeagency.nl/about",
    images: [{ url: "/hero/mike-bogers.jpg", alt: "Mike Bogers aan het werk tijdens een tv-productie" }],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mike Bogers",
  jobTitle: "Editor & Content Creator",
  worksFor: { "@type": "Organization", name: "Ace Creative Agency" },
  url: "https://acecreativeagency.nl/about",
  image: "https://acecreativeagency.nl/mike-bogers.jpg",
  alumniOf: { "@type": "EducationalOrganization", name: "Grafisch Lyceum Rotterdam" },
  description:
    "Video editor en content creator gespecialiseerd in short form video, fotografie en social media content. Eerder werkzaam bij BNNVARA en ITV Studios.",
};

const aanpak = [
  {
    titel: "Eerst een gesprek",
    tekst: "Wat wil je vertellen, aan wie, en waarom nu? Elk project begint met die vragen, niet met de camera.",
  },
  {
    titel: "Een concept dat bij jou past",
    tekst: "Vanuit die antwoorden bouwen we een idee dat past bij jouw merk of kanaal, niet bij een sjabloon.",
  },
  {
    titel: "Maken en monteren",
    tekst: "Filmen, fotograferen, monteren. Wat het project nodig heeft, met oog voor tempo en de eerste seconden.",
  },
  {
    titel: "Betrokken tot de oplevering",
    tekst: "Geen losse freelancer die verdwijnt na de opnamedag, maar iemand die het hele traject bewaakt.",
  },
];

const team = [
  { src: "/mike-bogers-team.jpg", naam: "Mike Bogers", rol: "Eigenaar, editor & content creator", pos: "center top" },
  { src: "/denise-wuijster-thumbnail.jpg", naam: "Denise Wuijster", rol: "Editor", pos: "center" },
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <section className="pagina-kop">
        <div className="kader">
          <p className="eyebrow" data-reveal>Over Ace</p>
          <Lines as="h1" className="h-xl" lines={["Ik ben Mike.", <>Dit is Ace<span className="dot">.</span></>]} />
          <p className="lead" data-reveal style={{ marginTop: 32, "--d": 250 } as React.CSSProperties}>
            Ace Creative Agency is een creatief bureau in Roosendaal. We maken video en foto voor merken, content creators
            en influencers door heel Nederland.
          </p>
        </div>
      </section>

      <div className="kader">
        <div className="project-hero" data-reveal="scale" style={{ aspectRatio: "21 / 9" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero/mike-bogers.jpg"
            alt="Mike Bogers aan het werk tijdens een tv-productie voor ITV Studios"
            data-parallax="0.05"
            style={{ objectPosition: "center 22%", transform: "translate3d(0, var(--p, 0px), 0) scale(1.08)" }}
          />
        </div>
      </div>

      {/* Verhaal */}
      <section className="section">
        <div className="kader verhaal">
          <div className="verhaal-kop">
            <p className="eyebrow" data-reveal style={{ marginBottom: 20 }}>Het ontstaan</p>
            <Lines className="h-md" lines={["Geen", <>masterplan<span className="dot">.</span></>]} />
          </div>
          <div className="verhaal-tekst">
            <p data-reveal>
              Ace Creative Agency startte ik in 2020, vlak na mijn afstuderen aan het Grafisch Lyceum in Rotterdam. Er was
              geen masterplan. Ik nam freelance klussen aan naast een vaste baan en keek gewoon waar het heen ging. Een paar
              jaar later sta ik er nog steeds, en inmiddels met veel meer overtuiging dan in het begin.
            </p>
            <p data-reveal>
              Die vaste baan was bij BNNVARA, en later bij ITV Studios. Dat liep gewoon naast elkaar: overdag het vak leren
              binnen de televisiewereld, ernaast &apos;s avonds en in het weekend aan mijn eigen klanten werken. Wat ik bij de
              een oppikte, gebruikte ik meteen bij de ander.
            </p>
            <blockquote data-reveal>
              <span className="display h-sm" style={{ display: "block", color: "var(--fg)", lineHeight: 1.08 }}>
                De naam Ace komt niet uit een merknaam-generator. Hij is vernoemd naar mijn zoontje.
              </span>
            </blockquote>
            <p data-reveal>
              Als ik iets bouw, wil ik dat het zijn naam waardig is. Die eerste freelance klusjes zijn intussen uitgegroeid tot
              een bureau dat merken, content creators en influencers door heel Nederland helpt met hun verhaal.
            </p>
          </div>
        </div>
      </section>

      <Band woorden={["BNNVARA", "ITV Studios", "NPO Radio 2", "3FM", "Love Island", "Married at First Sight", "Prince Charming"]} terug duur={56} />

      {/* Aanpak */}
      <section className="section">
        <div className="kader">
          <div className="koprij">
            <Lines className="h-lg" lines={[<>Zo werken we<span className="dot">.</span></>]} />
            <p className="lead" data-reveal>
              Van pre-productie tot de eindoplevering blijven we betrokken.
            </p>
          </div>
          <div className="rijen">
            {aanpak.map((a, i) => (
              <div className="rij" key={a.titel} data-reveal style={{ "--d": i * 80 } as React.CSSProperties}>
                <span className="rij-nr">0{i + 1}</span>
                <h3 className="rij-titel display h-sm">{a.titel}</h3>
                <p className="rij-tekst">{a.tekst}</p>
                <span />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cijfers */}
      <section className="section-tight">
        <div className="kader">
          <div className="cijfers" data-reveal>
            <div className="cijfer"><b><span data-count="100">100</span><sup>+</sup></b><span>projecten</span></div>
            <div className="cijfer"><b><span data-count="5">5</span><sup>+</sup></b><span>jaar ervaring</span></div>
            <div className="cijfer"><b><span data-count="50">50</span><sup>+</sup></b><span>tevreden klanten</span></div>
            <div className="cijfer"><b>2020</b><span>opgericht</span></div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="kader">
          <div className="koprij">
            <Lines className="h-lg" lines={["Het team", <>achter Ace<span className="dot">.</span></>]} />
            <Link href="/portfolio" className="link-pijl accent" data-reveal>
              <span>Bekijk ons werk</span>
              <Pijl size={14} />
            </Link>
          </div>
          <div className="team">
            {team.map((t, i) => (
              <figure className="team-kaart" key={t.naam} data-reveal style={{ "--d": i * 150 } as React.CSSProperties}>
                <div className="team-foto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt={`${t.naam} — ${t.rol}`} loading="lazy" style={{ objectPosition: t.pos }} />
                </div>
                <figcaption>
                  <b>{t.naam}</b>
                  <span>{t.rol}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
