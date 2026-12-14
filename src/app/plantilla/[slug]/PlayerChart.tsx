"use client";

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function PlayerChart({ data }: { data: { label: string; PTS: number; VAL: number }[] }) {
  if (data.length === 0) return <p className="text-sm text-muted">Todavía no ha jugado.</p>;
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
          <CartesianGrid stroke="#262a31" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "#9aa3ae", fontSize: 10 }} interval={0} angle={-45} textAnchor="end" height={40} />
          <YAxis tick={{ fill: "#9aa3ae", fontSize: 11 }} />
          <Tooltip contentStyle={{ background: "#15181d", border: "1px solid #262a31" }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="PTS" name="Puntos" stroke="#00a651" strokeWidth={2} dot={{ r: 2 }} />
          <Line type="monotone" dataKey="VAL" name="Valoración" stroke="#8a4fc7" strokeWidth={2} dot={{ r: 2 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
