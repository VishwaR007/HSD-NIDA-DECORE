// Sizes of the optimised files in public/images (<name>-<width>.webp)
export const images = {
  "willow-wallpaper-under-stairs": {
    "w": 1086,
    "h": 1448,
    "widths": [
      480,
      900,
      1086
    ]
  },
  "entrance-tree-relief-wall": {
    "w": 1254,
    "h": 1254,
    "widths": [
      480,
      900,
      1080,
      1254
    ]
  },
  "leaf-wallpaper-bedroom": {
    "w": 1086,
    "h": 1448,
    "widths": [
      480,
      900,
      1086
    ]
  },
  "false-ceiling-cove-lighting": {
    "w": 1280,
    "h": 720,
    "widths": [
      480,
      900,
      1280
    ]
  },
  "textured-office-wall": {
    "w": 1448,
    "h": 1086,
    "widths": [
      480,
      900,
      1448
    ]
  },
  "backlit-arch-wall-panels": {
    "w": 1086,
    "h": 1448,
    "widths": [
      480,
      900,
      1086
    ]
  },
  "glass-partition-film": {
    "w": 1280,
    "h": 853,
    "widths": [
      480,
      900,
      1280
    ]
  },
  "kaaba-mural-arch": {
    "w": 900,
    "h": 1600,
    "widths": [
      480,
      900
    ]
  },
  "living-room-curtains": {
    "w": 1280,
    "h": 597,
    "widths": [
      480,
      900,
      1280
    ]
  },
  "wood-staircase-cladding": {
    "w": 1599,
    "h": 1200,
    "widths": [
      480,
      900,
      1500
    ]
  },
  "tv-unit-led-panelling": {
    "w": 1599,
    "h": 1200,
    "widths": [
      480,
      900,
      1500
    ]
  },
  "radha-krishna-wall-mural": {
    "w": 1200,
    "h": 1350,
    "widths": [
      480,
      900,
      1200
    ]
  },
  "office-cabin-grid-ceiling": {
    "w": 1280,
    "h": 960,
    "widths": [
      480,
      900,
      1280
    ]
  },
  "office-desk-textured-wallpaper": {
    "w": 1280,
    "h": 960,
    "widths": [
      480,
      900,
      1280
    ]
  },
  "cushioned-headboard-wall": {
    "w": 1080,
    "h": 1430,
    "widths": [
      480,
      900,
      1080
    ]
  },
  "brick-tv-wall-living-room": {
    "w": 1280,
    "h": 597,
    "widths": [
      480,
      900,
      1280
    ]
  },
  "cow-lotus-pooja-wall": {
    "w": 1200,
    "h": 1600,
    "widths": [
      480,
      900,
      1200
    ]
  },
  "cow-mural-staircase": {
    "w": 1086,
    "h": 1448,
    "widths": [
      480,
      900,
      1086
    ]
  },
  "gold-glitter-ceiling-panel": {
    "w": 1024,
    "h": 1536,
    "widths": [
      480,
      900,
      1024
    ]
  },
  "desk-before": {
    "w": 524,
    "h": 300,
    "widths": [
      480,
      524
    ]
  },
  "desk-wrapped": {
    "w": 522,
    "h": 300,
    "widths": [
      480,
      522
    ]
  },
  "desk-after": {
    "w": 1261,
    "h": 599,
    "widths": [
      480,
      900,
      1261
    ]
  },
  "islamic-calligraphy-kaaba-frame": {
    "w": 1600,
    "h": 1194,
    "widths": [
      480,
      900,
      1500
    ]
  },
  "kaaba-sunset-frame": {
    "w": 794,
    "h": 794,
    "widths": [
      480,
      794
    ]
  },
  "nida-decore-owner": {
    "w": 941,
    "h": 1672,
    "widths": [
      480,
      900
    ]
  },
  "fluted-panel-living-room": {
    "w": 1024,
    "h": 1024,
    "widths": [
      480,
      900,
      1024
    ]
  }
} as const

export type ImageName = keyof typeof images

export const photoFiles = (name: ImageName) => {
  const { widths } = images[name]
  return {
    src: `/images/${name}-${widths[widths.length - 1]}.webp`,
    srcSet: widths.map((x) => `/images/${name}-${x}.webp ${x}w`).join(', '),
  }
}
