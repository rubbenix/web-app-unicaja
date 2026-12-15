import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";
import Analytics from "@/components/Analytics";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Cada página pone su título: «Plantilla · Unicaja Fan» (lo que se ve en Google y en la pestaña)
  title: { default: `${SITE_NAME} · Estadísticas, partidos y plantilla del Unicaja`, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: SITE_NAME,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Unicaja Fan: estadísticas, partidos y plantilla del Unicaja" }],
  },
  twitter: { card: "summary_large_image" },
  applicationName: "Unicaja",
  // Al añadirla a la pantalla de inicio del iPhone se abre a pantalla completa, como una app
  appleWebApp: { capable: true, title: "Unicaja", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  icons: {
    // /favicon.ico lo añade Next solo (src/app/favicon.ico)
    icon: [{ url: "/icon-512.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="dark">
      <body>
        <AppShell>{children}</AppShell>
        <Analytics />
      </body>
    </html>
  );
}
