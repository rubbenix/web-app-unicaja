// Descarga las fotos de jugadores y los escudos de acb.com una vez y los guarda
// reducidos en WebP (public/img). Así la app no descarga imágenes de 100-300 KB
// para mostrarlas a 40 px: cada una pasa a pesar ~3-8 KB y se sirve desde nuestro dominio.
//
//   node scripts/images.mjs          (lo llama también `npm run sync`)
//
// Escribe src/data/images.json con las imágenes locales disponibles: src/lib/data.ts
// las usa en lugar de la URL de acb.com. Si una descarga falla, se sigue usando la remota.
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const read = async (f) => JSON.parse(await readFile(new URL(f, root), "utf8"));
const exists = (u) => access(u).then(() => true, () => false);

const players = await read("src/data/players.json");
const teams = await read("src/data/teams.json");

// Tamaño máximo en pantalla: foto 96 px (ficha) y escudo 64 px; x3 para pantallas Retina
const JOBS = [
  ...players.filter((p) => p.photo).map((p) => ({ kind: "players", slug: p.slug, url: p.photo, size: 288, fit: "cover" })),
  ...teams.filter((t) => t.logo).map((t) => ({ kind: "teams", slug: t.slug, url: t.logo, size: 192, fit: "contain" })),
];

// images.json guarda de qué URL salió cada imagen, para rehacerla si cambia (foto nueva de la temporada)
const prev = await read("src/data/images.json").catch(() => ({ players: {}, teams: {} }));
const out = { players: {}, teams: {} };
let made = 0, kept = 0, failed = 0;
for (const job of JOBS) {
  const rel = `img/${job.kind}/${job.slug}.webp`;
  const file = new URL(`public/${rel}`, root);
  const old = prev[job.kind]?.[job.slug];
  if (old?.src === job.url && (await exists(file))) {
    out[job.kind][job.slug] = old;
    kept++;
    continue;
  }
  try {
    const res = await fetch(job.url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; unicaja-fan personal app)" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await mkdir(new URL(`public/img/${job.kind}/`, root), { recursive: true });
    await sharp(buf)
      .resize(job.size, job.size, job.fit === "cover" ? { fit: "cover", position: "top" } : { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .webp({ quality: 78 })
      .toFile(file.pathname);
    out[job.kind][job.slug] = { path: `/${rel}`, src: job.url };
    made++;
    await new Promise((r) => setTimeout(r, 250)); // sin prisas con acb.com
  } catch (e) {
    console.warn(`  ⚠️  ${job.kind}/${job.slug}: ${e.message} (se usará la imagen remota)`);
    failed++;
  }
}
await writeFile(new URL("src/data/images.json", root), JSON.stringify(out, null, 2) + "\n");
console.log(`Imágenes: ${made} nuevas, ${kept} sin cambios, ${failed} con error.`);
