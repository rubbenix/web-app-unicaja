"use client";

import { useState } from "react";
import type { Injury, Player, Position } from "@/types";
import { fmtHeight } from "@/lib/format";
import InjuryBadge from "@/components/InjuryBadge";
import { LinkItem, List } from "@/components/ios";
import { PlayerPhoto } from "@/components/ui";

const FILTERS: (Position | "Todos")[] = ["Todos", "Base", "Escolta", "Alero", "Ala-pívot", "Pívot"];

export default function RosterList({ players, injuries }: { players: Player[]; injuries: Injury[] }) {
  const [pos, setPos] = useState<(typeof FILTERS)[number]>("Todos");
  const list = pos === "Todos" ? players : players.filter((p) => p.position === pos);
  return (
    <>
      <div className="scroll-x mt-1 flex gap-2 px-4 pb-1">
        {FILTERS.map((p) => (
          <button
            key={p}
            onClick={() => setPos(p)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[15px] font-medium transition-colors ${pos === p ? "bg-uni-green text-black" : "bg-card text-white"}`}
          >
            {p}
          </button>
        ))}
      </div>
      <List strong inset className="!mt-3 !mb-0">
        {list.map((p) => (
          <LinkItem
            key={p.slug}
            href={`/plantilla/${p.slug}/`}
            media={<PlayerPhoto photo={p.photo} number={p.number} size={48} />}
            title={
              <span>
                {p.name}
                <InjuryBadge injury={injuries.find((i) => i.player === p.slug)} />
              </span>
            }
            footer={`${p.position} · ${fmtHeight(p.heightCm)} · ${p.age} años · ${p.nationality}`}
            after={<span className="text-[17px] font-bold text-uni-green tabular-nums">{p.number}</span>}
          />
        ))}
      </List>
    </>
  );
}
