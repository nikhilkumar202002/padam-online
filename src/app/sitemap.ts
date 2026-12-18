export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { BRAND } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: BRAND.siteUrl, changeFrequency: "monthly", priority: 1 }];
}