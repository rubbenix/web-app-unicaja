import Link from "next/link";
import { getCompetition, rivals, standings } from "@/lib/data";
import type { CompetitionId } from "@/types";
import { Card, PageTitle, SectionTitle, TeamBadge } from "@/components/ui";

export default function RivalesPage() {
  const groups: CompetitionId[] = ["acb", "bcl"];
  return (
    <>
      <PageTitle subtitle="Los equipos contra los que juega el Unicaja esta temporada">Rivales</PageTitle>
      {groups.map((c) => {
        const table = standings.find((s) => s.competition === c);
        if (!rivals.some((t) => t.competitions.includes(c))) return null;
        const list = rivals
          .filter((t) => t.competitions.includes(c))
          .toSorted((a, b) => (table?.rows.findIndex((r) => r.team === a.slug) ?? 0) - (table?.rows.findIndex((r) => r.team === b.slug) ?? 0));
        return (
          <div key={c}>
            <SectionTitle>{getCompetition(c).name}</SectionTitle>
            <Card className="py-0">
              {list.map((t) => {
                const pos = (table?.rows.findIndex((r) => r.team === t.slug) ?? -1) + 1;
                return (
                  <Link key={t.slug} href={`/rivales/${t.slug}`} className="flex items-center gap-3 border-b border-line py-3 last:border-0">
                    <TeamBadge shortName={t.shortName} />
                    <div className="flex-1">
                      <div className="font-medium">{t.name}</div>
                      <div className="text-xs text-muted">{t.city} · {t.country}</div>
                    </div>
                    {pos > 0 && <span className="text-sm text-muted">{pos}.º</span>}
                  </Link>
                );
              })}
            </Card>
          </div>
        );
      })}
    </>
  );
}
