import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { RedirectPage } from "@/components/redirect-page"
import { Section } from "@/components/brand/section"
import {
  Breadcrumbs,
  RelatedLinks,
  SignupPrompt,
} from "@/components/guide-page"
import { CONTACT, absoluteUrl, pageMetadata } from "@/lib/site"

const TITLE = "אודות PADELTECH ישראל"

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
    path: "/about",
    title: `${TITLE} — פאדל בישראל`,
    description:
      "מי אנחנו ומה אפשר למצוא כאן: המועדון הראשון בדרך, רשימת פתיחה, קבוצות וארגונים, שותפות לבעלי נכסים ומדריכים על פאדל. טלפון ו־WhatsApp.",
  })
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (locale === "en") return <RedirectPage to={absoluteUrl("/he/about")} />
  if (locale !== "he") notFound()

  return (
    <Section>
      <div className="max-w-3xl">
        <Breadcrumbs current={TITLE} path="/he/about" />
        <h1 className="mt-6 type-h1">{TITLE}</h1>
        <p className="mt-6 type-lead">
          PADELTECH ישראל בונה מועדון פאדל בישראל. המועדון הראשון בדרך, ועדיין
          אין סניף פתוח.
        </p>

        <h2 className="mt-14 type-h2">מה אפשר לעשות כאן היום</h2>
        <ul className="mt-5 flex list-disc flex-col gap-3 ps-6 type-body text-muted-foreground">
          <li>
            <Link
              href="/he#signup"
              className="underline underline-offset-4 hover:text-foreground"
            >
              לשמור מקום ברשימת הפתיחה
            </Link>
            , ולשמוע מאיתנו כשיש חדש.
          </li>
          <li>
            <Link
              href="/he/groups"
              className="underline underline-offset-4 hover:text-foreground"
            >
              לספר לנו על קבוצה או ארגון
            </Link>{" "}
            שרוצים לשחק יחד.
          </li>
          <li>
            <Link
              href="/he/partners"
              className="underline underline-offset-4 hover:text-foreground"
            >
              להציע נכס או שותפות
            </Link>
            , אם יש לכם מקום מתאים.
          </li>
          <li>לקרוא מדריכים על המשחק, מידות המגרש, ההקמה וההיתרים בישראל.</li>
        </ul>

        <h2 className="mt-14 type-h2">מה עדיין אין</h2>
        <p className="mt-5 type-body text-muted-foreground">
          אין באתר הזמנה חיה, מחירון או כתובת של מועדון. נפרסם אותם רק כשיהיו
          מאושרים.
        </p>

        <h2 className="mt-14 type-h2">יצירת קשר</h2>
        <ul className="mt-5 flex flex-col gap-3 type-body">
          <li>
            טלפון:{" "}
            <a
              href={`tel:${CONTACT.phoneTel}`}
              dir="ltr"
              className="underline underline-offset-4 hover:text-muted-foreground"
            >
              {CONTACT.phoneDisplay}
            </a>
          </li>
          <li>
            WhatsApp:{" "}
            <a
              href={CONTACT.whatsappUrl}
              rel="noopener"
              className="underline underline-offset-4 hover:text-muted-foreground"
            >
              שלחו לנו הודעה
            </a>
          </li>
        </ul>

        <RelatedLinks
          slugs={[
            "what-is-padel",
            "court-dimensions",
            "build-a-court",
            "build-courts-israel",
          ]}
          extra={[{ href: "/he/faq", label: "שאלות ותשובות על פאדל" }]}
        />
        <SignupPrompt />
      </div>
    </Section>
  )
}
