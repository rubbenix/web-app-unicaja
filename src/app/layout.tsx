import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import { DATA_UPDATED } from "@/lib/data";

export const metadata: Metadata = {
  title: "Unicaja Fan",
  description: "Estadísticas, plantilla y calendario del Unicaja de Málaga, explicados para aprender baloncesto.",
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full font-sans">
        <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3">
            <span className="grid size-7 place-items-center rounded-full bg-uni-green text-xs font-bold text-black">U</span>
            <span className="font-semibold">Unicaja Fan</span>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-4 pt-4 pb-28">
          {children}
          <p className="mt-10 text-center text-xs text-muted">
            Datos oficiales de la Liga Endesa (acb.com) · Actualizado: {DATA_UPDATED}
          </p>
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
