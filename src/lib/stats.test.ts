import { describe, expect, it } from "vitest";
import { averages, gameScore, pct, points, teamTotals, valuation } from "./stats";
import type { Game, PlayerLine } from "@/types";

const line = (o: Partial<PlayerLine> = {}): PlayerLine => ({
  player: "x", min: 20, t2m: 3, t2a: 5, t3m: 2, t3a: 4, ftm: 4, fta: 5,
  ro: 1, rd: 4, ast: 3, stl: 1, tov: 2, blk: 1, blkr: 0, fc: 2, fr: 3, pm: 5, ...o,
});

describe("stats", () => {
  it("calcula puntos", () => {
    expect(points(line())).toBe(6 + 6 + 4);
  });

  it("calcula la valoración ACB", () => {
    // positivos: 16 pts + 5 reb + 3 ast + 1 rob + 1 tap + 3 fr = 29
    // negativos: fallados (2 + 2 + 1) + 2 per + 2 fc + 0 tap. recibidos = 9
    expect(valuation(line())).toBe(20);
  });

  it("porcentaje sin intentos devuelve null", () => {
    expect(pct(0, 0)).toBeNull();
    expect(pct(1, 4)).toBe(25);
  });

  it("los porcentajes medios salen de los totales", () => {
    const a = averages([line({ t3m: 1, t3a: 1 }), line({ t3m: 0, t3a: 3 })]);
    expect(a.t3p).toBe(25); // 1/4, no la media de 100% y 0%
    expect(a.games).toBe(2);
  });

  it("averages de lista vacía", () => {
    expect(averages([]).games).toBe(0);
  });

  it("suma totales de equipo", () => {
    expect(teamTotals([line(), line()]).t2m).toBe(6);
  });

  it("el marcador guardado tiene prioridad sobre los cuartos", () => {
    const g: Game = { id: "x", competition: "acb", round: "J1", date: "", home: true, opponent: "y", venue: "", status: "played",
      score: { unicaja: 80, opponent: 70 }, quarters: { unicaja: [1, 1, 1, 1], opponent: [1, 1, 1, 1] } };
    expect(gameScore(g)).toEqual({ unicaja: 80, opponent: 70 });
  });
});
