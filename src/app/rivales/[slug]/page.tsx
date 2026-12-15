import { notFound } from "next/navigation";
import { games, getCompetition, getTeam, rivals, standings } from "@/lib/data";
import { averages, fmtNum, fmtPct, playedGames, record } from "@/lib/stats";
import GameRow from "@/components/GameRow";
import StatLabel from "@/components/StatLabel";
import { List } from "@/components/ios";
import { Screen, SectionTitle, StatBox, TeamLogo } from "@/components/ui";

// Solo existen las páginas generadas en el build (exportación estática)
export const dynamicParams = false;

export function generateStaticParams() {
  return rivals.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/rivales/[slug]">) {
  const t = getTeam((await params).slug);
  if (!t) return {};
  return { title: `${t.name} (rival)`, description: `${t.fullName ?? t.name}: sus partidos contra el Unicaja y sus números esta temporada.` };
}

export default async function RivalPage({ params }: PageProps<"/rivales/[slug]">) {
  const { slug } = await params;
  const team = getTeam(slug);
  if (!team || slug === "unicaja") notFound();

  const vs = games.filter((g) => g.opponent === slug);
  const rec = record(vs);
  const oppAvg = averages(playedGames(vs).map((g) => g.boxScore!.opponent));
  const tables = standings.map((s) => ({ s, i: s.rows.findIndex((r) => r.team === slug) })).filter((x) => x.i >= 0);

  return (
    <Screen title={team.name} back={{ href: "/rivales/", label: "Rivales" }}>
      <div className="mx-4 mt-2 flex items-center gap-4 rounded-3xl bg-card p-4">
        <TeamLogo team={team} size={64} />
        <div>
          <div className="text-lg font-semibold">{team.fullName ?? team.name}</div>
          <div className="text-sm text-muted">
            {team.city} · {team.country}
          </div>
        </div>
      </div>

      {tables.length > 0 && (
        <div className="mx-4 mt-3 grid grid-cols-2 gap-2">
          {tables.map(({ s, i }) => (
            <StatBox key={s.competition} label={`Puesto ${getCompetition(s.competition).shortName}`} value={`${i + 1}.º`} accent />
          ))}
          {tables.map(({ s, i }) => (
            <StatBox key={`${s.competition}-r`} label="Balance" value={`${s.rows[i].won}-${s.rows[i].lost}`} />
          ))}
        </div>
      )}

      <SectionTitle>Contra el Unicaja esta temporada</SectionTitle>
      <p className="mx-8 mb-2 text-[15px] text-muted">
        {rec.won + rec.lost === 0
          ? "Todavía no se han enfrentado."
          : `El Unicaja lleva ${rec.won} ${rec.won === 1 ? "victoria" : "victorias"} y ${rec.lost} ${rec.lost === 1 ? "derrota" : "derrotas"} contra ellos.`}
      </p>
      <List strong inset className="!my-0">
        {vs.map((g) => (
          <GameRow key={g.id} game={g} />
        ))}
      </List>

      {oppAvg.games > 0 && (
        <>
          <SectionTitle>Sus números contra el Unicaja</SectionTitle>
          <div className="mx-4 grid grid-cols-3 gap-2">
            <StatBox label="Puntos" value={fmtNum(oppAvg.pts)} />
            <StatBox label={<StatLabel id="reb">Rebotes</StatLabel>} value={fmtNum(oppAvg.reb)} />
            <StatBox label={<StatLabel id="t3p" />} value={fmtPct(oppAvg.t3p)} />
          </div>
        </>
      )}
    </Screen>
  );
}
