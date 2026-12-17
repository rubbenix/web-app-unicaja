// Descarga los datos REALES de la Liga Endesa desde acb.com y actualiza src/data/.
// Uso: npm run sync
//
// Escribe: players.json, teams.json, games.json, standings.json y meta.json.
// No toca: injuries.json, glossary.json ni competitions.json (se mantienen a mano).
// staff.json lo escribe scripts/sync-staff.mjs (desde la web del club).
// Los box scores de partidos ya terminados no cambian: si ya están guardados, no se vuelven a descargar.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LIVE, Page, SITE, UNICAJA_CLUB_ID } from "./lib/acb.mjs";

const DATA = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data");
const read = (f, fallback) => (existsSync(join(DATA, f)) ? JSON.parse(readFileSync(join(DATA, f), "utf8")) : fallback);
const write = (f, v) => writeFileSync(join(DATA, f), JSON.stringify(v, null, 2) + "\n");

// Nombre "de toda la vida" de cada club (acb.com usa el del patrocinador), por id de club de acb.com
const CLUBS = {
  2: ["barca", "Barça", "Barcelona"],
  3: ["baskonia", "Baskonia", "Vitoria"],
  4: ["bilbao", "Bilbao Basket", "Bilbao"],
  5: ["gran-canaria", "Gran Canaria", "Las Palmas"],
  8: ["joventut", "Joventut", "Badalona"],
  9: ["real-madrid", "Real Madrid", "Madrid"],
  10: ["manresa", "Manresa", "Manresa"],
  12: ["murcia", "UCAM Murcia", "Murcia"],
  13: ["valencia-basket", "Valencia Basket", "Valencia"],
  14: ["unicaja", "Unicaja", "Málaga"],
  16: ["zaragoza", "Zaragoza", "Zaragoza"],
  22: ["andorra", "MoraBanc Andorra", "Andorra la Vella"],
  25: ["breogan", "Río Breogán", "Lugo"],
  28: ["tenerife", "La Laguna Tenerife", "San Cristóbal de La Laguna"],
  57: ["obradoiro", "Obradoiro", "Santiago de Compostela"],
  549: ["burgos", "San Pablo Burgos", "Burgos"],
  591: ["girona", "Bàsquet Girona", "Girona"],
  592: ["granada", "Covirán Granada", "Granada"],
  657: ["coruna", "Leyma Coruña", "A Coruña"],
  658: ["lleida", "Lleida", "Lleida"],
};

const NATIONALITY = { "EE.UU.": "Estados Unidos", "Rep. Democrática del Congo": "R. D. del Congo" };
const POSITIONS = ["Base", "Escolta", "Alero", "Ala-pívot", "Pívot"];
const UNICAJA_ARENA = "Palacio de Deportes José María Martín Carpena";

const slugify = (s) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const position = (role) => POSITIONS.find((p) => p.toLowerCase() === String(role ?? "").toLowerCase()) ?? "Alero";
const playerName = (p) => (p.nickname || `${p.firstName ?? ""} ${p.lastName ?? ""}`).trim();

