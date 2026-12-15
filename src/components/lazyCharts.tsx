"use client";

import dynamic from "next/dynamic";

// Las gráficas (Recharts, ~135 KB comprimidos) se descargan aparte, después de pintar la página:
// el texto y los datos aparecen antes y la gráfica llega un momento después.
// El hueco tiene la misma altura que la gráfica para que nada salte.
const placeholder = (h: string) => {
  function ChartPlaceholder() {
    return <div className={`${h} animate-pulse rounded-xl bg-[#2c2c2e]`} aria-label="Cargando gráfica" role="img" />;
  }
  return ChartPlaceholder;
};

export const PlayerChart = dynamic(() => import("@/app/plantilla/[slug]/PlayerChart"), { ssr: false, loading: placeholder("h-56") });
export const TeamChart = dynamic(() => import("@/app/estadisticas/TeamChart"), { ssr: false, loading: placeholder("h-56") });
export const CompareRadar = dynamic(() => import("@/app/comparar/CompareRadar"), { ssr: false, loading: placeholder("h-72") });
