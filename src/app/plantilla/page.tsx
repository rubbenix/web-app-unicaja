import { injuries, players, staff } from "@/lib/data";
import { PageTitle, SectionTitle, Card } from "@/components/ui";
import RosterList from "./RosterList";

export default function PlantillaPage() {
  return (
    <>
      <PageTitle subtitle="Temporada 2026/27">Plantilla</PageTitle>
      <RosterList players={players} injuries={injuries} />
      <SectionTitle>Cuerpo técnico</SectionTitle>
      <Card className="py-1">
        {staff.map((s) => (
          <div key={s.name} className="flex justify-between border-b border-line py-2 text-sm last:border-0">
            <span>{s.name}</span>
            <span className="text-muted">{s.role}</span>
          </div>
        ))}
      </Card>
    </>
  );
}
