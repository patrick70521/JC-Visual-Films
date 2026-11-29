import { useEffect } from 'react'
import type { Photo } from '../data/photos'
import './Lightbox.css'

type Props = {
  photo: Photo
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function Lightbox({ photo, onClose, onPrev, onNext }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onPrev, onNext])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer">
      <button type="button" className="lightbox__backdrop" aria-label="Close" onClick={onClose} />
      <div className="lightbox__frame">
        <img src={photo.src} alt={photo.alt} className="lightbox__image" />
        <div className="lightbox__controls">
          <button type="button" onClick={onPrev} aria-label="Previous photo">
            Prev
          </button>
          <button type="button" onClick={onClose} aria-label="Close photo">
            Close
          </button>
          <button type="button" onClick={onNext} aria-label="Next photo">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
