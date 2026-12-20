import type { Metadata } from "next"
import "@fontsource-variable/heebo"

import "./globals.css"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description:
    "PADELTECH ישראל: מועדון פאדל בישראל. המועדון הראשון בדרך, ומדריכים על המשחק, המגרש וההקמה.",
  openGraph: {
    siteName: SITE_NAME,
    images: ["/brand/cinema/hero-poster-clean.jpg"],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      suppressHydrationWarning
      className="font-sans antialiased"
    >
      <body>{children}</body>
    </html>
  )
}
