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
      <div className="mx-4 mb-3 flex items-center gap-2 rounded-xl bg-card px-3 py-2">
        <span className="text-muted">🔍</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar: valoración, rebote, T3%…"
          className="w-full bg-transparent text-[17px] outline-none placeholder:text-muted"
        />
      </div>
      <dl className="space-y-2">
        {list.map((e) => (
          <div key={e.id} id={e.id} className="mx-4 scroll-mt-24 rounded-2xl bg-card p-4 target:ring-2 target:ring-uni-green">
            <dt className="font-semibold">
              {e.term}
              {e.abbr && <span className="ml-2 rounded-md bg-uni-green/20 px-1.5 py-0.5 text-xs text-[#4ade80]">{e.abbr}</span>}
            </dt>
            <dd className="mt-1 text-[15px]">{e.short}</dd>
            <dd className="mt-1 text-[15px] leading-snug text-muted">{e.long}</dd>
          </div>
        ))}
        {list.length === 0 && <p className="mx-8 text-sm text-muted">No hay resultados.</p>}
      </dl>
    </>
  );
}
