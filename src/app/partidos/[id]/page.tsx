import Link from "next/link";
import { notFound } from "next/navigation";
import { games, getGame, getPlayer, getTeam } from "@/lib/data";
import { gameScore, pct, playedGames, points, rebounds, teamTotals, valuation } from "@/lib/stats";
import { fmtLongDate, fmtMin, fmtTime } from "@/lib/format";
import type { TeamLine } from "@/types";
import StatLabel from "@/components/StatLabel";
import { Card, CompBadge, PlayerPhoto, Screen, SectionTitle, TeamLogo } from "@/components/ui";

// Solo existen las páginas generadas en el build (exportación estática)
export const dynamicParams = false;

export function generateStaticParams() {
  return playedGames(games).map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/partidos/[id]">) {
  const g = getGame((await params).id);
  if (!g) return {};
  const opp = getTeam(g.opponent)?.name ?? g.opponent;
  const sc = gameScore(g);
  const title = g.home ? `Unicaja ${sc?.unicaja ?? ""}-${sc?.opponent ?? ""} ${opp}` : `${opp} ${sc?.opponent ?? ""}-${sc?.unicaja ?? ""} Unicaja`;
  return { title, description: `${title}: cuartos, estadísticas de equipo y de cada jugador (${fmtLongDate(g.date)}).` };
}

const HEAD = ["min", "pts", "t2", "t3", "tl", "ro", "rd", "reb", "ast", "rob", "per", "tap", "fc", "fr", "pm", "val"];

