"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import gsap from "gsap"

interface PageTransitionWrapperProps {
  children: React.ReactNode
}

export function PageTransitionWrapper({
  children
}: PageTransitionWrapperProps) {
  const pathname = usePathname()
  const previousPathname = useRef(pathname)
  const containerRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const isAnimating = useRef(false)
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  useEffect(() => {
    if (isInitialLoad) {
      // Initial page load: stagger-fade all [data-transition] children
      const timer = setTimeout(() => {
        const els = containerRef.current?.querySelectorAll("[data-transition]")
        if (els && els.length > 0) {
          gsap.fromTo(
            els,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.06,
              ease: "power2.out"
            }
          )
        }
        setIsInitialLoad(false)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [isInitialLoad])

  useEffect(() => {
    if (
      isInitialLoad ||
      previousPathname.current === pathname ||
      isAnimating.current
    ) {
      return
    }

    isAnimating.current = true
    const container = containerRef.current
    const rail = railRef.current
    if (!container) return

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false
        previousPathname.current = pathname
      }
    })

    // Phase 1: Mint rail sweeps across from left to right
    if (rail) {
      tl.set(rail, { scaleY: 0, opacity: 1, transformOrigin: "top center" })
      tl.to(rail, {
        scaleY: 1,
        duration: 0.25,
        ease: "power2.out"
      })
    }

    // Phase 2: Fade old content out (overlapping with rail)
    tl.to(
      container,
      {
        opacity: 0,
        y: -6,
        duration: 0.15,
        ease: "power2.in"
      },
      rail ? "-=0.15" : 0
    )

    // Phase 3: Rail sweeps away
    if (rail) {
      tl.to(rail, {
        scaleY: 0,
        transformOrigin: "bottom center",
        duration: 0.2,
        ease: "power2.in"
      })
    }

    // Phase 4: New content enters
    tl.set(container, { y: 10, opacity: 0 })
    tl.to(container, {
      y: 0,
      opacity: 1,
      duration: 0.25,
      ease: "power2.out"
    })

    // Phase 5: Stagger child [data-transition] elements
    const els = container.querySelectorAll("[data-transition]")
    if (els.length > 0) {
      tl.fromTo(
        els,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.04,
          ease: "power2.out"
        },
        "-=0.15"
      )
    }

    return () => {
      tl.kill()
    }
  }, [pathname, isInitialLoad])

  return (
    <>
      {/* Mint rail — StoryStream timeline sweep */}
      <div
        ref={railRef}
        className="fixed left-0 top-0 bottom-0 w-[2px] z-50 pointer-events-none"
        style={{
          backgroundColor: "var(--color-mint)",
          opacity: 0
        }}
      />
      <div ref={containerRef} className="min-h-screen">
        {children}
      </div>
    </>
  )
}
