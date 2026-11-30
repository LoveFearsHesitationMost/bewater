import Footer from "@/app/_components/footer"
import { getSiteSettings } from "@/lib/settings"
import { buildPageMetadata } from "@/lib/metadata"
import type { Metadata } from "next"
import cn from "classnames"
import { ThemeSwitcher } from "./_components/theme-switcher"
import { PageTransitionWrapper } from "./_components/page-transition-wrapper"

import "@fontsource/anton/400.css"
import "@fontsource/space-grotesk/300.css"
import "@fontsource/space-grotesk/400.css"
import "@fontsource/space-grotesk/500.css"
import "@fontsource/space-grotesk/700.css"
import "@fontsource/space-mono/400.css"
import "@fontsource/space-mono/700.css"
import "@fontsource-variable/newsreader"
import "misans/lib/Normal/MiSans-Light.min.css"
import "misans/lib/Normal/MiSans-Regular.min.css"
import "misans/lib/Normal/MiSans-Medium.min.css"
import "misans/lib/Normal/MiSans-Bold.min.css"

import "./globals.css"

const settings = getSiteSettings()

export const metadata: Metadata = {
  ...buildPageMetadata(settings, {
    path: "/",
    title: settings.sections.home.label,
    canonical: false
  }),
  keywords: settings.seo.meta.keywords.length
    ? settings.seo.meta.keywords
    : undefined,
  authors: [
    {
      name:
        settings.seo.meta.author ||
        settings.copyrightHolder ||
        settings.blogName.value
    }
  ],
  icons: settings.seo.icon
    ? {
        icon: settings.seo.siteUrl
          ? new URL(settings.seo.icon, settings.seo.siteUrl)
          : settings.seo.icon
      }
    : undefined
}

export const viewport = { themeColor: "#131313" }

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={settings.lang} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/fonts/fzlan/result.css" />
      </head>
      <body className={cn("font-body bg-canvas text-text-primary antialiased")}>
        <ThemeSwitcher />
        <PageTransitionWrapper>
          <div className="min-h-screen">{children}</div>
        </PageTransitionWrapper>
        <Footer />
      </body>
    </html>
  )
}
