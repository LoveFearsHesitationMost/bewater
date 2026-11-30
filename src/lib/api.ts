import type { Post } from "@/interfaces/post"
import type { SpecialPageConfig } from "@/interfaces/site-settings"
import fs from "node:fs"
import matter from "gray-matter"
import { join } from "node:path"
import { remark } from "remark"
import stripper from "strip-markdown"
import { CONTENT_SLUG } from "./settings"
import { readYamlFile } from "./yaml"

const postsDirectory = join(process.cwd(), "_posts")
const galleriesDirectory = join(process.cwd(), "_content", "galleries")
const pagesDirectory = join(process.cwd(), "_content", "pages")

interface MarkdownFile {
  data: Record<string, unknown>
  content: string
}

function readMarkdown(path: string): MarkdownFile {
  try {
    if (!fs.lstatSync(path).isFile()) {
      throw Object.assign(new Error("expected a regular file"), {
        code: "ENOENT"
      })
    }
    const source = fs.readFileSync(path, "utf8").replace(/^\uFEFF/, "")
    const firstLine = source.split(/\r?\n/, 1)[0]
    if (
      /^---[^-]/.test(firstLine) &&
      !/^---(?:yaml|yml)?[ \t]*$/.test(firstLine)
    ) {
      throw new Error("frontmatter must use YAML")
    }
    const parsed = matter(source, { language: "yaml" })
    if (
      !parsed.data ||
      typeof parsed.data !== "object" ||
      Object.getPrototypeOf(parsed.data) !== Object.prototype
    ) {
      throw new Error("frontmatter must be a mapping")
    }
    return parsed
  } catch (cause) {
    throw new Error(`${path.replaceAll("\\", "/")}: ${String(cause)}`, {
      cause
    })
  }
}

function stripMarkdown(md: string): string {
  return String(remark().use(stripper).processSync(md))
    .replace(/\s+/g, " ")
    .trim()
}

function generateExcerpt(content: string, maxLength = 200): string {
  const plain = stripMarkdown(content)
  if (plain.length <= maxLength) return plain
  return plain.slice(0, maxLength).replace(/\s+\S*$/, "") + "..."
}

function isMissingFile(error: unknown): boolean {
  if (!error || typeof error !== "object") return false
  if ("code" in error && error.code === "ENOENT") return true
  return "cause" in error && isMissingFile(error.cause)
}

export function getPostSlugs(): string[] {
  try {
    return fs
      .readdirSync(postsDirectory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name)
  } catch (cause) {
    if (isMissingFile(cause)) return []
    throw new Error(
      `${postsDirectory.replaceAll("\\", "/")}: ${String(cause)}`,
      { cause }
    )
  }
}

export function getPostBySlug(slug: string): Post | undefined {
  if (!CONTENT_SLUG.test(slug)) return undefined
  const fullPath = join(postsDirectory, `${slug}.md`)
  let markdown: MarkdownFile
  try {
    markdown = readMarkdown(fullPath)
  } catch (cause) {
    if (isMissingFile(cause)) return undefined
    throw cause
  }
  const { data, content } = markdown
  const title = typeof data.title === "string" ? data.title.trim() : ""
  const date = data.date instanceof Date ? data.date.toISOString() : data.date
  if (
    !title ||
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}(?:T|$)/.test(date) ||
    !Number.isFinite(Date.parse(date))
  ) {
    throw new Error(`_posts/${slug}.md: expected a title and an ISO date`)
  }
  const excerpt =
    typeof data.excerpt === "string" && data.excerpt.trim()
      ? data.excerpt.trim()
      : generateExcerpt(content)
  const coverImage =
    typeof data.coverImage === "string" ? data.coverImage.trim() : ""
  const rawOgImage =
    typeof data.ogImage === "string"
      ? data.ogImage
      : data.ogImage &&
          typeof data.ogImage === "object" &&
          "url" in data.ogImage
        ? data.ogImage.url
        : undefined
  const tags = Array.isArray(data.tags)
    ? data.tags
        .filter((tag): tag is string => typeof tag === "string" && !!tag.trim())
        .map((tag: string) => tag.trim())
    : []
  const author =
    data.author && typeof data.author === "object"
      ? (data.author as Record<string, unknown>)
      : {}
  const authorName =
    typeof author.name === "string" && author.name.trim()
      ? author.name.trim()
      : "Anonymous"
  const authorPicture =
    typeof author.picture === "string" && author.picture.trim()
      ? author.picture.trim()
      : "/assets/home/avatar.svg"

  return {
    title,
    date,
    slug,
    content,
    excerpt,
    coverImage,
    ogImage: {
      url: (typeof rawOgImage === "string" && rawOgImage.trim()) || coverImage
    },
    tags,
    author: { name: authorName, picture: authorPicture },
    preview: data.preview === true
  }
}

