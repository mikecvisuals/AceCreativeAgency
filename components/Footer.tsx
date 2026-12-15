import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { PijlSchuin } from "@/components/site/icons";
import TestKnop from "@/components/site/TestKnop";

export default function Footer() {
  return (
    <footer className="voet">
      <div className="kader">
        <p className="eyebrow" data-reveal>Nieuw project?</p>
        <Link href="/contact" className="voet-talk display" data-reveal style={{ marginTop: 20 }}>
          <span>
            Laten we iets maken<span className="dot">.</span>
          </span>
          <span className="bol" aria-hidden="true">
            <PijlSchuin />
          </span>
        </Link>
        <div className="voet-onder" data-reveal style={{ marginTop: 28 }}>
          <p className="muted">
            We reageren binnen 24 uur, of{" "}
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="voet-app">
              app direct
            </a>
            .
          </p>
          <TestKnop label="Of doe eerst de social test" />
        </div>

        <div className="voet-grid">
          <div>
            <p className="voet-kop">Contact</p>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li className="muted">{site.plaats}</li>
            </ul>
          </div>
          <div>
            <p className="voet-kop">Menu</p>
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="voet-kop">Volg ons</p>
            <ul>
              <li><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
            </ul>
          </div>
          <div>
            <p className="voet-kop">Werkgebied</p>
            <ul>
              <li className="muted">West-Brabant</li>
              <li className="muted">Heel Nederland</li>
            </ul>
          </div>
        </div>

        <div className="voet-bodem">
          <span>© {new Date().getFullYear()} Ace Creative Agency</span>
          <span>Video · Edit · Foto · Social</span>
        </div>
      </div>
    </footer>
  );
}
