import { games } from "@/lib/data";
import { Screen } from "@/components/ui";
import CalendarList from "./CalendarList";

export const metadata = { title: "Partidos", description: "Calendario y resultados del Unicaja en la Liga Endesa, la Copa del Rey y la Supercopa." };

export default function CalendarioPage() {
  return (
    <Screen title="Partidos">
      <CalendarList games={games} />
    </Screen>
  );
}
