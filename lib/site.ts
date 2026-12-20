import type { Metadata } from "next"

import type { Locale } from "@/lib/locales"

/** Public site origin. Set NEXT_PUBLIC_SITE_URL in production; this is the safe fallback. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://padeltech.co.il"
).replace(/\/+$/, "")

export const SITE_NAME = "PADELTECH ישראל"

/** Single source for phone and WhatsApp, used in the footer, the about page and JSON-LD. */
export const CONTACT = {
  phoneDisplay: "054-236-3473",
  phoneTel: "+972542363473",
  whatsappUrl: "https://wa.me/972542363473",
} as const

/** Pages are exported as folders, so their addresses end with a slash. Files (logo.png) do not. */
export function withSlash(path: string) {
  const full = path.startsWith("/") ? path : `/${path}`
  return full.endsWith("/") || /\.[a-z0-9]+$/i.test(full) ? full : `${full}/`
}

export function absoluteUrl(path: string) {
  return `${SITE_URL}${withSlash(path)}`
}

/** Date the guides were last reviewed (ISO). Used in the pages and in Article JSON-LD. */
export const CONTENT_UPDATED = "2026-12-20"
export const CONTENT_UPDATED_LABEL = "20 בדצמבר 2026"

/** Default share image (absolute URL via metadataBase). */
export const DEFAULT_OG_IMAGE = "/brand/cinema/hero-poster-clean.jpg"

export function pageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  hebrewOnly = false,
}: {
  locale: Locale
  /** Path after the locale, e.g. "/faq". Empty string for the home page. */
  path: string
  title: string
  description: string
  type?: "website" | "article"
  /** True for pages that exist only in Hebrew (guides): no en alternate. */
  hebrewOnly?: boolean
}): Metadata {
  const canonical = withSlash(`/${locale}${path}`)
  const heUrl = withSlash(`/he${path}`)
  return {
    title,
    description,
    alternates: {
      canonical,
      ...(hebrewOnly
        ? {}
        : {
            languages: {
              he: heUrl,
              en: withSlash(`/en${path}`),
              "x-default": heUrl,
            },
          }),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: locale === "he" ? "he_IL" : "en_US",
      type,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  }
}
