import type { Metadata } from "next"
import type { SiteSettings } from "@/interfaces/site-settings"

interface PageMetadata {
  path: string
  title: string
  description?: string
  image?: string
  type?: "website" | "article"
  canonical?: boolean
}

function imageUrl(
  path: string | undefined,
  origin: string
): string | undefined {
  if (!path) return undefined
  const value = path.trim()
  if (
    !/^https?:\/\/[^/\\\s]/i.test(value) &&
    !(origin && /^\/assets\/(?!\/)[^\\]+$/.test(value))
  )
    return undefined
  try {
    const url = new URL(value, origin || undefined)
    if (!url.username && !url.password) return url.href
  } catch {
    return undefined
  }
}

export function buildPageMetadata(
  settings: SiteSettings,
  page: PageMetadata
): Metadata {
  const siteName = settings.blogName.value
  const title =
    page.canonical === false ? siteName : `${page.title} | ${siteName}`
  const description =
    page.description?.trim() || settings.seo.meta.description || undefined
  const origin = settings.seo.siteUrl
  const canonical =
    origin && page.canonical !== false
      ? new URL(page.path, origin).href
      : undefined
  const image =
    imageUrl(page.image, origin) ?? imageUrl(settings.seo.homeOgImage, origin)

  return {
    title,
    description,
    ...(origin && { metadataBase: new URL(origin) }),
    ...(canonical && { alternates: { canonical } }),
    openGraph: {
      type: page.type ?? "website",
      siteName,
      title,
      description,
      ...(canonical && { url: canonical }),
      ...(image && { images: [image] })
    }
  }
}
