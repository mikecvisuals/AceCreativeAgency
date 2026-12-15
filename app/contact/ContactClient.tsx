"use client";

import { useState } from "react";
import Lines from "@/components/site/Lines";
import TestKnop from "@/components/site/TestKnop";
import { Pijl, PijlSchuin } from "@/components/site/icons";
import { site } from "@/lib/site";

const types = ["Edit", "Videoproductie", "Fotografie", "Social Media Management", "Iets anders"];

export default function ContactClient() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const onderwerp = form.subject ? `${form.subject} — ${form.name}` : `Nieuw project — ${form.name}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(onderwerp)}&body=${encodeURIComponent(
      `Naam: ${form.name}\nE-mail: ${form.email}\nType project: ${form.subject || "-"}\n\n${form.message}`
    )}`;
    window.location.href = mailto;
    setSent(true);
  }

  const kanalen = [
    { label: "E-mail", waarde: site.email, href: `mailto:${site.email}` },
    { label: "WhatsApp", waarde: "App direct", href: site.whatsapp, extern: true },
    { label: "Instagram", waarde: site.instagramHandle, href: site.instagram, extern: true },
  ];

  return (
    <>
      <section className="pagina-kop">
        <div className="kader">
          <p className="eyebrow" data-reveal>Contact</p>
          <Lines as="h1" className="h-xl" lines={["Laten we", <>iets maken<span className="dot">.</span></>]} />
          <p className="lead" data-reveal style={{ marginTop: 32, "--d": 250 } as React.CSSProperties}>
            Vertel kort wat je in gedachten hebt. We reageren binnen 24 uur.
          </p>
          <div data-reveal style={{ marginTop: 24, "--d": 350 } as React.CSSProperties}>
            <TestKnop label="Nog geen idee waar je moet beginnen? Doe de social test" />
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: "clamp(96px, 11vw, 176px)" }}>
        <div className="kader contact-grid">
          <div data-reveal>
            {kanalen.map((k) => (
              <a
                key={k.label}
                href={k.href}
                className="kanaal"
                {...(k.extern ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span>
                  <small>{k.label}</small>
                  <b>{k.waarde}</b>
                </span>
                <span className="rij-pijl" aria-hidden="true"><PijlSchuin /></span>
              </a>
            ))}
            <p className="muted" style={{ marginTop: 28, fontSize: 14 }}>
              Gevestigd in {site.plaats}. Actief door heel Nederland.
            </p>
          </div>

          <div className="formulier" data-reveal style={{ "--d": 150 } as React.CSSProperties}>
            {sent ? (
              <div style={{ padding: "48px 0" }}>
                <p className="display h-md" style={{ marginBottom: 20 }}>
                  Bijna klaar<span className="dot">.</span>
                </p>
                <p className="muted" style={{ marginBottom: 28 }}>
                  Je e-mailprogramma is geopend met je bericht. Druk daar op verzenden, dan hoor je snel van ons.
                </p>
                <button className="link-pijl" onClick={() => setSent(false)}>
                  <span>Nieuw bericht schrijven</span>
                  <Pijl size={14} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <fieldset className="veld" style={{ border: 0 }}>
                  <legend>Waar kunnen we mee helpen?</legend>
                  <div className="keuzes">
                    {types.map((t) => (
                      <label className="keuze" key={t}>
                        <input
                          type="radio"
                          name="subject"
                          value={t}
                          checked={form.subject === t}
                          onChange={handleChange}
                        />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="veld">
                  <label htmlFor="name">Naam</label>
                  <input id="name" type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Jouw naam" autoComplete="name" />
                </div>
                <div className="veld">
                  <label htmlFor="email">E-mail</label>
                  <input id="email" type="email" name="email" required value={form.email} onChange={handleChange} placeholder="jij@bedrijf.nl" autoComplete="email" />
                </div>
                <div className="veld">
                  <label htmlFor="message">Bericht</label>
                  <textarea id="message" name="message" required rows={4} value={form.message} onChange={handleChange} placeholder="Vertel kort over je project, planning en budget." />
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: 8 }}>
                  Verstuur bericht
                  <span className="btn-pijl"><Pijl /></span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
