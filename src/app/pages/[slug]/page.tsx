import Container from "@/app/_components/container"
import { Header } from "@/app/_components/header"
import { PostBody } from "@/app/_components/post-body"
import { getSpecialPage } from "@/lib/api"
import { getSiteSettings, CONTENT_SLUG } from "@/lib/settings"
import { buildPageMetadata } from "@/lib/metadata"
import markdownToHtml from "@/lib/markdownToHtml"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

export const dynamicParams = false

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  const settings = getSiteSettings()
  for (const page of settings.pages) getSpecialPage(page)
  return settings.pages.length > 0
    ? settings.pages.map(({ slug }) => ({ slug }))
    : [{ slug: "_empty" }]
}

function pageFor(slug: string) {
  if (slug === "_empty" || !CONTENT_SLUG.test(slug)) return notFound()
  const entry = getSiteSettings().pages.find((page) => page.slug === slug)
  if (!entry) return notFound()
  return getSpecialPage(entry)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = pageFor(slug)
  return buildPageMetadata(getSiteSettings(), {
    path: `/pages/${slug}`,
    title: page.title,
    description: page.description
  })
}

export default async function SpecialPage({ params }: Props) {
  const { slug } = await params
  const page = pageFor(slug)
  const { html } = await markdownToHtml(page.content)

  return (
    <main>
      <Container>
        <Header />
        <article data-transition className="mb-32">
          <div className="max-w-4xl mx-auto">
            <section className="mb-16">
              <h1 className="font-display text-5xl relative after:absolute after:-z-10 after:bottom-0 after:inset-x-0 after:w-28 after:h-2.5 after:bg-mint">
                {page.title}
              </h1>
            </section>
            <PostBody className="max-w-4xl" content={html} />
          </div>
        </article>
      </Container>
    </main>
  )
}
