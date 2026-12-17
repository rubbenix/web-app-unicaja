// Descarga el cuerpo técnico completo (entrenadores, preparadores, fisios, utillero, médicos…)
// con sus fotos desde la web oficial del club. acb.com solo publica los entrenadores.
// Uso: npm run sync (o node scripts/sync-staff.mjs)
//
// Escribe: src/data/staff.json. Si la web del club falla o cambia, avisa y deja el archivo como estaba.

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { fetchHtml } from "./lib/acb.mjs";

const CLUB = "https://www.unicajabaloncesto.com";
const FILE = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "staff.json");

const slugify = (s) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const text = (html) =>
  html.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

/** Nombre del cargo (la web lo da en mayúsculas o mezclado) y grupo en que se muestra. */
function role(raw) {
  const r = raw.toLowerCase();
  if (!r) return ["Entrenador principal", "Entrenadores"]; // la ficha del primer entrenador no lleva cargo
  if (r.includes("entrenador")) return [r.includes("ayudante") ? "Entrenador ayudante" : "Entrenador principal", "Entrenadores"];
  if (r.includes("preparador")) return [r.includes("preparadora") ? "Preparadora física" : "Preparador físico", "Preparación física"];
  if (r.includes("fisio")) return ["Fisioterapeuta", "Fisioterapia y servicios médicos"];
  if (r.includes("médic") || r.includes("medic")) return ["Médico", "Fisioterapia y servicios médicos"];
  if (r.includes("material") || r.includes("utiller")) return ["Utillero", "Delegado y utillería"];
  if (r.includes("delegado")) return ["Delegado", "Delegado y utillería"];
  return [raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase(), "Otros"];
}

try {
  console.log("Cuerpo técnico (web del club)…");
  const html = await fetchHtml(`${CLUB}/equipo/ver/3-unicaja.html`);
  const staff = [];
  for (const [card] of html.matchAll(/<article class="elemento_plantilla">[\s\S]*?<\/article>/g)) {
    // Los jugadores llevan dorsal; el cuerpo técnico no
    if (!/<div class="dorsal">\s*<\/div>/.test(card)) continue;
    const name = text(card.match(/<div class="nombre">([\s\S]*?)<\/div>/)?.[1] ?? "");
    if (!name) continue;
    const [r, group] = role(text(card.match(/<div class="mas_info[^"]*">([\s\S]*?)<\/div>/)?.[1] ?? ""));
    // _10 es la versión de 450×600 px: de sobra para un avatar
    const img = card.match(/<img[^>]*src="([^"]+)"/)?.[1]?.replace(/_\d+\.jpg$/, "_10.jpg");
    staff.push({ slug: slugify(name.replace(/^dr\.?\s+/i, "")), name, role: r, group, ...(img && { photo: new URL(img, CLUB).href }) });
  }
  if (staff.length < 6 || !staff.some((s) => s.group === "Entrenadores")) {
    throw new Error(`solo ${staff.length} miembros del cuerpo técnico, ¿ha cambiado la web?`);
  }
  writeFileSync(FILE, JSON.stringify(staff, null, 2) + "\n");
  console.log(`✅ ${staff.length} miembros del cuerpo técnico.`);
} catch (e) {
  console.warn(`⚠️ No se actualizó el cuerpo técnico: ${e.message}. Se mantiene staff.json.`);
}
