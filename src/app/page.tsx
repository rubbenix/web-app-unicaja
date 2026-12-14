import Link from "next/link";
import { BookFill, ChevronRight, MusicNote } from "framework7-icons/react";
import { DATA_UPDATED, games, getPlayer, getTeam, injuries, players, standings } from "@/lib/data";
import { averages, finishedGames, fmtNum, isWin, playerLines, record } from "@/lib/stats";
import { fmtLongDate, fmtTime } from "@/lib/format";
import GameRow from "@/components/GameRow";
import InjuryBadge from "@/components/InjuryBadge";
import StatLabel from "@/components/StatLabel";
import { LinkItem, List } from "@/components/ios";
import { CompBadge, IconTile, PlayerPhoto, ResultPill, Screen, SectionHeading, SectionTitle, StatBox, TeamLogo } from "@/components/ui";

export default function Home() {
  const next = games.find((g) => g.status === "scheduled");
  const nextOpp = next && getTeam(next.opponent);
  const unicaja = getTeam("unicaja");
  const finished = finishedGames(games);
  const last5 = finished.slice(-5);
  const acb = standings.find((s) => s.competition === "acb")!;
  const acbPos = acb.rows.findIndex((r) => r.team === "unicaja") + 1;
  const acbRec = record(games.filter((g) => g.competition === "acb"));

  const avgs = players
    .filter((p) => playerLines(games, p.slug).length > 0)
    .map((p) => ({ p, a: averages(playerLines(games, p.slug).map((x) => x.line)) }));
  const leader = (key: "pts" | "reb" | "ast" | "val") => avgs.toSorted((x, y) => y.a[key] - x.a[key])[0];
  const leaders = [
    { key: "pts", label: "Puntos" },
    { key: "reb", label: "Rebotes" },
    { key: "ast", label: "Asistencias" },
    { key: "val", label: "Valoración" },
  ] as const;

  return (
    <Screen title="Unicaja" subtitle={`Actualizado: ${DATA_UPDATED}`}>
      {next && nextOpp && (
        <section className="mx-4 mt-2 overflow-hidden rounded-3xl bg-gradient-to-br from-[#00a651] via-[#0a6b3a] to-[#4b2378] p-5 shadow-xl">
          <div className="flex items-center justify-between text-xs font-semibold text-white/80">
            <span>PRÓXIMO PARTIDO</span>
            <span className="rounded-full bg-black/25 px-2 py-0.5">{next.round}</span>
          </div>
          <div className="mt-5 flex items-center justify-around">
            <div className="flex w-24 flex-col items-center gap-2">
              <TeamLogo team={next.home ? unicaja : nextOpp} size={60} />
              <span className="text-center text-sm font-semibold">{next.home ? "Unicaja" : nextOpp.name}</span>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold tabular-nums">{fmtTime(next.date)}</div>
              <div className="text-xs text-white/70">{next.home ? "En casa" : "Fuera"}</div>
            </div>
            <div className="flex w-24 flex-col items-center gap-2">
              <TeamLogo team={next.home ? nextOpp : unicaja} size={60} />
              <span className="text-center text-sm font-semibold">{next.home ? nextOpp.name : "Unicaja"}</span>
            </div>
          </div>
          <p className="mt-5 text-center text-sm font-medium">{fmtLongDate(next.date)}</p>
          <p className="text-center text-xs text-white/70">{next.venue}</p>
        </section>
      )}

      <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
        <StatBox label="Puesto ACB" value={`${acbPos}.º`} accent />
        <StatBox label="Balance" value={`${acbRec.won}-${acbRec.lost}`} />
        <StatBox
          label="Últimos 5"
          value={
            <span className="flex h-[27px] items-center justify-center gap-0.5">
              {last5.map((g) => (
                <ResultPill key={g.id} win={!!isWin(g)} />
              ))}
            </span>
          }
        />
      </div>

      {finished.length > 0 && (
        <>
          <SectionHeading>Últimos resultados</SectionHeading>
          <List strong inset className="!my-0">
            {finished.slice(-3).toReversed().map((g) => (
              <GameRow key={g.id} game={g} />
            ))}
          </List>
          <Link href="/calendario/" className="mx-8 mt-2 flex items-center text-[15px] text-uni-green">
            Ver todo el calendario <ChevronRight className="ml-0.5 size-3.5" />
          </Link>
        </>
      )}

      {injuries.length > 0 && (
        <>
          <SectionHeading>Parte médico</SectionHeading>
          <List strong inset className="!my-0">
            {injuries.map((i) => {
              const p = getPlayer(i.player)!;
              return (
                <LinkItem
                  key={i.player}
                  href={`/plantilla/${p.slug}/`}
                  media={<PlayerPhoto photo={p.photo} number={p.number} size={36} />}
                  title={p.name}
                  after={<InjuryBadge injury={i} />}
                  footer={i.description}
                />
              );
            })}
          </List>
        </>
      )}

      <SectionHeading>Líderes del equipo</SectionHeading>
      <div className="mx-4 grid grid-cols-2 gap-2">
        {leaders.map(({ key, label }) => {
          const l = leader(key);
          if (!l) return null;
          return (
            <Link key={key} href={`/plantilla/${l.p.slug}/`} className="flex items-center gap-3 rounded-2xl bg-card p-3 active:opacity-70">
              <PlayerPhoto photo={l.p.photo} number={l.p.number} size={44} />
              <div className="min-w-0">
                <div className="text-xs text-muted">
                  <StatLabel id={key}>{label}</StatLabel>
                </div>
                <div className="text-xl leading-tight font-bold text-uni-green">{fmtNum(l.a[key])}</div>
                <div className="truncate text-xs">{l.p.name}</div>
              </div>
            </Link>
          );
        })}
      </div>
      <p className="mx-8 mt-2 text-xs text-muted">Media por partido en la temporada.</p>

      <SectionTitle>Para fans nuevos</SectionTitle>
      <List strong inset className="!my-0">
        <LinkItem
          href="/aprende/"
          media={<IconTile className="bg-uni-purple"><BookFill className="size-4" /></IconTile>}
          title="Aprende baloncesto"
          footer="Reglas, posiciones y qué significa cada estadística"
        />
        <LinkItem
          href="/himno/"
          media={<IconTile className="bg-uni-green"><MusicNote className="size-4" /></IconTile>}
          title="Himno «Tu Bandera»"
          footer="Apréndetelo con Pablo López"
        />
      </List>

      {next && (
        <p className="mx-8 mt-6 text-center text-xs text-muted">
          <CompBadge id={next.competition} /> Datos oficiales de acb.com
        </p>
      )}
    </Screen>
  );
}

