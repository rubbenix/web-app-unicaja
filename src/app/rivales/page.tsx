import { getCompetition, rivals, standings } from "@/lib/data";
import type { CompetitionId } from "@/types";
import { LinkItem, List } from "@/components/ios";
import { Screen, SectionTitle, TeamLogo } from "@/components/ui";

export const metadata = { title: "Rivales", description: "Los equipos de la Liga Endesa y cómo le ha ido al Unicaja contra cada uno." };

export default function RivalesPage() {
  const groups: CompetitionId[] = ["acb", "bcl"];
  return (
    <Screen title="Rivales" back={{ href: "/mas/", label: "Más" }}>
      {groups.map((c) => {
        if (!rivals.some((t) => t.competitions.includes(c))) return null;
        const table = standings.find((s) => s.competition === c);
        const posOf = (slug: string) => (table?.rows.findIndex((r) => r.team === slug) ?? -1) + 1;
        const list = rivals.filter((t) => t.competitions.includes(c)).toSorted((a, b) => posOf(a.slug) - posOf(b.slug));
        return (
          <div key={c}>
            <SectionTitle>{getCompetition(c).name}</SectionTitle>
            <List strong inset className="!my-0">
              {list.map((t) => (
                <LinkItem
                  key={t.slug}
                  href={`/rivales/${t.slug}/`}
                  media={<TeamLogo team={t} size={34} />}
                  title={t.name}
                  footer={t.city}
                  after={posOf(t.slug) > 0 ? `${posOf(t.slug)}.º` : undefined}
                />
              ))}
            </List>
          </div>
        );
      })}
    </Screen>
  );
}
