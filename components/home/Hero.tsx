"use client";

import TestKnop from "@/components/site/TestKnop";
import Link from "next/link";
import { useRef } from "react";
import Lines from "@/components/site/Lines";
import { Pijl, Play } from "@/components/site/icons";

type FeedItem = { href: string; label: string; soort: string; img: string; video?: string; pos?: string };

const kolomA: FeedItem[] = [
  { href: "/portfolio/vi-coaching", label: "VI Coaching", soort: "Ad", img: "/vi-coaching-ad1-thumbnail.jpg", video: "/videos/vi-coaching/VICOACHING_SEPTEMBER_AD1_V2.mp4" },
  { href: "/portfolio/portrait-series", label: "SDB Coaching", soort: "Foto", img: "/web/sdb-mik08213.jpg" },
  { href: "/portfolio/social-next-agency", label: "FlevoNautica", soort: "TikTok", img: "/flevonautica/7647505162797452576.jpg" },
  { href: "/portfolio/russo", label: "Russo", soort: "Reels", img: "/web/russo-thumbnail.jpg" },
  { href: "/portfolio/vi-coaching", label: "VI Coaching", soort: "Ad", img: "/vi-coaching-ad3-thumbnail.jpg", video: "/videos/vi-coaching/VICOACHING_SEPTEMBER_AD3_V2.mp4" },
  { href: "/portfolio/product-shoot", label: "Gezin", soort: "Foto", img: "/web/Gezin Shoot/MIK07997.jpg" },
];

const kolomB: FeedItem[] = [
  { href: "/portfolio/raoul", label: "Raoul", soort: "Shorts", img: "/raoul-thumbnail.jpg" },
  { href: "/portfolio/social-next-agency", label: "FlevoNautica", soort: "TikTok", img: "/flevonautica/7650073900973378848.jpg" },
  { href: "/portfolio/vi-coaching", label: "VI Coaching", soort: "Ad", img: "/vi-coaching-ad2-thumbnail.jpg", video: "/videos/vi-coaching/VICOACHING_SEPTEMBER_AD2_V2.mp4" },
  { href: "/portfolio/itv-studios", label: "ITV Studios", soort: "Productie", img: "/web/itv-img-3.jpg" },
  { href: "/portfolio/portrait-series", label: "SDB Coaching", soort: "Event", img: "/web/sdb-mik08777.jpg" },
  { href: "/portfolio/social-next-agency", label: "FlevoNautica", soort: "TikTok", img: "/flevonautica/7653035915811523872.jpg" },
];

function FeedKaart({ item, lazy = true }: { item: FeedItem; lazy?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const kaart = useRef<HTMLAnchorElement>(null);

  const speel = () => {
    const v = video.current;
    if (!v) return;
    if (!v.src) v.src = item.video!;
    v.play().then(() => kaart.current?.classList.add("speelt")).catch(() => {});
  };
  const stop = () => {
    video.current?.pause();
    kaart.current?.classList.remove("speelt");
  };

  return (
    <Link
      ref={kaart}
      href={item.href}
      className="reel"
      onMouseEnter={item.video ? speel : undefined}
      onMouseLeave={item.video ? stop : undefined}
      tabIndex={-1}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.img} alt={`${item.label} — ${item.soort}`} loading={lazy ? "lazy" : "eager"} style={{ objectPosition: item.pos }} />
      {item.video && <video ref={video} muted loop playsInline preload="none" />}
      {item.video && (
        <span className="reel-play" aria-hidden="true"><Play /></span>
      )}
      <span className="reel-cap">
        {item.label} <em>{item.soort}</em>
      </span>
    </Link>
  );
}

export default function Hero() {
  const gloed = useRef<HTMLDivElement>(null);

  const volg = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    gloed.current?.style.setProperty("--gx", `${e.clientX - r.left}px`);
    gloed.current?.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };

  return (
    <section className="hero" onPointerMove={volg}>
      <div className="hero-gloed" ref={gloed} aria-hidden="true" />
      <div className="kader" style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="hero-grid">
          <div className="hero-tekst">
            <p className="eyebrow" data-reveal style={{ "--d": 100 } as React.CSSProperties}>
              Video, edit &amp; foto · Roosendaal
            </p>
            <Lines
              as="h1"
              className="h-xl"
              delay={150}
              lines={["Content die", "niemand", <>wegscrolt<span className="dot">.</span></>]}
            />
            <p className="lead" data-reveal style={{ "--d": 450 } as React.CSSProperties}>
              We monteren, filmen en fotograferen voor merken, creators en tv. Van short-form voor
              TikTok en Reels tot YouTube-video&apos;s en live registraties.
            </p>
            <div className="hero-acties" data-reveal style={{ "--d": 560 } as React.CSSProperties}>
              <Link href="/portfolio" className="btn btn-primary">
                Bekijk ons werk
                <span className="btn-pijl"><Pijl /></span>
              </Link>
              <TestKnop label="Of doe eerst de social test" />
            </div>
          </div>

          <div className="feed" aria-hidden="true" data-reveal="fade" style={{ "--d": 300 } as React.CSSProperties}>
            <div className="feed-kolom">
              {[...kolomA, ...kolomA].map((item, i) => (
                <FeedKaart key={i} item={item} lazy={i > 2} />
              ))}
            </div>
            <div className="feed-kolom b">
              {[...kolomB, ...kolomB].map((item, i) => (
                <FeedKaart key={i} item={item} lazy={i > 2} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <i /> Scroll
      </div>
    </section>
  );
}

/** Op mobiel: de feed als horizontale band onder de hero-tekst. */
export function HeroFeedMobiel() {
  const items = [...kolomA, ...kolomB];
  return (
    <div className="marquee feed-mobiel" aria-hidden="true">
      {[0, 1].map((k) => (
        <div className="marquee-baan" key={k}>
          {items.map((item, i) => (
            <Link key={i} href={item.href} className="reel" tabIndex={-1}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.img} alt="" loading="lazy" />
              <span className="reel-cap">{item.label}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
