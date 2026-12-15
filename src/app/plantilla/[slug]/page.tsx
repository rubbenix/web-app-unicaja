import Link from "next/link";
import { notFound } from "next/navigation";
import { allPlayers, games, getInjury, getPlayer, getTeam, glossary } from "@/lib/data";
import { averages, fmtNum, fmtPct, playerLines, points, valuation } from "@/lib/stats";
import { fmtDate, fmtHeight, fmtMin } from "@/lib/format";
import type { CompetitionId } from "@/types";
import StatLabel from "@/components/StatLabel";
import InjuryBadge, { InjuryNotice } from "@/components/InjuryBadge";
import { Card, CompBadge, PlayerPhoto, Screen, SectionTitle, StatBox } from "@/components/ui";
import { PlayerChart } from "@/components/lazyCharts";

// Solo existen las páginas generadas en el build (exportación estática)
export const dynamicParams = false;

export function generateStaticParams() {
  return allPlayers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/plantilla/[slug]">) {
  const p = getPlayer((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} (#${p.number})`,
    description: `${p.name}, ${p.position.toLowerCase()} del Unicaja: estadísticas, promedios y evolución partido a partido.`,
  };
}

const POSITION_ID: Record<string, string> = {
  Base: "base", Escolta: "escolta", Alero: "alero", "Ala-pívot": "ala-pivot", "Pívot": "pivot",
};

export default async function PlayerPage({ params }: PageProps<"/plantilla/[slug]">) {
  const { slug } = await params;
  const p = getPlayer(slug);
  if (!p) notFound();

  const injury = getInjury(slug);
  const lines = playerLines(games, slug);
  const all = averages(lines.map((l) => l.line));
  const comps = (["acb", "bcl", "supercopa", "copa"] as CompetitionId[])
    .map((c) => ({ c, a: averages(lines.filter((l) => l.game.competition === c).map((l) => l.line)) }))
    .filter((x) => x.a.games > 0);
  const pos = glossary.find((g) => g.id === POSITION_ID[p.position]);
  const chart = lines.map(({ game, line }) => ({
    label: getTeam(game.opponent)?.shortName ?? "",
    PTS: points(line),
    VAL: valuation(line),
  }));

  return (
    <Screen title={p.name} back={{ href: "/plantilla/", label: "Plantilla" }}>
      <div className="mx-4 mt-2 flex items-center gap-4 rounded-3xl bg-gradient-to-br from-[#0a6b3a] to-[#2a1840] p-4">
        <PlayerPhoto photo={p.photo} number={p.number} size={96} />
        <div className="min-w-0">
          <div className="text-4xl leading-none font-bold text-uni-green tabular-nums">#{p.number}</div>
          <div className="mt-1 text-lg font-semibold">
            {p.position}
            <InjuryBadge injury={injury} />
          </div>
          <div className="text-sm text-white/70">
            {fmtHeight(p.heightCm)}
            {p.age ? ` · ${p.age} años` : ""}
            {p.nationality ? ` · ${p.nationality}` : ""}
          </div>
          {!p.active && <div className="text-xs text-muted">Ya no está en la plantilla</div>}
        </div>
      </div>

      <InjuryNotice injury={injury} />

      <SectionTitle>Medias de la temporada · {all.games} partidos</SectionTitle>
      <div className="mx-4 grid grid-cols-4 gap-2">
        <StatBox label={<StatLabel id="pts" />} value={fmtNum(all.pts)} accent />
        <StatBox label={<StatLabel id="reb" />} value={fmtNum(all.reb)} />
        <StatBox label={<StatLabel id="ast" />} value={fmtNum(all.ast)} />
        <StatBox label={<StatLabel id="val" />} value={fmtNum(all.val)} accent />
        <StatBox label={<StatLabel id="min" />} value={fmtNum(all.min)} />
        <StatBox label={<StatLabel id="rob" />} value={fmtNum(all.stl)} />
        <StatBox label={<StatLabel id="tap" />} value={fmtNum(all.blk)} />
        <StatBox label={<StatLabel id="pm" />} value={fmtNum(all.pm)} />
      </div>

      <SectionTitle>Tiro</SectionTitle>
      <Card className="space-y-3">
        {[
          { id: "t2p", label: "Tiros de 2", v: all.t2p, made: all.t2m, att: all.t2a },
          { id: "t3p", label: "Triples", v: all.t3p, made: all.t3m, att: all.t3a },
          { id: "tlp", label: "Tiros libres", v: all.ftp, made: all.ftm, att: all.fta },
        ].map((r) => (
          <div key={r.id}>
            <div className="flex justify-between text-sm">
              <StatLabel id={r.id}>{r.label}</StatLabel>
              <span className="font-semibold tabular-nums">
                {fmtPct(r.v)} <span className="font-normal text-muted">({fmtNum(r.made)}/{fmtNum(r.att)} por partido)</span>
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#3a3a3c]">
              <div className="h-full rounded-full bg-uni-green" style={{ width: `${r.v ?? 0}%` }} />
            </div>
          </div>
        ))}
      </Card>

      {pos && (
        <>
          <SectionTitle>¿Qué hace un {p.position.toLowerCase()}?</SectionTitle>
          <Card>
            <p className="text-[15px] leading-relaxed text-[#d1d1d6]">{pos.long}</p>
          </Card>
        </>
      )}

      {chart.length > 0 && (
        <>
          <SectionTitle>Evolución partido a partido</SectionTitle>
          <Card>
            <PlayerChart data={chart} />
          </Card>
        </>
      )}

      {comps.length > 1 && (
        <>
          <SectionTitle>Por competición</SectionTitle>
          <Card className="overflow-hidden p-0">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Comp.</th>
                    <th><StatLabel id="pj" /></th>
                    <th><StatLabel id="pts" /></th>
                    <th><StatLabel id="reb" /></th>
                    <th><StatLabel id="ast" /></th>
                    <th><StatLabel id="val" /></th>
                  </tr>
                </thead>
                <tbody>
                  {comps.map(({ c, a }) => (
                    <tr key={c}>
                      <td><CompBadge id={c} /></td>
                      <td>{a.games}</td>
                      <td>{fmtNum(a.pts)}</td>
                      <td>{fmtNum(a.reb)}</td>
                      <td>{fmtNum(a.ast)}</td>
                      <td>{fmtNum(a.val)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {lines.length > 0 && (
        <>
          <SectionTitle>Partido a partido</SectionTitle>
          <Card className="overflow-hidden p-0">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Rival</th>
                    <th><StatLabel id="min" /></th>
                    <th><StatLabel id="pts" /></th>
                    <th><StatLabel id="t2" /></th>
                    <th><StatLabel id="t3" /></th>
                    <th><StatLabel id="tl" /></th>
                    <th><StatLabel id="reb" /></th>
                    <th><StatLabel id="ast" /></th>
                    <th><StatLabel id="val" /></th>
                  </tr>
                </thead>
                <tbody>
                  {lines.toReversed().map(({ game, line }) => (
                    <tr key={game.id}>
                      <td>
                        <Link href={`/partidos/${game.id}/`} className="font-medium text-uni-green">
                          {game.home ? "vs" : "@"} {getTeam(game.opponent)?.shortName}
                        </Link>{" "}
                        <span className="text-xs text-muted">{fmtDate(game.date)}</span>
                      </td>
                      <td>{fmtMin(line.min)}</td>
                      <td className="font-semibold">{points(line)}</td>
                      <td>{line.t2m}/{line.t2a}</td>
                      <td>{line.t3m}/{line.t3a}</td>
                      <td>{line.ftm}/{line.fta}</td>
                      <td>{line.ro + line.rd}</td>
                      <td>{line.ast}</td>
                      <td className="font-semibold">{valuation(line)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
      {lines.length === 0 && <p className="mx-8 mt-6 text-sm text-muted">Todavía no ha jugado esta temporada.</p>}
    </Screen>
  );
}