export default async function GamePage({ params }: PageProps<"/partidos/[id]">) {
  const { id } = await params;
  const g = getGame(id);
  if (!g || !g.boxScore || !g.quarters) notFound();
  const opp = getTeam(g.opponent)!;
  const uni = getTeam("unicaja");
  const score = gameScore(g)!;
  const won = score.unicaja > score.opponent;
  const us = teamTotals(g.boxScore.unicaja);
  const them = g.boxScore.opponent;
  const lines = g.boxScore.unicaja.toSorted((a, b) => points(b) - points(a));
  const homeT = g.home ? uni : opp;
  const awayT = g.home ? opp : uni;
  const [homeQ, awayQ] = g.home ? [g.quarters.unicaja, g.quarters.opponent] : [g.quarters.opponent, g.quarters.unicaja];
  const [homeS, awayS] = g.home ? [score.unicaja, score.opponent] : [score.opponent, score.unicaja];
  const top = lines[0];
  const topP = top && getPlayer(top.player);

  return (
    <Screen title={g.round} back={{ href: "/calendario/", label: "Partidos" }}>
      <section className="mx-4 mt-2 rounded-3xl bg-card p-5">
        <div className="flex items-center justify-between text-xs text-muted">
          <CompBadge id={g.competition} />
          <span>FINAL</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex w-24 flex-col items-center gap-2">
            <TeamLogo team={homeT} size={56} />
            <span className="text-center text-sm font-semibold">{homeT?.name}</span>
          </div>
          <div className="flex items-baseline gap-3 text-4xl font-bold tabular-nums">
            <span className={homeS > awayS ? "" : "text-muted"}>{homeS}</span>
            <span className="text-xl text-muted">-</span>
            <span className={awayS > homeS ? "" : "text-muted"}>{awayS}</span>
          </div>
          <div className="flex w-24 flex-col items-center gap-2">
            <TeamLogo team={awayT} size={56} />
            <span className="text-center text-sm font-semibold">{awayT?.name}</span>
          </div>
        </div>
        <p className={`mt-4 text-center text-sm font-semibold ${won ? "text-uni-green" : "text-[#ff6961]"}`}>
          {won ? "Victoria" : "Derrota"} del Unicaja por {Math.abs(score.unicaja - score.opponent)} puntos
        </p>
        <p className="mt-1 text-center text-xs text-muted">
          {fmtLongDate(g.date)} · {fmtTime(g.date)}
        </p>
        <p className="text-center text-xs text-muted">{g.venue}</p>
      </section>

      {topP && (
        <Link href={`/plantilla/${topP.slug}/`} className="mx-4 mt-3 flex items-center gap-3 rounded-2xl bg-card p-3 active:opacity-70">
          <PlayerPhoto photo={topP.photo} number={topP.number} size={44} />
          <div className="flex-1">
            <div className="text-xs text-muted">MÁXIMO ANOTADOR DEL UNICAJA</div>
            <div className="font-semibold">{topP.name}</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-uni-green">{points(top)}</div>
            <div className="text-xs text-muted">{valuation(top)} de valoración</div>
          </div>
        </Link>
      )}

      <SectionTitle>Parciales por <StatLabel id="cuarto">cuarto</StatLabel></SectionTitle>
      <Card className="overflow-hidden p-0">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Equipo</th><th>1.º</th><th>2.º</th><th>3.º</th><th>4.º</th>{homeQ.length > 4 && <th>Pró.</th>}<th>Total</th></tr>
            </thead>
            <tbody>
              {([[homeT, homeQ, homeS], [awayT, awayQ, awayS]] as const).map(([t, q, s]) => (
                <tr key={t?.slug}>
                  <td className="font-medium">{t?.shortName}</td>
                  {q.map((x, i) => <td key={i}>{x}</td>)}
                  <td className="font-bold">{s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <SectionTitle>Comparación de equipos</SectionTitle>
      <TeamCompare us={us} them={them} oppName={opp.shortName} />

      <SectionTitle>Estadísticas del Unicaja</SectionTitle>
      <Card className="overflow-hidden p-0">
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
                const p = getPlayer(l.player);
                return (
                  <tr key={l.player}>
                    <td>
                      <Link href={`/plantilla/${l.player}/`} className="font-medium">
                        <span className="text-muted">{p?.number}</span> {p?.name ?? l.player}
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
                    <td className="font-semibold text-uni-green">{valuation(l)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
      <p className="mx-8 mt-2 text-xs text-muted">Desliza la tabla hacia los lados. Toca una abreviatura para saber qué significa.</p>
    </Screen>
  );
}

/** Barras enfrentadas al estilo de Apple Sports. */
function TeamCompare({ us, them, oppName }: { us: TeamLine; them: TeamLine; oppName: string }) {
  const rows: { id: string; a: number; b: number; pct?: boolean; lowerIsBetter?: boolean }[] = [
    { id: "t2p", a: pct(us.t2m, us.t2a) ?? 0, b: pct(them.t2m, them.t2a) ?? 0, pct: true },
    { id: "t3p", a: pct(us.t3m, us.t3a) ?? 0, b: pct(them.t3m, them.t3a) ?? 0, pct: true },
    { id: "tlp", a: pct(us.ftm, us.fta) ?? 0, b: pct(them.ftm, them.fta) ?? 0, pct: true },
    { id: "reb", a: rebounds(us), b: rebounds(them) },
    { id: "ro", a: us.ro, b: them.ro },
    { id: "ast", a: us.ast, b: them.ast },
    { id: "rob", a: us.stl, b: them.stl },
    { id: "per", a: us.tov, b: them.tov, lowerIsBetter: true },
    { id: "tap", a: us.blk, b: them.blk },
  ];
  const fmt = (v: number, isPct?: boolean) => (isPct ? `${v.toFixed(0)}%` : String(v));
  return (
    <Card className="space-y-4">
      <div className="flex justify-between text-xs font-semibold">
        <span className="text-uni-green">UNICAJA</span>
        <span className="text-muted">{oppName}</span>
      </div>
      {rows.map((r) => {
        const total = r.a + r.b || 1;
        const aBetter = r.lowerIsBetter ? r.a < r.b : r.a > r.b;
        const bBetter = r.lowerIsBetter ? r.b < r.a : r.b > r.a;
        return (
          <div key={r.id}>
            <div className="flex items-center justify-between text-sm">
              <span className={`w-12 font-semibold tabular-nums ${aBetter ? "text-white" : "text-muted"}`}>{fmt(r.a, r.pct)}</span>
              <span className="text-xs text-muted"><StatLabel id={r.id} /></span>
              <span className={`w-12 text-right font-semibold tabular-nums ${bBetter ? "text-white" : "text-muted"}`}>{fmt(r.b, r.pct)}</span>
            </div>
            <div className="mt-1.5 flex h-1.5 gap-1">
              <div className="flex flex-1 justify-end overflow-hidden rounded-full bg-[#2c2c2e]">
                <div className={`h-full rounded-full ${aBetter ? "bg-uni-green" : "bg-[#636366]"}`} style={{ width: `${(r.a / total) * 100}%` }} />
              </div>
              <div className="flex flex-1 overflow-hidden rounded-full bg-[#2c2c2e]">
                <div className={`h-full rounded-full ${bBetter ? "bg-white" : "bg-[#636366]"}`} style={{ width: `${(r.b / total) * 100}%` }} />
              </div>
            </div>
          </div>
        );
      })}
    </Card>
  );
}
