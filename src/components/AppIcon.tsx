// Icono de la app (se usa para generar los PNG en build): balón estilizado sobre degradado verde-morado.
export function AppIconArt({ size }: { size: number }) {
  const ball = size * 0.56;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #00a651 0%, #0a6b3a 55%, #4b2378 100%)",
      }}
    >
      <svg width={ball} height={ball} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#ffffff" />
        <path d="M50 4 V96 M4 50 H96" stroke="#00a651" strokeWidth="5" fill="none" />
        <path d="M18 18 C38 34 38 66 18 82 M82 18 C62 34 62 66 82 82" stroke="#00a651" strokeWidth="5" fill="none" />
      </svg>
    </div>
  );
}
