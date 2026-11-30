"use client"

import type { WalineInstance } from "@waline/client"
import "@waline/client/waline.css"
import { useEffect, useRef } from "react"
import styles from "./comment-section.module.css"

/** A public URL inlined by the static build. */
const SERVER_URL = (() => {
  const value = process.env.NEXT_PUBLIC_WALINE_SERVER_URL?.trim()
  if (!value || !/^https?:\/\/[^/\\\s]/i.test(value)) return ""
  try {
    const url = new URL(value)
    if (
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      /[?#]/.test(value)
    )
      return ""
    return url.href.replace(/\/+$/, "")
  } catch {
    return ""
  }
})()

type Props = { path: string }

export function CommentSection({ path }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!SERVER_URL || !el) return

    let disposed = false
    let instance: WalineInstance | null = null
    import("@waline/client")
      .then(({ init }) => {
        if (disposed) return
        instance = init({
          el,
          serverURL: SERVER_URL,
          path,
          lang: "zh-CN",
          dark: "html.dark"
        })
      })
      .catch((error: unknown) => {
        console.error("[waline] failed to initialise the comment widget", error)
      })

    return () => {
      disposed = true
      instance?.destroy()
    }
  }, [path])

  if (!SERVER_URL) return null
  return (
    <section className={styles.section} aria-labelledby="comments-heading">
      <h2
        id="comments-heading"
        className="font-display text-3xl sm:text-4xl tracking-display relative inline-block after:absolute after:-z-10 after:bottom-0 after:inset-x-0 after:w-24 after:h-2 after:bg-mint"
      >
        评论
      </h2>
      <div ref={containerRef} className={styles.waline} />
    </section>
  )
}
