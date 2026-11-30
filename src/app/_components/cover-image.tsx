import cn from "classnames"
import Link from "next/link"
import Image from "next/image"

type Props = {
  title: string
  src: string
  slug?: string
}

const CoverImage = ({ title, src, slug }: Props) => {
  if (!src.trim()) return null
  const image = (
    <Image
      src={src}
      alt={`文章封面：${title}`}
      className={cn("w-full rounded-md border border-slate-image", {
        "transition-colors duration-fast": slug
      })}
      width={1300}
      height={630}
      unoptimized
    />
  )
  return (
    <div className="sm:mx-0">
      {slug ? (
        <Link href={`/posts/${slug}`} aria-label={title}>
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  )
}

export default CoverImage
