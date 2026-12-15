# Prompt inicial — App "Unicaja Fan"

## Objetivo
App web personal para seguir al **Unicaja de Málaga** y aprender baloncesto. La usuaria/el usuario es fan reciente: la app no solo muestra datos, también **explica** qué significa cada cosa.

## Stack
- **Next.js (App Router)** + **TypeScript** (modo estricto)
- **Tailwind CSS** para estilos
- **Recharts** para gráficas
- Sin base de datos: los datos son **archivos JSON locales** en `/data`, tipados con interfaces en `/types`
- Páginas generadas de forma estática (`generateStaticParams`), sin backend
- Despliegue en **AWS Amplify** (exportación estática)

## Datos (locales)
- Temporada **2026-27**.
- Competiciones: **Liga Endesa (ACB)**, **Basketball Champions League (BCL)**, **Copa del Rey** y **Supercopa Endesa**.
- Un JSON por entidad: `players.json`, `teams.json`, `games.json` (con el box score de cada partido), `standings.json` (por competición) y `glossary.json`.
- En los JSON se guardan solo los **datos en bruto** (tiros anotados/intentados, rebotes ofensivos/defensivos, minutos…). Medias, porcentajes y totales se **calculan** en `/lib/stats.ts`.
- Los datos son de ejemplo y realistas, con la plantilla real lo más actualizada posible. Hay que poder editarlos fácilmente a mano. La app indica en algún sitio discreto "Datos actualizados a: <fecha>".
- La capa de acceso a datos (`/lib/data.ts`) queda aislada, para poder sustituir los JSON por una API real en el futuro sin tocar los componentes.

### Estadísticas a contemplar
MIN, PTS, T2 (anotados/intentados/%), T3 (anotados/intentados/%), TL (anotados/intentados/%), RO, RD, REB, AST, ROB (robos), PER (pérdidas), TAP (tapones), FC/FR (faltas cometidas/recibidas), +/-, VAL (valoración).

## Pantallas
1. **Inicio** (`/`): próximo partido (rival, fecha, hora, en casa o fuera, competición), último resultado, posición en la ACB y líderes del equipo (puntos, rebotes, asistencias, valoración).
2. **Plantilla** (`/plantilla`): tarjetas con dorsal, nombre, posición, altura, edad y nacionalidad, con filtro por posición. También el cuerpo técnico.
3. **Ficha de jugador** (`/plantilla/[slug]`): datos personales, medias por competición, porcentajes de tiro, gráfica de evolución partido a partido y explicación de su posición.
4. **Calendario y resultados** (`/calendario`): lista de partidos con filtro por competición y por jugados/pendientes, y resultado con victoria/derrota marcada.
5. **Partido** (`/partidos/[id]`): marcador, parciales por cuarto y box score de los dos equipos.
6. **Clasificación** (`/clasificacion`): pestañas por competición, con el Unicaja resaltado y la leyenda de las zonas (playoff, descenso, etc.).
7. **Estadísticas** (`/estadisticas`): estadísticas del equipo, ranking de jugadores ordenable por cualquier estadística y gráficas.
8. **Comparar** (`/comparar`): eliges dos jugadores y ves sus estadísticas lado a lado, con gráfica de barras o radar.
9. **Rivales** (`/rivales` y `/rivales/[slug]`): equipos rivales con su plantilla resumida, su posición y los enfrentamientos de esta temporada contra el Unicaja.
10. **Aprende** (`/aprende`):
    - **Glosario** con buscador (valoración, triple-doble, rebote ofensivo, +/-…)
    - **Posiciones** (base, escolta, alero, ala-pívot, pívot): qué hace cada una
    - **Reglas básicas** (duración, faltas, tiros de 1/2/3 puntos, posesión de 24 s…)
    - **Competiciones**: cómo funcionan la ACB, la BCL, la Copa y la Supercopa

## Aprendizaje integrado
- Componente `<StatLabel>`: cada abreviatura (T3%, VAL, RO…) muestra al **tocarla** (en móvil no hay hover) una explicación corta con enlace al glosario.
- Las explicaciones salen de `glossary.json` (una sola fuente de verdad).

## Diseño
- **Mobile-first**. En escritorio debe verse bien, pero el móvil es lo prioritario.
- **Modo oscuro** por defecto.
- **Colores Unicaja**: verde y morado como colores de acento sobre fondo oscuro, con buen contraste (WCAG AA).
- Navegación inferior fija con 5 secciones: Inicio · Plantilla · Calendario · Estadísticas · Aprende. Clasificación, Comparar y Rivales quedan accesibles desde un menú "Más".
- Tablas anchas (box score, clasificación) con scroll horizontal y la primera columna fija.
- Todo en **español**.
- Sin logos oficiales: se usan iniciales o escudos genéricos como sustituto.

## Calidad
- Componentes reutilizables (`StatCard`, `PlayerCard`, `GameRow`, `StandingsTable`, `StatLabel`…).
- Funciones de `/lib/stats.ts` puras y con tests (Vitest).
- `npm run build` sin errores ni warnings de TypeScript/ESLint.
- README con cómo arrancar, cómo actualizar los datos y cómo desplegar en AWS Amplify.

