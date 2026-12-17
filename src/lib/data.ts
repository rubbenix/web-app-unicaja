// Única puerta de acceso a los datos. Si algún día hay una API real, solo cambia este archivo.
import playersJson from "@/data/players.json";
import staffJson from "@/data/staff.json";
import teamsJson from "@/data/teams.json";
import gamesJson from "@/data/games.json";
import standingsJson from "@/data/standings.json";
import glossaryJson from "@/data/glossary.json";
import competitionsJson from "@/data/competitions.json";
import injuriesJson from "@/data/injuries.json";
import metaJson from "@/data/meta.json";
import imagesJson from "@/data/images.json";
import { fmtUpdated } from "@/lib/format";
import type { Competition, CompetitionId, Game, GlossaryEntry, Injury, Player, StaffMember, Standings, Team } from "@/types";


/** Fecha de la última sincronización con acb.com (npm run sync). */
export const DATA_UPDATED = fmtUpdated(metaJson.updated);

// Fotos y escudos reducidos a WebP en public/img (scripts/images.mjs); si falta alguno, se usa el de acb.com
const localImages = imagesJson as Record<"players" | "teams" | "staff", Record<string, { path: string } | undefined>>;
const withPhoto = (p: Player): Player => ({ ...p, photo: localImages.players[p.slug]?.path ?? p.photo });
const withLogo = (t: Team): Team => ({ ...t, logo: localImages.teams[t.slug]?.path ?? t.logo });

/** Todos los jugadores con partidos o ficha esta temporada (incluye los que ya se fueron). */
export const allPlayers = (playersJson as Player[]).map(withPhoto).toSorted((a, b) => a.number - b.number);
/** Plantilla actual. */
export const players = allPlayers.filter((p) => p.active);
export const staff = (staffJson as StaffMember[]).map((s) => ({ ...s, photo: localImages.staff[s.slug]?.path ?? s.photo }));
const STAFF_ORDER = ["Entrenadores", "Preparación física", "Fisioterapia y servicios médicos", "Delegado y utillería"];
const groupRank = (g: string) => (STAFF_ORDER.includes(g) ? STAFF_ORDER.indexOf(g) : STAFF_ORDER.length);
/** Cuerpo técnico agrupado por área (dentro de cada área, en el orden de la web del club). */
export const staffGroups = (Object.entries(Object.groupBy(staff, (s) => s.group)) as [string, StaffMember[]][]).toSorted(
  ([a], [b]) => groupRank(a) - groupRank(b),
);
export const teams = (teamsJson as Team[]).map(withLogo);
export const games = gamesJson as Game[];
export const standings = standingsJson as Standings[];
export const glossary = glossaryJson as GlossaryEntry[];
export const competitions = competitionsJson as Competition[];
export const injuries = injuriesJson as Injury[];

export const getPlayer = (slug: string) => allPlayers.find((p) => p.slug === slug);
export const getTeam = (slug: string) => teams.find((t) => t.slug === slug);
export const getGame = (id: string) => games.find((g) => g.id === id);
export const getCompetition = (id: CompetitionId) => competitions.find((c) => c.id === id)!;
export const rivals = teams.filter((t) => t.slug !== "unicaja");
export const getInjury = (slug: string) => injuries.find((i) => i.player === slug);
