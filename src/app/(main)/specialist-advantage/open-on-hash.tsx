"use client"

import { useEffect } from "react"

// A URL like /specialist-advantage#some-section should open that collapsible and scroll to it.
// Browsers don't open a <details> that is itself the target, so this does it on load and on hash change.
export function OpenOnHash() {
  useEffect(() => {
    let frame = 0
    const reveal = () => {
      cancelAnimationFrame(frame)
      const raw = window.location.hash.slice(1)
      if (!raw) return
      let id: string
      try {
        id = decodeURIComponent(raw)
      } catch {
        return // malformed hash, leave the page as it is
      }
      const target = document.getElementById(id)
      const card = target?.closest("details")
      if (!target || !card) return
      // Open the target's own collapsible and any collapsible around it
      for (let d: Element | null = card; d; d = d.parentElement?.closest("details") ?? null) {
        ;(d as HTMLDetailsElement).open = true
      }
      // Wait a frame so the opened content has its height before scrolling
      frame = requestAnimationFrame(() => target.scrollIntoView({ block: "start" }))
    }
    reveal()
    window.addEventListener("hashchange", reveal)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("hashchange", reveal)
    }
  }, [])

  return null
}
