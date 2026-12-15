"use client";

import { useEffect } from "react";

/**
 * Laadscherm met logo + ring. Wordt alleen getoond bij het eerste
 * bezoek aan de homepage in een sessie (zie het inline script in layout).
 */
export default function Intro() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-on")) return;

    const t1 = window.setTimeout(() => html.classList.add("intro-out"), 1650);
    const t2 = window.setTimeout(() => {
      html.classList.remove("intro-on", "intro-out");
      html.classList.add("intro-seen");
      try {
        sessionStorage.setItem("ace-intro", "1");
      } catch {}
      window.dispatchEvent(new Event("ace:intro-klaar"));
    }, 2250);

    // Hero-tekst alvast laten opkomen terwijl het doek omhoog schuift
    const t3 = window.setTimeout(() => {
      window.dispatchEvent(new Event("ace:intro-klaar"));
    }, 1850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-gloed" />
      <div className="intro-merk">
        <svg className="intro-ring" viewBox="0 0 168 168">
          <circle cx="84" cy="84" r="82" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-intro.png" alt="" />
      </div>
      <div className="intro-tel">
        <span>Ace Creative Agency</span>
        <span>Roosendaal, NL</span>
      </div>
      <div className="intro-balk" />
    </div>
  );
}
