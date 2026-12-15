import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import InstagramEmbed from "@/components/InstagramEmbed";
import TikTokEmbed from "@/components/TikTokEmbed";
import ImageAutoSlider from "@/components/ui/image-auto-slider";
import Lines from "@/components/site/Lines";
import { Pijl } from "@/components/site/icons";
import { platformsVoor, tagsVoor } from "@/lib/project-meta";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

/** Knipt tekst af op een woordgrens, met … erachter. */
function kortAf(tekst: string, max: number) {
  if (tekst.length <= max) return tekst;
  const stuk = tekst.slice(0, max - 1);
  return stuk.slice(0, stuk.lastIndexOf(" ")).replace(/[,.;:–-]+$/, "") + "…";
}

/** Korte omschrijving van het soort werk, voor in de paginatitel. */
function dienstVoor(p: (typeof projects)[number]) {
  if (p.dienst) return p.dienst;
  if (p.category === "Foto") return "fotografie";
  if (p.category === "Video & Foto") return "video & fotografie";
  if (p.tags?.includes("productie")) return "videoproductie";
  if (p.tags?.includes("concept")) return "concept & video editing";
  return "video editing";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};

  const description = project.seoDescription ?? kortAf(project.description.split("\n\n")[0], 155);
  const url = `https://acecreativeagency.nl/portfolio/${project.id}`;
  const titel = `${project.title}: ${dienstVoor(project)}`;
  const beeld = project.heroImage ?? project.thumbnail;

  return {
    title: titel,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${titel} | Ace Creative Agency`,
      description,
      url,
      images: beeld ? [{ url: beeld, alt: project.title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${titel} | Ace Creative Agency`,
      description,
      images: beeld ? [beeld] : [],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) notFound();

  const baseUrl = "https://acecreativeagency.nl";
  const pageUrl = `${baseUrl}/portfolio/${project.id}`;
  const shortDesc = project.description.split("\n\n")[0];

  const creativeWorkSchema = project.type === "video" && project.youtubeId
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: project.title,
        description: shortDesc,
        creator: { "@type": "Person", name: "Mike Bogers" },
        url: pageUrl,
        thumbnailUrl: `${baseUrl}${project.thumbnail}`,
        embedUrl: `https://www.youtube.com/embed/${project.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${project.youtubeId}`,
        uploadDate: "2024-01-01",
      }
    : {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: shortDesc,
        creator: { "@type": "Person", name: "Mike Bogers" },
        url: pageUrl,
        ...(project.thumbnail ? { image: `${baseUrl}${project.thumbnail}` } : {}),
        genre: project.category,
      };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${baseUrl}/portfolio` },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  const index = projects.findIndex((p) => p.id === project.id);
  const volgende = projects[(index + 1) % projects.length];
  const alinea = project.description.split("\n\n");
  const videoAantal = (project.youtubeIds?.length ?? 0) + (project.localVideos?.length ?? 0);
  const contentAantal =
    (project.instagramPostUrls?.length ?? 0) +
    (project.instagramUrl ? 1 : 0) +
    (project.youtubeShortIds?.length ?? 0) +
    (project.tiktokUrls?.length ?? 0);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="pagina-kop" style={{ paddingBottom: "clamp(32px, 4vw, 56px)" }}>
        <div className="kader">
          <div data-reveal style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <Link href="/portfolio" className="link-pijl" style={{ color: "var(--muted)" }}>
              <span style={{ display: "grid", transform: "rotate(180deg)" }}><Pijl size={14} /></span>
              <span>Alle projecten</span>
            </Link>
            <span className="muted" style={{ fontSize: 13 }}>
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <Lines as="h1" className="h-xl" lines={[<>{project.title}<span className="dot">.</span></>]} />

          <dl className="project-meta" data-reveal style={{ "--d": 200 } as React.CSSProperties}>
            <div>
              <dt>Type</dt>
              <dd>{tagsVoor(project).join(", ")}</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>{platformsVoor(project).join(", ")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="kader">
        <div className="project-hero project-hero-klein" data-reveal="scale">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.heroImage ?? project.thumbnail}
            alt={project.title}
            data-parallax="0.04"
            style={{
              objectPosition: project.heroImage ? project.heroPosition ?? "center" : project.thumbnailPosition ?? "center",
              transform: `translate3d(0, var(--p, 0px), 0) scale(${project.heroImage ? 1.05 : (project.thumbnailZoom ?? 1) * 1.05})`,
            }}
          />
        </div>
      </div>

      <section className="section-tight">
        <div className="kader project-tekst">
          <p className="eyebrow" data-reveal>Over het project</p>
          <div className="lead-groot">
            {alinea.map((para, i) => (
              <p key={i} data-reveal style={{ "--d": i * 100 } as React.CSSProperties}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <div className="kader" style={{ display: "flex", flexDirection: "column", gap: "clamp(64px, 8vw, 120px)", paddingBottom: "clamp(96px, 11vw, 160px)" }}>
        {/* Losse video (zonder content-grid) */}
        {project.youtubeId && (
          <div className="media-kader r169" data-reveal>
            <iframe
              src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&modestbranding=1`}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        )}

        {/* Foto's als slider */}
        {project.images && project.imageSlider && (
          <div>
            <h2 className="media-kop display h-sm" data-reveal>
              <span>Foto&apos;s<sup>{project.images.length}</sup></span>
            </h2>
            <div data-reveal>
              <ImageAutoSlider images={project.images} />
            </div>
          </div>
        )}

        {/* Foto's als raster */}
        {project.images && !project.imageSlider && (
          <div>
            <h2 className="media-kop display h-sm" data-reveal>
              <span>Beeld<sup>{project.images.length}</sup></span>
            </h2>
            <div className="foto-grid">
              {project.images.map((img, i) => {
                const src = typeof img === "string" ? img : img.src;
                return (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={src} alt={`${project.title} — foto ${i + 1}`} loading="lazy" data-reveal style={{ "--d": i * 80 } as React.CSSProperties} />
                );
              })}
            </div>
          </div>
        )}

        {/* YouTube (16:9) en eigen video's */}
        {videoAantal > 0 && (
          <div>
            <h2 className="media-kop display h-sm" data-reveal>
              <span>Video&apos;s<sup>{videoAantal}</sup></span>
            </h2>
            {project.youtubeIds?.length ? (
              <div className="media-grid-16">
                {project.youtubeIds.map((id, i) => (
                  <div key={id} className="media-kader r169" data-reveal style={{ "--d": (i % 2) * 100 } as React.CSSProperties}>
                    <iframe
                      src={`https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`}
                      title={`${project.title} — video ${i + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ) : null}
            {project.localVideos?.length ? (
              <div className="media-grid-916" style={{ marginTop: project.youtubeIds?.length ? 16 : 0 }}>
                {project.localVideos.map((src, i) => (
                  <div key={src} className="media-kader r916" data-reveal style={{ "--d": i * 80 } as React.CSSProperties}>
                    <video src={src} controls playsInline preload="metadata" />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        )}

        {/* Short-form content */}
        {contentAantal > 0 && (
          <div>
            <h2 className="media-kop display h-sm" data-reveal>
              <span>Short-form<sup>{contentAantal}</sup></span>
            </h2>
            {project.youtubeShortIds?.length ? (
              <div className="media-grid-916" style={{ marginBottom: 20 }}>
                {project.youtubeShortIds.map((id, i) => (
                  <div key={id} className="media-kader r916" data-reveal style={{ "--d": i * 80 } as React.CSSProperties}>
                    <iframe
                      src={`https://www.youtube.com/embed/${id}`}
                      title={`${project.title} — short ${i + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ) : null}
            <div className="media-grid-embed">
              {project.instagramUrl && <InstagramEmbed url={project.instagramUrl} />}
              {project.instagramPostUrls?.map((url) => (
                <InstagramEmbed key={url} url={url} />
              ))}
              {project.tiktokUrls?.map((url) => (
                <TikTokEmbed key={url} url={url} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Link href={`/portfolio/${volgende.id}`} className="volgende">
        <div className="kader">
          <p className="eyebrow" style={{ marginBottom: 20 }}>Volgend project</p>
          <p className="display h-xl">
            {volgende.title}
            <span className="dot">.</span>
          </p>
        </div>
        <span className="volgende-beeld" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={volgende.thumbnail} alt="" loading="lazy" style={{ objectPosition: volgende.thumbnailPosition }} />
        </span>
      </Link>
    </>
  );
}
