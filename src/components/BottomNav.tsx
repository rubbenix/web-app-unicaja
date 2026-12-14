"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Inicio", icon: "🏠" },
  { href: "/plantilla", label: "Plantilla", icon: "👥" },
  { href: "/calendario", label: "Calendario", icon: "📅" },
  { href: "/estadisticas", label: "Estadísticas", icon: "📊" },
  { href: "/aprende", label: "Aprende", icon: "📖" },
  { href: "/mas", label: "Más", icon: "☰" },
];

const MORE = ["/mas", "/clasificacion", "/comparar", "/rivales"];

export default function BottomNav() {
  const path = usePathname();
  const active = (href: string) => {
    if (href === "/") return path === "/";
    if (href === "/mas") return MORE.some((m) => path.startsWith(m));
    if (href === "/calendario") return path.startsWith("/calendario") || path.startsWith("/partidos");
    return path.startsWith(href);
  };
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      <ul className="mx-auto grid max-w-3xl grid-cols-6">
        {ITEMS.map((it) => (
          <li key={it.href}>
            <Link
              href={it.href}
              className={`flex flex-col items-center gap-0.5 py-2 text-[10px] ${active(it.href) ? "text-uni-green" : "text-muted"}`}
            >
              <span className="text-lg leading-none" aria-hidden>{it.icon}</span>
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
