# Unicaja Fan 🏀

App personal para seguir al Unicaja de Málaga y aprender baloncesto, con aspecto de app nativa de iPhone.

Next.js (App Router) + TypeScript + Tailwind + [Konsta UI](https://konstaui.com) (componentes iOS) + Framework7 Icons + Recharts. Sin base de datos: todo sale de JSON locales.

**En el iPhone:** abre la web en Safari → Compartir → «Añadir a pantalla de inicio». Se abre a pantalla completa, como una app.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # tests de las fórmulas de estadísticas
npm run build    # build de producción
```

## Datos (`src/data/`)

```bash
npm run sync     # descarga los datos reales de la Liga Endesa desde acb.com
npm run build    # reconstruye la app con los datos nuevos
```

| Archivo | Qué contiene | Cómo se actualiza |
| --- | --- | --- |
| `players.json` | Plantilla: dorsal, posición, altura, edad, nacionalidad y foto | `npm run sync` |
| `teams.json` | Equipos de la ACB | `npm run sync` |
| `games.json` | Calendario, resultados y box scores del Unicaja | `npm run sync` |
| `standings.json` | Clasificación de la ACB | `npm run sync` |
| `meta.json` | Fecha de la última sincronización | `npm run sync` |
| `injuries.json` | Lesiones: `baja`, `duda` o `disponible` (con molestias), con fuente y fecha | **A mano**, con cada parte médico |
| `staff.json` | Cuerpo técnico | A mano |
| `competitions.json` / `glossary.json` | Textos explicativos | A mano |

- Fuente: las páginas públicas de acb.com, que llevan los datos incrustados (`scripts/lib/acb.mjs`). No es una API oficial: si acb.com cambia su web, el script puede fallar, pero en ese caso se detiene sin borrar los datos que ya tienes.
- Los JSON guardan solo datos en bruto. Puntos, porcentajes, valoración y medias se calculan en `src/lib/stats.ts`.
- `src/lib/data.ts` es el único punto de acceso a los datos.

## Desplegar en AWS Amplify

La app es una **exportación estática** (`output: "export"` en `next.config.ts`): `npm run build` genera HTML puro en `out/`. Amplify lo sirve como web estática, sin servidor.

1. Sube el proyecto a un repositorio de GitHub.
2. En la consola de AWS → **Amplify** → *Create new app* → **GitHub** → elige el repositorio y la rama `main`.
3. Amplify detecta `amplify.yml` (build: `npm ci`, `npm test`, `npm run build`; artefactos en `out/`). No hace falta tocar nada más.
4. *(Recomendado)* En **Hosting → Rewrites and redirects**, añade una regla para la página 404: origen `/<*>`, destino `/404.html`, tipo `404 (Rewrite)`.

### Actualización diaria de los datos
`.github/workflows/sync-acb.yml` se ejecuta cada día a las 06:00 UTC: lanza `npm run sync` y, si hay datos nuevos, hace commit. Amplify detecta el push y vuelve a desplegar la app.
- Para lanzarlo a mano: en GitHub → **Actions** → *Sincronizar datos ACB* → **Run workflow**.
- En el repositorio, *Settings → Actions → General → Workflow permissions* debe estar en **Read and write**.
