import { allPlayers, games, getInjury } from "@/lib/data";
import { averages, playerLines } from "@/lib/stats";
import { Screen } from "@/components/ui";
import Compare, { type CompareData } from "./Compare";

export const metadata = { title: "Comparar jugadores", description: "Compara a dos jugadores del Unicaja cara a cara: puntos, rebotes, asistencias y tiro." };

export default function CompararPage() {
  const data: CompareData[] = allPlayers
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      position: p.position,
      photo: p.photo,
      number: p.number,
      injured: getInjury(p.slug)?.status === "baja",
      a: averages(playerLines(games, p.slug).map((l) => l.line)),
    }))
    .filter((d) => d.a.games > 0);
  return (
    <Screen title="Comparar" back={{ href: "/mas/", label: "Más" }}>
      <Compare data={data} />
    </Screen>
  );
}
