import { Screen, SectionTitle, Card } from "@/components/ui";
import AnthemPlayer from "./AnthemPlayer";
import SpotifyGuide from "./SpotifyGuide";

export const metadata = {
  title: "Himno «Tu Bandera»",
  description: "Escucha y aprende el himno del Unicaja, «Tu Bandera», de Pablo López: audio, vídeo con letra y cómo pasarlo a Spotify.",
};

export default function HimnoPage() {
  return (
    <Screen title="Himno" subtitle="«Tu Bandera» · Pablo López" back={{ href: "/mas/", label: "Más" }}>
      <AnthemPlayer />

      <SectionTitle>Escúchalo en Spotify</SectionTitle>
      <Card>
        <p className="mb-4 text-[15px] leading-snug text-[#d1d1d6]">
          El himno no está en Spotify, pero puedes meter esta canción en tu Spotify en 3 pasos y escucharla con el resto de tu música.
        </p>
        <SpotifyGuide />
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
