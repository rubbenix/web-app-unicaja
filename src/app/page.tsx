import Link from "next/link";
import { games, getPlayer, getTeam, injuries, players, standings } from "@/lib/data";
import InjuryBadge from "@/components/InjuryBadge";
import { averages, finishedGames, fmtNum, gameScore, isWin, playerLines, record } from "@/lib/stats";
import { fmtLongDate, fmtTime } from "@/lib/format";
import GameRow from "@/components/GameRow";
import StatLabel from "@/components/StatLabel";
import { Card, CompBadge, SectionTitle, StatBox, TeamBadge } from "@/components/ui";

export default function Home() {
  const next = games.find((g) => g.status === "scheduled");
  const finished = finishedGames(games);
  const last = finished.at(-1);
  const streak = finished.slice(-5).map((g) => (isWin(g) ? "V" : "D"));
  const acb = standings.find((s) => s.competition === "acb")!;
  const acbPos = acb.rows.findIndex((r) => r.team === "unicaja") + 1;
  const acbRec = record(games.filter((g) => g.competition === "acb"));

  const avgs = players.filter((p) => playerLines(games, p.slug).length > 0).map((p) => ({ p, a: averages(playerLines(games, p.slug).map((x) => x.line)) }));
  const leader = (key: "pts" | "reb" | "ast" | "val") => avgs.toSorted((x, y) => y.a[key] - x.a[key])[0];
  const leaders = [
    { key: "pts", label: "Puntos" },
    { key: "reb", label: "Rebotes" },
    { key: "ast", label: "Asistencias" },
    { key: "val", label: "Valoración" },
  ] as const;

  return (
    <>
      {next && (
        <Card className="border-uni-green/40">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>PRÓXIMO PARTIDO</span>
            <CompBadge id={next.competition} />
          </div>
          <div className="mt-3 flex items-center justify-center gap-4">
            <TeamBadge shortName="UNI" highlight />
            <span className="text-muted">{next.home ? "vs" : "en"}</span>
            <TeamBadge shortName={getTeam(next.opponent)!.shortName} />
          </div>
          <p className="mt-3 text-center font-semibold">{getTeam(next.opponent)!.name}</p>
          <p className="text-center text-sm text-muted capitalize">
            {fmtLongDate(next.date)} · {fmtTime(next.date)}
          </p>
          <p className="text-center text-xs text-muted">
            {next.round} · {next.home ? "En casa" : "Fuera"} · {next.venue}
          </p>
        </Card>
      )}

      {injuries.length > 0 && (
        <>
          <SectionTitle>Parte médico</SectionTitle>
          <Card className="py-1">
            {injuries.map((i) => {
              const p = getPlayer(i.player)!;
              return (
                <Link key={i.player} href={`/plantilla/${p.slug}`} className="block border-b border-line py-2 text-sm last:border-0">
                  <span className="text-muted">{p.number}</span> {p.name}
                  <InjuryBadge injury={i} />
                  <span className="block text-xs text-muted">{i.description}</span>
                </Link>
              );
            })}
          </Card>
        </>
      )}

      <div className="mt-4 grid grid-cols-3 gap-2">
        <StatBox
          label="Últimos 5"
          value={
            <span className="flex justify-center gap-0.5 text-sm">
              {streak.map((r, i) => (
                <span key={i} className={`rounded px-1 ${r === "V" ? "bg-uni-green text-black" : "bg-red-600 text-white"}`}>{r}</span>
              ))}
            </span>
          }
        />
        <StatBox label="Balance ACB" value={`${acbRec.won}-${acbRec.lost}`} />
        <StatBox label="Puesto en ACB" value={`${acbPos}.º`} />
      </div>

      {last && (
        <>
          <SectionTitle>Último resultado</SectionTitle>
          <Card className="py-0">
            <GameRow game={last} />
          </Card>
          <p className="mt-1 text-xs text-muted">
            {gameScore(last)!.unicaja > gameScore(last)!.opponent ? "Victoria" : "Derrota"}. Toca el partido para ver sus estadísticas.
          </p>
        </>
      )}

      <SectionTitle>Líderes del equipo (media por partido)</SectionTitle>
      <div className="grid grid-cols-2 gap-2">
        {leaders.map(({ key, label }) => {
          const l = leader(key);
          return (
            <Link key={key} href={`/plantilla/${l.p.slug}`}>
              <Card className="h-full">
                <div className="text-xs text-muted">
                  <StatLabel id={key}>{label}</StatLabel>
                </div>
                <div className="text-2xl font-bold text-uni-green">{fmtNum(l.a[key])}</div>
                <div className="truncate text-sm">{l.p.name}</div>
              </Card>
            </Link>
          );
        })}
      </div>

      <SectionTitle>¿Eres nueva/o en el baloncesto?</SectionTitle>
      <Link href="/aprende">
        <Card className="border-uni-purple/40">
          <p className="font-medium">Empieza por aquí 📖</p>
          <p className="text-sm text-muted">Reglas básicas, posiciones y qué significa cada estadística.</p>
        </Card>
      </Link>
    </>
  );
}
