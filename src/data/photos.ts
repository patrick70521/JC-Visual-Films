export type Photo = {
  id: string
  src: string
  alt: string
  /** Match / session id — Next jumps across different games */
  game: string
}

export const HERO_PHOTO = '/photos/photo-22.jpg'

type PhotoDef = { n: string; game: string }

/**
 * Portfolio frames tagged by game so navigation can skip same-jersey / same-match bursts.
 */
const PHOTO_DEFS: PhotoDef[] = [
  { n: '02', game: 'night-red-cba' },
  { n: '03', game: 'day-sala' },
  { n: '04', game: 'night-red-cba' },
  { n: '05', game: 'day-sala' },
  { n: '06', game: 'day-sala' },
  { n: '07', game: 'night-irish' },
  { n: '08', game: 'night-red-cba' },
  { n: '09', game: 'night-irish' },
  { n: '12', game: 'night-holmdel' },
  { n: '13', game: 'night-holmdel' },
  { n: '14', game: 'night-holmdel' },
  { n: '15', game: 'day-gulls' },
  { n: '16', game: 'day-gulls' },
  { n: '17', game: 'day-gulls' },
  { n: '18', game: 'night-red-cba' },
  { n: '19', game: 'night-spirit' },
  { n: '21', game: 'night-spirit' },
  { n: '22', game: 'night-red-lights' },
  { n: '23', game: 'night-spirit' },
  { n: '24', game: 'night-red-anthem' },
  { n: '25', game: 'night-red-lights' },
  { n: '26', game: 'night-neon-huddle' },
  { n: '27', game: 'day-gulls' },
  { n: '28', game: 'night-spirit' },
  { n: '29', game: 'day-fearless' },
  { n: '30', game: 'day-fearless' },
  { n: '31', game: 'day-fearless-keystone' },
  { n: '32', game: 'day-fearless' },
  { n: '33', game: 'day-navy-rfa' },
  { n: '34', game: 'day-navy-rfa' },
  { n: '35', game: 'day-navy-bethesda' },
  { n: '36', game: 'day-navy-bethesda' },
  { n: '37', game: 'day-navy-bethesda' },
  { n: '38', game: 'day-navy-bethesda' },
  { n: '39', game: 'day-fearless-vs-navy' },
  { n: '40', game: 'day-fearless' },
]

export const PHOTOS: Photo[] = PHOTO_DEFS.map(({ n, game }) => ({
  id: `photo-${n}`,
  src: `/photos/photo-${n}.jpg`,
  alt: `Soccer photography by JC Visual Films — frame ${n}`,
  game,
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

function shuffleInPlace<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = randomIndex(i + 1)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

/**
 * Shuffle so neighboring photos are from different games whenever possible.
 * Makes the grid and Next/Prev feel like jumping between matches.
 */
export function shufflePhotos(items: Photo[]): Photo[] {
  const byGame = new Map<string, Photo[]>()
  for (const photo of items) {
    const bucket = byGame.get(photo.game) ?? []
    bucket.push(photo)
    byGame.set(photo.game, bucket)
  }

  const queues = [...byGame.values()].map((bucket) => shuffleInPlace([...bucket]))
  shuffleInPlace(queues)

  const result: Photo[] = []
  let lastGame: string | null = null

  while (queues.some((q) => q.length > 0)) {
    // Prefer a queue whose game differs from the last placed photo
    let pick = queues.findIndex((q) => q.length > 0 && q[0].game !== lastGame)
    if (pick === -1) {
      pick = queues.findIndex((q) => q.length > 0)
    }
    if (pick === -1) break

    const photo = queues[pick].shift()!
    result.push(photo)
    lastGame = photo.game

    // Rotate queues so we don't drain one game first
    const [used] = queues.splice(pick, 1)
    queues.push(used)
  }

  return result
}

/** Step forward/back to the next photo from a different game */
export function stepDifferentGame(
  photos: Photo[],
  fromIndex: number,
  direction: 1 | -1,
): number {
  if (photos.length === 0) return 0
  const currentGame = photos[fromIndex]?.game
  for (let offset = 1; offset <= photos.length; offset += 1) {
    const idx = (fromIndex + direction * offset + photos.length * offset) % photos.length
    if (photos[idx].game !== currentGame) return idx
  }
  // Fallback: plain neighbor if every photo shares one game
  return (fromIndex + direction + photos.length) % photos.length
}
