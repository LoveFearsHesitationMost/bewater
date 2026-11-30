import fs from "node:fs"
import { join } from "node:path"
import type { SiteSettings } from "@/interfaces/site-settings"
import { readYamlFile } from "./yaml"

const settingsFile = "_content/settings.yml"
export const CONTENT_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const siteIcon = "/assets/site/icon.svg"

function invalid(key: string, explanation: string): never {
  throw new Error(`${settingsFile}: ${key}: ${explanation}`)
}

function record(value: unknown, key: string): Record<string, unknown> {
  if (value === undefined) return {}
  if (
    value === null ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    Object.getPrototypeOf(value) !== Object.prototype
  ) {
    return invalid(key, "expected a mapping")
  }
  return value as Record<string, unknown>
}

function text(value: unknown, key: string, fallback = ""): string {
  if (value === undefined) return fallback
  if (typeof value !== "string") return invalid(key, "expected a string")
  return value.trim() || fallback
}

function list(value: unknown, key: string): unknown[] {
  if (value === undefined) return []
  if (!Array.isArray(value)) return invalid(key, "expected a list")
  return value
}

function strings(value: unknown, key: string): string[] {
  return list(value, key)
    .map((item, index) => {
      if (typeof item !== "string")
        return invalid(`${key}[${index}]`, "expected a string")
      return item.trim()
    })
    .filter(Boolean)
}

function highlights(value: unknown, key: string, size: number): number[] {
  return list(value, key)
    .map((item, index) => {
      if (typeof item !== "number")
        return invalid(`${key}[${index}]`, "expected a number")
      return item
    })
    .filter((index) => Number.isInteger(index) && index >= 0 && index < size)
}

function httpUrl(value: string, key: string): URL {
  try {
    if (!/^https?:\/\/[^/\\\s]/i.test(value)) throw new Error()
    const url = new URL(value)
    if (!url.username && !url.password) return url
  } catch {
    // Report the configuration key rather than the invalid value.
  }
  return invalid(key, "expected an absolute HTTP(S) URL without credentials")
}

function asset(value: unknown, key: string, fallback = ""): string {
  const path = text(value, key, fallback)
  if (!path || /^\/assets\/(?!\/)[^\\]+$/.test(path)) return path
  return httpUrl(path, key).href
}

function uniqueEntries<T>(
  value: unknown,
  key: string,
  parse: (entry: Record<string, unknown>, at: string) => [string, T]
): T[] {
  const seen = new Set<string>()
  return list(value, key).map((item, index) => {
    const at = `${key}[${index}]`
    if (item === undefined) return invalid(at, "expected a mapping")
    const [id, entry] = parse(record(item, at), at)
    if (seen.has(id))
      return invalid(at, `duplicate ${key === "pages" ? "slug" : "URL"}: ${id}`)
    seen.add(id)
    return entry
  })
}

export function getSiteSettings(): SiteSettings {
  const path = join(process.cwd(), settingsFile)
  const raw = record(
    fs.existsSync(path) ? readYamlFile(path) : undefined,
    "root"
  )
  const brand = record(raw.blogName, "blogName")
  const value = text(brand.value, "blogName.value", "博客模板")
  const size = Array.from(value).length
  const seo = record(raw.seo, "seo")
  const meta = record(seo.meta, "seo.meta")
  const siteUrl = text(seo.siteUrl, "seo.siteUrl")
  let origin = ""
  if (siteUrl) {
    const url = httpUrl(siteUrl, "seo.siteUrl")
    if (!/^https?:\/\/[^/\\?#]+\/?$/i.test(siteUrl) || url.pathname !== "/") {
      return invalid(
        "seo.siteUrl",
        "expected a site origin with no path, query or fragment"
      )
    }
    origin = url.origin
  }
  const homepage = record(raw.homepage, "homepage")
  const quote = record(homepage.quote, "homepage.quote")
  const mode = text(quote.mode, "homepage.quote.mode", "hitokoto")
  if (mode !== "static" && mode !== "hitokoto")
    return invalid("homepage.quote.mode", "expected static or hitokoto")

  const sections = record(raw.sections, "sections")
  function section(
    key: keyof SiteSettings["sections"],
    label: string,
    description = ""
  ) {
    const entry = record(sections[key], `sections.${key}`)
    return {
      label: text(entry.label, `sections.${key}.label`, label),
      description: text(
        entry.description,
        `sections.${key}.description`,
        description
      )
    }
  }

  return {
    blogName: {
      value,
      varient1: highlights(brand.varient1, "blogName.varient1", size),
      varient2: highlights(brand.varient2, "blogName.varient2", size)
    },
    copyrightHolder: text(raw.copyrightHolder, "copyrightHolder"),
    lang: text(raw.lang, "lang", "zh-CN"),
    seo: {
      siteUrl: origin,
      icon: asset(seo.icon, "seo.icon", seo.icon === undefined ? siteIcon : ""),
      homeOgImage: asset(seo.homeOgImage, "seo.homeOgImage"),
      meta: {
        keywords: strings(meta.keywords, "seo.meta.keywords"),
        description: text(
          meta.description,
          "seo.meta.description",
          "一个用 Markdown 写作的静态博客。"
        ),
        author: text(meta.author, "seo.meta.author")
      }
    },
    sections: {
      home: section("home", "首页"),
      posts: section("posts", "文章", "浏览全部文章。"),
      archive: section("archive", "归档", "按时间浏览文章。"),
      gallery: section("gallery", "相册", "浏览相册。")
    },
    homepage: {
      avatar: asset(homepage.avatar, "homepage.avatar"),
      gridImages: list(homepage.gridImages, "homepage.gridImages")
        .map((item, index) => asset(item, `homepage.gridImages[${index}]`))
        .filter(Boolean),
      quote: { mode, text: text(quote.text, "homepage.quote.text") },
      whoami: strings(homepage.whoami, "homepage.whoami")
    },
    pages: uniqueEntries(raw.pages, "pages", (entry, at) => {
      const slug = text(entry.slug, `${at}.slug`)
      if (!CONTENT_SLUG.test(slug))
        return invalid(`${at}.slug`, "expected a lowercase ASCII slug")
      const label = text(entry.label, `${at}.label`)
      if (!label) return invalid(`${at}.label`, "expected a non-empty label")
      return [slug, { slug, label }]
    }),
    navLinks: uniqueEntries(raw.navLinks, "navLinks", (entry, at) => {
      const label = text(entry.label, `${at}.label`)
      if (!label) return invalid(`${at}.label`, "expected a non-empty label")
      const url = httpUrl(text(entry.url, `${at}.url`), `${at}.url`).href
      return [url, { label, url }]
    })
  }
}

export function getHomepageAvatarUrl(settings: SiteSettings): string {
  return settings.homepage.avatar || siteIcon
}
