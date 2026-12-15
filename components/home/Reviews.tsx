"use client";

import { useEffect, useRef, useState } from "react";
import type { Review } from "@/lib/site";
import Lines from "@/components/site/Lines";
import { Pijl, Ster } from "@/components/site/icons";

export default function Reviews({ reviews }: { reviews: Review[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [kan, setKan] = useState({ terug: false, verder: true });

  const check = () => {
    const r = rail.current;
    if (!r) return;
    setKan({ terug: r.scrollLeft > 8, verder: r.scrollLeft + r.clientWidth < r.scrollWidth - 8 });
  };

  useEffect(() => {
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const schuif = (richting: 1 | -1) => {
    const r = rail.current;
    if (!r) return;
    const kaart = r.querySelector<HTMLElement>(".rv-kaart");
    r.scrollBy({ left: richting * ((kaart?.offsetWidth ?? 400) + 16), behavior: "smooth" });
  };

  return (
    <section className="section">
      <div className="kader">
        <div className="koprij">
          <div>
            <p className="eyebrow" data-reveal style={{ marginBottom: 20 }}>5,0 gemiddeld op Google</p>
            <Lines className="h-lg" lines={["Wat klanten", <>zeggen<span className="dot">.</span></>]} />
          </div>
          <div className="rv-knoppen" data-reveal>
            <button className="rv-knop" onClick={() => schuif(-1)} disabled={!kan.terug} aria-label="Vorige review">
              <span style={{ transform: "rotate(180deg)", display: "grid" }}><Pijl /></span>
            </button>
            <button className="rv-knop" onClick={() => schuif(1)} disabled={!kan.verder} aria-label="Volgende review">
              <Pijl />
            </button>
          </div>
        </div>
      </div>

      <div className="rv-rail" ref={rail} onScroll={check} data-reveal style={{ "--d": 150 } as React.CSSProperties}>
        {reviews.map((r) => (
          <figure className="rv-kaart" key={r.name}>
            <blockquote className="rv-quote">{r.text}</blockquote>
            <figcaption className="rv-wie">
              <span className="rv-avatar" aria-hidden="true">{r.name.charAt(0)}</span>
              <span>
                <b>{r.name}</b>
                <span>{r.role}</span>
              </span>
              <span className="rv-sterren" aria-label="5 van 5 sterren">
                {Array.from({ length: 5 }).map((_, i) => <Ster key={i} size={13} />)}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
