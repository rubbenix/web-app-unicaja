"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function TeamChart({ data }: { data: { label: string; Unicaja: number; Rival: number }[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: -28, bottom: 0 }} barGap={2}>
          <CartesianGrid stroke="#2c2c2e" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "#8e8e93", fontSize: 10 }} interval={0} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#8e8e93", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: "#2c2c2e", border: "none", borderRadius: 12 }} cursor={{ fill: "#ffffff10" }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Unicaja" fill="#00a651" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Rival" fill="#48484a" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
