import './Footer.css'

const INSTAGRAM = 'jayden.flics_'
const INSTAGRAM_URL = 'https://instagram.com/jayden.flics_'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">JC Visual Films</p>
        <p className="footer__meta">
          <a href="tel:+17329983988">(732) 998-3988</a>
          <span aria-hidden="true"> · </span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            IG — {INSTAGRAM}
          </a>
        </p>
      </div>
    </footer>
  )
}
