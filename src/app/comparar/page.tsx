import { allPlayers, games, getInjury } from "@/lib/data";
import { averages, playerLines } from "@/lib/stats";
import { PageTitle } from "@/components/ui";
import Compare, { type CompareData } from "./Compare";

export default function CompararPage() {
  const data: CompareData[] = allPlayers.map((p) => ({
    slug: p.slug,
    name: p.name,
    injured: getInjury(p.slug)?.status === "baja",
    position: p.position,
    a: averages(playerLines(games, p.slug).map((l) => l.line)),
  })).filter((d) => d.a.games > 0);
  return (
    <>
      <PageTitle subtitle="Elige dos jugadores y compara sus medias por partido">Comparar jugadores</PageTitle>
      <Compare data={data} />
    </>
  );
}
