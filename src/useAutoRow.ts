import { useEffect, useRef, useState } from 'react'

const REST = 2000 // time to read a card
const GLIDE = 1500 // an automatic move is over well within this

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const stepOf = (el: HTMLElement) =>
  el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left

/** One card along; past either end it carries on from the other. */
function move(el: HTMLElement, by: 1 | -1) {
  const end = el.scrollWidth - el.clientWidth
  const at = el.scrollLeft / stepOf(el)
  // the row can end part-way along a card, so go to the nearest card edge in that direction
  let left = (by > 0 ? Math.floor(at + 0.05) + 1 : Math.ceil(at - 0.05) - 1) * stepOf(el)
  if (by > 0 && el.scrollLeft > end - 4) left = 0
  if (by < 0 && el.scrollLeft < 4) left = end
  el.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' })
}

/**
 * Moves a sideways row on by one card at a time while it is on screen, and reports which cards are showing.
 * It holds while touched or under the mouse, and stops for good once the visitor swipes, scrolls or uses `go`.
 * With reduced motion it never moves by itself.
 */
export function useAutoRow<T extends HTMLElement>() {
  const row = useRef<T>(null)
  const stopped = useRef(false)
  const [first, setFirst] = useState(0)
  const [count, setCount] = useState(1)

  useEffect(() => {
    const el = row.current
    if (!el) return
    let timer = 0
    let movedAt = -GLIDE
    let onScreen = false

    const measure = () => {
      const card = el.children[0].getBoundingClientRect()
      const step = stepOf(el)
      const side = card.left - el.getBoundingClientRect().left + el.scrollLeft
      const fits = Math.floor((el.clientWidth - side + step - card.width) / step)
      const atEnd = el.scrollLeft > el.scrollWidth - el.clientWidth - 4
      setCount(fits)
      setFirst(atEnd ? el.children.length - fits : Math.round(el.scrollLeft / step))
    }
    const hold = () => clearTimeout(timer)
    const rest = () => {
      hold()
      if (onScreen && !stopped.current && !reducedMotion()) timer = window.setTimeout(next, REST)
    }
    const next = () => {
      if (stopped.current) return
      movedAt = performance.now()
      move(el, 1)
      rest()
    }
    const onScroll = () => {
      measure()
      if (performance.now() - movedAt < GLIDE) return
      stopped.current = true
      hold()
    }
    // whatever moves after a touch or the wheel is the visitor's doing, even right after an automatic move
    const takeOver = () => {
      movedAt = -GLIDE
    }
    const seen = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting
        rest()
      },
      { threshold: 0.6 },
    )
    const resized = new ResizeObserver(measure)

    seen.observe(el)
    resized.observe(el)
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('pointerdown', takeOver)
    el.addEventListener('wheel', takeOver, { passive: true })
    el.addEventListener('pointerenter', hold)
    el.addEventListener('pointerleave', rest)
    return () => {
      hold()
      seen.disconnect()
      resized.disconnect()
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('pointerdown', takeOver)
      el.removeEventListener('wheel', takeOver)
      el.removeEventListener('pointerenter', hold)
      el.removeEventListener('pointerleave', rest)
    }
  }, [])

  const go = (by: 1 | -1) => {
    stopped.current = true
    if (row.current) move(row.current, by)
  }

  return { row, go, isShown: (i: number) => i >= first && i < first + count }
}
