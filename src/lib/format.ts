const dateFmt = new Intl.DateTimeFormat("es-ES", { weekday: "short", day: "numeric", month: "short" });
const timeFmt = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit" });
const longFmt = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/** Primera letra en mayúscula ("sábado, 19 de…" -> "Sábado, 19 de…") */
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const fmtDate = (iso: string) => cap(dateFmt.format(new Date(iso)));
export const fmtTime = (iso: string) => timeFmt.format(new Date(iso));
export const fmtLongDate = (iso: string) => cap(longFmt.format(new Date(iso)));
export const fmtHeight = (cm: number) => (cm ? `${(cm / 100).toFixed(2).replace(".", ",")} m` : "—");
/** 23.9 minutos -> "23:54" */
export const fmtMin = (min: number) => {
  const s = Math.round(min * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
export const fmtUpdated = (iso: string) =>
  new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }).format(new Date(iso));
