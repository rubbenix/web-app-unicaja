import { ImageResponse } from "next/og";
import { AppIconArt } from "@/components/AppIcon";

// Icono de la pantalla de inicio del iPhone (iOS le pone las esquinas redondeadas) -> out/apple-touch-icon.png
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(<AppIconArt size={180} />, { width: 180, height: 180 });
}
