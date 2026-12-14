// Lectura de datos públicos de acb.com.
// acb.com no tiene API abierta, pero cada página lleva sus datos incrustados en el HTML
// (las filas "flight" que Next.js envía al navegador). Aquí se descargan y se convierten en objetos.
// Idea basada en https://github.com/tomlebedev-cloud/acb (acb.py).

export const SITE = "https://acb.com/es/liga";
export const LIVE = "https://live.acb.com/es/partidos";
export const UNICAJA_CLUB_ID = 14;

const UA = "Mozilla/5.0 (compatible; unicaja-fan personal app)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** GET con reintentos y una pausa entre peticiones para no cargar el servidor. */
export async function fetchHtml(url, attempts = 4) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA } });
      if (res.ok) {
        await sleep(400);
        return await res.text();
      }
      if (![429, 500, 502, 503, 504].includes(res.status)) throw new Error(`${res.status} en ${url}`);
      await sleep(Number(res.headers.get("retry-after") ?? 10) * 1000);
    } catch (e) {
      if (i === attempts - 1) throw e;
      await sleep(5000);
    }
  }
  throw new Error(`No se pudo descargar ${url}`);
}

const PUSH = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;

export class Page {
  static async load(url) {
    return new Page(await fetchHtml(url));
  }

  constructor(html) {
    let data = "";
    for (const m of html.matchAll(PUSH)) data += JSON.parse(m[1]);
    const buf = Buffer.from(data, "utf8");
    this.rows = {};
    let pos = 0;
    while (pos < buf.length) {
      const colon = buf.indexOf(0x3a, pos); // ':'
      if (colon < 0) break;
      if (buf[colon + 1] === 0x54) {
        // fila de texto: "id:T<longitud hex>,<texto>"
        const comma = buf.indexOf(0x2c, colon);
        pos = comma + 1 + parseInt(buf.subarray(colon + 2, comma).toString(), 16);
        continue;
      }
      let end = buf.indexOf(0x0a, colon);
      if (end < 0) end = buf.length;
      try {
        this.rows[buf.subarray(pos, colon).toString()] = JSON.parse(buf.subarray(colon + 1, end).toString());
      } catch {
        // no son datos (referencias a scripts o estilos)
      }
      pos = end + 1;
    }
  }

  /** Los objetos repetidos se envían una vez y luego se referencian, p. ej. "$2f:props:data:teams:14". */
  resolve(value) {
    let n = 0;
    while (typeof value === "string" && /^\$[0-9a-f]+(:[\w-]+)+$/.test(value) && n++ < 10) {
      const [row, ...path] = value.slice(1).split(":");
      value = this.rows[row];
      for (const p of path) value = Array.isArray(value) ? (p === "props" ? value[3] : value[Number(p)]) : value?.[p];
    }
    return value;
  }

  /** Todos los objetos de la página que tienen todas las claves indicadas. */
  *find(...keys) {
    const walk = function* (node) {
      if (node && typeof node === "object") {
        if (!Array.isArray(node) && keys.every((k) => k in node)) yield node;
        for (const v of Object.values(node)) yield* walk(v);
      }
    };
    for (const row of Object.values(this.rows)) yield* walk(row);
  }

  first(...keys) {
    for (const d of this.find(...keys)) return d;
    return undefined;
  }
}
