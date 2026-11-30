import Container from "@/app/_components/container"
import { Header } from "@/app/_components/header"
import { PostsClient } from "@/app/_components/posts-client"
import { getAllPosts, getAllTags } from "@/lib/api"
import { getSiteSettings } from "@/lib/settings"
import { buildPageMetadata } from "@/lib/metadata"
import type { Metadata } from "next"

const settings = getSiteSettings()

export const metadata: Metadata = buildPageMetadata(settings, {
  path: "/posts",
  title: settings.sections.posts.label,
  description: settings.sections.posts.description
})

export default function PostsIndex() {
  const allPosts = getAllPosts()
  const allTags = getAllTags()

  return (
    <main>
      <Container>
        <Header />
        <div className="max-w-4xl mx-auto">
          <section data-transition className="mb-4">
            <h1 className="font-display tracking-display text-5xl relative after:absolute after:-z-10 after:bottom-0 after:inset-x-0 after:w-19 after:h-2.5 after:bg-mint">
              {settings.sections.posts.label}
            </h1>
            <p className="font-body mt-6 text-base text-text-secondary max-w-2xl">
              共 {allPosts.length} 篇文章
            </p>
          </section>
          <PostsClient allPosts={allPosts} allTags={allTags} />
        </div>
      </Container>
    </main>
  )
}
