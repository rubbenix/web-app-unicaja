import { competitions, glossary } from "@/lib/data";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import Glossary from "./Glossary";

const RULES = [
  { t: "Objetivo", d: "Meter el balón en la canasta del rival más veces que él. Juegan 5 contra 5 y cada equipo puede hacer cambios ilimitados." },
  { t: "Duración", d: "4 cuartos de 10 minutos. El reloj se para cada vez que el balón no está en juego, por eso un partido dura unas 2 horas. Si hay empate, prórrogas de 5 minutos." },
  { t: "Cuánto vale cada canasta", d: "Tiro libre: 1 punto. Desde dentro de la línea de 6,75 m: 2 puntos. Desde fuera: 3 puntos (triple)." },
  { t: "24 segundos", d: "El equipo que ataca tiene 24 segundos para tirar. Además, tiene 8 segundos para pasar del campo propio al del rival." },
  { t: "Faltas personales", d: "Contacto ilegal con un rival. Con 5 faltas, el jugador queda eliminado. Si la falta es durante un tiro, el jugador tira tiros libres." },
  { t: "Faltas de equipo y bonus", d: "A partir de la 5.ª falta de un equipo en un cuarto, cualquier falta da 2 tiros libres al rival." },
  { t: "Infracciones", d: "Pasos (andar sin botar), dobles (botar, parar y volver a botar), campo atrás (volver al propio campo con el balón) o 3 segundos (un atacante no puede estar más de 3 s dentro de la zona)." },
  { t: "Tiempos muertos", d: "Pausas de 1 minuto que pide el entrenador para dar instrucciones: 2 en la primera mitad y 3 en la segunda." },
];

const POSITIONS = ["base", "escolta", "alero", "ala-pivot", "pivot"];

export default function AprendePage() {
  return (
    <>
      <PageTitle subtitle="Todo lo que necesitas para entender un partido">Aprende baloncesto</PageTitle>

      <nav className="mb-2 flex flex-wrap gap-2 text-sm">
        {[["#reglas", "Reglas"], ["#posiciones", "Posiciones"], ["#competiciones", "Competiciones"], ["#glosario", "Glosario"]].map(([h, l]) => (
          <a key={h} href={h} className="rounded-full border border-line px-3 py-1 text-muted">{l}</a>
        ))}
      </nav>

      <SectionTitle><span id="reglas" className="scroll-mt-20">Reglas básicas</span></SectionTitle>
      <div className="grid gap-2">
        {RULES.map((r) => (
          <Card key={r.t}>
            <p className="font-semibold">{r.t}</p>
            <p className="mt-1 text-sm text-muted">{r.d}</p>
          </Card>
        ))}
      </div>

      <SectionTitle><span id="posiciones" className="scroll-mt-20">Posiciones</span></SectionTitle>
      <p className="mb-2 text-sm text-muted">Se numeran del 1 al 5, del más bajo y organizador al más alto y cercano al aro. Hoy muchos jugadores pueden jugar en varias.</p>
      <div className="grid gap-2">
        {POSITIONS.map((id, i) => {
          const g = glossary.find((x) => x.id === id)!;
          return (
            <Card key={id}>
              <p className="font-semibold">
                <span className="mr-2 text-uni-green">{i + 1}</span>
                {g.term}
              </p>
              <p className="mt-1 text-sm text-muted">{g.long}</p>
            </Card>
          );
        })}
      </div>

      <SectionTitle><span id="competiciones" className="scroll-mt-20">Competiciones del Unicaja</span></SectionTitle>
      <div className="grid gap-2">
        {competitions.map((c) => (
          <Card key={c.id}>
            <p className="font-semibold">{c.name} <span className="text-xs text-muted">({c.shortName})</span></p>
            <p className="mt-1 text-sm text-muted">{c.description}</p>
          </Card>
        ))}
      </div>

      <SectionTitle><span id="glosario" className="scroll-mt-20">Glosario</span></SectionTitle>
      <Glossary entries={glossary} />
    </>
  );
}
