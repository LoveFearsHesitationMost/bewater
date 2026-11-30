"use client"

import { useEffect, useCallback } from "react"

interface Props {
  src: string | null
  onClose: () => void
}

export default function Lightbox({ src, onClose }: Props) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (!src) return
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [src, handleKeyDown])

  if (!src) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-pointer"
      onClick={onClose}
    >
      <img
        src={src}
        alt=""
        className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl cursor-default"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        className="absolute top-6 right-6 text-white/70 hover:text-white text-4xl leading-none"
        onClick={onClose}
        aria-label="关闭"
      >
        ×
      </button>
    </div>
  )
}
