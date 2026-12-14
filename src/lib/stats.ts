import type { Game, PlayerLine, StandingRow, TeamLine } from "@/types";

type Line = TeamLine | PlayerLine;

export const points = (l: Line) => 2 * l.t2m + 3 * l.t3m + l.ftm;
export const rebounds = (l: Line) => l.ro + l.rd;

/** Valoración ACB: lo positivo menos lo negativo. */
export function valuation(l: Line): number {
  const missed = l.t2a - l.t2m + (l.t3a - l.t3m) + (l.fta - l.ftm);
  const blkr = "blkr" in l ? l.blkr : 0;
  return points(l) + rebounds(l) + l.ast + l.stl + l.blk + l.fr - missed - l.tov - l.fc - blkr;
}

/** Porcentaje 0-100, o null si no hay intentos. */
export const pct = (made: number, att: number): number | null => (att > 0 ? (made / att) * 100 : null);

export const fmtPct = (v: number | null) => (v === null ? "—" : `${v.toFixed(1)}%`);
export const fmtNum = (v: number, decimals = 1) => v.toFixed(decimals);

export const gameScore = (g: Game) => {
  if (g.score) return g.score;
  if (!g.quarters) return null;
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
  return { unicaja: sum(g.quarters.unicaja), opponent: sum(g.quarters.opponent) };
};

export const isWin = (g: Game) => {
  const s = gameScore(g);
  return s ? s.unicaja > s.opponent : null;
};

export interface Averages {
  games: number;
  min: number;
  pts: number;
  reb: number;
  ro: number;
  rd: number;
  ast: number;
  stl: number;
  tov: number;
  blk: number;
  fc: number;
  fr: number;
  pm: number;
  val: number;
  t2m: number;
  t2a: number;
  t3m: number;
  t3a: number;
  ftm: number;
  fta: number;
  t2p: number | null;
  t3p: number | null;
  ftp: number | null;
}

const EMPTY: Averages = {
  games: 0, min: 0, pts: 0, reb: 0, ro: 0, rd: 0, ast: 0, stl: 0, tov: 0, blk: 0, fc: 0, fr: 0, pm: 0, val: 0,
  t2m: 0, t2a: 0, t3m: 0, t3a: 0, ftm: 0, fta: 0, t2p: null, t3p: null, ftp: null,
};

/** Medias por partido a partir de una lista de líneas. Los porcentajes salen del total, no de la media de porcentajes. */
export function averages(lines: Line[]): Averages {
  const n = lines.length;
  if (n === 0) return EMPTY;
  const sum = (f: (l: Line) => number) => lines.reduce((a, l) => a + f(l), 0);
  const t = {
    t2m: sum((l) => l.t2m), t2a: sum((l) => l.t2a),
    t3m: sum((l) => l.t3m), t3a: sum((l) => l.t3a),
    ftm: sum((l) => l.ftm), fta: sum((l) => l.fta),
  };
  return {
    games: n,
    min: sum((l) => ("min" in l ? l.min : 0)) / n,
    pts: sum(points) / n,
    reb: sum(rebounds) / n,
    ro: sum((l) => l.ro) / n,
    rd: sum((l) => l.rd) / n,
    ast: sum((l) => l.ast) / n,
    stl: sum((l) => l.stl) / n,
    tov: sum((l) => l.tov) / n,
    blk: sum((l) => l.blk) / n,
    fc: sum((l) => l.fc) / n,
    fr: sum((l) => l.fr) / n,
    pm: sum((l) => ("pm" in l ? l.pm : 0)) / n,
    val: sum(valuation) / n,
    t2m: t.t2m / n, t2a: t.t2a / n, t3m: t.t3m / n, t3a: t.t3a / n, ftm: t.ftm / n, fta: t.fta / n,
    t2p: pct(t.t2m, t.t2a),
    t3p: pct(t.t3m, t.t3a),
    ftp: pct(t.ftm, t.fta),
  };
}

/** Suma las líneas de los jugadores para obtener los totales del equipo. */
export function teamTotals(lines: PlayerLine[]): TeamLine {
  const keys = ["t2m", "t2a", "t3m", "t3a", "ftm", "fta", "ro", "rd", "ast", "stl", "tov", "blk", "fc", "fr"] as const;
  return Object.fromEntries(keys.map((k) => [k, lines.reduce((a, l) => a + l[k], 0)])) as TeamLine;
}

/** Partidos jugados con estadísticas completas. */
export const playedGames = (games: Game[]) => games.filter((g) => g.status === "played" && g.boxScore);
/** Partidos jugados (tengan o no estadísticas). */
export const finishedGames = (games: Game[]) => games.filter((g) => g.status === "played" && gameScore(g));

export function playerLines(games: Game[], slug: string): { game: Game; line: PlayerLine }[] {
  return playedGames(games).flatMap((game) => {
    const line = game.boxScore!.unicaja.find((l) => l.player === slug);
    return line ? [{ game, line }] : [];
  });
}

export const record = (games: Game[]) => {
  const played = finishedGames(games);
  const won = played.filter((g) => isWin(g)).length;
  return { won, lost: played.length - won };
};

export const diff = (r: StandingRow) => r.pointsFor - r.pointsAgainst;
