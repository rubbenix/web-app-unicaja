import { injuries, players, staff } from "@/lib/data";
import { List, ListItem } from "@/components/ios";
import { Screen, SectionTitle } from "@/components/ui";
import RosterList from "./RosterList";

export default function PlantillaPage() {
  return (
    <Screen title="Plantilla" subtitle="Temporada 2026/27">
      <RosterList players={players} injuries={injuries} />
      <SectionTitle>Cuerpo técnico</SectionTitle>
      <List strong inset className="!my-0">
        {staff.map((s) => (
          <ListItem key={s.name} title={s.name} after={s.role} />
        ))}
      </List>
    </Screen>
  );
}
