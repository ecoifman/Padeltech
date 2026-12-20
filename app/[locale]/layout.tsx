import { notFound } from "next/navigation"

import { JsonLd } from "@/components/json-ld"
import { LocaleDocument } from "@/components/locale-document"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { DirectionProvider } from "@/components/ui/direction"
import { primaryCta } from "@/lib/booking"
import { getCopy } from "@/lib/copy"
import { dirOf, isLocale, locales, type Locale } from "@/lib/locales"
import { organizationSchema, websiteSchema } from "@/lib/schema"

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale: Locale = raw
  const dir = dirOf(locale)
  const t = getCopy(locale)

  return (
    <DirectionProvider direction={dir}>
      <LocaleDocument locale={locale} dir={dir} />
      <JsonLd data={[organizationSchema(locale), websiteSchema(locale)]} />
      <ThemeProvider>
        <SiteHeader locale={locale} t={t} cta={primaryCta(locale, t)} />
        <main>{children}</main>
        <SiteFooter locale={locale} t={t} />
      </ThemeProvider>
    </DirectionProvider>
  )
}
