import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Resets scroll between pages, honours in-page anchors, and moves focus to the
 * main landmark so keyboard and screen reader users start at the new content.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  const firstRender = useRef(true)

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ block: 'start' })
        target.focus({ preventScroll: true })
        return
      }
    }

    window.scrollTo({ top: 0, left: 0 })

    if (!firstRender.current) {
      const main = document.getElementById('main')
      if (main) {
        main.focus({ preventScroll: true })
      }
    }
    firstRender.current = false
  }, [pathname, hash])

  return null
}
