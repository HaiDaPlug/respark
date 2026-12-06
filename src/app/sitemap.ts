import type { MetadataRoute } from "next";
import { sajt } from "@/konfig/sajt";

/** Bara startsidan. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${sajt.doman}/`, changeFrequency: "monthly", priority: 1 }];
}
