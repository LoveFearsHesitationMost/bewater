import Container from "@/app/_components/container"
import { Header } from "@/app/_components/header"
import type { Metadata } from "next"
import AccordionGallery from "../_components/AccordionGallery"
import { getAllGalleries } from "@/lib/api"
import { getSiteSettings } from "@/lib/settings"
import { buildPageMetadata } from "@/lib/metadata"

const settings = getSiteSettings()

export const metadata: Metadata = buildPageMetadata(settings, {
  path: "/gallery",
  title: settings.sections.gallery.label,
  description: settings.sections.gallery.description
})

export default function GalleryIndex() {
  const galleries = getAllGalleries()
  const items = galleries.map((gallery) => ({
    image: gallery.featuring || "/assets/gallery/fallback.jpg",
    label: gallery.name,
    link: `/gallery/${gallery.slug}`
  }))

  return (
    <main>
      <Container>
        <Header />
        <div className="max-w-4xl mx-auto">
          <section data-transition>
            <h1 className="font-display tracking-display text-5xl relative after:absolute after:-z-10 after:bottom-0 after:inset-x-0 after:w-19 after:h-2.5 after:bg-mint">
              {settings.sections.gallery.label}
            </h1>
          </section>
          {galleries.length > 0 ? (
            <>
              <div className="hidden md:block mt-12">
                <AccordionGallery radius={24} items={items} />
              </div>
              <div className="block md:hidden my-12">
                <AccordionGallery
                  radius={24}
                  items={items}
                  orientation="vertical"
                />
              </div>
            </>
          ) : (
            <p className="mt-12 text-text-secondary">暂无相册。</p>
          )}
        </div>
      </Container>
    </main>
  )
}
