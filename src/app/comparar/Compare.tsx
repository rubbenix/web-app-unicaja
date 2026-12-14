"use client";

import { useState } from "react";
import { Legend, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import type { Averages } from "@/lib/stats";
import { fmtNum, fmtPct } from "@/lib/stats";
import StatLabel from "@/components/StatLabel";
import { Card, PlayerPhoto, SectionTitle } from "@/components/ui";

export type CompareData = { slug: string; name: string; position: string; photo?: string; number: number; injured: boolean; a: Averages };

const ROWS: { key: keyof Averages; id: string; pct?: boolean; lowerIsBetter?: boolean }[] = [
  { key: "games", id: "pj" },
  { key: "min", id: "min" },
  { key: "pts", id: "pts" },
  { key: "reb", id: "reb" },
  { key: "ast", id: "ast" },
  { key: "stl", id: "rob" },
  { key: "blk", id: "tap" },
  { key: "tov", id: "per", lowerIsBetter: true },
  { key: "t2p", id: "t2p", pct: true },
  { key: "t3p", id: "t3p", pct: true },
  { key: "ftp", id: "tlp", pct: true },
  { key: "pm", id: "pm" },
  { key: "val", id: "val" },
];

const RADAR: { key: keyof Averages; label: string }[] = [
  { key: "pts", label: "Puntos" },
  { key: "reb", label: "Rebotes" },
  { key: "ast", label: "Asist." },
  { key: "stl", label: "Robos" },
  { key: "blk", label: "Tapones" },
  { key: "val", label: "Valoración" },
];

export default function Compare({ data }: { data: CompareData[] }) {
  const [a, setA] = useState(data[0]?.slug);
  const [b, setB] = useState(data[1]?.slug);
  const pa = data.find((d) => d.slug === a);
  const pb = data.find((d) => d.slug === b);
  if (!pa || !pb) return <p className="mx-8 mt-4 text-muted">Todavía no hay datos suficientes.</p>;

  // Radar normalizado: 100 = el mejor de la plantilla en esa estadística
  const radar = RADAR.map(({ key, label }) => {
    const max = Math.max(...data.map((d) => d.a[key] as number), 0.01);
    return { label, A: ((pa.a[key] as number) / max) * 100, B: ((pb.a[key] as number) / max) * 100 };
  });

  const picker = (p: CompareData, value: string, onChange: (v: string) => void, ring: string) => (
    <label className={`relative flex flex-col items-center gap-2 rounded-2xl bg-card p-3 ring-2 ${ring}`}>
      <PlayerPhoto photo={p.photo} number={p.number} size={64} />
      <span className="text-center text-sm leading-tight font-semibold">{p.name}</span>
      <span className="text-xs text-muted">{p.position} · cambiar ⌄</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 cursor-pointer opacity-0"
        aria-label="Elegir jugador"
      >
        {data.map((d) => (
          <option key={d.slug} value={d.slug}>
            {d.name}
            {d.injured ? " (lesionado)" : ""}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <>
      <p className="mx-6 mt-1 text-sm text-muted">Toca un jugador para cambiarlo. Medias por partido.</p>
      <div className="mx-4 mt-3 grid grid-cols-2 gap-3">
        {picker(pa, a!, setA, "ring-uni-green")}
        {picker(pb, b!, setB, "ring-uni-purple")}
      </div>

      <SectionTitle>Cara a cara</SectionTitle>
      <Card className="py-1">
        {ROWS.map((r) => {
          const va = pa.a[r.key] as number | null;
          const vb = pb.a[r.key] as number | null;
          const fmt = (v: number | null) => (r.pct ? fmtPct(v) : r.key === "games" ? String(v) : fmtNum(v ?? 0));
          const better = (x: number | null, y: number | null) => x !== null && y !== null && x !== y && (r.lowerIsBetter ? x < y : x > y);
          return (
            <div key={r.key} className="grid grid-cols-3 items-center border-b border-line py-2.5 text-[15px] last:border-0">
              <span className={`tabular-nums ${better(va, vb) ? "font-bold text-uni-green" : "text-muted"}`}>{fmt(va)}</span>
              <span className="text-center text-xs text-muted"><StatLabel id={r.id} /></span>
              <span className={`text-right tabular-nums ${better(vb, va) ? "font-bold text-[#b98cf0]" : "text-muted"}`}>{fmt(vb)}</span>
            </div>
          );
        })}
      </Card>

      <SectionTitle>Perfil</SectionTitle>
      <Card>
        <p className="text-xs text-muted">100 = el mejor de la plantilla en esa estadística</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radar} outerRadius="70%">
              <PolarGrid stroke="#3a3a3c" />
              <PolarAngleAxis dataKey="label" tick={{ fill: "#8e8e93", fontSize: 11 }} />
              <Radar name={pa.name} dataKey="A" stroke="#00a651" fill="#00a651" fillOpacity={0.3} />
              <Radar name={pb.name} dataKey="B" stroke="#8a4fc7" fill="#8a4fc7" fillOpacity={0.3} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </>
  );
}
