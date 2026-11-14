import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://venturedhackathon.com";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/events`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/events/shanghai-2026`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/events/hangzhou-2026`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/impact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/events/shanghai-2026/register`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/events/shanghai-2026/teammates`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];
}
