import type { MetadataRoute } from "next";
import { navigation, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return navigation.map(({ href }) => ({ url: `${siteUrl}${href}` }));
}