/** "2026-12-19T18:30:00Z" -> "2026-12-19T19:30" (hora de Madrid) */
function madrid(utc) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date(utc)).map((p) => [p.type, p.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

const seconds = (t) => {
  const [m, s] = String(t ?? "0:0").split(":").slice(-2).map(Number);
  return (m || 0) * 60 + (s || 0);
};

function teamFromAcb(t) {
  const [slug, name, city] = CLUBS[t.clubId] ?? [`${slugify(t.shortName)}-${t.clubId}`, t.shortName, ""];
  return { slug, name, fullName: t.fullName, shortName: t.abbreviatedName, city, country: t.clubId === 22 ? "Andorra" : "España", acbClubId: t.clubId, logo: t.logo ?? "" };
}

// ---------- 1. Plantilla ----------
console.log("Plantilla…");
const rosterPage = await Page.load(`${SITE}/equipos/unicaja-14/plantilla`);
const roster = [];
for (const d of rosterPage.find("player", "licensing")) {
  const p = rosterPage.resolve(d.player);
  if (d.isLicenseActive === false || !p?.id) continue;
  if (roster.some((r) => r.acbId === p.id)) continue;
  const nat = (d.nationalityCountry ?? "").trim();
  roster.push({
    slug: slugify(playerName(p)),
    acbId: p.id,
    number: Number(p.shirtNumber) || 0,
    name: playerName(p),
    position: position(p.gameRole),
    heightCm: d.height ?? 0,
    age: d.age ?? 0,
    nationality: NATIONALITY[nat] ?? nat,
    photo: p.headshotImageUrl ?? "",
    active: true,
  });
}
if (roster.length < 10) throw new Error(`Plantilla sospechosa: solo ${roster.length} jugadores. No se guarda nada.`);

// ---------- 2. Calendarios: Liga, Supercopa y Copa del Rey ----------
const teams = new Map();
const oldGames = new Map(read("games.json", []).map((g) => [g.id, g]));
const games = [];
const players = new Map(roster.map((p) => [p.acbId, p]));

/** Nombre de una ronda de copa según cuántos partidos tiene. */
const cupRound = (n) => ({ 4: "Cuartos de final", 2: "Semifinal", 1: "Final" })[n] ?? "Eliminatoria";

async function loadCompetition({ path, competition, required }) {
  console.log(`Calendario ${path}…`);
  let page;
  try {
    page = await Page.load(`https://acb.com/es/${path}/calendario`);
  } catch (e) {
    if (required) throw e;
    console.warn(`  ⚠️ No se pudo leer ${path}: ${e.message}`);
    return;
  }
  const data = [...page.find("teams", "rounds")].find((d) => d.rounds?.[0]?.matches);
  if (!data) {
    if (required) throw new Error(`No se encontró el calendario de ${path} en acb.com. ¿Ha cambiado la web?`);
    console.log(`  (todavía sin partidos)`);
    return;
  }
  for (const t of data.teams) {
    const team = teamFromAcb(page.resolve(t));
    const prev = teams.get(team.acbClubId);
    teams.set(team.acbClubId, { ...team, competitions: [...new Set([...(prev?.competitions ?? []), competition])] });
  }
  for (const round of data.rounds) {
    for (const raw of round.matches) {
      const m = page.resolve(raw);
      const home = page.resolve(m.homeTeam);
      const away = page.resolve(m.awayTeam);
      if (home?.clubId !== UNICAJA_CLUB_ID && away?.clubId !== UNICAJA_CLUB_ID) continue;
      const isHome = home.clubId === UNICAJA_CLUB_ID;
      const opp = teams.get((isHome ? away : home).clubId) ?? teamFromAcb(isHome ? away : home);
      const roundName =
        competition === "acb"
          ? round.subphase ? `Playoff · ${round.roundNumber}` : `Jornada ${round.roundNumber}`
          : cupRound(round.matches.length);
      const base = {
        id: `${competition}-${m.id}`,
        acbId: m.id,
        competition,
        round: roundName,
        date: m.startDateTime ? madrid(m.startDateTime) : "",
        home: isHome,
        opponent: opp.slug,
        // En las copas se juega en sede neutral: el pabellón real sale del box score
        venue: competition !== "acb" ? "Sede de la competición" : isHome ? UNICAJA_ARENA : `Pabellón de ${opp.city || opp.name}`,
        status: m.matchStatus === "FINALIZED" ? "played" : "scheduled",
      };
      if (base.status === "played") {
        base.score = isHome
          ? { unicaja: m.homeTeamScore, opponent: m.awayTeamScore }
          : { unicaja: m.awayTeamScore, opponent: m.homeTeamScore };
      }
      games.push(base);
    }
  }
}

await loadCompetition({ path: "liga", competition: "acb", required: true });
await loadCompetition({ path: "supercopa", competition: "supercopa", required: false });
await loadCompetition({ path: "copa-del-rey", competition: "copa", required: false });

// ---------- 3. Box scores de los partidos jugados ----------
for (const g of games.filter((x) => x.status === "played")) {
  const old = oldGames.get(g.id);
  if (old?.boxScore && old?.quarters) {
    Object.assign(g, { quarters: old.quarters, boxScore: old.boxScore, venue: old.venue });
    for (const l of old.boxScore.unicaja) {
      if (![...players.values()].some((p) => p.slug === l.player)) {
        const prev = read("players.json", []).find((p) => p.slug === l.player);
        if (prev) players.set(prev.acbId ?? prev.slug, { ...prev, active: false });
      }
    }
    continue;
  }
  console.log(`Box score ${g.round}…`);
  try {
    const page = await Page.load(`${LIVE}/x-${g.acbId}/estadisticas`);
    const head = page.first("quarterScores", "teams");
    const arena = page.first("arena", "teamBoxscores")?.arena;
    if (arena) g.venue = arena;
    const side = g.home ? "home" : "away";
    const other = g.home ? "away" : "home";
    g.quarters = {
      unicaja: head.quarterScores.map((q) => q[side]),
      opponent: head.quarterScores.map((q) => q[other]),
    };
    for (const d of page.find("statsByPeriods", "team")) {
      const club = page.resolve(d.team)?.clubId;
      const full = d.statsByPeriods.find((p) => p.quarter === 0);
      if (!full) continue;
      const stats = page.resolve(full.stats);
      const t = stats.total;
      const teamLine = {
        t2m: t.twoPointersMade, t2a: t.twoPointersAttempted, t3m: t.threePointersMade, t3a: t.threePointersAttempted,
        ftm: t.freeThrowsMade, fta: t.freeThrowsAttempted, ro: t.offRebounds, rd: t.defRebounds, ast: t.assists,
        stl: t.steals, tov: t.turnovers, blk: t.blocks, fc: t.personalFouls, fr: t.foulsDrawn,
      };
      if (club !== UNICAJA_CLUB_ID) {
        g.boxScore = { ...g.boxScore, opponent: teamLine };
        continue;
      }
      const lines = [];
      for (const l of stats.players) {
        const sec = seconds(l.playTime);
        if (sec === 0) continue; // no jugó
        const p = page.resolve(l.player);
        if (!players.has(p.id)) {
          // jugador que ya no está en la plantilla actual
          players.set(p.id, {
            slug: slugify(playerName(p)), acbId: p.id, number: Number(p.shirtNumber) || 0, name: playerName(p),
            position: position(p.gameRole), heightCm: 0, age: 0, nationality: "", photo: p.headshotImageUrl ?? "", active: false,
          });
        }
        lines.push({
          player: players.get(p.id).slug,
          min: Math.round((sec / 60) * 10) / 10,
          t2m: l.twoPointersMade, t2a: l.twoPointersAttempted, t3m: l.threePointersMade, t3a: l.threePointersAttempted,
          ftm: l.freeThrowsMade, fta: l.freeThrowsAttempted, ro: l.offRebounds, rd: l.defRebounds, ast: l.assists,
          stl: l.steals, tov: l.turnovers, blk: l.blocks, blkr: l.receivedBlocks, fc: l.personalFouls, fr: l.foulsDrawn,
          pm: l.plusMinus,
          val: l.rating, // valoración oficial, para comprobar nuestra fórmula
        });
      }
      g.boxScore = { ...g.boxScore, unicaja: lines };
    }
    if (!g.boxScore?.unicaja || !g.boxScore?.opponent) throw new Error("box score incompleto");
  } catch (e) {
    console.warn(`  ⚠️ Sin box score para ${g.round}: ${e.message}`);
    delete g.boxScore;
    delete g.quarters;
  }
}

// Comprobación: nuestra fórmula de valoración debe coincidir con la oficial
let mismatches = 0;
for (const g of games) for (const l of g.boxScore?.unicaja ?? []) {
  if (l.val === undefined) continue; // partido reutilizado de una sincronización anterior (ya comprobado)
  const missed = l.t2a - l.t2m + (l.t3a - l.t3m) + (l.fta - l.ftm);
  const ours = 2 * l.t2m + 3 * l.t3m + l.ftm + l.ro + l.rd + l.ast + l.stl + l.blk + l.fr - missed - l.tov - l.fc - l.blkr;
  if (ours !== l.val) mismatches++;
  delete l.val;
}
if (mismatches) console.warn(`⚠️ ${mismatches} líneas con valoración distinta a la oficial. Revisa valuation() en src/lib/stats.ts`);

// ---------- 4. Clasificación ----------
console.log("Clasificación…");
const std = await Page.load(`${SITE}/clasificacion`);
const rows = [];
for (const d of std.find("position", "matchesPlayed", "wins", "team")) {
  const t = std.resolve(d.team);
  const team = teams.get(t?.clubId);
  if (!team || rows.some((r) => r.team === team.slug)) continue;
  rows.push({
    position: d.position, team: team.slug, played: d.matchesPlayed, won: d.wins, lost: d.losses,
    pointsFor: d.pointsFor, pointsAgainst: d.pointsAgainst,
  });
}
rows.sort((a, b) => a.position - b.position);
if (rows.length < 16) throw new Error(`Clasificación sospechosa: ${rows.length} equipos. No se guarda nada.`);

// ---------- 5. Guardar ----------
const playerList = [...players.values()].sort((a, b) => Number(b.active) - Number(a.active) || a.number - b.number);
write("players.json", playerList);
write("teams.json", [...teams.values()].sort((a, b) => a.name.localeCompare(b.name, "es")));
write("games.json", games.sort((a, b) => a.date.localeCompare(b.date)));
write("standings.json", [
  {
    competition: "acb",
    name: "Liga regular",
    zones: [
      { from: 1, to: 8, label: "Playoff por el título", color: "green" },
      { from: 17, to: 18, label: "Descenso", color: "red" },
    ],
    rows: rows.map((r) => ({ team: r.team, played: r.played, won: r.won, lost: r.lost, pointsFor: r.pointsFor, pointsAgainst: r.pointsAgainst })),
  },
]);
write("meta.json", { updated: new Date().toISOString(), source: "acb.com" });

const played = games.filter((g) => g.status === "played");
console.log(
  `✅ ${playerList.filter((p) => p.active).length} jugadores, ${games.length} partidos (${played.length} jugados, ` +
    `${played.filter((g) => g.boxScore).length} con estadísticas), clasificación de ${rows.length} equipos.`,
);
