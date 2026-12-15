"use client";

import { useEffect, useRef, useState } from "react";
import { Segmented, SegmentedButton } from "@/components/ios";

const AUDIO_SRC = "/himno.mp3";
const DOWNLOAD_NAME = "Tu Bandera - Himno del Unicaja (Pablo López).mp3";
const TITLE = "Tu Bandera";
const ARTIST = "Pablo López · Himno del Unicaja";

// Vídeos del canal oficial del Unicaja Baloncesto en YouTube
const VIDEOS = {
  letra: { id: "5TTBZ_5NAb8", label: "Con letra" },
  original: { id: "lSgwNfvn_yE", label: "Original" },
} as const;

type Mode = "audio" | keyof typeof VIDEOS;
const MODES: { id: Mode; label: string }[] = [
  { id: "audio", label: "Audio" },
  { id: "letra", label: "Con letra" },
  { id: "original", label: "Original" },
];

function fmt(s: number) {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

export default function AnthemPlayer() {
  const [mode, setMode] = useState<Mode>("audio");
  const [loop, setLoop] = useState(false);

  return (
    <>
      <div className="mx-4 mt-2">
        <Segmented strong rounded>
          {MODES.map((m) => (
            <SegmentedButton key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
              {m.label}
            </SegmentedButton>
          ))}
        </Segmented>
      </div>

      <div className="mx-4 mt-3 overflow-hidden rounded-3xl bg-card shadow-xl">
        {mode === "audio" ? <AudioPlayer loop={loop} /> : <Video id={VIDEOS[mode].id} label={VIDEOS[mode].label} loop={loop} />}
      </div>

      <button
        onClick={() => setLoop((l) => !l)}
        className="mx-4 mt-3 flex w-[calc(100%-2rem)] items-center justify-between rounded-2xl bg-card px-4 py-3 text-left"
        aria-pressed={loop}
      >
        <span>
          <span className="block font-medium">🔁 Repetir</span>
          <span className="text-xs text-muted">Vuelve a empezar al terminar: ideal para practicar</span>
        </span>
        <span className={`relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors ${loop ? "bg-uni-green" : "bg-[#39393d]"}`}>
          <span className={`absolute top-[2px] size-[27px] rounded-full bg-white shadow transition-all ${loop ? "left-[22px]" : "left-[2px]"}`} />
        </span>
      </button>
    </>
  );
}

function Video({ id, label, loop }: { id: string; label: string; loop: boolean }) {
  const src = `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&modestbranding=1${loop ? `&loop=1&playlist=${id}` : ""}`;
  return (
    <>
      <div className="aspect-video w-full bg-black">
        <iframe
          key={src}
          src={src}
          title={`Himno del Unicaja «Tu Bandera» (${label})`}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <TrackInfo />
    </>
  );
}

function TrackInfo() {
  return (
    <div className="flex items-center gap-3 p-4">
      <Artwork className="size-12 rounded-xl text-2xl" />
      <div className="flex-1">
        <div className="font-semibold">{TITLE}</div>
        <div className="text-sm text-muted">{ARTIST}</div>
      </div>
    </div>
  );
}

function Artwork({ className = "" }: { className?: string }) {
  return (
    <div className={`grid shrink-0 place-items-center bg-gradient-to-br from-[#00a651] to-[#4b2378] ${className}`} aria-hidden>
      🎤
    </div>
  );
}

function AudioPlayer({ loop }: { loop: boolean }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (ref.current) ref.current.loop = loop;
  }, [loop]);

  // Controles en la pantalla de bloqueo y el Centro de control del iPhone
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: TITLE,
      artist: "Pablo López",
      album: "Himno del Unicaja",
      artwork: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
    });
    const a = ref.current;
    if (!a) return;
    navigator.mediaSession.setActionHandler("play", () => a.play());
    navigator.mediaSession.setActionHandler("pause", () => a.pause());
    navigator.mediaSession.setActionHandler("seekbackward", () => (a.currentTime = Math.max(0, a.currentTime - 15)));
    navigator.mediaSession.setActionHandler("seekforward", () => (a.currentTime = Math.min(a.duration, a.currentTime + 15)));
    return () => {
      for (const action of ["play", "pause", "seekbackward", "seekforward"] as const) {
        navigator.mediaSession.setActionHandler(action, null);
      }
    };
  }, []);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play();
    else a.pause();
  };
  const skip = (secs: number) => {
    const a = ref.current;
    if (a) a.currentTime = Math.min(Math.max(0, a.currentTime + secs), a.duration || 0);
  };

  return (
    <div className="p-5">
      <audio
        ref={ref}
        src={AUDIO_SRC}
        preload="none" // 8,5 MB: no se descarga hasta pulsar ▶
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />

      <Artwork className={`mx-auto aspect-square w-48 rounded-3xl text-7xl shadow-2xl transition-transform duration-300 ${playing ? "scale-100" : "scale-90"}`} />

      <div className="mt-5 text-center">
        <div className="text-xl font-bold">{TITLE}</div>
        <div className="text-muted">{ARTIST}</div>
      </div>

      <input
        type="range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={time}
        onChange={(e) => {
          const a = ref.current;
          if (a) a.currentTime = Number(e.target.value);
        }}
        aria-label="Posición de la canción"
        className="mt-5 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#00a651]"
        style={{ background: `linear-gradient(to right, #00a651 ${duration ? (time / duration) * 100 : 0}%, #3a3a3c 0)` }}
      />
      <div className="mt-1 flex justify-between text-xs tabular-nums text-muted">
        <span>{fmt(time)}</span>
        <span>{duration ? `-${fmt(Math.max(0, duration - time))}` : "3:32"}</span>
      </div>

      <div className="mt-3 flex items-center justify-center gap-10">
        <button onClick={() => skip(-15)} aria-label="Retroceder 15 segundos" className="text-lg font-semibold text-white active:opacity-50">
          ↺ 15
        </button>
        <button
          onClick={toggle}
          aria-label={playing ? "Pausar" : "Reproducir"}
          className="grid size-16 place-items-center rounded-full bg-white text-3xl text-black active:scale-95"
        >
          {playing ? "❚❚" : <span className="ml-1">▶</span>}
        </button>
        <button onClick={() => skip(15)} aria-label="Avanzar 15 segundos" className="text-lg font-semibold text-white active:opacity-50">
          15 ↻
        </button>
      </div>

      <a
        href={AUDIO_SRC}
        download={DOWNLOAD_NAME}
        className="mt-5 block rounded-xl bg-uni-green py-2.5 text-center font-semibold text-black active:opacity-70"
      >
        ⬇︎ Descargar MP3
      </a>
      <p className="mt-2 text-center text-xs text-muted">8,5 MB · En iPhone se guarda en la app Archivos (Descargas)</p>
    </div>
  );
}
