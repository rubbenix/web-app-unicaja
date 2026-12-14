"use client";

import { useState } from "react";
import { Segmented, SegmentedButton } from "@/components/ios";

// Vídeos del canal oficial del Unicaja Baloncesto en YouTube
const VIDEOS = {
  letra: { id: "5TTBZ_5NAb8", label: "Con letra" },
  original: { id: "lSgwNfvn_yE", label: "Original" },
} as const;

type Version = keyof typeof VIDEOS;

export default function AnthemPlayer() {
  const [version, setVersion] = useState<Version>("letra");
  const [loop, setLoop] = useState(false);
  const { id } = VIDEOS[version];
  const src = `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&modestbranding=1${loop ? `&loop=1&playlist=${id}` : ""}`;

  return (
    <>
      <div className="mx-4 mt-2 overflow-hidden rounded-3xl bg-card shadow-xl">
        <div className="aspect-video w-full bg-black">
          <iframe
            key={src}
            src={src}
            title={`Himno del Unicaja «Tu Bandera» (${VIDEOS[version].label})`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="flex items-center gap-3 p-4">
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#00a651] to-[#4b2378] text-2xl">🎤</div>
          <div className="flex-1">
            <div className="font-semibold">Tu Bandera</div>
            <div className="text-sm text-muted">Pablo López · Himno del Unicaja</div>
          </div>
        </div>
      </div>

      <div className="mx-4 mt-3">
        <Segmented strong rounded>
          {(Object.keys(VIDEOS) as Version[]).map((v) => (
            <SegmentedButton key={v} active={version === v} onClick={() => setVersion(v)}>
              {VIDEOS[v].label}
            </SegmentedButton>
          ))}
        </Segmented>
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
        <span className={`relative h-[31px] w-[51px] rounded-full transition-colors ${loop ? "bg-uni-green" : "bg-[#39393d]"}`}>
          <span className={`absolute top-[2px] size-[27px] rounded-full bg-white shadow transition-all ${loop ? "left-[22px]" : "left-[2px]"}`} />
        </span>
      </button>
    </>
  );
}
