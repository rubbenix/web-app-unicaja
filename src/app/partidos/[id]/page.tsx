import Link from "next/link";
import { notFound } from "next/navigation";
import { games, getGame, getPlayer, getTeam } from "@/lib/data";
import { fmtPct, gameScore, pct, playedGames, points, rebounds, teamTotals, valuation } from "@/lib/stats";
import { fmtLongDate, fmtMin, fmtTime } from "@/lib/format";
import type { TeamLine } from "@/types";
import StatLabel from "@/components/StatLabel";
import { Card, CompBadge, SectionTitle, TeamBadge } from "@/components/ui";

// Solo existen las páginas generadas en el build (exportación estática)
export const dynamicParams = false;

export function generateStaticParams() {
  return playedGames(games).map((g) => ({ id: g.id }));
}

const HEAD = ["min", "pts", "t2", "t3", "tl", "ro", "rd", "reb", "ast", "rob", "per", "tap", "fc", "fr", "pm", "val"];

export default async function GamePage({ params }: PageProps<"/partidos/[id]">) {
  const { id } = await params;
  const g = getGame(id);
  if (!g || !g.boxScore || !g.quarters) notFound();
  const opp = getTeam(g.opponent)!;
  const score = gameScore(g)!;
  const us = teamTotals(g.boxScore.unicaja);
  const them = g.boxScore.opponent;
  const lines = g.boxScore.unicaja.toSorted((a, b) => getPlayer(a.player)!.number - getPlayer(b.player)!.number);
  const [home, away] = g.home ? ["Unicaja", opp.name] : [opp.name, "Unicaja"];
  const [homeQ, awayQ] = g.home ? [g.quarters.unicaja, g.quarters.opponent] : [g.quarters.opponent, g.quarters.unicaja];
  const [homeS, awayS] = g.home ? [score.unicaja, score.opponent] : [score.opponent, score.unicaja];

  return (
    <>
      <Link href="/calendario" className="text-sm text-muted">← Calendario</Link>
      <Card className="mt-2">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>{g.round}</span>
          <CompBadge id={g.competition} />
        </div>
        <div className="mt-3 flex items-center justify-around">
          <div className="flex flex-col items-center gap-1">
            <TeamBadge shortName={g.home ? "UNI" : opp.shortName} highlight={g.home} />
            <span className="text-xs">{home}</span>
          </div>
          <div className="text-3xl font-bold tabular-nums">
            {homeS} - {awayS}
          </div>
          <div className="flex flex-col items-center gap-1">
            <TeamBadge shortName={g.home ? opp.shortName : "UNI"} highlight={!g.home} />
            <span className="text-xs">{away}</span>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted capitalize">
          {fmtLongDate(g.date)} · {fmtTime(g.date)} · {g.venue}
        </p>
        <p className={`mt-2 text-center text-sm font-semibold ${score.unicaja > score.opponent ? "text-uni-green" : "text-red-400"}`}>
          {score.unicaja > score.opponent ? "Victoria" : "Derrota"} del Unicaja por {Math.abs(score.unicaja - score.opponent)} puntos
        </p>
      </Card>

      <SectionTitle>Parciales por <StatLabel id="cuarto">cuarto</StatLabel></SectionTitle>
      <Card className="p-0">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Equipo</th><th>1.º</th><th>2.º</th><th>3.º</th><th>4.º</th><th>Total</th></tr>
            </thead>
            <tbody>
              {[[home, homeQ, homeS], [away, awayQ, awayS]].map(([n, q, s]) => (
                <tr key={n as string}>
                  <td>{n as string}</td>
                  {(q as number[]).map((x, i) => <td key={i}>{x}</td>)}
                  <td className="font-bold">{s as number}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <SectionTitle>Estadísticas del Unicaja</SectionTitle>
      <Card className="p-0">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Jugador</th>
                {HEAD.map((h) => <th key={h}><StatLabel id={h} /></th>)}
              </tr>
            </thead>
            <tbody>
              {lines.map((l) => {
                const p = getPlayer(l.player)!;
                return (
                  <tr key={l.player}>
                    <td>
                      <Link href={`/plantilla/${p.slug}`}>
                        <span className="text-muted">{p.number}</span> {p.name}
                      </Link>
                    </td>
                    <td>{fmtMin(l.min)}</td>
                    <td className="font-semibold">{points(l)}</td>
                    <td>{l.t2m}/{l.t2a}</td>
                    <td>{l.t3m}/{l.t3a}</td>
                    <td>{l.ftm}/{l.fta}</td>
                    <td>{l.ro}</td>
                    <td>{l.rd}</td>
                    <td>{rebounds(l)}</td>
                    <td>{l.ast}</td>
                    <td>{l.stl}</td>
                    <td>{l.tov}</td>
                    <td>{l.blk}</td>
                    <td>{l.fc}</td>
                    <td>{l.fr}</td>
                    <td>{l.pm > 0 ? `+${l.pm}` : l.pm}</td>
                    <td className="font-semibold">{valuation(l)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <SectionTitle>Comparación de equipos</SectionTitle>
      <TeamCompare us={us} them={them} oppName={opp.shortName} />
    </>
  );
}

function TeamCompare({ us, them, oppName }: { us: TeamLine; them: TeamLine; oppName: string }) {
  const rows: { id: string; a: string; b: string }[] = [
    { id: "t2p", a: fmtPct(pct(us.t2m, us.t2a)), b: fmtPct(pct(them.t2m, them.t2a)) },
    { id: "t3p", a: fmtPct(pct(us.t3m, us.t3a)), b: fmtPct(pct(them.t3m, them.t3a)) },
    { id: "tlp", a: fmtPct(pct(us.ftm, us.fta)), b: fmtPct(pct(them.ftm, them.fta)) },
    { id: "reb", a: String(rebounds(us)), b: String(rebounds(them)) },
    { id: "ro", a: String(us.ro), b: String(them.ro) },
    { id: "ast", a: String(us.ast), b: String(them.ast) },
    { id: "rob", a: String(us.stl), b: String(them.stl) },
    { id: "per", a: String(us.tov), b: String(them.tov) },
    { id: "tap", a: String(us.blk), b: String(them.blk) },
    { id: "val", a: String(valuation(us)), b: String(valuation(them)) },
  ];
  return (
    <Card className="py-1">
      <div className="grid grid-cols-3 border-b border-line py-2 text-xs text-muted">
        <span>UNI</span><span className="text-center">Estadística</span><span className="text-right">{oppName}</span>
      </div>
      {rows.map((r) => (
        <div key={r.id} className="grid grid-cols-3 border-b border-line py-2 text-sm last:border-0">
          <span className="font-semibold">{r.a}</span>
          <span className="text-center text-muted"><StatLabel id={r.id} /></span>
          <span className="text-right font-semibold">{r.b}</span>
        </div>
      ))}
    </Card>
  );
}
