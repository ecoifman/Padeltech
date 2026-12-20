import type { Article } from "@/lib/articles"
import type { FaqItem } from "@/lib/faq"
import type { Locale } from "@/lib/locales"
import {
  absoluteUrl,
  CONTACT,
  CONTENT_UPDATED,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"

const ORG_ID = `${SITE_URL}/#organization`

/** Only facts that are confirmed: name, site, logo, phone. No network claims, no profiles that are not ours. */
export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: "PADELTECH",
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/brand/logo.png"),
    telephone: CONTACT.phoneTel,
    email: "info@padeltech.co.il",
    areaServed: { "@type": "Country", name: "Israel" },
    description:
      locale === "he"
        ? "PADELTECH ישראל בונה מועדון פאדל בישראל. המועדון הראשון בדרך. באתר מדריכים על פאדל, מגרשים והקמה."
        : "PADELTECH Israel is building a padel club in Israel. The first club is on its way.",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: CONTACT.phoneTel,
        availableLanguage: ["he", "en"],
      },
    ],
  }
}

export function articleSchema(article: Article) {
  const url = absoluteUrl(`/he/${article.slug}`)
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.h1,
    description: article.description,
    inLanguage: "he",
    url,
    mainEntityOfPage: url,
    datePublished: CONTENT_UPDATED,
    dateModified: CONTENT_UPDATED,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  }
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "he",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }
}

export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: absoluteUrl(`/${locale}`),
    inLanguage: locale === "he" ? "he-IL" : "en",
    publisher: { "@id": ORG_ID },
  }
}
