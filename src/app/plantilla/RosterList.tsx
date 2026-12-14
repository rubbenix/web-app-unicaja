"use client";

import Link from "next/link";
import { useState } from "react";
import type { Injury, Player, Position } from "@/types";
import InjuryBadge from "@/components/InjuryBadge";
import { fmtHeight } from "@/lib/format";

const POSITIONS: (Position | "Todos")[] = ["Todos", "Base", "Escolta", "Alero", "Ala-pívot", "Pívot"];

export default function RosterList({ players, injuries }: { players: Player[]; injuries: Injury[] }) {
  const [pos, setPos] = useState<(typeof POSITIONS)[number]>("Todos");
  const list = pos === "Todos" ? players : players.filter((p) => p.position === pos);
  return (
    <>
      <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4">
        {POSITIONS.map((p) => (
          <button
            key={p}
            onClick={() => setPos(p)}
            className={`shrink-0 rounded-full border px-3 py-1 text-sm ${pos === p ? "border-uni-green bg-uni-green text-black" : "border-line text-muted"}`}
          >
            {p}
          </button>
        ))}
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/plantilla/${p.slug}`} className="flex items-center gap-3 rounded-xl border border-line bg-card p-3">
              <span className="w-10 text-center text-2xl font-bold text-uni-green tabular-nums">{p.number}</span>
              <div className="min-w-0">
                <div className="truncate font-semibold">
                  {p.name}
                  <InjuryBadge injury={injuries.find((i) => i.player === p.slug)} />
                </div>
                <div className="text-xs text-muted">
                  {p.position} · {fmtHeight(p.heightCm)} · {p.age} años · {p.nationality}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
