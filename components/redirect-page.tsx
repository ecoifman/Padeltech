import Link from "next/link"

/**
 * Static hosting has no server redirects, so this page redirects in the browser
 * (meta refresh) and gives crawlers a visible link and a canonical address.
 */
export function RedirectPage({ to }: { to: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <link rel="canonical" href={to} />
      <main className="p-8 text-center">
        <Link href={to}>PADELTECH ישראל</Link>
      </main>
    </>
  )
}
