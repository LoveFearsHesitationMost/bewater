import { type Author } from "@/interfaces/author"
import Link from "next/link"
import Avatar from "./avatar"
import CoverImage from "./cover-image"
import DateFormatter from "./date-formatter"

type Props = {
  title: string
  coverImage: string
  date: string
  excerpt: string
  author: Author
  slug: string
}

export function PostPreview({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug
}: Props) {
  return (
    <div
      data-transition
      className="rounded-pill border border-slate-image dark:bg-canvas p-6 transition-colors duration-fast hover:border-mint"
    >
      {coverImage && (
        <div className="mb-4">
          <CoverImage slug={slug} title={title} src={coverImage} />
        </div>
      )}
      <h3 className="font-display text-headline-md mb-2 leading-snug text-text-primary">
        <Link
          href={`/posts/${slug}`}
          className="hover:text-deep-blue transition-colors duration-fast"
        >
          {title}
        </Link>
      </h3>
      <div className="mb-3">
        <DateFormatter dateString={date} />
      </div>
      <p className="font-body text-body-relaxed text-text-secondary mb-4 break-all">
        {excerpt}
      </p>
      <Avatar name={author.name} picture={author.picture} />
    </div>
  )
}
