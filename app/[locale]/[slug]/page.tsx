import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { GuidePage } from "@/components/guide-page"
import { articles, getArticle } from "@/lib/articles"
import { articleSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/site"

// The guides are Hebrew only. /en/<slug> redirects to /he/<slug> (next.config.ts).
export function generateStaticParams() {
  return articles.map((article) => ({ locale: "he", slug: article.slug }))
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
  if (locale !== "he" || !article) notFound()
  return <GuidePage article={article} schema={articleSchema(article)} />
}
