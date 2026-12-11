"use client"

import { useEffect } from "react"

// Keeps the address-bar #hash on the section being read or opened, so the URL can be copied and shared as is.
// replaceState neither adds history entries nor fires hashchange.
const READING_LINE = 120

export function SectionHash() {
  useEffect(() => {
    let frame = 0
    const setHash = (id: string) => {
      const hash = `#${id}`
      if (window.location.hash !== hash) history.replaceState(null, "", window.location.pathname + window.location.search + hash)
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        let current = ""
        // Document order, so a collapsible inside a section wins over the section
        for (const el of document.querySelectorAll<HTMLElement>("main section[id], main details[id]")) {
          const r = el.getBoundingClientRect()
          if (r.top <= READING_LINE && r.bottom > READING_LINE) current = el.id
        }
        if (current) setHash(current)
      })
    }
    // Runs before the browser toggles the <details>, so a closed one is about to open
    const onClick = (e: MouseEvent) => {
      const card = (e.target as Element).closest("summary")?.parentElement
      if (card instanceof HTMLDetailsElement && card.id && !card.open) setHash(card.id)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    document.addEventListener("click", onClick, true)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      document.removeEventListener("click", onClick, true)
    }
  }, [])

  return null
}
