"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// El himno no está publicado en Spotify, pero Spotify reproduce MP3 propios
// ("archivos locales"). Esta guía lo explica paso a paso.
const AUDIO_SRC = "/himno.mp3";
const FILE_NAME = "Tu Bandera - Himno del Unicaja.mp3";
// Enlace universal: en el móvil abre la app de Spotify en «Tu biblioteca»
const SPOTIFY_LIBRARY = "https://open.spotify.com/collection";

type Platform = "ios" | "android" | "desktop";

function detect(): Platform {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

const TABS: { id: Platform; label: string }[] = [
  { id: "ios", label: "iPhone" },
  { id: "android", label: "Android" },
  { id: "desktop", label: "Ordenador" },
];

export default function SpotifyGuide() {
  const detected = useSyncExternalStore(() => () => {}, detect, () => "ios" as Platform);
  const [chosen, setChosen] = useState<Platform | null>(null);
  const [open, setOpen] = useState(false);
  const platform = chosen ?? detected;

  // Plegada al principio: así la canción (8,5 MB) solo se prepara si de verdad se quiere pasar a Spotify
  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className={`${btn} bg-[#1db954] text-black`}>
        🎧 Pasar la canción a mi Spotify
      </button>
    );
  }

  return (
    <div>
      <div className="mb-4 flex gap-1 rounded-xl bg-black/40 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setChosen(t.id)}
            className={`flex-1 rounded-lg py-1.5 text-sm font-medium ${platform === t.id ? "bg-[#636366] text-white" : "text-muted"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {platform === "ios" ? <IosSteps /> : platform === "android" ? <AndroidSteps /> : <DesktopSteps />}
    </div>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#1db954] text-sm font-bold text-black">{n}</span>
      <div className="flex-1 pt-0.5 text-[15px] leading-snug text-[#d1d1d6]">{children}</div>
    </div>
  );
}

const btn = "mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold active:opacity-70 disabled:opacity-50";
const b = (t: string) => <strong className="text-white">{t}</strong>;

function OpenSpotify({ label = "Abrir Spotify" }: { label?: string }) {
  return (
    <a href={SPOTIFY_LIBRARY} className={`${btn} bg-[#1db954] text-black`}>
      🎧 {label}
    </a>
  );
}

function SpotifySetting() {
  return (
    <>
      En Spotify toca tu {b("foto de perfil")} → {b("Configuración y privacidad")} → {b("Aplicaciones y dispositivos")} y activa{" "}
      {b("Archivos de audio locales")}. Solo hace falta la primera vez.
      <OpenSpotify />
    </>
  );
}

function IosSteps() {
  // Se prepara el archivo al abrir la guía: Safari solo deja abrir el menú
  // «Compartir» justo al tocar, sin esperas de descarga en medio.
  const [file, setFile] = useState<File | null>(null);
  const [canShare, setCanShare] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(AUDIO_SRC)
      .then((r) => r.blob())
      .then((blob) => {
        if (!alive) return;
        const f = new File([blob], FILE_NAME, { type: "audio/mpeg" });
        setFile(f);
        setCanShare(typeof navigator.canShare === "function" && navigator.canShare({ files: [f] }));
      })
      .catch(() => alive && setCanShare(false));
    return () => {
      alive = false;
    };
  }, []);

  const save = async () => {
    if (!file) return;
    try {
      await navigator.share({ files: [file] });
      setDone(true);
    } catch {
      /* cancelado por el usuario */
    }
  };

  return (
    <div className="space-y-5">
      <Step n={1}>
        <SpotifySetting />
      </Step>
      <Step n={2}>
        Vuelve aquí y toca el botón. En el menú que sale elige {b("Guardar en Archivos")} → {b("En mi iPhone")} → carpeta{" "}
        {b("Spotify")} → {b("Guardar")}.
        {canShare ? (
          <button onClick={save} disabled={!file} className={`${btn} bg-white text-black`}>
            {file ? (done ? "✓ Guardada · guardar otra vez" : "⬇︎ Guardar la canción en el iPhone") : "Preparando la canción…"}
          </button>
        ) : (
          <a href={AUDIO_SRC} download={FILE_NAME} className={`${btn} bg-white text-black`}>
            ⬇︎ Descargar la canción
          </a>
        )}
        {!canShare && (
          <p className="mt-2 text-xs text-muted">
            Después, en la app {b("Archivos")} → {b("Descargas")}, mantén pulsada la canción → {b("Mover")} → {b("En mi iPhone")} →{" "}
            {b("Spotify")}.
          </p>
        )}
      </Step>
      <Step n={3}>
        Abre Spotify → {b("Tu biblioteca")} → {b("Archivos locales")}. ¡Ahí está «Tu Bandera»! Puedes añadirla a una playlist.
        <OpenSpotify label="Ir a Tu biblioteca" />
      </Step>
      <p className="text-xs text-muted">
        ¿No ves la carpeta «Spotify» en Archivos? Comprueba el paso 1 y reinicia el iPhone: a veces tarda en aparecer.
      </p>
    </div>
  );
}

function AndroidSteps() {
  return (
    <div className="space-y-5">
      <Step n={1}>
        <SpotifySetting />
      </Step>
      <Step n={2}>
        Descarga la canción. Se guarda en {b("Descargas")} y Spotify la encuentra sola.
        <a href={AUDIO_SRC} download={FILE_NAME} className={`${btn} bg-white text-black`}>
          ⬇︎ Descargar la canción
        </a>
      </Step>
      <Step n={3}>
        Abre Spotify → {b("Tu biblioteca")} → {b("Archivos locales")}.
        <OpenSpotify label="Ir a Tu biblioteca" />
      </Step>
    </div>
  );
}

function DesktopSteps() {
  return (
    <div className="space-y-5">
      <Step n={1}>
        Descarga la canción.
        <a href={AUDIO_SRC} download={FILE_NAME} className={`${btn} bg-white text-black`}>
          ⬇︎ Descargar la canción
        </a>
      </Step>
      <Step n={2}>
        En Spotify del ordenador: tu {b("foto de perfil")} → {b("Configuración")} → {b("Archivos locales")}: activa{" "}
        {b("Mostrar archivos locales")} y añade la carpeta {b("Descargas")}.
      </Step>
      <Step n={3}>
        La tendrás en {b("Tu biblioteca")} → {b("Archivos locales")}. Para pasarla al móvil, añádela a una playlist y descarga esa playlist
        en el móvil con la misma red Wi-Fi.
      </Step>
    </div>
  );
}
