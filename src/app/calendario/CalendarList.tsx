"use client";

import { useState } from "react";
import type { CompetitionId, Game } from "@/types";
import GameRow from "@/components/GameRow";
import { Card } from "@/components/ui";

const COMPS: { id: CompetitionId | "all"; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "acb", label: "ACB" },
  { id: "bcl", label: "BCL" },
  { id: "supercopa", label: "Supercopa" },
  { id: "copa", label: "Copa" },
];

const EMPTY: Partial<Record<CompetitionId | "all", string>> = {
  copa: "La Copa del Rey se juega en febrero. Se clasifican los 8 primeros de la ACB al acabar la primera vuelta. Cuando el Unicaja tenga partidos, aparecerán aquí.",
  supercopa: "El Unicaja no ha jugado la Supercopa esta temporada.",
  bcl: "Todavía no hay datos de la BCL: acb.com solo publica las competiciones españolas. Está pendiente conectar otra fuente.",
};

const chip = (on: boolean) =>
  `shrink-0 rounded-full border px-3 py-1 text-sm ${on ? "border-uni-green bg-uni-green text-black" : "border-line text-muted"}`;

export default function CalendarList({ games }: { games: Game[] }) {
  const [comp, setComp] = useState<CompetitionId | "all">("all");
  const [status, setStatus] = useState<"played" | "scheduled">("played");
  let list = games.filter((g) => (comp === "all" || g.competition === comp) && g.status === status);
  if (status === "played") list = list.toReversed(); // lo más reciente arriba

  return (
    <>
      <div className="mb-2 grid grid-cols-2 gap-2">
        <button className={chip(status === "played")} onClick={() => setStatus("played")}>Jugados</button>
        <button className={chip(status === "scheduled")} onClick={() => setStatus("scheduled")}>Próximos</button>
      </div>
      <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4">
        {COMPS.map((c) => (
          <button key={c.id} className={chip(comp === c.id)} onClick={() => setComp(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <Card className="py-0">
        {list.length === 0 ? (
          <p className="py-4 text-sm text-muted">
            {EMPTY[comp] ?? "No hay partidos."}
          </p>
        ) : (
          list.map((g) => <GameRow key={g.id} game={g} />)
        )}
      </Card>
    </>
  );
}
