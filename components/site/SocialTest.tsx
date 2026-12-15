"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Pijl, Sluit, WhatsApp } from "@/components/site/icons";

type Vraag = { id: string; vraag: string; uitleg: string; opties: { waarde: string; label: string }[] };

const vragen: Vraag[] = [
  {
    id: "nu",
    vraag: "Hoe gaat het nu met je socials?",
    uitleg: "Kies wat het dichtst in de buurt komt.",
    opties: [
      { waarde: "niets", label: "Ik post nog (bijna) niets" },
      { waarde: "weinig", label: "Ik post, maar het levert weinig op" },
      { waarde: "beter", label: "Het loopt, maar het kan beter" },
      { waarde: "hulp", label: "Ik heb al een editor of bureau" },
    ],
  },
  {
    id: "doel",
    vraag: "Wat wil je vooral bereiken?",
    uitleg: "Het belangrijkste doel voor de komende maanden.",
    opties: [
      { waarde: "bereik", label: "Meer bereik en volgers" },
      { waarde: "klanten", label: "Meer klanten of omzet" },
      { waarde: "merk", label: "Een herkenbaarder merk" },
      { waarde: "youtube", label: "Mijn YouTube-kanaal laten groeien" },
      { waarde: "anders", label: "Iets anders" },
    ],
  },
  {
    id: "hulp",
    vraag: "Waar kunnen we je het meest mee helpen?",
    uitleg: "Waar zit nu de meeste tijd in, of loop je op vast?",
    opties: [
      { waarde: "edit", label: "Mijn video's monteren" },
      { waarde: "productie", label: "Filmen en productie" },
      { waarde: "foto", label: "Foto's" },
      { waarde: "alles", label: "Alles, van idee tot posten" },
    ],
  },
  {
    id: "formaat",
    vraag: "Welk soort video past bij jou?",
    uitleg: "Twijfel je? Dan denken we mee.",
    opties: [
      { waarde: "short", label: "Short-form: Reels, TikTok, Shorts" },
      { waarde: "long", label: "Long-form: YouTube-video's" },
      { waarde: "beide", label: "Allebei" },
      { waarde: "weet-niet", label: "Weet ik nog niet" },
    ],
  },
  {
    id: "aantal",
    vraag: "Hoeveel video's wil je per maand?",
    uitleg: "Een schatting is genoeg.",
    opties: [
      { waarde: "1-4", label: "1 tot 4" },
      { waarde: "5-10", label: "5 tot 10" },
      { waarde: "10+", label: "Meer dan 10" },
      { waarde: "weet-niet", label: "Weet ik nog niet" },
    ],
  },
  {
    id: "budget",
    vraag: "Wat is je budget per maand?",
    uitleg: "Zo weten we wat er past. Een indicatie is genoeg.",
    // Bedragen hier aanpassen als je prijzen veranderen.
    opties: [
      { waarde: "tot-500", label: "Tot €500" },
      { waarde: "500-1000", label: "€500 – €1.000" },
      { waarde: "1000-2500", label: "€1.000 – €2.500" },
      { waarde: "2500+", label: "€2.500 of meer" },
      { waarde: "weet-niet", label: "Weet ik nog niet" },
    ],
  },
];

const koppen: Record<string, string> = {
  niets: "Je hebt nog alles te winnen.",
  weinig: "Je bent al bezig. Nu nog resultaat.",
  beter: "De basis staat. Tijd voor de volgende stap.",
  hulp: "Een frisse blik kan geen kwaad.",
};

const dienstNaam: Record<string, string> = {
  edit: "Video editing",
  productie: "Videoproductie",
  foto: "Fotografie",
  alles: "Social media, van idee tot posten",
};

const formaatNaam: Record<string, string> = {
  short: "short-form",
  long: "long-form YouTube",
  beide: "short- én long-form",
};

