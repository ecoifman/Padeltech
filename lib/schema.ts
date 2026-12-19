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
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: CONTACT.phoneTel,
        availableLanguage: ["he"],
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
