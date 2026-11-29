export type Photo = {
  id: string
  src: string
  alt: string
}

export const HERO_PHOTO = '/photos/photo-22.jpg'

export const PHOTOS: Photo[] = Array.from({ length: 26 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  return {
    id: `photo-${n}`,
    src: `/photos/photo-${n}.jpg`,
    alt: `Night soccer photography by JC Visual Films — frame ${n}`,
  }
})
