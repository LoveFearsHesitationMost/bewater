import Link from "next/link"
import { parseISO, format } from "date-fns"
import { zhCN } from "date-fns/locale"
import type { Post } from "@/interfaces/post"

type ArchiveGroup = {
  /** 形如 "2026-09" */
  key: string
  /** 形如 "2026年9月" */
  label: string
  year: string
  posts: Post[]
}

/**
 * StoryStream 时间线：
 * - 左侧 1px 虚线轨（uv-rule）贯穿每个月组
 * - 轨上挂 mint 圆点 + mono 大写时间戳（桌面端，位于轨道右侧空隙）
 * - 右侧 20px 圆角卡片，hover 标题变 deep-blue
 */
export function ArchiveTimeline({ groups }: { groups: ArchiveGroup[] }) {
  return (
    <div>
      {groups.map((group) => (
        <section key={group.key} className="mb-16">
          {/* ── 月份标题：Manuka 大号 display ── */}
          <div className="flex items-baseline gap-4 mb-8">
            <h2 className="font-display text-3xl md:text-4xl tracking-display text-text-primary leading-none">
              {group.label}
            </h2>
            <span className="font-body uppercase text-text-secondary">
              {group.posts.length} 篇
            </span>
          </div>

          {/* ── 时间线：轨道 left-4，卡片区域 pl-16 md:pl-44 ── */}
          <ul className="relative">
            {/* 纵向虚线轨 */}
            <span
              aria-hidden
              className="absolute left-4 top-2 bottom-2 border-l border-dashed border-uv-rule"
            />

            {group.posts.map((post) => {
              const date = parseISO(post.date)
              return (
                <li key={post.slug} className="relative mb-5 pl-16 md:pl-36">
                  {/* 轨上节点 */}
                  <span
                    aria-hidden
                    className="absolute left-4 top-8 size-2 -translate-x-1/2 rounded-full bg-mint"
                  />

                  {/* 时间戳（桌面端，挂在轨道右侧） */}
                  <time
                    dateTime={post.date}
                    className="absolute top-9 hidden md:block -translate-y-1/2 whitespace-nowrap font-mono text-sm uppercase tracking-mono-sm text-text-secondary"
                    style={{ left: "32px" }}
                  >
                    {format(date, "MM月dd日", { locale: zhCN })}
                  </time>

                  {/* 卡片 */}
                  <article className="rounded-pill border border-image-frame bg-canvas p-5 md:p-6 transition-colors duration-fast hover:border-mint flex flex-col md:flex-row gap-4">
                    <div
                      className="flex-none size-32 not-md:w-full rounded-xl bg-cover"
                      style={{ backgroundImage: `url(${post.coverImage})` }}
                    ></div>
                    <div>
                      {/* 移动端内联日期 */}
                      <div className="mb-2 md:hidden">
                        <time
                          dateTime={post.date}
                          className="font-mono text-[11px] uppercase tracking-mono-sm text-text-secondary"
                        >
                          {format(date, "yyyy年MM月dd日", { locale: zhCN })}
                        </time>
                      </div>

                      <h3 className="font-body font-semibold text-xl md:text-2xl mb-2 leading-snug text-text-primary">
                        <Link
                          href={`/posts/${post.slug}`}
                          className="hover:text-deep-blue transition-colors duration-fast"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <p className="font-body text-sm md:text-base text-text-secondary mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>

                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-xs uppercase border border-image-frame rounded-pill px-3 py-1 text-text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
