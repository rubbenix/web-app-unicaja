import type { MetadataRoute } from "next";
import { allPlayers, games, rivals } from "@/lib/data";
import { playedGames } from "@/lib/stats";
import { SITE_URL } from "@/lib/site";

// Lista de páginas para Google (se genera en el build: /sitemap.xml)
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${SITE_URL}${p}`;
  const fixed = ["/", "/plantilla/", "/calendario/", "/estadisticas/", "/clasificacion/", "/rivales/", "/comparar/", "/aprende/", "/himno/", "/mas/"];
  return [
    ...fixed.map((p) => ({ url: url(p), changeFrequency: "daily" as const, priority: p === "/" ? 1 : 0.8 })),
    ...allPlayers.map((p) => ({ url: url(`/plantilla/${p.slug}/`), changeFrequency: "weekly" as const, priority: 0.6 })),
    ...playedGames(games).map((g) => ({ url: url(`/partidos/${g.id}/`), lastModified: g.date, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...rivals.map((t) => ({ url: url(`/rivales/${t.slug}/`), changeFrequency: "weekly" as const, priority: 0.4 })),
  ];
}
