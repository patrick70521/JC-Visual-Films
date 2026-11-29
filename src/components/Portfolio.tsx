import { useMemo, useState } from 'react'
import { PHOTOS, shufflePhotos, stepDifferentGame } from '../data/photos'
import { Lightbox } from './Lightbox'
import './Portfolio.css'

export function Portfolio() {
  const photos = useMemo(() => shufflePhotos(PHOTOS), [])
  const [shuffleKey] = useState(() => `${Date.now()}-${Math.random().toString(36).slice(2)}`)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const activePhoto = activeIndex === null ? null : photos[activeIndex]

  return (
    <section className="section portfolio" id="work">
      <div className="section-inner">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">Sideline frames</h2>
        <p className="section-lede">
          Different nights, different kits — each frame from the sideline.
        </p>

        <div className="portfolio__grid" key={shuffleKey}>
          {photos.map((photo, index) => (
            <button
              key={`${shuffleKey}-${photo.id}`}
              type="button"
              className="portfolio__item"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${photo.alt}`}
            >
              <img src={photo.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {activePhoto && activeIndex !== null && (
        <Lightbox
          photo={activePhoto}
          onClose={() => setActiveIndex(null)}
          onPrev={() =>
            setActiveIndex((i) => (i === null ? 0 : stepDifferentGame(photos, i, -1)))
          }
          onNext={() =>
            setActiveIndex((i) => (i === null ? 0 : stepDifferentGame(photos, i, 1)))
          }
        />
      )}
    </section>
  )
}
