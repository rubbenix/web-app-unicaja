import { games } from "@/lib/data";
import { PageTitle } from "@/components/ui";
import CalendarList from "./CalendarList";

export default function CalendarioPage() {
  return (
    <>
      <PageTitle subtitle="Toca un partido jugado para ver sus estadísticas">Calendario y resultados</PageTitle>
      <CalendarList games={games} />
    </>
  );
}
