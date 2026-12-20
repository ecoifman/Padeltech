import type { MetadataRoute } from "next"

import { articles } from "@/lib/articles"
import { CONTENT_UPDATED, absoluteUrl } from "@/lib/site"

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

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(CONTENT_UPDATED)
  const entries: MetadataRoute.Sitemap = both.map((path) => ({
    url: absoluteUrl(`/he${path}`),
    lastModified: updated,
    alternates: {
      languages: {
        he: absoluteUrl(`/he${path}`),
        en: absoluteUrl(`/en${path}`),
      },
    },
  }))
  for (const path of hebrewOnly) {
    entries.push({ url: absoluteUrl(`/he${path}`), lastModified: updated })
  }
  return entries
}
