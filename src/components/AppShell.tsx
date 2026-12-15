"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { App, Tabbar, TabbarLink, ToolbarPane } from "konsta/react";
import {
  ChartBar,
  ChartBarFill,
  EllipsisCircle,
  EllipsisCircleFill,
  House,
  HouseFill,
  Person3,
  Person3Fill,
  Sportscourt,
  SportscourtFill,
} from "framework7-icons/react";

const TABS = [
  { href: "/", label: "Inicio", Icon: House, IconActive: HouseFill, match: (p: string) => p === "/" },
  { href: "/plantilla/", label: "Plantilla", Icon: Person3, IconActive: Person3Fill, match: (p: string) => p.startsWith("/plantilla") },
  {
    href: "/calendario/",
    label: "Partidos",
    Icon: Sportscourt,
    IconActive: SportscourtFill,
    match: (p: string) => p.startsWith("/calendario") || p.startsWith("/partidos"),
  },
  { href: "/estadisticas/", label: "Estadísticas", Icon: ChartBar, IconActive: ChartBarFill, match: (p: string) => p.startsWith("/estadisticas") },
  {
    href: "/mas/",
    label: "Más",
    Icon: EllipsisCircle,
    IconActive: EllipsisCircleFill,
    match: (p: string) => ["/mas", "/clasificacion", "/comparar", "/rivales", "/aprende", "/himno"].some((m) => p.startsWith(m)),
  },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <App theme="ios" dark safeAreas className="k-color-brand-primary">
      {children}
      <Tabbar component="nav" aria-label="Secciones" labels icons className="fixed bottom-0 left-0 z-40">
        <ToolbarPane>
          {TABS.map(({ href, label, Icon, IconActive, match }) => {
            const active = match(path);
            return (
              <TabbarLink
                key={href}
                active={active}
                component={NextLink as unknown as string}
                linkProps={{ href }}
                icon={active ? <IconActive className="size-7" /> : <Icon className="size-7" />}
                label={label}
              />
            );
          })}
        </ToolbarPane>
      </Tabbar>
    </App>
  );
}
