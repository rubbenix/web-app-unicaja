"use client";

import { useState } from "react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Legend } from "recharts";
import type { Averages } from "@/lib/stats";
import { fmtNum, fmtPct } from "@/lib/stats";
import StatLabel from "@/components/StatLabel";
import { Card } from "@/components/ui";

export type CompareData = { slug: string; name: string; position: string; injured: boolean; a: Averages };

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
  const [a, setA] = useState(data[0].slug);
  const [b, setB] = useState(data[1].slug);
  const pa = data.find((d) => d.slug === a)!;
  const pb = data.find((d) => d.slug === b)!;

  // Radar normalizado: 100 = el mejor de la plantilla en esa estadística
  const radar = RADAR.map(({ key, label }) => {
    const max = Math.max(...data.map((d) => d.a[key] as number), 0.01);
    return { label, [pa.name]: ((pa.a[key] as number) / max) * 100, [pb.name]: ((pb.a[key] as number) / max) * 100 };
  });

  const select = (value: string, onChange: (v: string) => void, color: string) => (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full rounded-lg border bg-card p-2 text-sm ${color}`}
    >
      {data.map((d) => (
        <option key={d.slug} value={d.slug}>{d.name}{d.injured ? " (lesionado)" : ""}</option>
      ))}
    </select>
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        {select(a, setA, "border-uni-green")}
        {select(b, setB, "border-uni-purple")}
      </div>

      <Card className="mt-3 py-1">
        <div className="grid grid-cols-3 border-b border-line py-2 text-xs">
          <span className="text-uni-green">{pa.position}</span>
          <span />
          <span className="text-right text-uni-purple">{pb.position}</span>
        </div>
        {ROWS.map((r) => {
          const va = pa.a[r.key] as number | null;
          const vb = pb.a[r.key] as number | null;
          const fmt = (v: number | null) => (r.pct ? fmtPct(v) : r.key === "games" ? String(v) : fmtNum(v ?? 0));
          const better = (x: number | null, y: number | null) =>
            x !== null && y !== null && x !== y && (r.lowerIsBetter ? x < y : x > y);
          return (
            <div key={r.key} className="grid grid-cols-3 border-b border-line py-2 text-sm last:border-0">
              <span className={better(va, vb) ? "font-bold text-uni-green" : ""}>{fmt(va)}</span>
              <span className="text-center text-muted"><StatLabel id={r.id} /></span>
              <span className={`text-right ${better(vb, va) ? "font-bold text-uni-purple" : ""}`}>{fmt(vb)}</span>
            </div>
          );
        })}
      </Card>

      <Card className="mt-3">
        <p className="text-xs text-muted">Perfil (100 = el mejor de la plantilla en esa estadística)</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radar} outerRadius="70%">
              <PolarGrid stroke="#262a31" />
              <PolarAngleAxis dataKey="label" tick={{ fill: "#9aa3ae", fontSize: 11 }} />
              <Radar dataKey={pa.name} stroke="#00a651" fill="#00a651" fillOpacity={0.3} />
              <Radar dataKey={pb.name} stroke="#8a4fc7" fill="#8a4fc7" fillOpacity={0.3} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </>
  );
}
