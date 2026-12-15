"use client";

import { useEffect, useState } from "react";
import type { ReelSlide } from "@/lib/site";
import { Play, Sluit } from "@/components/site/icons";

function useApiThumb(api: string, url?: string) {
  const [thumb, setThumb] = useState<string | null>(null);
  useEffect(() => {
    if (!url) return;
    let weg = false;
    fetch(`${api}?url=${encodeURIComponent(url)}`)
      .then((r) => r.json())
      .then((d) => !weg && d.thumbnail_url && setThumb(d.thumbnail_url))
      .catch(() => {});
    return () => {
      weg = true;
    };
  }, [api, url]);
  return thumb;
}

const soortVoluit: Record<ReelSlide["type"], string> = {
  youtube: "YouTube Short",
  tiktok: "TikTok-video",
  instagram: "Instagram Reel",
  local: "Social ad",
};

function ReelKaart({ slide, onOpen }: { slide: ReelSlide; onOpen: (s: ReelSlide) => void }) {
  const igThumb = useApiThumb("/api/instagram-thumbnail", slide.type === "instagram" ? slide.instagramUrl : undefined);
  const ttThumb = useApiThumb("/api/tiktok-thumbnail", slide.type === "tiktok" && !slide.poster ? slide.tiktokUrl : undefined);

  const thumb =
    slide.poster ??
    (slide.type === "youtube" ? `https://i.ytimg.com/vi/${slide.youtubeId}/hqdefault.jpg` : null) ??
    igThumb ??
    ttThumb;

  const extern = slide.type === "instagram" ? slide.instagramUrl : slide.type === "tiktok" ? slide.tiktokUrl : undefined;
  const platform = { youtube: "Shorts", tiktok: "TikTok", instagram: "Reels", local: "Ad" }[slide.type];

  const inhoud = (
    <>
      {thumb ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={thumb} alt={`${soortVoluit[slide.type]} voor ${slide.label}, gemonteerd door Ace Creative Agency`} loading="lazy" />
      ) : (
        <span style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, #2a2620, #131311)" }} />
      )}
      <span className="reel-play" aria-hidden="true"><Play /></span>
      <span className="reel-cap">
        {slide.label} <em>{platform}</em>
      </span>
    </>
  );

  if (extern) {
    return (
      <a href={extern} target="_blank" rel="noopener noreferrer" className="reel">
        {inhoud}
      </a>
    );
  }
  return (
    <button type="button" className="reel" onClick={() => onOpen(slide)} style={{ padding: 0, textAlign: "left" }}>
      {inhoud}
    </button>
  );
}

export function Lightbox({ slide, onClose, breed }: { slide: ReelSlide | null; onClose: () => void; breed?: boolean }) {
  useEffect(() => {
    if (!slide) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [slide, onClose]);

  if (!slide) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={slide.label} onClick={onClose} data-lenis-prevent>
      <div className={breed ? "lightbox-doos breed" : "lightbox-doos"} onClick={(e) => e.stopPropagation()}>
        {slide.type === "local" ? (
          <video src={slide.src} poster={slide.poster} autoPlay controls playsInline />
        ) : (
          <iframe
            src={`https://www.youtube.com/embed/${slide.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={slide.label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
      <button className="lightbox-sluit" onClick={onClose} aria-label="Sluiten">
        <Sluit />
      </button>
    </div>
  );
}

export default function ReelWall({ slides }: { slides: ReelSlide[] }) {
  const [open, setOpen] = useState<ReelSlide | null>(null);

  return (
    <>
      <div className="marquee reelmuur" style={{ "--duur": "90s" } as React.CSSProperties}>
        {[0, 1].map((k) => (
          <div className="marquee-baan" key={k} aria-hidden={k === 1 || undefined}>
            {slides.map((s, i) => (
              <ReelKaart key={`${k}-${i}`} slide={s} onOpen={setOpen} />
            ))}
          </div>
        ))}
      </div>
      <Lightbox slide={open} onClose={() => setOpen(null)} />
    </>
  );
}