export function getAllPosts(): Post[] {
  return getPostSlugs()
    .map((file) => {
      const slug = file.slice(0, -3)
      if (!CONTENT_SLUG.test(slug))
        throw new Error(`_posts/${file}: invalid post slug`)
      return getPostBySlug(slug)
    })
    .filter((post): post is Post => post !== undefined)
    .sort((a, b) => (a.date > b.date ? -1 : a.date < b.date ? 1 : 0))
}

export function getAllTags(): string[] {
  return [...new Set(getAllPosts().flatMap((post) => post.tags))]
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((post) => post.tags.includes(tag))
}

export interface GalleryEntry {
  slug: string
  order: number
  name: string
  description: string
  featuring: string
  images: string[]
}

interface RawGalleryEntry {
  order?: unknown
  name?: unknown
  description?: unknown
  featuring?: unknown
  images?: unknown
}

export function getAllGalleries(): GalleryEntry[] {
  let entries: fs.Dirent[]
  try {
    entries = fs.readdirSync(galleriesDirectory, { withFileTypes: true })
  } catch (cause) {
    if (isMissingFile(cause)) return []
    throw new Error(
      `${galleriesDirectory.replaceAll("\\", "/")}: ${String(cause)}`,
      { cause }
    )
  }
  const files = entries.filter(
    (entry) => entry.isFile() && /\.ya?ml$/i.test(entry.name)
  )
  const seen = new Set<string>()
  const galleries = files.map((file) => {
    const slug = file.name.replace(/\.ya?ml$/i, "")
    const path = join(galleriesDirectory, file.name)
    if (!CONTENT_SLUG.test(slug))
      throw new Error(`${path.replaceAll("\\", "/")}: invalid gallery slug`)
    if (seen.has(slug))
      throw new Error(`${path.replaceAll("\\", "/")}: duplicate gallery slug`)
    seen.add(slug)
    const value = readYamlFile(path)
    if (
      !value ||
      typeof value !== "object" ||
      Object.getPrototypeOf(value) !== Object.prototype
    ) {
      throw new Error(`_content/galleries/${file.name}: expected a mapping`)
    }
    const raw = value as RawGalleryEntry
    const order =
      typeof raw.order === "number" && Number.isFinite(raw.order)
        ? raw.order
        : Number.MAX_SAFE_INTEGER
    const images = [
      ...new Set(
        Array.isArray(raw.images)
          ? raw.images
              .filter(
                (image): image is string =>
                  typeof image === "string" && !!image.trim()
              )
              .map((image) => image.trim())
          : []
      )
    ]
    return {
      slug,
      order,
      name:
        typeof raw.name === "string" && raw.name.trim()
          ? raw.name.trim()
          : slug,
      description:
        typeof raw.description === "string" ? raw.description.trim() : "",
      images,
      featuring:
        typeof raw.featuring === "string" && raw.featuring.trim()
          ? raw.featuring.trim()
          : (images[0] ?? "")
    }
  })
  return galleries.sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug)
  )
}

export function getGalleryBySlug(slug: string): GalleryEntry | undefined {
  return getAllGalleries().find((gallery) => gallery.slug === slug)
}

export function getGalleryImages(slug: string): string[] {
  return getGalleryBySlug(slug)?.images ?? []
}

export interface SpecialPage {
  title: string
  description: string
  content: string
}

export function getSpecialPage(entry: SpecialPageConfig): SpecialPage {
  const path = join(pagesDirectory, `${entry.slug}.md`)
  const { data, content } = readMarkdown(path)
  return {
    title:
      typeof data.title === "string" && data.title.trim()
        ? data.title.trim()
        : entry.label,
    description:
      typeof data.description === "string" && data.description.trim()
        ? data.description.trim()
        : generateExcerpt(content),
    content
  }
}
