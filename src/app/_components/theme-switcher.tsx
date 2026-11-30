"use client"

import styles from "./switch.module.css"
import { memo, useEffect } from "react"
import Script from "next/script"

declare global {
  var updateDOM: () => void
}

type ColorSchemePreference = "system" | "dark" | "light"

const STORAGE_KEY = "nextjs-blog-starter-theme"
const modes: ColorSchemePreference[] = ["system", "dark", "light"]

/** to reuse updateDOM function defined inside injected script */

/** function to be injected in script tag for avoiding FOUC (Flash of Unstyled Content) */
export const NoFOUCScript = (storageKey: string) => {
  /* can not use outside constants or function as this script will be injected in a different context */
  const [SYSTEM, DARK, LIGHT] = ["system", "dark", "light"]

  /** Modify transition globally to avoid patched transitions */
  const modifyTransition = () => {
    const css = document.createElement("style")
    css.textContent = "*,*:after,*:before{transition:none !important;}"
    document.head.appendChild(css)

    return () => {
      /* Force restyle */
      getComputedStyle(document.body)
      /* Wait for next tick before removing */
      setTimeout(() => document.head.removeChild(css), 1)
    }
  }

  const media = matchMedia(`(prefers-color-scheme: ${DARK})`)

  /** function to add remove dark class */
  window.updateDOM = () => {
    const restoreTransitions = modifyTransition()
    const mode = localStorage.getItem(storageKey) ?? SYSTEM
    const systemMode = media.matches ? DARK : LIGHT
    const resolvedMode = mode === SYSTEM ? systemMode : mode
    const classList = document.documentElement.classList
    if (resolvedMode === DARK) classList.add(DARK)
    else classList.remove(DARK)
    document.documentElement.setAttribute("data-mode", mode)
    restoreTransitions()
  }
  window.updateDOM()
  media.addEventListener("change", window.updateDOM)
}

/**
 * Switch button to quickly toggle user preference.
 */
const Switch = () => {
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) window.updateDOM?.()
    }
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [])

  const handleModeSwitch = () => {
    const current = document.documentElement.dataset
      .mode as ColorSchemePreference
    const next = modes[(modes.indexOf(current) + 1) % modes.length]
    window.localStorage.setItem(STORAGE_KEY, next)
    window.updateDOM?.()
  }
  return (
    <button
      suppressHydrationWarning
      aria-label="切换配色模式"
      className={styles.switch}
      onClick={handleModeSwitch}
    />
  )
}

const ThemeScript = memo(() => (
  <Script
    id="theme-script"
    strategy="beforeInteractive"
    dangerouslySetInnerHTML={{
      __html: `(${NoFOUCScript.toString()})('${STORAGE_KEY}')`
    }}
  />
))

/**
 * This component applies classes and transitions.
 */
export const ThemeSwitcher = () => {
  return (
    <>
      <ThemeScript />
      <Switch />
    </>
  )
}
