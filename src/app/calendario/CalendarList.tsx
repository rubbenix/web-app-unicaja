"use client";

import { useState } from "react";
import type { CompetitionId, Game } from "@/types";
import GameRow from "@/components/GameRow";
import { List, Segmented, SegmentedButton } from "@/components/ios";

const COMPS: { id: CompetitionId | "all"; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "acb", label: "Liga ACB" },
  { id: "copa", label: "Copa" },
  { id: "supercopa", label: "Supercopa" },
  { id: "bcl", label: "BCL" },
];

const EMPTY: Partial<Record<CompetitionId | "all", string>> = {
  copa: "La Copa del Rey se juega en febrero. Se clasifican los 8 primeros de la ACB al acabar la primera vuelta. Cuando el Unicaja tenga partidos, aparecerán aquí.",
  supercopa: "El Unicaja no ha jugado la Supercopa esta temporada.",
  bcl: "Todavía no hay datos de la BCL: acb.com solo publica las competiciones españolas. Está pendiente conectar otra fuente.",
};

export default function CalendarList({ games }: { games: Game[] }) {
  const [comp, setComp] = useState<CompetitionId | "all">("all");
  const [status, setStatus] = useState<"played" | "scheduled">("scheduled");
  let list = games.filter((g) => (comp === "all" || g.competition === comp) && g.status === status);
  if (status === "played") list = list.toReversed(); // lo más reciente arriba

  return (
    <>
      <div className="mx-4 mt-1">
        <Segmented strong rounded>
          <SegmentedButton active={status === "scheduled"} onClick={() => setStatus("scheduled")}>
            Próximos
          </SegmentedButton>
          <SegmentedButton active={status === "played"} onClick={() => setStatus("played")}>
            Resultados
          </SegmentedButton>
        </Segmented>
      </div>
      <div className="scroll-x mt-3 flex gap-2 px-4 pb-1">
        {COMPS.map((c) => (
          <button
            key={c.id}
            onClick={() => setComp(c.id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ${comp === c.id ? "bg-uni-green text-black" : "bg-card text-white"}`}
          >
            {c.label}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="mx-6 mt-6 rounded-2xl bg-card p-4 text-[15px] text-muted">{EMPTY[comp] ?? "No hay partidos."}</p>
      ) : (
        <List strong inset className="!mt-3">
          {list.map((g) => (
            <GameRow key={g.id} game={g} />
          ))}
        </List>
      )}
    </>
  );
}
