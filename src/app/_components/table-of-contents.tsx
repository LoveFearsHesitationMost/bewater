"use client"

import { useEffect, useState, useRef } from "react"
import type { TocItem } from "@/lib/markdownToHtml"

interface TableOfContentsProps {
  toc: TocItem[]
}

function useActiveHeading(ids: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const visibleSet = useRef(new Set<string>())

  useEffect(() => {
    visibleSet.current.clear()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (entry.isIntersecting) {
            visibleSet.current.add(id)
          } else {
            visibleSet.current.delete(id)
          }
        }
        if (visibleSet.current.size > 0) {
          const visible = ids.filter((id) => visibleSet.current.has(id))
          setActiveId(visible[0] ?? null)
        }
      },
      {
        rootMargin: "-100px 0px -60% 0px",
        threshold: 0
      }
    )

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [ids])

  return activeId
}

export function TableOfContents({ toc }: TableOfContentsProps) {
  const ids = toc.map((item) => item.id)
  const activeId = useActiveHeading(ids)

  if (toc.length === 0) {
    return null
  }

  return (
    <nav className="hidden lg:block sticky top-24 max-w-55 w-full text-sm max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain">
      <h4 className="mb-3 font-semibold flex items-center gap-1">
        <svg
          className="size-4"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M8 4H21V6H8V4ZM3 3.5H6V6.5H3V3.5ZM3 10.5H6V13.5H3V10.5ZM3 17.5H6V20.5H3V17.5ZM8 11H21V13H8V11ZM8 18H21V20H8V18Z"></path>
        </svg>
        <span>本页目录</span>
      </h4>
      <ul className="space-y-2">
        {toc.map((item) => (
          <li
            key={item.id}
            style={{ paddingLeft: `${(item.depth - 1) * 0.75}rem` }}
          >
            <a
              href={`#${item.id}`}
              className={`block hover:text-mint transition-colors truncate ${
                activeId === item.id
                  ? "text-mint font-medium"
                  : "text-text-muted"
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
