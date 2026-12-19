import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return ["", "/faq", "/privacy", "/terms"].map(path => ({ url: "https://www.888marketing.net" + path, changeFrequency: path ? "yearly" : "monthly", priority: path ? 0.5 : 1 }));
}
