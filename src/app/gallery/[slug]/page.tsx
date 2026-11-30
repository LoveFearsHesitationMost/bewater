import Container from "@/app/_components/container"
import { Header } from "@/app/_components/header"
import type { Metadata } from "next"
import { getAllGalleries, getGalleryBySlug } from "@/lib/api"
import { notFound } from "next/navigation"
import GalleryMasonry from "./gallery-masonry"
import { CommentSection } from "@/app/_components/comment-section"
import { getSiteSettings } from "@/lib/settings"
import { buildPageMetadata } from "@/lib/metadata"

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  const galleries = getAllGalleries()
  return galleries.length > 0
    ? galleries.map(({ slug }) => ({ slug }))
    : [{ slug: "_empty" }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (slug === "_empty") notFound()
  const gallery = getGalleryBySlug(slug)
  if (!gallery) notFound()
  return buildPageMetadata(getSiteSettings(), {
    path: `/gallery/${gallery.slug}`,
    title: gallery.name,
    description: gallery.description,
    image: gallery.featuring
  })
}

export default async function GallerySlugPage({ params }: Props) {
  const { slug } = await params
  if (slug === "_empty") notFound()
  const gallery = getGalleryBySlug(slug)
  if (!gallery) notFound()

  return (
    <main className="mb-32">
      <Container>
        <Header />
        <div className="mt-8 mb-6">
          <h1 className="font-display text-5xl relative after:absolute after:-z-10 after:bottom-0 after:inset-x-0 after:w-48 after:h-2.5 after:bg-mint">
            {gallery.name}
          </h1>
          <p className="mt-6 text-lg text-neutral-500 max-w-2xl leading-relaxed">
            {gallery.description}
          </p>
        </div>
        <GalleryMasonry images={gallery.images} />
        <CommentSection path={`/gallery/${gallery.slug}`} />
      </Container>
    </main>
  )
}
