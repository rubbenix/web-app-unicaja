import { Screen, SectionTitle, Card } from "@/components/ui";
import AnthemPlayer from "./AnthemPlayer";

export const metadata = { title: "Himno «Tu Bandera» · Unicaja" };

export default function HimnoPage() {
  return (
    <Screen title="Himno" subtitle="«Tu Bandera» · Pablo López" back={{ href: "/mas/", label: "Más" }}>
      <AnthemPlayer />

      <SectionTitle>Escúchalo en tu app de música</SectionTitle>
      <Card className="space-y-2">
        <a
          href="https://open.spotify.com/search/Tu%20Bandera%20Pablo%20L%C3%B3pez"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-xl bg-[#1db954] px-4 py-3 font-semibold text-black active:opacity-70"
        >
          <span className="text-xl">🎧</span>
          <span className="flex-1">Buscar en Spotify</span>
          <span>↗</span>
        </a>
        <a
          href="https://music.apple.com/es/search?term=Tu%20Bandera%20Pablo%20L%C3%B3pez"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#fa233b] to-[#fb5c74] px-4 py-3 font-semibold text-white active:opacity-70"
        >
          <span className="text-xl">🎵</span>
          <span className="flex-1">Buscar en Apple Music</span>
          <span>↗</span>
        </a>
        <p className="pt-1 text-xs text-muted">
          El himno es un encargo del club y puede que no esté publicado como canción en estas plataformas; los botones abren la búsqueda
          (a veces aparece en listas de fans). Si no sale, usa el audio de arriba o descárgalo.
        </p>
      </Card>

      <SectionTitle>Cómo aprendértelo</SectionTitle>
      <Card className="space-y-3">
        {[
          ["1", "Escúchalo entero con la letra en pantalla (pestaña «Con letra»)."],
          ["2", "Activa «Repetir» y canta solo el estribillo hasta que te salga sin mirar."],
          ["3", "Ve añadiendo una estrofa cada vez. Si te pierdes, vuelve a la letra."],
          ["4", "Pasa al «Audio» (o descárgatelo) y cántalo sin mirar la letra."],
          ["5", "Antes de cada partido suena en el Martín Carpena: ¡cántalo con la grada! 💚"],
        ].map(([n, t]) => (
          <div key={n} className="flex gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-uni-green text-sm font-bold text-black">{n}</span>
            <p className="text-[15px] leading-snug text-[#d1d1d6]">{t}</p>
          </div>
        ))}
      </Card>

      <SectionTitle>Sobre el himno</SectionTitle>
      <Card className="space-y-2 text-[15px] leading-snug text-[#d1d1d6]">
        <p>
          <strong className="text-white">«Tu Bandera»</strong> es el himno del Unicaja. Lo compuso y lo canta el cantautor malagueño{" "}
          <strong className="text-white">Pablo López</strong>, y es uno de los himnos más reconocidos de la ACB.
        </p>
        <p>
          En abril de 2026, Pablo López lo cantó en directo en el Martín Carpena, solo con su piano, antes del partido contra el Valencia Basket.
        </p>
        <p>En 2023 se estrenó también una versión para orquesta, interpretada por la Banda Municipal de Churriana.</p>
      </Card>

      <SectionTitle>Letra</SectionTitle>
      <Card>
        <p className="text-[15px] leading-snug text-[#d1d1d6]">
          El vídeo oficial «Con letra» la muestra en pantalla mientras suena. Si prefieres leerla aparte:
        </p>
        <a
          href="https://www.letras.com/pablo-lopez/tu-bandera-himno-del-unicaja-malaga/"
          target="_blank"
          rel="noreferrer"
          className="mt-3 block rounded-xl bg-uni-green py-2.5 text-center font-semibold text-black active:opacity-70"
        >
          Abrir la letra en letras.com ↗
        </a>
      </Card>
      <p className="mx-8 mt-3 text-xs text-muted">Vídeos del canal oficial de YouTube del Unicaja Baloncesto. Audio aportado para uso personal.</p>
    </Screen>
  );
}
