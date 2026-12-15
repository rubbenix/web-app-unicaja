// Dirección pública de la web, para los enlaces absolutos que piden Google y las redes
// (sitemap, robots, imagen al compartir). En Amplify se deduce sola de la rama y la app;
// con dominio propio, define NEXT_PUBLIC_SITE_URL en las variables de entorno de Amplify.
const amplify = process.env.AWS_BRANCH && process.env.AWS_APP_ID ? `https://${process.env.AWS_BRANCH}.${process.env.AWS_APP_ID}.amplifyapp.com` : undefined;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? amplify ?? "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Unicaja Fan";
export const SITE_DESCRIPTION = "Plantilla, partidos, estadísticas y clasificación del Unicaja de Málaga, explicados para aprender baloncesto.";
