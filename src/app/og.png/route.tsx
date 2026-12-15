import { ImageResponse } from "next/og";
import { AppIconArt } from "@/components/AppIcon";
import { SITE_NAME } from "@/lib/site";

// Imagen que aparece al compartir el enlace (WhatsApp, X, Telegram…). Se genera en el build -> out/og.png
// (ruta con extensión .png para que Amplify la sirva como imagen; se enlaza desde layout.tsx)
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 90px",
          background: "linear-gradient(135deg, #000000 0%, #06301c 60%, #2a1442 100%)",
          color: "white",
        }}
      >
        <div style={{ width: 260, height: 260, borderRadius: 60, overflow: "hidden", display: "flex" }}>
          <AppIconArt size={260} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800 }}>{SITE_NAME}</div>
          <div style={{ fontSize: 40, color: "#d1d1d6", marginTop: 12, maxWidth: 680 }}>
            Plantilla, partidos y estadísticas del Unicaja, explicados para aprender baloncesto
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
            {["Liga Endesa", "Copa", "Himno"].map((t) => (
              <div key={t} style={{ fontSize: 28, padding: "8px 22px", borderRadius: 999, background: "#00a651", color: "black", fontWeight: 700 }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
