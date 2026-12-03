import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://abdirahman-ceymoy.vercel.app/sitemap.xml",
    host: "https://abdirahman-ceymoy.vercel.app",
  }
}
