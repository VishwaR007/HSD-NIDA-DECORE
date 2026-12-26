import { useEffect } from 'react'

const targets =
  '.head, .service-grid article, .range-grid > div, .art-grid figure, .film, :is(.install, .owner) > div:last-child, .owner h2, .gallery button, .desk-grid figure, .process h2, .process li, details, .contact > *'

/**
 * Plays an entrance once as each block scrolls into view (styles: [data-wait] in index.css).
 * Blocks are only hidden from here, so without JavaScript or with reduced motion all content simply shows.
 */
export function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const waiting = [...document.querySelectorAll<HTMLElement>(targets)].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    )
    const seen = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement
            el.style.setProperty('--delay', `${Math.min(i, 4) * 0.11}s`)
            el.removeAttribute('data-wait')
            seen.unobserve(el)
          })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    for (const el of waiting) {
      el.setAttribute('data-wait', '')
      seen.observe(el)
    }
    return () => {
      seen.disconnect()
      for (const el of waiting) el.removeAttribute('data-wait')
    }
  }, [])
}
