import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const lastModified = new Date();
  return [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/help`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/dashboard`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/courses`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/courses/new`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
