import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportación estática: `next build` genera HTML puro en /out, que AWS Amplify sirve sin servidor.
  // cacheComponents y partialPrefetching no son compatibles con `output: "export"`.
  output: "export",
  // /plantilla/ -> plantilla/index.html (así Amplify encuentra cada página sin reglas de reescritura)
  trailingSlash: true,
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
