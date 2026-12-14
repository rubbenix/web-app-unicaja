import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";

const LINKS = [
  { href: "/clasificacion", title: "Clasificación", desc: "Cómo van la ACB y el grupo de la BCL" },
  { href: "/comparar", title: "Comparar jugadores", desc: "Dos jugadores, lado a lado" },
  { href: "/rivales", title: "Rivales", desc: "Equipos contra los que juega el Unicaja" },
  { href: "/aprende#glosario", title: "Glosario", desc: "Qué significa cada término" },
];

export default function MasPage() {
  return (
    <>
      <PageTitle>Más</PageTitle>
      <div className="grid gap-2">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>
            <Card>
              <p className="font-semibold">{l.title} →</p>
              <p className="text-sm text-muted">{l.desc}</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
