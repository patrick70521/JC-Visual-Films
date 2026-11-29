import { useState } from 'react'
import { PHOTOS } from '../data/photos'
import { Lightbox } from './Lightbox'
import './Portfolio.css'

export function Portfolio() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const activePhoto = activeIndex === null ? null : PHOTOS[activeIndex]

  return (
    <section className="section portfolio" id="work">
      <div className="section-inner">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">Sideline frames</h2>
        <p className="section-lede">
          Night games under the lights — pressure, breath, and the moments between plays.
        </p>

        <div className="portfolio__grid">
          {PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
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
            setActiveIndex((i) => (i === null ? 0 : (i - 1 + PHOTOS.length) % PHOTOS.length))
          }
          onNext={() => setActiveIndex((i) => (i === null ? 0 : (i + 1) % PHOTOS.length))}
        />
      )}
    </section>
  )
}
