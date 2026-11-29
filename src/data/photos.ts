export type Photo = {
  id: string
  src: string
  alt: string
}

export const HERO_PHOTO = '/photos/photo-22.jpg'

export const PHOTO_COUNT = 25

export const PHOTOS: Photo[] = Array.from({ length: PHOTO_COUNT }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  return {
    id: `photo-${n}`,
    src: `/photos/photo-${n}.jpg`,
    alt: `Soccer photography by JC Visual Films — frame ${n}`,
  }
})

/** Fisher–Yates shuffle — new order each call */
export function shufflePhotos<T>(items: T[]): T[] {
  const next = [...items]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}
