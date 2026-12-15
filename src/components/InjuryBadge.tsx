import type { Injury } from "@/types";

const STYLE = {
  baja: { cls: "bg-[#d70015] text-white", label: "Lesionado" },
  duda: { cls: "bg-[#ff9f0a] text-black", label: "Duda" },
  disponible: { cls: "bg-[#3a3a3c] text-[#ff9f0a]", label: "Molestias" },
} as const;

export default function InjuryBadge({ injury }: { injury?: Injury }) {
  if (!injury) return null;
  const s = STYLE[injury.status];
  return <span className={`ml-1.5 inline-block rounded-full px-2 py-0.5 align-middle text-[10px] font-semibold ${s.cls}`}>{s.label}</span>;
}

export function InjuryNotice({ injury }: { injury?: Injury }) {
  if (!injury) return null;
  const tone = injury.status === "baja" ? "bg-[#ff453a]/15 text-[#ff6961]" : "bg-[#ff9f0a]/15 text-[#ffb340]";
  return (
    <div className={`mx-4 mt-4 rounded-2xl p-4 text-sm ${tone}`}>
      <p className="font-semibold">
        {injury.status === "baja" ? "Lesionado: no está disponible" : injury.status === "duda" ? "Duda para el próximo partido" : "Juega con molestias"}
      </p>
      <p className="mt-1 text-[#d1d1d6]">{injury.description}</p>
      {injury.expectedReturn && <p className="mt-1 text-[#d1d1d6]">Tiempo estimado de baja: {injury.expectedReturn}</p>}
      <p className="mt-2 text-xs text-muted">
        Actualizado: {injury.updated} ·{" "}
        <a href={injury.source} target="_blank" rel="noreferrer" className="text-uni-green underline underline-offset-2">
          Ver parte médico
        </a>
      </p>
    </div>
  );
}
