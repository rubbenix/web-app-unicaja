import { ImageResponse } from "next/og";
import { AppIconArt } from "@/components/AppIcon";

// Exportación estática: el PNG se genera una vez en el build -> out/icon-512.png
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(<AppIconArt size={512} />, { width: 512, height: 512 });
}
