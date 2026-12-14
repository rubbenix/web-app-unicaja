import Link from "next/link";
import { notFound } from "next/navigation";
import { allPlayers, games, getInjury, getPlayer, getTeam, glossary } from "@/lib/data";
import { averages, fmtNum, fmtPct, playerLines, points, valuation } from "@/lib/stats";
import { fmtDate, fmtHeight, fmtMin } from "@/lib/format";
import type { CompetitionId } from "@/types";
import StatLabel from "@/components/StatLabel";
import { Card, CompBadge, SectionTitle, StatBox } from "@/components/ui";
import PlayerChart from "./PlayerChart";
import InjuryBadge, { InjuryNotice } from "@/components/InjuryBadge";

// Solo existen las páginas generadas en el build (exportación estática)
export const dynamicParams = false;

export function generateStaticParams() {
  return allPlayers.map((p) => ({ slug: p.slug }));
}

const POSITION_ID: Record<string, string> = {
  Base: "base", Escolta: "escolta", Alero: "alero", "Ala-pívot": "ala-pivot", "Pívot": "pivot",
};

export default async function PlayerPage({ params }: PageProps<"/plantilla/[slug]">) {
  const { slug } = await params;
  const p = getPlayer(slug);
  if (!p) notFound();

  const lines = playerLines(games, slug);
  const all = averages(lines.map((l) => l.line));
  const comps = (["acb", "bcl", "supercopa", "copa"] as CompetitionId[])
    .map((c) => ({ c, a: averages(lines.filter((l) => l.game.competition === c).map((l) => l.line)) }))
    .filter((x) => x.a.games > 0);
  const pos = glossary.find((g) => g.id === POSITION_ID[p.position]);
  const chart = lines.map(({ game, line }) => ({
    label: getTeam(game.opponent)!.shortName,
    PTS: points(line),
    VAL: valuation(line),
  }));

  return (
    <>
      <Link href="/plantilla" className="text-sm text-muted">← Plantilla</Link>
      <div className="mt-2 flex items-center gap-4">
        <span className="text-5xl font-bold text-uni-green tabular-nums">{p.number}</span>
        <div>
          <h1 className="text-2xl font-bold">
            {p.name}
            <InjuryBadge injury={getInjury(p.slug)} />
          </h1>
          <p className="text-sm text-muted">
            {p.position} · {fmtHeight(p.heightCm)}{p.age ? ` · ${p.age} años` : ""}{p.nationality ? ` · ${p.nationality}` : ""}
            {!p.active && " · Ya no está en la plantilla"}
          </p>
        </div>
      </div>

      <InjuryNotice injury={getInjury(p.slug)} />

      {pos && (
        <Card className="mt-4">
          <p className="text-xs text-muted">¿QUÉ HACE UN {p.position.toUpperCase()}?</p>
          <p className="mt-1 text-sm">{pos.long}</p>
        </Card>
      )}

      <SectionTitle>Medias de la temporada ({all.games} partidos)</SectionTitle>
      <div className="grid grid-cols-4 gap-2">
        <StatBox label={<StatLabel id="pts" />} value={fmtNum(all.pts)} />
        <StatBox label={<StatLabel id="reb" />} value={fmtNum(all.reb)} />
        <StatBox label={<StatLabel id="ast" />} value={fmtNum(all.ast)} />
        <StatBox label={<StatLabel id="val" />} value={fmtNum(all.val)} />
        <StatBox label={<StatLabel id="min" />} value={fmtNum(all.min)} />
        <StatBox label={<StatLabel id="rob" />} value={fmtNum(all.stl)} />
        <StatBox label={<StatLabel id="tap" />} value={fmtNum(all.blk)} />
        <StatBox label={<StatLabel id="pm" />} value={fmtNum(all.pm)} />
      </div>

      <SectionTitle>Tiro</SectionTitle>
      <div className="grid grid-cols-3 gap-2">
        <StatBox label={<StatLabel id="t2p" />} value={fmtPct(all.t2p)} />
        <StatBox label={<StatLabel id="t3p" />} value={fmtPct(all.t3p)} />
        <StatBox label={<StatLabel id="tlp" />} value={fmtPct(all.ftp)} />
      </div>

      <SectionTitle>Por competición</SectionTitle>
      <Card className="p-0">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Comp.</th>
                <th><StatLabel id="pj" /></th>
                <th><StatLabel id="min" /></th>
                <th><StatLabel id="pts" /></th>
                <th><StatLabel id="reb" /></th>
                <th><StatLabel id="ast" /></th>
                <th><StatLabel id="t2p" /></th>
                <th><StatLabel id="t3p" /></th>
                <th><StatLabel id="tlp" /></th>
                <th><StatLabel id="val" /></th>
              </tr>
            </thead>
            <tbody>
              {comps.map(({ c, a }) => (
                <tr key={c}>
                  <td><CompBadge id={c} /></td>
                  <td>{a.games}</td>
                  <td>{fmtNum(a.min)}</td>
                  <td>{fmtNum(a.pts)}</td>
                  <td>{fmtNum(a.reb)}</td>
                  <td>{fmtNum(a.ast)}</td>
                  <td>{fmtPct(a.t2p)}</td>
                  <td>{fmtPct(a.t3p)}</td>
                  <td>{fmtPct(a.ftp)}</td>
                  <td>{fmtNum(a.val)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <SectionTitle>Evolución partido a partido</SectionTitle>
      <Card>
        <PlayerChart data={chart} />
      </Card>

      <SectionTitle>Partido a partido</SectionTitle>
      <Card className="p-0">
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
                    <Link href={`/partidos/${game.id}`} className="text-uni-green">
                      {game.home ? "vs" : "@"} {getTeam(game.opponent)!.shortName}
                    </Link>{" "}
                    <span className="text-xs text-muted">{fmtDate(game.date)}</span>
                  </td>
                  <td>{fmtMin(line.min)}</td>
                  <td>{points(line)}</td>
                  <td>{line.t2m}/{line.t2a}</td>
                  <td>{line.t3m}/{line.t3a}</td>
                  <td>{line.ftm}/{line.fta}</td>
                  <td>{line.ro + line.rd}</td>
                  <td>{line.ast}</td>
                  <td>{valuation(line)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
