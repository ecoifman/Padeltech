import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { RedirectPage } from "@/components/redirect-page"
import { GuidePage } from "@/components/guide-page"
import { articles, getArticle } from "@/lib/articles"
import { articleSchema } from "@/lib/schema"
import { absoluteUrl, pageMetadata } from "@/lib/site"

// The guides are Hebrew only. /en/<slug> is built as a redirect page to /he/<slug>.
export function generateStaticParams() {
  return articles.flatMap((article) => [
    { locale: "he", slug: article.slug },
    { locale: "en", slug: article.slug },
  ])
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const article = getArticle(slug)
  if (locale !== "he" || !article) return {}
  return pageMetadata({
    hebrewOnly: true,
    locale: "he",
    path: `/${article.slug}`,
    title: `${article.title} — PADELTECH ישראל`,
    description: article.description,
    type: "article",
  })
}

export default async function GuideRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const article = getArticle(slug)
  if (locale === "en" && article) {
    return <RedirectPage to={absoluteUrl(`/he/${article.slug}`)} />
  }
  if (locale !== "he" || !article) notFound()
  return <GuidePage article={article} schema={articleSchema(article)} />
}