## Fuera de alcance (futuro)
Favoritos, notificaciones, notas personales, datos en directo, conexión a una API real y base de datos (Supabase).

---

# Estado del proyecto (actualizado el 14/12/2026)

## ✅ Hecho

### Base
- Proyecto creado con Next.js 16 (App Router), TypeScript, Tailwind 4, Recharts y Vitest.
- Acceso a los datos centralizado en `src/lib/data.ts` y fórmulas en `src/lib/stats.ts` (7 tests).
- Las 63 páginas se generan de forma estática; el build y el lint pasan sin errores.

### Datos reales de la ACB (`npm run sync`)
- `scripts/sync-acb.mjs` lee los datos de las páginas públicas de acb.com (su `robots.txt` permite el acceso a todos):
  - **Plantilla:** 19 jugadores con dorsal, posición, altura, edad, nacionalidad y foto.
  - **Calendario:** las 34 jornadas, con resultados, horarios en hora de Madrid y pabellón.
  - **Box score completo** de cada partido jugado: cuartos y estadísticas de cada jugador y del rival.
  - **Clasificación oficial** de los 18 equipos.
- Los box scores ya descargados no se vuelven a pedir.
- Si la web devuelve algo extraño (pocos jugadores o pocos equipos), el script se detiene **sin sobrescribir nada**.
- Comprobación automática: nuestra fórmula de valoración coincide con la oficial de la ACB en todas las líneas.
- Los jugadores que se marchen a mitad de temporada siguen apareciendo en las estadísticas, marcados como "Ya no está en la plantilla".
- Se han eliminado los datos de ejemplo y su script generador.

### Pantallas
- **Inicio:** próximo partido, parte médico, últimos 5 resultados, balance y puesto en la ACB, último resultado y líderes.
- **Plantilla:** filtro por posición y marca de lesionado. **Ficha de jugador** con medias, tiro, evolución y partido a partido.
- **Calendario** con filtros. **Partido** con cuartos, box score y comparación de equipos.
- **Clasificación** con zonas. **Estadísticas** con ranking ordenable y gráfica. **Comparar** con radar. **Rivales**.
- **Aprende:** reglas, posiciones, competiciones y glosario. Las abreviaturas se explican al tocarlas.
- Navegación inferior fija y modo oscuro con los colores del Unicaja.

### Diseño iOS (14/12/2026)
- **Konsta UI** (componentes con aspecto iOS sobre Tailwind) e iconos **Framework7 Icons** (estilo SF Symbols).
- Títulos grandes que se encogen al hacer scroll, barra de pestañas de cristal (Inicio · Plantilla · Partidos · Estadísticas · Más), listas agrupadas como en Ajustes y controles segmentados.
- Fotos de los jugadores y escudos de los equipos (de acb.com), tarjeta destacada del próximo partido, barras enfrentadas en la comparación de equipos y ranking por estadística.
- **Instalable en el iPhone** (Safari → Compartir → «Añadir a pantalla de inicio»): manifest, icono propio y pantalla completa sin barras del navegador.
- `src/components/ios.tsx` hace de puente entre Konsta (componentes de cliente) y las páginas de servidor.

### Himno (`/himno`)
- «Tu Bandera», de Pablo López, con los vídeos del **canal oficial del Unicaja en YouTube**: versión con la letra en pantalla y versión original, más un modo «Repetir» y pasos para aprendérselo.
- La letra no se copia en la app (tiene derechos de autor): sale en el vídeo y hay un enlace a letras.com.
- **Audio propio** (`public/himno.mp3`, 3:32, añadido a mano): reproductor estilo Apple Music (avance/retroceso 15 s, barra, controles en la pantalla de bloqueo con Media Session) y botón **Descargar MP3**.
- **Escúchalo en Spotify** (`SpotifyGuide.tsx`): el himno no está publicado en Spotify, así que la app guía para meter el MP3 como «archivo local» (pestañas iPhone / Android / Ordenador, detecta el dispositivo). En iPhone el botón usa el menú Compartir (`navigator.share` con el archivo) para guardarlo directamente en Archivos → En mi iPhone → Spotify; si el navegador no lo permite, descarga normal. Los botones «Abrir Spotify» usan el enlace universal `open.spotify.com/collection`.
- El MP3 lleva etiquetas (título, artista, álbum y portada con el icono de la app) para que Spotify lo muestre bien. Copia del archivo original sin etiquetas en el scratchpad de la sesión (temporal).
- **Pendiente:** probarlo en un iPhone real (menú Compartir, carpeta Spotify, nombres exactos de los ajustes de Spotify en español).
- ⚠️ Si la app se comparte en abierto, el MP3 descargable es distribuir una canción con derechos: para uso personal vale; si no, quitarlo o proteger la web con contraseña (Amplify lo permite).

### Lesiones (`src/data/injuries.json`, a mano)
- Tres estados: `baja` (lesionado), `duda` y `disponible` (juega con molestias). Cada entrada guarda la fuente y la fecha.
- Se marcan en el inicio, la plantilla, la ficha, el ranking y el comparador.
- Datos actuales: parte médico oficial de la ACB de la jornada 12 (11/12/2026).

