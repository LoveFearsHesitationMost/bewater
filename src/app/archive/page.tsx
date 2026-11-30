import Container from "@/app/_components/container"
import { Header } from "@/app/_components/header"
import { ArchiveTimeline } from "@/app/_components/archive-timeline"
import { getAllPosts } from "@/lib/api"
import { getSiteSettings } from "@/lib/settings"
import { buildPageMetadata } from "@/lib/metadata"
import type { Post } from "@/interfaces/post"
import type { Metadata } from "next"

const settings = getSiteSettings()

export const metadata: Metadata = buildPageMetadata(settings, {
  path: "/archive",
  title: settings.sections.archive.label,
  description: settings.sections.archive.description
})

export default function ArchivePage() {
  const allPosts = getAllPosts()
  const groups: { key: string; label: string; year: string; posts: Post[] }[] =
    []
  for (const post of allPosts) {
    const year = post.date.slice(0, 4)
    const month = post.date.slice(5, 7)
    const key = `${year}-${month}`
    const label = `${year}年${Number(month)}月`
    const last = groups[groups.length - 1]
    if (last && last.key === key) last.posts.push(post)
    else groups.push({ key, label, year, posts: [post] })
  }

  return (
    <main>
      <Container>
        <Header />
        <div className="max-w-4xl mx-auto">
          <section data-transition className="mb-16">
            <h1 className="font-display tracking-display text-5xl relative after:absolute after:-z-10 after:bottom-0 after:inset-x-0 after:w-19 after:h-2.5 after:bg-mint">
              {settings.sections.archive.label}
            </h1>
            <p className="font-body mt-6 text-base text-text-secondary max-w-2xl">
              共 {allPosts.length} 篇文章
            </p>
          </section>
          <ArchiveTimeline groups={groups} />
        </div>
      </Container>
    </main>
  )
}
