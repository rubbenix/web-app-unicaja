"use client";

import { useState } from "react";
import type { Averages } from "@/lib/stats";
import { fmtNum, fmtPct } from "@/lib/stats";
import type { Injury } from "@/types";
import StatLabel from "@/components/StatLabel";
import InjuryBadge from "@/components/InjuryBadge";
import { LinkItem, List } from "@/components/ios";
import { Card, PlayerPhoto, SectionTitle } from "@/components/ui";

export type RankingRow = Averages & { slug: string; name: string; number: number; photo?: string; injury?: Injury };
type Key = "games" | "min" | "pts" | "reb" | "ast" | "stl" | "blk" | "tov" | "t2p" | "t3p" | "ftp" | "pm" | "val";

const COLS: { key: Key; glossary: string; label: string; pct?: boolean; int?: boolean; lowerIsBetter?: boolean }[] = [
  { key: "val", glossary: "val", label: "Valoración" },
  { key: "pts", glossary: "pts", label: "Puntos" },
  { key: "reb", glossary: "reb", label: "Rebotes" },
  { key: "ast", glossary: "ast", label: "Asistencias" },
  { key: "stl", glossary: "rob", label: "Robos" },
  { key: "blk", glossary: "tap", label: "Tapones" },
  { key: "t3p", glossary: "t3p", label: "Triples %", pct: true },
  { key: "t2p", glossary: "t2p", label: "Tiros de 2 %", pct: true },
  { key: "ftp", glossary: "tlp", label: "Libres %", pct: true },
  { key: "pm", glossary: "pm", label: "+/-" },
  { key: "min", glossary: "min", label: "Minutos" },
  { key: "tov", glossary: "per", label: "Pérdidas", lowerIsBetter: true },
  { key: "games", glossary: "pj", label: "Partidos", int: true },
];

const fmt = (c: (typeof COLS)[number], v: number | null) => (c.pct ? fmtPct(v) : c.int ? String(v) : fmtNum(v ?? 0));

export default function Ranking({ rows }: { rows: RankingRow[] }) {
  const [sort, setSort] = useState<Key>("val");
  const col = COLS.find((c) => c.key === sort)!;
  // En porcentajes, solo cuentan los que tiran al menos 1 vez por partido (si no, un 1/1 sería "el mejor")
  const eligible = col.pct
    ? rows.filter((r) => (sort === "t3p" ? r.t3a : sort === "t2p" ? r.t2a : r.fta) >= 1)
    : rows;
  const sorted = eligible.toSorted((a, b) =>
    col.lowerIsBetter ? (a[sort] ?? 99) - (b[sort] ?? 99) : (b[sort] ?? -1) - (a[sort] ?? -1),
  );

  return (
    <>
      <SectionTitle>Ranking de jugadores</SectionTitle>
      <div className="scroll-x flex gap-2 px-4 pb-1">
        {COLS.map((c) => (
          <button
            key={c.key}
            onClick={() => setSort(c.key)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ${sort === c.key ? "bg-uni-green text-black" : "bg-card text-white"}`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="mx-8 mt-2 text-xs text-muted">
        Media por partido · <StatLabel id={col.glossary}>¿Qué es «{col.label}»?</StatLabel>
        {col.pct && " · Mínimo 1 intento por partido"}
      </p>
      <List strong inset className="!mt-2">
        {sorted.map((r, i) => (
          <LinkItem
            key={r.slug}
            href={`/plantilla/${r.slug}/`}
            media={
              <span className="flex items-center gap-3">
                <span className={`w-5 text-right text-sm font-semibold tabular-nums ${i < 3 ? "text-uni-green" : "text-muted"}`}>{i + 1}</span>
                <PlayerPhoto photo={r.photo} number={r.number} size={38} />
              </span>
            }
            title={
              <span>
                {r.name}
                <InjuryBadge injury={r.injury} />
              </span>
            }
            footer={`${r.games} partidos · ${fmtNum(r.min)} min`}
            after={<span className="text-[17px] font-bold text-white tabular-nums">{fmt(col, r[sort])}</span>}
          />
        ))}
      </List>

      <SectionTitle>Tabla completa</SectionTitle>
      <Card className="overflow-hidden p-0">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Jugador</th>
                {COLS.map((c) => (
                  <th key={c.key} className={sort === c.key ? "!text-uni-green" : ""}>
                    <StatLabel id={c.glossary} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((r) => (
                <tr key={r.slug}>
                  <td className="font-medium">{r.name}</td>
                  {COLS.map((c) => (
                    <td key={c.key} className={sort === c.key ? "font-semibold text-uni-green" : ""}>
                      {fmt(c, r[c.key] as number | null)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
