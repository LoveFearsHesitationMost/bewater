"use client"

import { useState } from "react"
import type { Post } from "@/interfaces/post"
import { HeroPost } from "@/app/_components/hero-post"
import { MoreStories } from "@/app/_components/more-stories"

interface PostsClientProps {
  allPosts: Post[]
  allTags: string[]
}

export function PostsClient({ allPosts, allTags }: PostsClientProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const filteredPosts = activeTag
    ? allPosts.filter((post) => post.tags?.includes(activeTag))
    : allPosts

  const heroPost = filteredPosts[0]
  const morePosts = filteredPosts.slice(1)

  return (
    <div>
      <div className="flex w-full mb-6 gap-3 flex-wrap">
        <button
          onClick={() => setActiveTag(null)}
          className={`inline-block font-mono uppercase tracking-mono-md rounded-pill-lg py-2 px-6 transition-all duration-fast ${
            activeTag === null
              ? "bg-mint text-abs-black"
              : "border text-text-muted hover:border-mint hover:text-mint transition-colors"
          }`}
        >
          全部文章
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`inline-block font-mono uppercase tracking-mono-md rounded-pill-lg py-2 px-6 transition-all duration-fast ${
              activeTag === tag
                ? "bg-mint text-abs-black"
                : "border text-text-muted hover:border-mint hover:text-mint transition-colors"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
      {filteredPosts.length > 0 ? (
        <>
          <HeroPost
            title={heroPost.title}
            coverImage={heroPost.coverImage}
            date={heroPost.date}
            author={heroPost.author}
            slug={heroPost.slug}
            excerpt={heroPost.excerpt}
          />
          {morePosts.length > 0 && <MoreStories posts={morePosts} />}
        </>
      ) : (
        <p className="text-text-muted">暂无文章。</p>
      )}
    </div>
  )
}
