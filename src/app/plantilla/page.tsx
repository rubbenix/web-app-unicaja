import { injuries, players, staffGroups } from "@/lib/data";
import { List, ListItem } from "@/components/ios";
import { PlayerPhoto, Screen, SectionTitle } from "@/components/ui";
import RosterList from "./RosterList";

export const metadata = {
  title: "Plantilla",
  description: "Jugadores y cuerpo técnico del Unicaja: dorsal, posición, altura y foto, con quién está lesionado.",
};

const initials = (name: string) =>
  name.replace(/^Dr\.?\s+/i, "").split(" ").slice(0, 2).map((w) => w[0]).join("");

export default function PlantillaPage() {
  return (
    <Screen title="Plantilla" subtitle="Temporada 2026/27">
      <RosterList players={players} injuries={injuries} />
      {staffGroups.map(([group, members]) => (
        <section key={group}>
          <SectionTitle>{group}</SectionTitle>
          <List strong inset className="!my-0">
            {members.map((s) => (
              <ListItem key={s.slug} media={<PlayerPhoto photo={s.photo} number={initials(s.name)} size={48} />} title={s.name} footer={s.role} />
            ))}
          </List>
        </section>
      ))}
    </Screen>
  );
}
