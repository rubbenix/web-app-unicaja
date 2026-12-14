import { allPlayers, games, getInjury } from "@/lib/data";
import { averages, fmtNum, fmtPct, playedGames, playerLines, points, record, teamTotals } from "@/lib/stats";
import StatLabel from "@/components/StatLabel";
import { Card, PageTitle, SectionTitle, StatBox } from "@/components/ui";
import RankingTable, { type RankingRow } from "./RankingTable";
import TeamChart from "./TeamChart";

export default function EstadisticasPage() {
  const played = playedGames(games);
  const team = averages(played.map((g) => teamTotals(g.boxScore!.unicaja)));
  const opp = averages(played.map((g) => g.boxScore!.opponent));
  const rec = record(games);

  const rows: RankingRow[] = allPlayers.map((p) => {
    const a = averages(playerLines(games, p.slug).map((l) => l.line));
    return { slug: p.slug, name: p.name, number: p.number, injury: getInjury(p.slug), ...a };
  }).filter((r) => r.games > 0);

  const chart = played.map((g) => ({
    label: g.round.replace("Jornada ", "J"),
    Unicaja: g.boxScore!.unicaja.reduce((a, l) => a + points(l), 0),
    Rival: points(g.boxScore!.opponent),
  }));

  return (
    <>
      <PageTitle subtitle={`${rec.won} victorias y ${rec.lost} derrotas · Datos oficiales de la Liga Endesa (acb.com)`}>Estadísticas</PageTitle>

      <SectionTitle>Equipo (media por partido)</SectionTitle>
      <div className="grid grid-cols-3 gap-2">
        <StatBox label={<>Puntos a favor</>} value={fmtNum(team.pts)} />
        <StatBox label={<>Puntos en contra</>} value={fmtNum(opp.pts)} />
        <StatBox label={<StatLabel id="reb">Rebotes</StatLabel>} value={fmtNum(team.reb)} />
        <StatBox label={<StatLabel id="ast">Asistencias</StatLabel>} value={fmtNum(team.ast)} />
        <StatBox label={<StatLabel id="per">Pérdidas</StatLabel>} value={fmtNum(team.tov)} />
        <StatBox label={<StatLabel id="rob">Robos</StatLabel>} value={fmtNum(team.stl)} />
        <StatBox label={<StatLabel id="t2p" />} value={fmtPct(team.t2p)} />
        <StatBox label={<StatLabel id="t3p" />} value={fmtPct(team.t3p)} />
        <StatBox label={<StatLabel id="tlp" />} value={fmtPct(team.ftp)} />
      </div>

      <SectionTitle>Puntos por partido</SectionTitle>
      <Card>
        <TeamChart data={chart} />
      </Card>

      <SectionTitle>Jugadores</SectionTitle>
      <p className="mb-2 text-xs text-muted">Toca el nombre de una columna para ordenar. Toca la abreviatura subrayada para saber qué significa.</p>
      <RankingTable rows={rows} />
    </>
  );
}
