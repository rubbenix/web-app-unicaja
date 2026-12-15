"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Analítica opcional y respetuosa con la privacidad: GoatCounter (gratis para uso personal,
// sin cookies, así que no hace falta banner de consentimiento). Solo se activa si en Amplify
// se define NEXT_PUBLIC_GOATCOUNTER_CODE (el código de tu cuenta: https://<código>.goatcounter.com).
const CODE = process.env.NEXT_PUBLIC_GOATCOUNTER_CODE;

type GoatCounter = { count: (o: { path: string }) => void };

export default function Analytics() {
  const pathname = usePathname();
  const first = useRef(true);

  // La primera visita la cuenta el script al cargar; las siguientes pantallas (navegación
  // dentro de la app, sin recargar) se cuentan aquí.
  useEffect(() => {
    if (!CODE) return;
    if (first.current) {
      first.current = false;
      return;
    }
    (window as unknown as { goatcounter?: GoatCounter }).goatcounter?.count({ path: pathname });
  }, [pathname]);

  if (!CODE) return null;
  return <Script src="https://gc.zgo.at/count.js" data-goatcounter={`https://${CODE}.goatcounter.com/count`} strategy="afterInteractive" />;
}
