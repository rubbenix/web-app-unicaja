import { ArrowRightArrowLeft, BookFill, InfoCircleFill, ListNumber, MusicNote, SportscourtFill } from "framework7-icons/react";
import { DATA_UPDATED } from "@/lib/data";
import { LinkItem, List, ListItem } from "@/components/ios";
import { IconTile, Screen, SectionTitle } from "@/components/ui";

export const metadata = { title: "Más", description: "Clasificación, rivales, comparador, glosario e himno del Unicaja." };

export default function MasPage() {
  return (
    <Screen title="Más">
      <SectionTitle>Competición</SectionTitle>
      <List strong inset className="!my-0">
        <LinkItem href="/clasificacion/" media={<IconTile className="bg-[#ff9f0a]"><ListNumber className="size-4" /></IconTile>} title="Clasificación" />
        <LinkItem href="/rivales/" media={<IconTile className="bg-[#ff453a]"><SportscourtFill className="size-4" /></IconTile>} title="Rivales" />
        <LinkItem href="/comparar/" media={<IconTile className="bg-[#0a84ff]"><ArrowRightArrowLeft className="size-4" /></IconTile>} title="Comparar jugadores" />
      </List>

      <SectionTitle>Aprende</SectionTitle>
      <List strong inset className="!my-0">
        <LinkItem href="/aprende/" media={<IconTile className="bg-uni-purple"><BookFill className="size-4" /></IconTile>} title="Aprende baloncesto" footer="Reglas, posiciones y glosario" />
        <LinkItem href="/himno/" media={<IconTile className="bg-uni-green"><MusicNote className="size-4" /></IconTile>} title="Himno «Tu Bandera»" footer="Cantado por Pablo López" />
      </List>

      <SectionTitle>Datos</SectionTitle>
      <List strong inset className="!my-0">
        <ListItem media={<IconTile className="bg-[#636366]"><InfoCircleFill className="size-4" /></IconTile>} title="Fuente" after="acb.com" />
        <ListItem media={<IconTile className="bg-[#636366]"><InfoCircleFill className="size-4" /></IconTile>} title="Actualizado" after={DATA_UPDATED} />
      </List>
      <p className="mx-8 mt-3 text-xs text-muted">
        App personal sin relación oficial con el Unicaja ni con la ACB. Las lesiones se actualizan a mano a partir del parte médico de la ACB.
      </p>
    </Screen>
  );
}
