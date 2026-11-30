import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getAllPosts, getPostBySlug } from "@/lib/api"
import { getSiteSettings, CONTENT_SLUG } from "@/lib/settings"
import { buildPageMetadata } from "@/lib/metadata"
import markdownToHtml from "@/lib/markdownToHtml"
import Container from "@/app/_components/container"
import { PostBody } from "@/app/_components/post-body"
import { PostHeader } from "@/app/_components/post-header"
import { Header } from "@/app/_components/header"
import { TableOfContents } from "@/app/_components/table-of-contents"
import { CommentSection } from "@/app/_components/comment-section"

export const dynamicParams = false

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.length > 0
    ? posts.map(({ slug }) => ({ slug }))
    : [{ slug: "_empty" }]
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  if (!CONTENT_SLUG.test(slug)) return notFound()
  const post = getPostBySlug(slug)
  if (!post) return notFound()
  return buildPageMetadata(getSiteSettings(), {
    path: `/posts/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    image: post.ogImage.url,
    type: "article"
  })
}

export default async function Post(props: Params) {
  const { slug } = await props.params
  if (slug === "_empty" || !CONTENT_SLUG.test(slug)) notFound()
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const { html, toc } = await markdownToHtml(post.content)

  return (
    <main>
      <Container>
        <Header />
        <article className="mb-32">
          <PostHeader
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
          />
          <div className="flex">
            <div className="min-w-0 flex-1">
              <PostBody content={html} />
              <CommentSection path={`/posts/${post.slug}`} />
            </div>
            <aside className="w-52 pt-3">
              <TableOfContents toc={toc} />
            </aside>
          </div>
        </article>
      </Container>
    </main>
  )
}
