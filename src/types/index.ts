export type CompetitionId = "acb" | "bcl" | "copa" | "supercopa";

export type Position = "Base" | "Escolta" | "Alero" | "Ala-pívot" | "Pívot";

export interface Competition {
  id: CompetitionId;
  name: string;
  shortName: string;
  description: string;
}

export interface Player {
  slug: string;
  acbId?: number;
  number: number;
  name: string;
  position: Position;
  heightCm: number; // 0 = desconocida
  age: number; // 0 = desconocida
  nationality: string;
  photo?: string;
  active: boolean; // false = ya no está en la plantilla (pero jugó partidos esta temporada)
}

export interface StaffMember {
  slug: string;
  name: string;
  role: string;
  group: string; // "Entrenadores", "Preparación física", "Fisioterapia y servicios médicos"…
  photo?: string;
}

export interface Team {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  country: string;
  competitions: CompetitionId[];
  fullName?: string; // nombre oficial con patrocinador
  acbClubId?: number;
  logo?: string;
}

/** Datos en bruto de un jugador en un partido. Puntos, rebotes totales y valoración se calculan. */
export interface PlayerLine {
  player: string; // slug
  min: number;
  t2m: number;
  t2a: number;
  t3m: number;
  t3a: number;
  ftm: number;
  fta: number;
  ro: number;
  rd: number;
  ast: number;
  stl: number;
  tov: number;
  blk: number;
  blkr: number; // tapones recibidos
  fc: number;
  fr: number;
  pm: number; // +/-
}

/** Totales en bruto de un equipo (se usan para el rival). */
export type TeamLine = Omit<PlayerLine, "player" | "min" | "pm" | "blkr">;

export interface Game {
  id: string;
  competition: CompetitionId;
  round: string;
  date: string; // ISO con hora local, p. ej. 2026-12-13T18:00
  home: boolean;
  opponent: string; // slug del equipo
  venue: string;
  status: "played" | "scheduled";
  acbId?: number;
  score?: { unicaja: number; opponent: number };
  quarters?: { unicaja: number[]; opponent: number[] };
  boxScore?: { unicaja: PlayerLine[]; opponent: TeamLine };
}

export interface StandingRow {
  team: string; // slug
  played: number;
  won: number;
  lost: number;
  pointsFor: number;
  pointsAgainst: number;
}

export interface Standings {
  competition: CompetitionId;
  name: string; // p. ej. "Liga regular" o "Grupo C"
  zones: { from: number; to: number; label: string; color: "green" | "purple" | "red" }[];
  rows: StandingRow[];
}

export interface GlossaryEntry {
  id: string;
  term: string;
  abbr?: string;
  short: string;
  long: string;
  category: "estadística" | "juego" | "posición" | "competición";
}

export type InjuryStatus = "baja" | "duda" | "disponible";

/** Estado físico de un jugador. Solo se listan los que no están al 100 %. */
export interface Injury {
  player: string; // slug
  status: InjuryStatus; // baja: no juega · duda: pendiente de pruebas · disponible: juega con molestias
  description: string;
  since?: string; // YYYY-MM-DD
  expectedReturn?: string; // texto libre, p. ej. "3-4 semanas"
  source: string; // URL del parte médico
  updated: string; // YYYY-MM-DD
}
