"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function TeamChart({ data }: { data: { label: string; Unicaja: number; Rival: number }[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
          <CartesianGrid stroke="#262a31" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "#9aa3ae", fontSize: 9 }} interval={0} angle={-45} textAnchor="end" height={45} />
          <YAxis tick={{ fill: "#9aa3ae", fontSize: 11 }} />
          <Tooltip contentStyle={{ background: "#15181d", border: "1px solid #262a31" }} cursor={{ fill: "#ffffff10" }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Unicaja" fill="#00a651" />
          <Bar dataKey="Rival" fill="#5b6470" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
