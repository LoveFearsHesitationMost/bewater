"use client"

import { useState, useCallback, useMemo } from "react"
import Masonry from "@/app/_components/Masonry"
import type { Item } from "@/app/_components/Masonry"
import Lightbox from "@/app/_components/lightbox"

interface Props {
  images: string[]
}

export default function GalleryMasonry({ images }: Props) {
  const [lightbox, setLightbox] = useState<string | null>(null)

  const items = useMemo(
    () => images.map((src) => ({ id: src, img: src, url: "", height: 800 })),
    [images]
  )

  const handleClick = useCallback((item: Item) => {
    setLightbox(item.img)
  }, [])

  const close = useCallback(() => setLightbox(null), [])

  return (
    <>
      {images.length > 0 ? (
        <Masonry
          items={items}
          scaleOnHover={true}
          hoverScale={0.97}
          blurToFocus={true}
          colorShiftOnHover={false}
          animateFrom="bottom"
          onItemClick={handleClick}
        />
      ) : (
        <p className="my-12 text-text-secondary">暂无图片。</p>
      )}

      <Lightbox src={lightbox} onClose={close} />
    </>
  )
}
