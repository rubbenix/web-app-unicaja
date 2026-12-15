import { competitions, glossary } from "@/lib/data";
import { Card, Screen, SectionTitle } from "@/components/ui";
import Glossary from "./Glossary";

export const metadata = { title: "Aprende baloncesto", description: "Glosario de baloncesto en español: posiciones, estadísticas y reglas explicadas fácil." };

const RULES = [
  { t: "🎯 Objetivo", d: "Meter el balón en la canasta del rival más veces que él. Juegan 5 contra 5 y se pueden hacer cambios sin límite." },
  { t: "⏱️ Duración", d: "4 cuartos de 10 minutos. El reloj se para cada vez que el balón no está en juego, por eso un partido dura unas 2 horas. Si hay empate, prórrogas de 5 minutos." },
  { t: "🏀 Cuánto vale cada canasta", d: "Tiro libre: 1 punto. Desde dentro de la línea de 6,75 m: 2 puntos. Desde fuera: 3 puntos (triple)." },
  { t: "⏳ 24 segundos", d: "El equipo que ataca tiene 24 segundos para tirar. Además, tiene 8 segundos para pasar del campo propio al del rival." },
  { t: "✋ Faltas personales", d: "Contacto ilegal con un rival. Con 5 faltas, el jugador queda eliminado. Si la falta es durante un tiro, el jugador tira tiros libres." },
  { t: "🚨 Faltas de equipo y bonus", d: "A partir de la 5.ª falta de un equipo en un cuarto, cualquier falta da 2 tiros libres al rival." },
  { t: "🚫 Infracciones", d: "Pasos (andar sin botar), dobles (botar, parar y volver a botar), campo atrás (volver al propio campo con el balón) o 3 segundos (un atacante no puede estar más de 3 s dentro de la zona)." },
  { t: "🗣️ Tiempos muertos", d: "Pausas de 1 minuto que pide el entrenador para dar instrucciones: 2 en la primera mitad y 3 en la segunda." },
];

const POSITIONS = ["base", "escolta", "alero", "ala-pivot", "pivot"];

export default function AprendePage() {
  return (
    <Screen title="Aprende" back={{ href: "/mas/", label: "Más" }}>
      <div className="scroll-x mt-1 flex gap-2 px-4 pb-1">
        {[["#reglas", "Reglas"], ["#posiciones", "Posiciones"], ["#competiciones", "Competiciones"], ["#glosario", "Glosario"]].map(([h, l]) => (
          <a key={h} href={h} className="shrink-0 rounded-full bg-card px-3.5 py-1.5 text-sm font-medium">
            {l}
          </a>
        ))}
      </div>

      <SectionTitle className="scroll-mt-24">
        <span id="reglas">Reglas básicas</span>
      </SectionTitle>
      <div className="space-y-2">
        {RULES.map((r) => (
          <Card key={r.t}>
            <p className="font-semibold">{r.t}</p>
            <p className="mt-1 text-[15px] leading-snug text-[#d1d1d6]">{r.d}</p>
          </Card>
        ))}
      </div>

      <SectionTitle>
        <span id="posiciones">Posiciones</span>
      </SectionTitle>
      <p className="mx-8 mb-2 text-[13px] text-muted">
        Se numeran del 1 al 5, del más bajo y organizador al más alto y cercano al aro. Hoy muchos jugadores pueden jugar en varias.
      </p>
      <div className="space-y-2">
        {POSITIONS.map((id, i) => {
          const g = glossary.find((x) => x.id === id)!;
          return (
            <Card key={id} className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-uni-green text-lg font-bold text-black">{i + 1}</span>
              <div>
                <p className="font-semibold">{g.term}</p>
                <p className="mt-1 text-[15px] leading-snug text-[#d1d1d6]">{g.long}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <SectionTitle>
        <span id="competiciones">Competiciones del Unicaja</span>
      </SectionTitle>
      <div className="space-y-2">
        {competitions.map((c) => (
          <Card key={c.id}>
            <p className="font-semibold">
              {c.name} <span className="text-xs text-muted">({c.shortName})</span>
            </p>
            <p className="mt-1 text-[15px] leading-snug text-[#d1d1d6]">{c.description}</p>
          </Card>
        ))}
      </div>

      <SectionTitle>
        <span id="glosario">Glosario</span>
      </SectionTitle>
      <Glossary entries={glossary} />
    </Screen>
  );
}