function tips(a: Record<string, string>): string[] {
  const uit: string[] = [];
  const formaat: Record<string, string> = {
    short: "Plan een vaste reeks korte video's per maand. Regelmaat werkt beter dan wachten op die ene virale video.",
    long: "De eerste 30 seconden en de thumbnail bepalen of een YouTube-video werkt. Daar zit vaak de snelste winst.",
    beide: "Haal uit elke lange video een paar shorts. Zo vul je al je kanalen zonder extra opnamedagen.",
    "weet-niet": "We kijken eerst samen welk formaat bij je doelgroep past, voordat er iets gemaakt wordt.",
  };
  const hulp: Record<string, string> = {
    edit: "Jij filmt, wij monteren: tempo, ondertiteling en een opening waardoor mensen blijven kijken.",
    productie: "We komen filmen, op locatie of in de studio, en leveren het af in de formaten die je nodig hebt.",
    foto: "Eén goede fotoshoot levert beeld op voor maanden aan posts, en ziet er herkenbaar als jouw merk uit.",
    alles: "We nemen het hele traject over: idee, opname, montage en op het juiste moment online zetten.",
  };
  if (hulp[a.hulp]) uit.push(hulp[a.hulp]);
  if (formaat[a.formaat]) uit.push(formaat[a.formaat]);
  if (a.nu === "niets") uit.push("Begin klein en haalbaar. Een ritme dat je volhoudt is meer waard dan een grote start.");
  if (a.nu === "weinig") uit.push("Vaak ligt het niet aan hoeveel je post, maar aan de eerste seconden van je video's.");
  return uit.slice(0, 3);
}

function samenvatting(a: Record<string, string>): string {
  return vragen
    .map((v) => `${v.vraag}\n→ ${v.opties.find((o) => o.waarde === a[v.id])?.label ?? "-"}`)
    .join("\n\n");
}

