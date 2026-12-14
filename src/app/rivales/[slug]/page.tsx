import Link from "next/link";
import { notFound } from "next/navigation";
import { games, getCompetition, getTeam, rivals, standings } from "@/lib/data";
import { averages, fmtNum, fmtPct, playedGames, record } from "@/lib/stats";
import GameRow from "@/components/GameRow";
import StatLabel from "@/components/StatLabel";
import { Card, SectionTitle, StatBox, TeamBadge } from "@/components/ui";

// Solo existen las páginas generadas en el build (exportación estática)
export const dynamicParams = false;

export function generateStaticParams() {
  return rivals.map((t) => ({ slug: t.slug }));
}

export default async function RivalPage({ params }: PageProps<"/rivales/[slug]">) {
  const { slug } = await params;
  const team = getTeam(slug);
  if (!team || slug === "unicaja") notFound();

  const vs = games.filter((g) => g.opponent === slug);
  const rec = record(vs);
  const oppAvg = averages(playedGames(vs).map((g) => g.boxScore!.opponent));
  const tables = standings
    .map((s) => ({ s, i: s.rows.findIndex((r) => r.team === slug) }))
    .filter((x) => x.i >= 0);

  return (
    <>
      <Link href="/rivales" className="text-sm text-muted">← Rivales</Link>
      <div className="mt-2 flex items-center gap-3">
        <TeamBadge shortName={team.shortName} />
        <div>
          <h1 className="text-2xl font-bold">{team.name}</h1>
          <p className="text-sm text-muted">{team.city} · {team.country}</p>
        </div>
      </div>

      {tables.length > 0 && (
        <>
          <SectionTitle>Clasificación</SectionTitle>
          <div className="grid grid-cols-2 gap-2">
            {tables.map(({ s, i }) => (
              <StatBox
                key={s.competition}
                label={`${getCompetition(s.competition).shortName} · ${s.rows[i].won}-${s.rows[i].lost}`}
                value={`${i + 1}.º`}
              />
            ))}
          </div>
        </>
      )}

      <SectionTitle>Contra el Unicaja esta temporada</SectionTitle>
      <p className="mb-2 text-sm text-muted">
        {rec.won + rec.lost === 0
          ? "Todavía no se han enfrentado."
          : `El Unicaja lleva ${rec.won} ${rec.won === 1 ? "victoria" : "victorias"} y ${rec.lost} ${rec.lost === 1 ? "derrota" : "derrotas"} contra ellos.`}
      </p>
      <Card className="py-0">
        {vs.map((g) => <GameRow key={g.id} game={g} />)}
      </Card>

      {oppAvg.games > 0 && (
        <>
          <SectionTitle>Sus números contra el Unicaja</SectionTitle>
          <div className="grid grid-cols-3 gap-2">
            <StatBox label="Puntos" value={fmtNum(oppAvg.pts)} />
            <StatBox label={<StatLabel id="reb">Rebotes</StatLabel>} value={fmtNum(oppAvg.reb)} />
            <StatBox label={<StatLabel id="t3p" />} value={fmtPct(oppAvg.t3p)} />
          </div>
        </>
      )}
    </>
  );
}
