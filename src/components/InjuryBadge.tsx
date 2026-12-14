import type { Injury } from "@/types";

const STYLE = {
  baja: { cls: "bg-red-600 text-white", label: "Lesionado" },
  duda: { cls: "bg-amber-500 text-black", label: "Duda" },
  disponible: { cls: "bg-line text-amber-400", label: "Con molestias" },
} as const;

export default function InjuryBadge({ injury }: { injury?: Injury }) {
  if (!injury) return null;
  const s = STYLE[injury.status];
  return <span className={`ml-1.5 rounded px-1.5 py-0.5 align-middle text-[10px] font-bold ${s.cls}`}>🩹 {s.label}</span>;
}

export function InjuryNotice({ injury }: { injury?: Injury }) {
  if (!injury) return null;
  const color = injury.status === "baja" ? "border-red-600/60" : "border-amber-500/60";
  return (
    <div className={`mt-4 rounded-xl border ${color} bg-card p-4 text-sm`}>
      <p className="font-semibold">
        🩹 {injury.status === "baja" ? "Lesionado: no está disponible" : injury.status === "duda" ? "Duda para el próximo partido" : "Juega con molestias"}
      </p>
      <p className="mt-1 text-muted">{injury.description}</p>
      {injury.expectedReturn && <p className="mt-1 text-muted">Tiempo estimado de baja: {injury.expectedReturn}</p>}
      <p className="mt-1 text-xs text-muted">
        Actualizado: {injury.updated} ·{" "}
        <a href={injury.source} target="_blank" rel="noreferrer" className="text-uni-purple">Fuente</a>
      </p>
    </div>
  );
}
