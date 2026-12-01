import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/layanan-konsultansi", priority: 0.9, changeFrequency: "monthly" },
  { path: "/training-center", priority: 0.9, changeFrequency: "weekly" },
  { path: "/hubungi-kami", priority: 0.8, changeFrequency: "yearly" },
  { path: "/tentang-kami", priority: 0.7, changeFrequency: "yearly" },
  { path: "/portofolio", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path === "/" ? "" : r.path}`,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
