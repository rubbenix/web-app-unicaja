"use client";

import Link from "next/link";
import { useState } from "react";
import type { Averages } from "@/lib/stats";
import { fmtNum, fmtPct } from "@/lib/stats";
import StatLabel from "@/components/StatLabel";
import { Card } from "@/components/ui";
import InjuryBadge from "@/components/InjuryBadge";
import type { Injury } from "@/types";

export type RankingRow = Averages & { slug: string; name: string; number: number; injury?: Injury };
type Key = "games" | "min" | "pts" | "reb" | "ast" | "stl" | "blk" | "tov" | "t2p" | "t3p" | "ftp" | "pm" | "val";

const COLS: { key: Key; glossary: string; pct?: boolean; int?: boolean }[] = [
  { key: "games", glossary: "pj", int: true },
  { key: "min", glossary: "min" },
  { key: "pts", glossary: "pts" },
  { key: "reb", glossary: "reb" },
  { key: "ast", glossary: "ast" },
  { key: "stl", glossary: "rob" },
  { key: "blk", glossary: "tap" },
  { key: "tov", glossary: "per" },
  { key: "t2p", glossary: "t2p", pct: true },
  { key: "t3p", glossary: "t3p", pct: true },
  { key: "ftp", glossary: "tlp", pct: true },
  { key: "pm", glossary: "pm" },
  { key: "val", glossary: "val" },
];

export default function RankingTable({ rows }: { rows: RankingRow[] }) {
  const [sort, setSort] = useState<Key>("val");
  const sorted = rows.toSorted((a, b) => (b[sort] ?? -1) - (a[sort] ?? -1));
  return (
    <Card className="p-0">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Jugador</th>
              {COLS.map((c) => (
                <th key={c.key} className={sort === c.key ? "text-uni-green!" : ""}>
                  <button onClick={() => setSort(c.key)} className="mr-0.5" aria-label="Ordenar">⇅</button>
                  <StatLabel id={c.glossary} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={r.slug}>
                <td>
                  <Link href={`/plantilla/${r.slug}`}>
                    <span className="text-muted">{r.number}</span> {r.name}
                  </Link>
                  <InjuryBadge injury={r.injury} />
                </td>
                {COLS.map((c) => (
                  <td key={c.key} className={sort === c.key ? "font-semibold text-uni-green" : ""}>
                    {c.pct ? fmtPct(r[c.key] as number | null) : c.int ? r[c.key] : fmtNum(r[c.key] as number)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
