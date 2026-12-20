import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { RedirectPage } from "@/components/redirect-page"
import { Section } from "@/components/brand/section"
import {
  Breadcrumbs,
  RelatedLinks,
  SignupPrompt,
  SourcesList,
} from "@/components/guide-page"
import { JsonLd } from "@/components/json-ld"
import { ALL_SOURCES } from "@/lib/articles"
import { faqItems } from "@/lib/faq"
import { faqSchema } from "@/lib/schema"
import { CONTENT_UPDATED_LABEL, absoluteUrl, pageMetadata } from "@/lib/site"

const TITLE = "שאלות ותשובות על פאדל"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (locale !== "he") return {}
  return pageMetadata({
    hebrewOnly: true,
    locale: "he",
    path: "/faq",
    title: `${TITLE} — PADELTECH ישראל`,
    description:
      "תשובות קצרות על פאדל: מה זה פאדל, מידות מגרש, ניקוד, הגשה, תאורה, היתרים ורעש בהקמת מגרש בישראל.",
  })
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (locale === "en") return <RedirectPage to={absoluteUrl("/he/faq")} />
  if (locale !== "he") notFound()

  return (
    <Section>
      <div className="max-w-3xl">
        <Breadcrumbs current={TITLE} path="/he/faq" />
        <h1 className="mt-6 type-h1">{TITLE}</h1>
        <p className="mt-4 type-small text-muted-foreground">
          עודכן ב־{CONTENT_UPDATED_LABEL}
        </p>
        <p className="mt-6 type-lead">
          תשובות קצרות על המשחק, המגרש וההקמה. הנוסח כאן זהה לנוסח שנמסר למנועי
          חיפוש.
        </p>
        <div className="mt-10 flex flex-col">
          {faqItems.map((item) => (
            <section
              key={item.question}
              className="border-t border-border py-6"
            >
              <h2 className="type-h3">{item.question}</h2>
              <p className="mt-3 type-body text-muted-foreground">
                {item.answer}
              </p>
            </section>
          ))}
        </div>
        <SourcesList sources={ALL_SOURCES} />
        <RelatedLinks
          slugs={[
            "what-is-padel",
            "court-dimensions",
            "build-a-court",
            "build-courts-israel",
          ]}
        />
        <SignupPrompt />
      </div>
      <JsonLd data={faqSchema(faqItems)} />
    </Section>
  )
}
