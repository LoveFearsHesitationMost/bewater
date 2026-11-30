import Avatar from "@/app/_components/avatar"
import CoverImage from "@/app/_components/cover-image"
import { type Author } from "@/interfaces/author"
import Link from "next/link"
import DateFormatter from "./date-formatter"

type Props = {
  title: string
  coverImage: string
  date: string
  excerpt: string
  author: Author
  slug: string
}

export function HeroPost({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug
}: Props) {
  return (
    <section data-transition>
      {coverImage && (
        <div className="mb-8 md:mb-12">
          <CoverImage title={title} src={coverImage} slug={slug} />
        </div>
      )}
      <div className="md:grid md:grid-cols-2 md:gap-x-16 lg:gap-x-8 mb-20 md:mb-28">
        <div>
          <h3 className="mb-3 font-display text-headline-xl md:text-[2.5rem] leading-tight text-text-primary">
            <Link
              href={`/posts/${slug}`}
              className="hover:text-deep-blue transition-colors duration-fast"
            >
              {title}
            </Link>
          </h3>
          <div className="mb-4 md:mb-0">
            <DateFormatter dateString={date} />
          </div>
        </div>
        <div>
          <p className="font-body text-body-relaxed text-text-secondary mb-4">
            {excerpt}
          </p>
          <Avatar name={author.name} picture={author.picture} />
        </div>
      </div>
    </section>
  )
}
