import type { Metadata } from "next"
import { headers } from "next/headers"
import "@fontsource-variable/heebo"

import "./globals.css"
import { dirOf, isLocale } from "@/lib/locales"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description:
    "PADELTECH ישראל: מועדון פאדל בישראל. המועדון הראשון בדרך, ומדריכים על המשחק, המגרש וההקמה.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headerList = await headers()
  const raw = headerList.get("x-locale") ?? "he"
  const locale = isLocale(raw) ? raw : "he"
  const dir = dirOf(locale)

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className="font-sans antialiased"
    >
      <body>{children}</body>
    </html>
  )
}
