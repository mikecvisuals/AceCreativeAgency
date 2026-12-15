"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

const reduce = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Telt een getal op van 0 naar data-count (ease-out). */
function countUp(el: HTMLElement) {
  const doel = Number(el.dataset.count);
  if (!doel || el.dataset.geteld) return;
  el.dataset.geteld = "1";
  const suffix = el.dataset.suffix ?? "";
  const duur = 1400;
  const start = performance.now();
  const stap = (nu: number) => {
    const t = Math.min(1, (nu - start) / duur);
    const waarde = Math.round(doel * (1 - Math.pow(1 - t, 3)));
    el.textContent = `${waarde}${suffix}`;
    if (t < 1) requestAnimationFrame(stap);
  };
  requestAnimationFrame(stap);
}

/**
 * Globale motion-laag: smooth scroll, reveal bij scrollen,
 * optellende cijfers en parallax. Eén keer in de root layout.
 */
export default function Motion() {
  const pathname = usePathname();

  // Smooth scroll + voortgangsbalk + parallax
  useEffect(() => {
    const balk = document.querySelector<HTMLElement>("[data-voortgang]");
    let lenis: Lenis | undefined;

    if (!reduce()) {
      lenis = new Lenis({ autoRaf: true, lerp: 0.11, wheelMultiplier: 0.95 });
      window.__lenis = lenis;
      if (document.documentElement.classList.contains("intro-on")) lenis.stop();
    }

    const onIntro = () => lenis?.start();
    window.addEventListener("ace:intro-klaar", onIntro);

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      if (balk) balk.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;

      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const kracht = Number(el.dataset.parallax) || 0.12;
        const midden = r.top + r.height / 2 - window.innerHeight / 2;
        const max = r.height * 0.06; // nooit verder dan de overmaat van het beeld
        const p = Math.max(-max, Math.min(max, -midden * kracht));
        el.style.setProperty("--p", `${p.toFixed(1)}px`);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("ace:intro-klaar", onIntro);
      cancelAnimationFrame(frame);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Bij elke route: naar boven, en reveal/telling opnieuw koppelen
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true, force: true });

    const html = document.documentElement;
    let io: IntersectionObserver | undefined;
    let mo: MutationObserver | undefined;

    const start = () => {
      if (reduce() || !("IntersectionObserver" in window)) {
        document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
        document.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
        return;
      }

      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            if (el.hasAttribute("data-reveal")) el.classList.add("in");
            if (el.hasAttribute("data-count")) countUp(el);
            io?.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );

      const scan = () =>
        document
          .querySelectorAll<HTMLElement>("[data-reveal]:not(.in), [data-count]:not([data-geteld])")
          .forEach((el) => io?.observe(el));
      scan();

      // Nieuwe elementen (filters, client-rendering) ook oppakken
      let raf = 0;
      mo = new MutationObserver(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(scan);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    };

    if (html.classList.contains("intro-on")) {
      window.addEventListener("ace:intro-klaar", start, { once: true });
    } else {
      start();
    }

    return () => {
      window.removeEventListener("ace:intro-klaar", start);
      io?.disconnect();
      mo?.disconnect();
    };
  }, [pathname]);

  return null;
}
