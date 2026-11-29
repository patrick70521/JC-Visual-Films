import './Coverage.css'

const LEVELS = [
  {
    name: 'High School',
    copy: 'Friday nights, playoffs, and the energy on the home sideline.',
  },
  {
    name: 'ECNL',
    copy: 'Elite club competition — sharp frames for showcases and seasons.',
  },
  {
    name: 'MLS NEXT',
    copy: 'Pathway nights where every touch can matter.',
  },
  {
    name: 'Girls Academy',
    copy: 'National-level girls soccer, documented with the same intensity.',
  },
]

const LOGOS = [
  { src: '/logos/mls-next.svg', alt: 'MLS NEXT' },
  { src: '/logos/ecnl.svg', alt: 'ECNL' },
  { src: '/logos/girls-academy.svg', alt: 'Girls Academy' },
]

export function Coverage() {
  return (
    <section className="section coverage" id="coverage">
      <div className="section-inner">
        <p className="section-label">Coverage</p>
        <h2 className="section-title">Where I shoot</h2>
        <p className="section-lede">
          Soccer is the focus. Other sports are available — ask when you book.
        </p>

        <ul className="coverage__levels">
          {LEVELS.map((level) => (
            <li key={level.name}>
              <h3>{level.name}</h3>
              <p>{level.copy}</p>
            </li>
          ))}
        </ul>

        <div className="coverage__logos" aria-label="League logos">
          {LOGOS.map((logo) => (
            <img key={logo.alt} src={logo.src} alt={logo.alt} />
          ))}
        </div>
      </div>
    </section>
  )
}
