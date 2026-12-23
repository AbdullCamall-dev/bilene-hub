import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", siteUrl).toString(), changeFrequency: "weekly", priority: 1 },
    { url: new URL("/acomodacoes", siteUrl).toString(), changeFrequency: "weekly", priority: 0.9 },
    { url: new URL("/actividades", siteUrl).toString(), changeFrequency: "weekly", priority: 0.9 },
  ];
}
