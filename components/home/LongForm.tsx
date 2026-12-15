"use client";

import { useState } from "react";
import Link from "next/link";
import type { ReelSlide } from "@/lib/site";
import { Lightbox } from "@/components/home/ReelWall";
import { Play } from "@/components/site/icons";

export type LongFormVideo = {
  youtubeId: string;
  titel: string;
  kanaal: string;
  project: string;
};

export default function LongForm({ videos }: { videos: LongFormVideo[] }) {
  const [open, setOpen] = useState<ReelSlide | null>(null);

  return (
    <>
      <div className="lang-grid">
        {videos.map((v, i) => (
          <article className="lang" key={v.youtubeId} data-reveal style={{ "--d": i * 90 } as React.CSSProperties}>
            <button
              type="button"
              className="lang-beeld"
              onClick={() => setOpen({ type: "youtube", youtubeId: v.youtubeId, label: v.titel })}
              aria-label={`Bekijk ${v.titel}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${v.youtubeId}/maxresdefault.jpg`} alt="" loading="lazy" />
              <span className="reel-play" aria-hidden="true"><Play /></span>
            </button>
            <div className="lang-info">
              <Link href={`/portfolio/${v.project}`} className="lang-kanaal">{v.kanaal}</Link>
              <h3 className="lang-titel">{v.titel}</h3>
            </div>
          </article>
        ))}
      </div>
      <Lightbox slide={open} onClose={() => setOpen(null)} breed />
    </>
  );
}
