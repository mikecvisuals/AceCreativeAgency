import type { Project } from "@/data/projects";

/** Leesbare labels voor de type/tags van een project. */
export function tagsVoor(p: Pick<Project, "type" | "tags">): string[] {
  const labels: Record<string, string> = {
    video: "Video",
    photo: "Foto",
    concept: "Concept",
    productie: "Productie",
  };
  const alle = [p.type, ...(p.tags ?? [])];
  return Array.from(new Set(alle)).map((t) => labels[t] ?? t);
}

/** Op welke platforms het werk van dit project staat. */
export function platformsVoor(p: Project): string[] {
  const uit: string[] = [];
  if (p.youtubeIds?.length || p.youtubeId) uit.push("YouTube");
  if (p.youtubeShortIds?.length) uit.push("YouTube Shorts");
  if (p.instagramPostUrls?.length || p.instagramUrl) uit.push("Instagram");
  if (p.tiktokUrls?.length) uit.push("TikTok");
  if (p.localVideos?.length) uit.push("Social ads");
  if (p.images?.length && p.type === "photo") uit.push("Fotografie");
  return uit.length ? uit : ["—"];
}
