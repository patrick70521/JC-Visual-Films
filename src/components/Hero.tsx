import { HERO_PHOTO } from '../data/photos'
import './Hero.css'

export function Hero() {
  return (
    <header className="hero">
      <img
        className="hero__image"
        src={HERO_PHOTO}
        alt="Soccer player under stadium lights at night"
      />
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__content">
        <p className="hero__brand">JC Visual Films</p>
        <h1 className="hero__headline">Game night, frozen in light.</h1>
        <p className="hero__support">
          Sports photography for high school, ECNL, MLS NEXT, and Girls Academy —
          soccer first, other sports on request.
        </p>
        <div className="hero__ctas">
          <a className="hero__cta hero__cta--primary" href="#work">
            View Work
          </a>
          <a className="hero__cta hero__cta--ghost" href="#book">
            Book a Shoot
          </a>
        </div>
      </div>
    </header>
  )
}
