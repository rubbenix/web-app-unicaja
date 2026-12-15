import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// /robots.txt: Google puede indexar todo menos el MP3 del himno (tiene derechos de autor)
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/himno.mp3"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
