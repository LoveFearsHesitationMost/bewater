export type QuoteMode = "hitokoto" | "static"

export interface NavLink {
  label: string
  url: string
}

export interface BlogNameConfig {
  value: string
  varient1: number[]
  varient2: number[]
}

export interface SectionSettings {
  label: string
  description: string
}

export interface SpecialPageConfig {
  slug: string
  label: string
}

export interface SiteSettings {
  blogName: BlogNameConfig
  copyrightHolder: string
  lang: string
  sections: Record<"home" | "posts" | "archive" | "gallery", SectionSettings>
  pages: SpecialPageConfig[]
  seo: {
    siteUrl: string
    icon: string
    homeOgImage: string
    meta: { keywords: string[]; description: string; author: string }
  }
  homepage: {
    avatar: string
    gridImages: string[]
    quote: { mode: QuoteMode; text: string }
    whoami: string[]
  }
  navLinks: NavLink[]
}
