import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/site"

/**
 * Crawlers that collect content for AI answers and AI search. Eyal chose to
 * allow them (20.12.2026). Set to false to block them all.
 */
const ALLOW_AI_CRAWLERS = true
const AI_CRAWLERS = [
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Google-Extended",
]

export default function robots(): MetadataRoute.Robots {
  const open = { allow: "/", disallow: ["/admin", "/api/"] }
  return {
    rules: [
      { userAgent: "*", ...open },
      ...AI_CRAWLERS.map((userAgent) =>
        ALLOW_AI_CRAWLERS
          ? { userAgent, ...open }
          : { userAgent, disallow: "/" }
      ),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
