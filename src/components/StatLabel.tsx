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
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        className="-my-1 py-1 underline decoration-[#636366] decoration-dotted underline-offset-[3px]"
        aria-expanded={open}
      >
        {children ?? entry.abbr ?? entry.term}
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute top-full left-1/2 z-50 mt-2 block w-60 -translate-x-1/2 rounded-2xl bg-[#2c2c2e]/95 p-3.5 text-left text-[13px] leading-snug font-normal tracking-normal whitespace-normal text-white normal-case shadow-2xl ring-1 ring-white/10 backdrop-blur-xl"
        >
          <strong className="block text-[15px] text-uni-green">{entry.term}</strong>
          <span className="mt-1 block text-[#d1d1d6]">{entry.short}</span>
          <Link href={`/aprende/#${entry.id}`} className="mt-2 block font-medium text-uni-green">
            Más en el glosario ›
          </Link>
        </span>
      )}
    </span>
  );
}
