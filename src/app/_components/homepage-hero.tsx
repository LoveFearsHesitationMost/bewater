import Container from "@/app/_components/container"
import { BlogName } from "@/app/_components/blog-name"
import Link from "next/link"
import GridMotion from "@/app/_components/GridMotion"
import type { SiteSettings } from "@/interfaces/site-settings"

interface Props {
  blogName: SiteSettings["blogName"]
  quote: string
  avatar: string
  navLinks: SiteSettings["navLinks"]
  gridImages: string[]
  sections: SiteSettings["sections"]
  pages: SiteSettings["pages"]
}

export default function HomepageHero({
  blogName,
  quote,
  avatar,
  navLinks,
  gridImages,
  sections,
  pages
}: Props) {
  const gridItems =
    gridImages.length > 0
      ? Array.from(
          { length: 28 },
          (_, index) => gridImages[index % gridImages.length]
        )
      : []

  return (
    <section className="relative h-160 md:h-130 overflow-hidden">
      {gridItems.length > 0 && (
        <GridMotion items={gridItems} gradientColor="var(--color-canvas)" />
      )}
      <div className="absolute inset-0 z-10 bg-(image:--home-grid-gradient-mobile) md:bg-(image:--home-grid-gradient)" />
      <div
        className="absolute inset-0 z-10"
        style={{
          backdropFilter: "blur(1px)",
          WebkitBackdropFilter: "blur(1px)"
        }}
      />
      <div className="absolute -top-16 inset-x-0 md:inset-0 mx-auto z-20 h-full flex items-center">
        <Container>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            <div className="shrink-0">
              <img
                src={avatar}
                alt="avatar"
                width={160}
                height={160}
                className="w-40 h-40 rounded-pill border border-white border-slate-image"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="font-display text-5xl md:text-7xl tracking-display text-white leading-none mb-4">
                <BlogName config={blogName} />
              </h1>
              {quote && (
                <p className="font-body text-body-relaxed text-white/80 mb-6 max-w-md">
                  『{quote}』
                </p>
              )}
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link
                  href="/posts"
                  className="inline-block bg-mint text-abs-black font-mono text-mono-button uppercase tracking-mono-md rounded-pill-lg py-2 px-6 transition-all duration-base hover:bg-transparent hover:text-mint hover:border hover:border-mint"
                >
                  {sections.posts.label}
                </Link>
                <Link
                  href="/archive"
                  className="inline-block border font-mono text-mono-button uppercase tracking-mono-md rounded-pill-lg py-2 px-6 transition-all duration-base hover:bg-transparent hover:text-mint hover:border hover:border-mint"
                >
                  {sections.archive.label}
                </Link>
                <Link
                  href="/gallery"
                  className="inline-block border font-mono text-mono-button uppercase tracking-mono-md rounded-pill-lg py-2 px-6 transition-all duration-base hover:bg-transparent hover:text-mint hover:border hover:border-mint"
                >
                  {sections.gallery.label}
                </Link>
                {pages.map(({ slug, label }) => (
                  <Link
                    key={slug}
                    href={`/pages/${slug}`}
                    className="inline-block border font-mono text-mono-button uppercase tracking-mono-md rounded-pill-lg py-2 px-6 transition-all duration-base hover:bg-transparent hover:text-mint hover:border hover:border-mint"
                  >
                    {label}
                  </Link>
                ))}
                {navLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-slate-image text-text-muted font-mono text-mono-button uppercase tracking-mono-md rounded-pill-lg py-2 px-6 transition-all duration-base hover:border-mint hover:text-mint"
                  >
                    <span>{link.label}</span>
                    <svg
                      className="size-4"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M10 3V5H5V19H19V14H21V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3H10ZM17.5858 5H13V3H21V11H19V6.41421L12 13.4142L10.5858 12L17.5858 5Z" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
