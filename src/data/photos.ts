export type Photo = {
  id: string
  src: string
  alt: string
}

export const HERO_PHOTO = '/photos/photo-22.jpg'

/** Remaining portfolio frames (gaps from removed duplicates / user cuts) */
const PHOTO_IDS = [
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
] as const

export const PHOTOS: Photo[] = PHOTO_IDS.map((n) => ({
  id: `photo-${n}`,
  src: `/photos/photo-${n}.jpg`,
  alt: `Soccer photography by JC Visual Films — frame ${n}`,
}))

function randomIndex(maxExclusive: number): number {
  if (maxExclusive <= 0) return 0
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    return buf[0] % maxExclusive
  }
  return Math.floor(Math.random() * maxExclusive)
}

/** Strong Fisher–Yates — multiple crypto-backed passes for a fresh mix each visit */
export function shufflePhotos<T>(items: T[]): T[] {
  const next = [...items]
  const passes = 3
  for (let pass = 0; pass < passes; pass += 1) {
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = randomIndex(i + 1)
      ;[next[i], next[j]] = [next[j], next[i]]
    }
  }
  return next
}
