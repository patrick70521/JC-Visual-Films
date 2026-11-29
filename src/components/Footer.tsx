import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">JC Visual Films</p>
        <p className="footer__meta">
          <a href="tel:+17329983988">(732) 998-3988</a>
          <span aria-hidden="true"> · </span>
          <a href="mailto:jaydenchen0416@gmail.com">jaydenchen0416@gmail.com</a>
        </p>
      </div>
    </footer>
  )
}
