import { games } from "@/lib/data";
import { Screen } from "@/components/ui";
import CalendarList from "./CalendarList";

export default function CalendarioPage() {
  return (
    <Screen title="Partidos">
      <CalendarList games={games} />
    </Screen>
  );
}
