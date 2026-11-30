import { Post } from "@/interfaces/post"
import { PostPreview } from "./post-preview"

type Props = {
  posts: Post[]
}

export function MoreStories({ posts }: Props) {
  return (
    <section data-transition>
      <h2 className="mb-1 text-3xl font-display text-display-md md:text-display-lg tracking-display text-text-primary leading-none">
        More Stories
      </h2>
      <div className="mb-8 text-3xl font-display text-display-md md:text-display-lg tracking-display leading-none text-mint">
        更多文章
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8 gap-y-16 md:gap-y-24 mb-32">
        {posts.map((post) => (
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
  )
}
