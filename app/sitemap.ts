import type { MetadataRoute } from "next"

import { articles } from "@/lib/articles"
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site"

const both = [
  "",
  "/padel",
  "/clubs",
  "/groups",
  "/wellness",
  "/story",
  "/partners",
  "/book",
  "/privacy",
]
const hebrewOnly = [...articles.map((a) => `/${a.slug}`), "/faq", "/about"]

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(CONTENT_UPDATED)
  const entries: MetadataRoute.Sitemap = both.map((path) => ({
    url: `${SITE_URL}/he${path}`,
    alternates: {
      languages: { he: `${SITE_URL}/he${path}`, en: `${SITE_URL}/en${path}` },
    },
  }))
  for (const path of hebrewOnly) {
    entries.push({ url: `${SITE_URL}/he${path}`, lastModified: updated })
  }
  return entries
}
