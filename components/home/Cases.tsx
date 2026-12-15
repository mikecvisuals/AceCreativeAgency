"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { Pijl } from "@/components/site/icons";
import { tagsVoor } from "@/lib/project-meta";

export type CaseItem = Pick<Project, "id" | "title" | "category" | "description" | "thumbnail" | "thumbnailPosition" | "type" | "tags"> & {
  video?: string;
  poster?: string;
};

export default function Cases({ items }: { items: CaseItem[] }) {
  const [actief, setActief] = useState(0);
  const kaarten = useRef<(HTMLAnchorElement | null)[]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActief(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 }
    );
    kaarten.current.forEach((k) => k && io.observe(k));
    return () => io.disconnect();
  }, []);

  // Alleen de actieve case-video laten lopen
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === actief) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [actief]);

  const item = items[actief];
  const eersteZin = (t: string) => t.split("\n\n")[0].split(/(?<=\.)\s/)[0];

  return (
    <div className="cases">
      <aside className="cases-paneel" aria-live="polite">
        <div className="cases-teller">
          <span className="cases-num display" aria-hidden="true">
            <span key={actief}>{String(actief + 1).padStart(2, "0")}</span>
          </span>
          <span className="cases-totaal">/ {String(items.length).padStart(2, "0")}</span>
        </div>

        <div>
          <div className="cases-info" key={item.id}>
            <div className="cases-tags">
              {tagsVoor(item).map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
            <h3 className="display h-sm">{item.title}</h3>
            <p>{eersteZin(item.description)}</p>
            <Link href={`/portfolio/${item.id}`} className="link-pijl accent">
              <span>Bekijk het project</span>
              <Pijl size={14} />
            </Link>
          </div>
          <div className="cases-balk" aria-hidden="true">
            <i style={{ transform: `scaleX(${(actief + 1) / items.length})` }} />
          </div>
        </div>
      </aside>

      <div className="cases-lijst">
        {items.map((c, i) => (
          <Link
            key={c.id}
            href={`/portfolio/${c.id}`}
            className={`case-kaart ${i === actief ? "actief" : ""}`}
            data-index={i}
            ref={(el) => {
              kaarten.current[i] = el;
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.poster ?? c.thumbnail} alt={c.title} loading="lazy" style={{ objectPosition: c.thumbnailPosition }} />
            {c.video && (
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                data-src={c.video}
                muted
                loop
                playsInline
                preload="none"
                poster={c.poster}
              />
            )}
            <span className="case-kaart-cap">
              <b>{c.title}</b>
              <span>{c.category}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
