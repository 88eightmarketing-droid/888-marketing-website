import type { MetadataRoute } from "next";
import { software } from "@/data/software";
export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  const main = ["/software", ...software.map(({ slug }) => `/software/${slug}`), "/work", "/services", "/security", "/how-we-work", "/about"];
  const small = ["/faq", "/privacy", "/terms"];
  return ["", ...main, ...small].map(path => ({ url: "https://www.888marketing.net" + path, changeFrequency: small.includes(path) ? "yearly" : "monthly", priority: path === "" ? 1 : small.includes(path) ? 0.4 : 0.8 }));
}
