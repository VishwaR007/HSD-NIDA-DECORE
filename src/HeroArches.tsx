import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { images, photoFiles } from './images.ts'
import type { ImageName } from './images.ts'
import { useText } from './language.ts'
import { Photo } from './Photo.tsx'

/** Every photo arrives in the small arch, then moves on to the big one. x and y pick the part that shows (0 to 1). */
const relay = [
  { image: 'willow-wallpaper-under-stairs', x: 0.5, y: 0.5 },
  { image: 'entrance-tree-relief-wall', x: 0.62, y: 0.5 },
  { image: 'fluted-panel-living-room', x: 0.35, y: 0.5 },
  { image: 'kaaba-mural-arch', x: 0.5, y: 0.57 },
  { image: 'backlit-arch-wall-panels', x: 0.7, y: 0.4 },
  { image: 'cow-mural-staircase', x: 0.5, y: 0.3 },
] as const
type Shot = (typeof relay)[number]

const REST = 3000 // both photos stand still
const FLIGHT = 1200 // small arch to big arch

const focus = ({ x, y }: Shot) => `${x * 100}% ${y * 100}%`

/** How wide the whole photo is drawn. On phones the arches are tall, so a square photo is drawn wider than a tall one. */
const sizes = (name: ImageName) => {
  const { w, h } = images[name]
  return `(max-width: 600px) ${Math.round(Math.max(75, (92 * w) / h))}vw, (max-width: 900px) 75vw, 570px`
}

function load(name: ImageName) {
  const img = new Image()
  img.fetchPriority = 'low'
  img.sizes = sizes(name)
  img.srcset = photoFiles(name).srcSet
  return img.decode()
}

/** Where the whole photo sits, and which part of it is cut away, for it to look just as it does inside `arch`. */
function pose(arch: HTMLElement, { image, x, y }: Shot) {
  const box = arch.getBoundingClientRect()
  const origin = arch.parentElement!.getBoundingClientRect()
  const edge = arch.clientLeft
  const w = box.width - 2 * edge
  const h = box.height - edge
  const { w: photoW, h: photoH } = images[image]
  const width = Math.max(w, (h * photoW) / photoH)
  const height = (width * photoH) / photoW
  const left = (w - width) * x
  const top = (h - height) * y
  return {
    width,
    left: box.left - origin.left + edge + left,
    top: box.top - origin.top + edge + top,
    cut: [-top, width + left - w, height + top - h, -left],
    round: w / 2,
  }
}

export function HeroArches() {
  const { photos } = useText().hero
  const [turn, setTurn] = useState(0)
  const [flying, setFlying] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const arches = useRef<HTMLDivElement>(null)
  const big = useRef<HTMLDivElement>(null)
  const small = useRef<HTMLDivElement>(null)
  const flyer = useRef<HTMLImageElement>(null)

  const shot = (i: number) => relay[(turn + i) % relay.length]
  const [inBig, inSmall, coming] = [shot(0), shot(1), shot(2)]
  const photo = (s: Shot) => <Photo eager key={s.image} name={s.image} alt={photos[s.image]} sizes={sizes(s.image)} focus={focus(s)} />

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 })
    seen.observe(arches.current!)
    return () => seen.disconnect()
  }, [])

  // Stand still for a while, then leave as soon as the next photo is ready to take the empty place.
  useEffect(() => {
    if (flying || !onScreen || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // the rest only counts from when the splash screen (index.html) is out of the way
    const splash = document.getElementById('splash')?.getAnimations()[0]
    const covered = splash ? Number(splash.effect?.getComputedTiming().endTime) - Number(splash.currentTime) : 0
    const pause = REST + Math.max(0, covered)
    let timer = 0
    let live = true
    const rest = () => {
      timer = window.setTimeout(() => {
        load(coming.image).then(
          () => live && setFlying(true),
          () => live && rest(),
        )
      }, pause)
    }
    load(coming.image).catch(() => {})
    rest()
    return () => {
      live = false
      clearTimeout(timer)
    }
  }, [flying, onScreen, coming])

  useLayoutEffect(() => {
    const img = flyer.current
    if (!flying || !img) return
    const from = pose(small.current!, inSmall)
    const to = pose(big.current!, inSmall)
    img.style.width = `${to.width}px`
    const frame = (p: typeof to) => {
      const scale = p.width / to.width
      const cut = p.cut.map((side) => `${side / scale}px`).join(' ')
      const round = `${p.round / scale}px`
      return {
        transform: `translate(${p.left}px, ${p.top}px) scale(${scale})`,
        clipPath: `inset(${cut} round ${round} ${round} 0 0)`,
      }
    }
    const flight = img.animate([frame(from), frame(to)], { duration: FLIGHT, easing: 'cubic-bezier(.6, 0, .2, 1)', fill: 'both' })
    flight.onfinish = () => {
      setTurn((t) => t + 1)
      setFlying(false)
    }
    return () => flight.cancel()
  }, [flying, inSmall])

  return (
    <div className="arches" ref={arches}>
      <div className={turn === 0 && !flying ? 'arch big opening' : 'arch big'} ref={big}>
        {/* already waiting behind the current photo, so nothing blinks on landing */}
        {flying && photo(inSmall)}
        {photo(inBig)}
      </div>
      <div className={flying ? 'arch small open' : 'arch small'} ref={small}>
        {photo(flying ? coming : inSmall)}
      </div>
      {flying && <img className="flyer" ref={flyer} {...photoFiles(inSmall.image)} sizes={sizes(inSmall.image)} alt="" decoding="sync" />}
    </div>
  )
}
