import { images, photoFiles } from './images.ts'
import type { ImageName } from './images.ts'

type Props = {
  name: ImageName
  alt: string
  sizes: string
  eager?: boolean
  /** Which part shows when the photo is cropped, as a CSS object-position. */
  focus?: string
}

export function Photo({ name, alt, sizes, eager, focus }: Props) {
  const { w, h } = images[name]
  return (
    <img
      {...photoFiles(name)}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? undefined : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      style={focus ? { objectPosition: focus } : undefined}
    />
  )
}
