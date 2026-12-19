import Link from "next/link"

import { Section } from "@/components/brand/section"
import { JsonLd } from "@/components/json-ld"
import { Button } from "@/components/ui/button"
import {
  getArticle,
  type Article,
  type Block,
  type Source,
} from "@/lib/articles"
import { signupHref } from "@/lib/paths"
import { breadcrumbSchema } from "@/lib/schema"
import { CONTENT_UPDATED_LABEL } from "@/lib/site"

export function Breadcrumbs({
  current,
  path,
}: {
  current: string
  path: string
}) {
  return (
    <>
      <nav aria-label="פירורי לחם" className="type-small text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/he"
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              PADELTECH ישראל
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">{current}</li>
        </ol>
      </nav>
      <JsonLd
        data={breadcrumbSchema([
          { name: "PADELTECH ישראל", path: "/he" },
          { name: current, path },
        ])}
      />
    </>
  )
}

export function SourcesList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null
  return (
    <section
      className="mt-14 border-t border-border pt-8"
      aria-labelledby="sources"
    >
      <h2 id="sources" className="type-h3">
        מקורות
      </h2>
      <ul className="mt-4 flex list-disc flex-col gap-2 ps-6 type-body text-muted-foreground">
        {sources.map((source) => (
          <li key={source.href}>
            <a
              href={source.href}
              rel="noopener"
              className="underline underline-offset-4 hover:text-foreground"
            >
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={index} className="mt-14 type-h2">
                {block.text}
              </h2>
            )
          case "h3":
            return (
              <h3 key={index} className="mt-8 type-h3">
                {block.text}
              </h3>
            )
          case "p":
            return (
              <p key={index} className="mt-5 type-body text-muted-foreground">
                {block.text}
              </p>
            )
          case "note":
            return (
              <p
                key={index}
                className="mt-8 border-s-2 border-border ps-4 type-small text-muted-foreground"
              >
                {block.text}
              </p>
            )
          case "list": {
            const List = block.ordered ? "ol" : "ul"
            return (
              <List
                key={index}
                className={`mt-5 flex flex-col gap-3 ps-6 type-body text-muted-foreground ${
                  block.ordered ? "list-decimal" : "list-disc"
                }`}
              >
                {block.items.map((item, i) => (
                  <li key={i}>
                    {item.lead ? (
                      <strong className="font-medium text-foreground">
                        {item.lead}{" "}
                      </strong>
                    ) : null}
                    {item.text}
                  </li>
                ))}
              </List>
            )
          }
          case "table":
            return (
              <div key={index} className="mt-6 w-full overflow-x-auto">
                <table className="w-full border-collapse text-start type-body">
                  <thead>
                    <tr className="border-b border-border">
                      {block.head.map((cell) => (
                        <th
                          key={cell}
                          scope="col"
                          className="py-3 pe-6 text-start font-medium"
                        >
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr
                        key={r}
                        className="border-b border-border text-muted-foreground"
                      >
                        {row.map((cell, c) => (
                          <td key={c} className="py-3 pe-6 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
        }
      })}
    </>
  )
}

export function RelatedLinks({
  slugs,
  extra,
}: {
  slugs: string[]
  extra?: { href: string; label: string }[]
}) {
  const items = [
    ...slugs.flatMap((slug) => {
      const article = getArticle(slug)
      return article ? [{ href: `/he/${article.slug}`, label: article.h1 }] : []
    }),
    ...(extra ?? []),
  ]
  if (items.length === 0) return null
  return (
    <section
      className="mt-14 border-t border-border pt-8"
      aria-labelledby="related"
    >
      <h2 id="related" className="type-h3">
        קראו גם
      </h2>
      <ul className="mt-4 flex flex-col gap-2 type-body">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="underline underline-offset-4 hover:text-muted-foreground"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function SignupPrompt() {
  return (
    <aside className="mt-14 border-t border-border pt-8">
      <p className="type-lead">המועדון הראשון של PADELTECH בישראל בדרך.</p>
      <Button
        size="lg"
        variant="accent"
        className="mt-6"
        render={<Link href={signupHref("he")} />}
        nativeButton={false}
      >
        שמרו לי מקום
      </Button>
    </aside>
  )
}

export function GuidePage({
  article,
  schema,
}: {
  article: Article
  schema: Record<string, unknown>
}) {
  return (
    <Section>
      <article className="max-w-3xl">
        <Breadcrumbs current={article.label} path={`/he/${article.slug}`} />
        <h1 className="mt-6 type-h1">{article.h1}</h1>
        <p className="mt-4 type-small text-muted-foreground">
          עודכן ב־{CONTENT_UPDATED_LABEL}
        </p>
        <p className="mt-6 type-lead">{article.answer}</p>
        <Blocks blocks={article.blocks} />
        <SourcesList sources={article.sources} />
        <RelatedLinks
          slugs={article.related}
          extra={[{ href: "/he/faq", label: "שאלות ותשובות על פאדל" }]}
        />
        <SignupPrompt />
      </article>
      <JsonLd data={schema} />
    </Section>
  )
}
