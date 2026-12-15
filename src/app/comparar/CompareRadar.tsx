"use client";

import { Legend, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";

export default function CompareRadar({ data, nameA, nameB }: { data: { label: string; A: number; B: number }[]; nameA: string; nameB: string }) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="70%">
          <PolarGrid stroke="#3a3a3c" />
          <PolarAngleAxis dataKey="label" tick={{ fill: "#8e8e93", fontSize: 11 }} />
          <Radar name={nameA} dataKey="A" stroke="#00a651" fill="#00a651" fillOpacity={0.3} />
          <Radar name={nameB} dataKey="B" stroke="#8a4fc7" fill="#8a4fc7" fillOpacity={0.3} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
