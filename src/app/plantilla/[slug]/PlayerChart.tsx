"use client";

import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function PlayerChart({ data }: { data: { label: string; PTS: number; VAL: number }[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -28, bottom: 0 }}>
          <defs>
            <linearGradient id="gPts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00a651" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#00a651" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gVal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8a4fc7" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#8a4fc7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#2c2c2e" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "#8e8e93", fontSize: 10 }} interval={0} angle={-45} textAnchor="end" height={36} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#8e8e93", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: "#2c2c2e", border: "none", borderRadius: 12 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Area type="monotone" dataKey="PTS" name="Puntos" stroke="#00a651" strokeWidth={2.5} fill="url(#gPts)" />
          <Area type="monotone" dataKey="VAL" name="Valoración" stroke="#8a4fc7" strokeWidth={2.5} fill="url(#gVal)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
