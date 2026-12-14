"use client";

import { useState } from "react";
import type { GlossaryEntry } from "@/types";

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function Glossary({ entries }: { entries: GlossaryEntry[] }) {
  const [q, setQ] = useState("");
  const list = entries
    .filter((e) => !q || norm(`${e.term} ${e.abbr ?? ""} ${e.short}`).includes(norm(q)))
    .toSorted((a, b) => a.term.localeCompare(b.term, "es"));
  return (
    <>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar: valoración, rebote, T3%…"
        className="mb-3 w-full rounded-lg border border-line bg-card p-2.5 text-sm outline-none focus:border-uni-green"
      />
      <dl className="grid gap-2">
        {list.map((e) => (
          <div key={e.id} id={e.id} className="scroll-mt-20 rounded-xl border border-line bg-card p-4 target:border-uni-green">
            <dt className="font-semibold">
              {e.term}
              {e.abbr && <span className="ml-2 rounded bg-uni-green-soft px-1.5 py-0.5 text-xs text-uni-green">{e.abbr}</span>}
            </dt>
            <dd className="mt-1 text-sm">{e.short}</dd>
            <dd className="mt-1 text-sm text-muted">{e.long}</dd>
          </div>
        ))}
        {list.length === 0 && <p className="text-sm text-muted">No hay resultados.</p>}
      </dl>
    </>
  );
}