### Calidad web (15/12/2026)
- **SEO:** título y descripción por página (`Plantilla · Unicaja Fan`, `Lleida 90-84 Unicaja · Unicaja Fan`…), `h1` y zonas (`header`/`main`/`nav`), `sitemap.xml`, `robots.txt` (bloquea `/himno.mp3`), `src/lib/site.ts` con la URL pública.
- **Compartir:** imagen `og.png` 1200×630 generada en el build + etiquetas Open Graph/Twitter. **Favicon** `favicon.ico` (16/32/48).
- **Página 404 propia** (`not-found.tsx` → `out/404.html`, con `noindex`).
- **Imágenes:** `scripts/images.mjs` (con `npm run sync`) baja fotos y escudos de acb.com y los guarda en WebP pequeños en `public/img` (de 4,1 MB a 340 KB); `src/data/images.json` dice cuáles hay. Si falta una, se usa la remota. Carga diferida (`loading="lazy"`).
- **Velocidad:** gráficas (Recharts) en carga diferida (`components/lazyCharts.tsx`); el MP3 no se descarga hasta pulsar ▶ o abrir la guía de Spotify.
- **Accesibilidad:** auditoría axe-core (WCAG 2.2 AA) sin problemas en las 14 pantallas: contraste del verde de las etiquetas y del rojo de «Lesionado», zonas táctiles de 24 px en las abreviaturas, enlace subrayado en el parte médico.
- **HTTPS y cabeceras:** `customHttp.yml` (HSTS, nosniff, X-Frame-Options, caché).
- **Analítica opcional:** GoatCounter, sin cookies, solo si se define `NEXT_PUBLIC_GOATCOUNTER_CODE`; cuenta también la navegación dentro de la app.
- **Enlaces:** 119 internos sin rotos; externos OK salvo letras.com, que bloquea a los robots (no se pudo comprobar automáticamente).
- **Secretos:** no hay ninguno en el código; `.env*` está en `.gitignore`.
- **Formularios / antispam:** la app no tiene formularios. Si algún día se añade uno (contacto…), validar en el navegador y con un campo trampa (honeypot) o Cloudflare Turnstile.
- **Medición:** móvil con 4G lento y CPU x4 (como Lighthouse), mediana de 3 pasadas. Carga completa media de 10,6 s → 1,5 s; datos de 18,3 MB → 4,3 MB sumando las 11 pantallas.

## ⚠️ Qué datos son reales

| Dato | Estado |
| --- | --- |
| ACB: plantilla, calendario, resultados, box scores y clasificación | ✅ Real (acb.com), se actualiza con `npm run sync` |
| Lesiones | ✅ Reales, pero **se actualizan a mano** con cada parte médico |
| Cuerpo técnico (`staff.json`) | ✅ Real (web del club), a mano |
| Supercopa y Copa del Rey | ✅ Reales (acb.com), con `npm run sync` |
| BCL | ❌ **Sin datos todavía**: acb.com no la publica |

## 🔜 Pendiente

### 1. Despliegue en AWS Amplify (prioridad alta)
- [x] Exportación estática (`output: "export"`) y `amplify.yml`.
- [x] GitHub Action diaria (`.github/workflows/sync-acb.yml`): sincroniza, hace commit y Amplify vuelve a desplegar.
- [ ] Crear el repositorio git y subirlo a GitHub.
- [ ] Conectar el repositorio en la consola de Amplify y añadir la regla de la página 404 (pasos en el README).
- [ ] Avisar en la app si los datos tienen más de X días.

### 2. Otras competiciones
- [ ] **BCL:** buscar una fuente. Opciones: la web de la BCL (championsleague.basketball), los datos de FIBA LiveStats o BALLDONTLIE (de pago para estadísticas).
- [x] **Supercopa y Copa del Rey:** el sync ya las lee de acb.com. Supercopa 2026: el Unicaja no participó (la ganó el Joventut). Copa del Rey: sin partidos hasta febrero; aparecerán solos.

### 3. Lesiones
- [ ] Hoy se actualizan a mano en `injuries.json` con el parte médico semanal de [acb.com](https://acb.com/es/liga/noticias) o la web del club.
- [ ] Opcional: un script que lea el parte médico de acb.com y proponga los cambios.
- [ ] Mostrar las bajas en la ficha del próximo partido.

### 4. Datos y contenido
- [ ] Plantilla de los rivales (acb.com la tiene; reutilizar el script).
- [ ] Revisar a mano `staff.json`.

### 5. Diseño
- [x] Aspecto de app nativa de iPhone, fotos, escudos y PWA.
- [ ] Probarla instalada en un iPhone real (márgenes del notch y de la barra inferior).
- [ ] Revisión de accesibilidad (contraste, tamaños de texto dinámicos).
- [ ] Modo claro opcional.

### 6. Futuro
- [ ] Favoritos, avisos y notas personales.
- [ ] Marcador en directo.
- [ ] Base de datos (Supabase), solo si hace falta.
