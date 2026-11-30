import Link from "next/link"
import { BlogName } from "@/app/_components/blog-name"
import { getSiteSettings } from "@/lib/settings"

export function Header() {
  const settings = getSiteSettings()

  return (
    <section
      data-transition
      className="flex-col md:flex-row flex items-center md:justify-between mt-16 mb-16 md:mb-12"
    >
      <h1>
        <Link
          href="/"
          className="font-display text-display-hero text-5xl md:text-7xl text-text-primary leading-none md:pr-8"
        >
          <BlogName config={settings.blogName} />
        </Link>
      </h1>

      <div className="space-x-3 md:text-xl font-body text-text-secondary mt-5 md:pl-8 max-w-md">
        <Link
          href="/gallery"
          className="hover:text-text-primary relative transition-colors duration-fast before:h-1 md:before:h-1.5 before:w-0 hover:before:w-full before:transition-all before:-z-10 before:bottom-1 before:absolute before:bg-mint"
        >
          {settings.sections.gallery.label}
        </Link>
        <Link
          href="/archive"
          className="hover:text-text-primary relative transition-colors duration-fast before:h-1 md:before:h-1.5 before:w-0 hover:before:w-full before:transition-all before:-z-10 before:bottom-1 before:absolute before:bg-mint"
        >
          {settings.sections.archive.label}
        </Link>

        <Link
          href="/posts"
          className="hover:text-text-primary relative transition-colors duration-fast before:h-1 md:before:h-1.5 before:w-0 hover:before:w-full before:transition-all before:-z-10 before:bottom-1 before:absolute before:bg-mint"
        >
          {settings.sections.posts.label}
        </Link>

        {settings.pages.map(({ slug, label }) => (
          <Link
            key={slug}
            href={`/pages/${slug}`}
            className="hover:text-text-primary relative transition-colors duration-fast before:h-1 md:before:h-1.5 before:w-0 hover:before:w-full before:transition-all before:-z-10 before:bottom-1 before:absolute before:bg-mint"
          >
            {label}
          </Link>
        ))}

        {settings.navLinks.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-primary relative transition-colors duration-fast before:h-1 md:before:h-1.5 before:w-0 hover:before:w-full before:transition-all before:-z-10 before:bottom-1 before:absolute before:bg-mint"
          >
            <div className="inline-flex items-baseline gap-1">
              {link.label}
              <svg
                className="size-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M10 3V5H5V19H19V14H21V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V4C3 3.44772 3.44772 3 4 3H10ZM17.5858 5H13V3H21V11H19V6.41421L12 13.4142L10.5858 12L17.5858 5Z"></path>
              </svg>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