export default function SocialTest() {
  const [open, setOpen] = useState(false);
  const [stap, setStap] = useState(0);
  const [antwoorden, setAntwoorden] = useState<Record<string, string>>({});
  const [naam, setNaam] = useState("");
  const [account, setAccount] = useState("");
  const dialoog = useRef<HTMLDivElement>(null);
  const terugFocus = useRef<HTMLElement | null>(null);

  const openen = useCallback(() => {
    terugFocus.current = document.activeElement as HTMLElement | null;
    setStap(0);
    setAntwoorden({});
    setOpen(true);
  }, []);

  const sluiten = useCallback(() => {
    setOpen(false);
    if (location.hash === "#social-test") history.replaceState(null, "", location.pathname + location.search);
    terugFocus.current?.focus?.();
  }, []);

  // Openen via elk element met data-social-test, of via de link #social-test.
  useEffect(() => {
    const klik = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest?.("[data-social-test], a[href$='#social-test']");
      if (!el) return;
      e.preventDefault();
      openen();
    };
    document.addEventListener("click", klik);
    const t = location.hash === "#social-test" ? window.setTimeout(openen, 400) : 0;
    return () => {
      document.removeEventListener("click", klik);
      window.clearTimeout(t);
    };
  }, [openen]);

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.documentElement.classList.add("test-open");
    const toets = (e: KeyboardEvent) => e.key === "Escape" && sluiten();
    window.addEventListener("keydown", toets);
    return () => {
      window.__lenis?.start();
      document.documentElement.classList.remove("test-open");
      window.removeEventListener("keydown", toets);
    };
  }, [open, sluiten]);

  // Focus naar de kaart bij elke nieuwe stap, zodat Tab bij de keuzes begint.
  useEffect(() => {
    if (!open) return;
    dialoog.current?.focus({ preventScroll: true });
  }, [open, stap]);

  if (!open) return null;

  const klaar = stap >= vragen.length;
  const v = vragen[Math.min(stap, vragen.length - 1)];
  const nog = vragen.length - stap - 1;

  const kies = (waarde: string) => {
    setAntwoorden((a) => ({ ...a, [v.id]: waarde }));
    window.setTimeout(() => setStap((s) => s + 1), 180);
  };

  const advies = [dienstNaam[antwoorden.hulp], formaatNaam[antwoorden.formaat]].filter(Boolean).join(" · ");
  const bericht =
    `Hoi Mike,\n\nIk heb de social test gedaan op jullie website.\n\n${samenvatting(antwoorden)}` +
    (account ? `\n\nMijn account: ${account}` : "") +
    `\n\nGroet,\n${naam || ""}`;
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Social test${naam ? ` – ${naam}` : ""}`)}&body=${encodeURIComponent(bericht)}`;
  const app = `${site.whatsapp}?text=${encodeURIComponent(bericht)}`;

  return (
    <div className="test" role="dialog" aria-modal="true" aria-label="De social test" onClick={sluiten} data-lenis-prevent>
      <div className="test-kaart" ref={dialoog} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <div className="test-balk" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${vragen.length}, 1fr)` }}>
          {vragen.map((_, i) => (
            <span key={i} className={i < stap || klaar ? "vol" : i === stap ? "nu" : ""} />
          ))}
        </div>

        {!klaar ? (
          <div className="test-stap" key={stap}>
            <p className="test-teller">
              {nog > 0 ? `Vraag ${stap + 1} van ${vragen.length} · nog ${nog} te gaan` : "Laatste vraag"}
            </p>
            <h2 className="display test-vraag">{v.vraag}</h2>
            <p className="test-uitleg">{v.uitleg}</p>
            <div className="test-opties" role="radiogroup" aria-label={v.vraag}>
              {v.opties.map((o, i) => (
                <button
                  key={o.waarde}
                  type="button"
                  role="radio"
                  aria-checked={antwoorden[v.id] === o.waarde}
                  className={`test-optie${antwoorden[v.id] === o.waarde ? " gekozen" : ""}`}
                  onClick={() => kies(o.waarde)}
                >
                  <span className="test-nr">0{i + 1}</span>
                  {o.label}
                </button>
              ))}
            </div>
            {stap > 0 && (
              <button type="button" className="test-terug" onClick={() => setStap((s) => s - 1)}>
                <span style={{ display: "grid", transform: "rotate(180deg)" }}><Pijl size={13} /></span>
                Vorige vraag
              </button>
            )}
          </div>
        ) : (
          <div className="test-stap" key="uitslag">
            <p className="test-teller">Jouw uitslag</p>
            <h2 className="display test-vraag">{koppen[antwoorden.nu] ?? "Dit is waar je staat."}</h2>
            {advies && (
              <p className="test-advies">
                <small>Waar we zouden beginnen</small>
                {advies}
              </p>
            )}
            <ul className="test-tips">
              {tips(antwoorden).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="test-uitleg" style={{ marginTop: 22 }}>
              Wil je dat we er samen naar kijken? Stuur je antwoorden door via mail of WhatsApp, dan reageren we binnen 24 uur.
            </p>
            <div className="test-velden">
              <label className="test-veld">
                <span>Naam</span>
                <input value={naam} onChange={(e) => setNaam(e.target.value)} placeholder="Je naam" autoComplete="name" />
              </label>
              <label className="test-veld">
                <span>Account (optioneel)</span>
                <input value={account} onChange={(e) => setAccount(e.target.value)} placeholder="@jouwaccount" />
              </label>
            </div>
            <div className="test-acties">
              <a href={mail} className="btn btn-primary">
                Stuur via e-mail
                <span className="btn-pijl"><Pijl /></span>
              </a>
              <a href={app} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                Stuur via WhatsApp
                <span className="btn-pijl"><WhatsApp /></span>
              </a>
            </div>
            <button type="button" className="test-terug" onClick={() => setStap(0)}>
              Opnieuw beginnen
            </button>
          </div>
        )}
      </div>
      <button type="button" className="lightbox-sluit" onClick={sluiten} aria-label="Sluiten">
        <Sluit />
      </button>
    </div>
  );
}
