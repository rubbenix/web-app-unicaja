import type { CompetitionId, Team } from "@/types";
import { LargeNavbar, Page } from "./ios";

/** Pantalla estándar: título grande de iOS + contenido con hueco para la barra de pestañas. */
export function Screen({
  title,
  subtitle,
  back,
  right,
  children,
}: {
  title: string;
  subtitle?: string;
  back?: { href: string; label: string };
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Page className="pb-safe-28">
      <LargeNavbar title={title} subtitle={subtitle} back={back} right={right} />
      <main className="mx-auto max-w-2xl">
        {/* Título principal para Google y lectores de pantalla (el visible lo pinta la barra de Konsta) */}
        <h1 className="sr-only">{title}</h1>
        {children}
      </main>
    </Page>
  );
}

/** Tarjeta redondeada al estilo de las listas agrupadas de iOS. */
export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`mx-4 rounded-2xl bg-card p-4 ${className}`}>{children}</section>;
}

/** Título de sección de iOS (texto pequeño en mayúsculas encima de un grupo). */
export function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`mx-8 mt-7 mb-2 text-[13px] text-muted uppercase ${className}`}>{children}</h2>;
}

/** Título de sección grande (como en Apple Sports / App Store). */
export function SectionHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`mx-4 mt-8 mb-3 text-[22px] font-bold ${className}`}>{children}</h2>;
}

const COMP_STYLE: Record<CompetitionId, string> = {
  acb: "bg-uni-green/20 text-[#4ade80]",
  bcl: "bg-uni-purple/25 text-[#b98cf0]",
  copa: "bg-amber-500/20 text-amber-400",
  supercopa: "bg-sky-500/20 text-sky-400",
};
const COMP_NAME: Record<CompetitionId, string> = { acb: "ACB", bcl: "BCL", copa: "Copa", supercopa: "Supercopa" };

export function CompBadge({ id }: { id: CompetitionId }) {
  return <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${COMP_STYLE[id]}`}>{COMP_NAME[id]}</span>;
}

/** Escudo del equipo (imagen de acb.com) o, si no hay, sus siglas. */
export function TeamLogo({ team, size = 36 }: { team?: Pick<Team, "shortName" | "logo" | "slug">; size?: number }) {
  if (team?.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- exportación estática: sin optimizador de imágenes
      <img src={team.logo} alt="" width={size} height={size} loading="lazy" decoding="async" className="shrink-0 rounded-full bg-white object-contain p-0.5" style={{ width: size, height: size }} />
    );
  }
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full text-[10px] font-bold ${team?.slug === "unicaja" ? "bg-uni-green text-black" : "bg-[#3a3a3c] text-white"}`}
      style={{ width: size, height: size }}
    >
      {team?.shortName ?? "?"}
    </span>
  );
}

/** Foto recortada en círculo, o el dorsal (o las iniciales) si no hay foto. */
export function PlayerPhoto({ photo, number, size = 40 }: { photo?: string; number: number | string; size?: number }) {
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- exportación estática: sin optimizador de imágenes
      <img src={photo} alt="" width={size} height={size} loading="lazy" decoding="async" className="shrink-0 rounded-full bg-[#2c2c2e] object-cover object-top" style={{ width: size, height: size }} />
    );
  }
  return (
    <span className="grid shrink-0 place-items-center rounded-full bg-[#2c2c2e] font-bold text-[#4ade80]" style={{ width: size, height: size }}>
      {number}
    </span>
  );
}

/** Dato grande con etiqueta, en una baldosa (estilo widget de iOS). */
export function StatBox({ label, value, accent = false }: { label: React.ReactNode; value: React.ReactNode; accent?: boolean }) {
  return (
    <div className="rounded-2xl bg-card px-2 py-3 text-center">
      <div className={`text-[22px] leading-tight font-bold tabular-nums ${accent ? "text-uni-green" : ""}`}>{value}</div>
      <div className="mt-0.5 text-xs text-muted">{label}</div>
    </div>
  );
}

/** Píldora de victoria / derrota. */
export function ResultPill({ win }: { win: boolean }) {
  return (
    <span className={`inline-grid size-5 place-items-center rounded-full text-[10px] font-bold ${win ? "bg-uni-green text-black" : "bg-[#d70015] text-white"}`}>
      {win ? "V" : "D"}
    </span>
  );
}

/** Icono blanco en un cuadrado de color, como en Ajustes de iOS. */
export function IconTile({ children, className }: { children: React.ReactNode; className: string }) {
  return <span className={`grid size-[29px] place-items-center rounded-[7px] text-white ${className}`}>{children}</span>;
}
