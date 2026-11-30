import Container from "@/app/_components/container"
import { PostPreview } from "@/app/_components/post-preview"
import { getAllPosts } from "@/lib/api"
import { getHomepageAvatarUrl, getSiteSettings } from "@/lib/settings"
import { buildPageMetadata } from "@/lib/metadata"
import Link from "next/link"
import type { Metadata } from "next"
import HomepageHero from "@/app/_components/homepage-hero"

const settings = getSiteSettings()

export const metadata: Metadata = buildPageMetadata(settings, {
  path: "/",
  title: settings.sections.home.label,
  description: settings.sections.home.description,
  image: settings.seo.homeOgImage
})

export default async function Home() {
  let quote = settings.homepage.quote.text
  if (settings.homepage.quote.mode === "hitokoto") {
    try {
      const response = await fetch("https://v1.hitokoto.cn/", {
        signal: AbortSignal.timeout(3000)
      })
      if (response.ok) {
        const data: unknown = await response.json()
        if (
          data &&
          typeof data === "object" &&
          "hitokoto" in data &&
          typeof data.hitokoto === "string" &&
          data.hitokoto.trim()
        ) {
          quote = data.hitokoto
        }
      }
    } catch {
      // An optional quote must not prevent static site generation.
    }
  }

  const allPosts = getAllPosts()
  const recentPosts = allPosts.slice(0, 3)

  return (
    <main className="min-h-screen">
      <HomepageHero
        blogName={settings.blogName}
        quote={quote}
        avatar={getHomepageAvatarUrl(settings)}
        navLinks={settings.navLinks}
        gridImages={settings.homepage.gridImages}
        sections={settings.sections}
        pages={settings.pages}
      />

      <Container>
        {settings.homepage.whoami.length > 0 && (
          <section className="mb-16">
            <h2 className="font-display text-3xl text-display-md tracking-display text-text-primary leading-none mb-6">
              标签<span className="text-mint align-[-0.1rem]">.</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {settings.homepage.whoami.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-mono-button uppercase tracking-mono-md border border-slate-image rounded-pill px-4 py-1.5 text-text-muted hover:border-mint hover:text-mint transition-colors duration-fast"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {recentPosts.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl text-display-md tracking-display text-text-primary leading-none">
                最新{settings.sections.posts.label}
                <span className="text-mint">.</span>
              </h2>
              <Link
                href="/posts"
                className="flex gap-2 items-center font-mono text-mono-button uppercase tracking-mono-md text-text-secondary hover:text-mint transition-colors duration-fast"
              >
                <span>查看全部</span>
                <svg
                  className="size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <PostPreview
                  key={post.slug}
                  title={post.title}
                  coverImage={post.coverImage}
                  date={post.date}
                  author={post.author}
                  slug={post.slug}
                  excerpt={post.excerpt}
                />
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  )
}
