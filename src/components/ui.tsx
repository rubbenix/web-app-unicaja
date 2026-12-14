import type { CompetitionId } from "@/types";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-line bg-card p-4 ${className}`}>{children}</section>;
}

export function PageTitle({ children, subtitle }: { children: React.ReactNode; subtitle?: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h1 className="text-2xl font-bold">{children}</h1>
      {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-6 mb-2 text-sm font-semibold tracking-wide text-muted uppercase">{children}</h2>;
}

const COMP_STYLE: Record<CompetitionId, string> = {
  acb: "bg-uni-green-soft text-uni-green",
  bcl: "bg-uni-purple-soft text-uni-purple",
  copa: "bg-amber-950 text-amber-400",
  supercopa: "bg-sky-950 text-sky-400",
};
const COMP_NAME: Record<CompetitionId, string> = { acb: "ACB", bcl: "BCL", copa: "Copa", supercopa: "Supercopa" };

export function CompBadge({ id }: { id: CompetitionId }) {
  return <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${COMP_STYLE[id]}`}>{COMP_NAME[id]}</span>;
}

export function TeamBadge({ shortName, highlight = false }: { shortName: string; highlight?: boolean }) {
  return (
    <span
      className={`grid size-9 shrink-0 place-items-center rounded-full text-[10px] font-bold ${highlight ? "bg-uni-green text-black" : "bg-line text-[#e8eaed]"}`}
    >
      {shortName}
    </span>
  );
}

export function StatBox({ label, value }: { label: React.ReactNode; value: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-bg p-3 text-center">
      <div className="text-xl font-bold">{value}</div>
      <div className="mt-0.5 text-xs text-muted">{label}</div>
    </div>
  );
}
