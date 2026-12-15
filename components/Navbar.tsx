"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { Pijl, Spark } from "@/components/site/icons";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [hidden, setHidden] = useState(false);
  const [dock, setDock] = useState(false);
  const lastY = useRef(0);

  const actief = navLinks.findIndex((l) => (l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)));

  // Verbergen bij naar beneden scrollen, tonen bij omhoog
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) setHidden(delta > 0 && y > 160);
      const voet = document.querySelector("footer");
      const voetZichtbaar = voet ? voet.getBoundingClientRect().top < window.innerHeight : false;
      setDock(y > window.innerHeight * 0.9 && !voetZichtbaar);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu sluiten bij navigatie (ook bij terug/vooruit in de browser)
  const [vorigPad, setVorigPad] = useState(pathname);
  if (vorigPad !== pathname) {
    setVorigPad(pathname);
    setOpen(false);
  }

  // Scroll vergrendelen + Escape
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const beeldIndex = hover ?? (actief >= 0 ? actief : 0);

  // Gouden pil die meeschuift naar de link onder de muis
  const [navHover, setNavHover] = useState<number | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pilRef = useRef<HTMLSpanElement>(null);
  const doel = navHover ?? (actief >= 0 ? actief : null);

  const meet = useCallback(() => {
    const p = pilRef.current;
    if (!p) return;
    const el = doel === null ? null : linkRefs.current[doel];
    p.style.opacity = el ? "1" : "0";
    if (el) {
      p.style.width = `${el.offsetWidth}px`;
      p.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
    }
  }, [doel]);

  useLayoutEffect(() => {
    meet();
  }, [meet]);

  useEffect(() => {
    window.addEventListener("resize", meet);
    document.fonts?.ready.then(meet);
    return () => window.removeEventListener("resize", meet);
  }, [meet]);

  return (
    <>
      <div className="voortgang" data-voortgang aria-hidden="true" />

      <header className={`nav ${hidden && !open ? "is-hidden" : ""}`}>
        <div className="nav-balk">
          <Link href="/" className="nav-logo" aria-label="Ace Creative Agency, naar home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-nav.png" alt="Ace Creative Agency" width={261} height={160} />
          </Link>

          <i className="nav-scheiding" aria-hidden="true" />

          <nav aria-label="Hoofdmenu">
            <ul className="nav-links" onMouseLeave={() => setNavHover(null)}>
              <span className="nav-pil" aria-hidden="true" ref={pilRef} />
              {navLinks.map((l, i) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    ref={(el) => {
                      linkRefs.current[i] = el;
                    }}
                    className={i === doel ? "op-pil" : undefined}
                    aria-current={i === actief ? "page" : undefined}
                    onMouseEnter={() => setNavHover(i)}
                    onFocus={() => setNavHover(i)}
                    onBlur={() => setNavHover(null)}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href="/contact" className="nav-cta">
            <i className="nav-cta-bubbel" aria-hidden="true" />
            <span className="nav-cta-label">Stuur een bericht</span>
            <i className="nav-cta-punt" aria-hidden="true">
              <span className="nav-cta-pijl"><Pijl size={15} /></span>
              <span className="nav-cta-pijl2"><Pijl size={15} /></span>
            </i>
          </Link>

          <button
            className="nav-burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
          >
            <span />
          </button>
        </div>
      </header>

      <div id="menu" className="menu" aria-hidden={!open} data-lenis-prevent>
        <div style={{ position: "relative" }}>
          <ul className="menu-links">
            {navLinks.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="menu-link"
                  style={{ "--i": i } as React.CSSProperties}
                  aria-current={i === actief ? "page" : undefined}
                  tabIndex={open ? 0 : -1}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => setOpen(false)}
                >
                  <small>0{i + 1}</small>
                  <span className="display">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu-voet">
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>WhatsApp</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>Instagram</a>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>YouTube</a>
          </div>
        </div>
        <div className="menu-beeld" aria-hidden="true">
          {navLinks.map((l, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.href} src={l.beeld} alt="" className={i === beeldIndex ? "actief" : ""} loading="lazy" />
          ))}
        </div>
      </div>

      <button type="button" data-social-test className={`dock ${dock && !open ? "zichtbaar" : ""}`} aria-label="Doe de social test" tabIndex={dock ? 0 : -1}>
          <svg className="dock-tekst" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path id="dock-cirkel" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text>
              <textPath href="#dock-cirkel" textLength="236" lengthAdjust="spacing">DOE DE SOCIAL TEST · DOE DE SOCIAL TEST ·</textPath>
            </text>
          </svg>
          <span className="dock-pijl"><Spark size={24} /></span>
        </button>
    </>
  );
}
