"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import glossary from "@/data/glossary.json";

/** Abreviatura de estadística que muestra su explicación al tocarla. `id` es el id del glosario. */
export default function StatLabel({ id, children }: { id: string; children?: React.ReactNode }) {
  const entry = glossary.find((g) => g.id === id);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  if (!entry) return <>{children}</>;
  return (
    <span ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="underline decoration-dotted decoration-muted underline-offset-2"
        aria-expanded={open}
      >
        {children ?? entry.abbr ?? entry.term}
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute top-full left-0 z-40 mt-1 block w-56 rounded-lg border border-line bg-[#1f242b] p-3 text-left text-xs font-normal whitespace-normal text-[#e8eaed] shadow-xl"
        >
          <strong className="block text-uni-green">{entry.term}</strong>
          {entry.short}
          <Link href={`/aprende#${entry.id}`} className="mt-1 block text-uni-purple">
            Más en el glosario →
          </Link>
        </span>
      )}
    </span>
  );
}
