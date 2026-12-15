import Link from "next/link";
import { Screen } from "@/components/ui";

// Página propia para enlaces rotos o mal escritos (la exportación genera out/404.html)
export const metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <Screen title="Ups…">
      <div className="mx-4 mt-6 flex flex-col items-center rounded-3xl bg-card px-6 py-10 text-center">
        <div className="text-6xl" aria-hidden>
          🏀
        </div>
        <h2 className="mt-4 text-xl font-bold">¡Tiro fallido!</h2>
        <p className="mt-2 text-[15px] leading-snug text-[#d1d1d6]">
          Esta página no existe o ha cambiado de sitio. Puede que el enlace esté mal escrito o que el partido aún no se haya jugado.
        </p>
        <Link href="/" className="mt-6 block w-full rounded-xl bg-uni-green py-3 font-semibold text-black active:opacity-70">
          Volver al inicio
        </Link>
        <Link href="/calendario/" className="mt-2 block w-full rounded-xl bg-[#2c2c2e] py-3 font-semibold text-white active:opacity-70">
          Ver los partidos
        </Link>
      </div>
    </Screen>
  );
}
