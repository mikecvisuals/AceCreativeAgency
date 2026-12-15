"use client";

import TestKnop from "@/components/site/TestKnop";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects, ProjectType } from "@/data/projects";
import Lines from "@/components/site/Lines";
import { Pijl } from "@/components/site/icons";
import { tagsVoor } from "@/lib/project-meta";

const filters: { label: string; value: "all" | ProjectType }[] = [
  { label: "Alles", value: "all" },
  { label: "Video", value: "video" },
  { label: "Foto", value: "photo" },
  { label: "Concept", value: "concept" },
  { label: "Productie", value: "productie" },
];

const past = (value: "all" | ProjectType) => (p: (typeof projects)[number]) =>
  value === "all" || p.type === value || p.tags?.includes(value);

export default function PortfolioClient() {
  const [active, setActive] = useState<"all" | ProjectType>("all");
  const [hover, setHover] = useState<string | null>(null);
  const volger = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  const filtered = projects.filter(past(active));

  // Preview volgt de cursor met wat vertraging
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.16;
      p.y += (p.ty - p.y) * 0.16;
      volger.current?.style.setProperty("--x", `${p.x}px`);
      volger.current?.style.setProperty("--y", `${p.y}px`);
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <section className="pagina-kop">
        <div className="kader">
          <p className="eyebrow" data-reveal>Portfolio</p>
          <Lines as="h1" className="h-xl" lines={[<>Werk<sup>{projects.length}</sup></>]} />
          <p className="lead" data-reveal style={{ marginTop: 28, "--d": 200 } as React.CSSProperties}>
            Edits, producties en shoots voor creators, merken en tv. Ga met je muis over een project voor een voorproefje.
          </p>
          <div data-reveal style={{ marginTop: 22, "--d": 300 } as React.CSSProperties}>
            <TestKnop label="Benieuwd wat we voor je kunnen doen? Doe de social test" />
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: "clamp(96px, 11vw, 176px)" }}>
        <div className="kader">
          <div className="filters" role="group" aria-label="Filter op type" data-reveal>
            {filters.map(({ label, value }) => (
              <button
                key={value}
                className="filter"
                aria-pressed={active === value}
                onClick={() => setActive(value)}
              >
                {label}
                <sup>{projects.filter(past(value)).length}</sup>
              </button>
            ))}
          </div>

          <div className="rijen" onMouseLeave={() => setHover(null)}>
            {filtered.map((p, i) => (
              <Link
                key={`${active}-${p.id}`}
                href={`/portfolio/${p.id}`}
                className="rij werk-rij"
                data-reveal
                style={{ "--d": Math.min(i, 6) * 60 } as React.CSSProperties}
                onMouseEnter={() => setHover(p.id)}
              >
                <span className="werk-thumb" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.thumbnail} alt="" loading="lazy" style={{ objectPosition: p.thumbnailPosition }} />
                </span>
                <span className="rij-nr">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="rij-titel display">{p.title}</h2>
                <span className="werk-meta">
                  {tagsVoor(p).map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </span>
                <span className="rij-pijl" aria-hidden="true"><Pijl /></span>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && <p className="muted" style={{ padding: "80px 0" }}>Geen projecten gevonden.</p>}
        </div>
      </section>

      <div className={`volger ${hover ? "aan" : ""}`} ref={volger} aria-hidden="true">
        {projects.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={p.id}
            src={p.thumbnail}
            alt=""
            loading="lazy"
            className={hover === p.id ? "actief" : ""}
            style={{
              objectPosition: p.thumbnailPosition,
              transform: p.thumbnailZoom ? `scale(${p.thumbnailZoom})` : undefined,
            }}
          />
        ))}
      </div>
    </>
  );
}
