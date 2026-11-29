import { useState } from 'react'
import type { FormEvent } from 'react'
import './Booking.css'

const INSTAGRAM = 'jayden.flics_'
const INSTAGRAM_URL = 'https://instagram.com/jayden.flics_'
const PHONE = '(732) 998-3988'
const PHONE_TEL = '+17329983988'

type FormState = {
  name: string
  email: string
  phone: string
  date: string
  sport: string
  location: string
  notes: string
}

const initial: FormState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  sport: 'Soccer',
  location: '',
  notes: '',
}

export function Booking() {
  const [form, setForm] = useState<FormState>(initial)
  const [error, setError] = useState('')
  const [sentNote, setSentNote] = useState('')

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.date || !form.location.trim()) {
      setError('Please fill in name, email, date, and location.')
      setSentNote('')
      return
    }
    setError('')
    const message = [
      `Shoot request — ${form.sport} — ${form.date}`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || '—'}`,
      `Date: ${form.date}`,
      `Sport: ${form.sport}`,
      `Location: ${form.location}`,
      '',
      form.notes || 'No additional notes.',
    ].join('\n')

    try {
      await navigator.clipboard.writeText(message)
      setSentNote('Request copied — paste it in an Instagram DM.')
    } catch {
      setSentNote('Open Instagram and DM your shoot details.')
    }
    window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section booking" id="book">
      <div className="section-inner booking__layout">
        <div>
          <p className="section-label">Book / Contact</p>
          <h2 className="section-title">Request a shoot</h2>
          <p className="section-lede">
            Tell me the date, sport, and location. I’ll follow up on Instagram or by phone.
          </p>

          <div className="booking__direct">
            <a href={`tel:${PHONE_TEL}`}>{PHONE}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              IG — {INSTAGRAM}
            </a>
          </div>
        </div>

        <form className="booking__form" onSubmit={onSubmit} noValidate>
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              required
            />
          </label>
          <label>
            Phone
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
            />
          </label>
          <label>
            Preferred date
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={(e) => update('date', e.target.value)}
              required
            />
          </label>
          <label>
            Sport
            <select
              name="sport"
              value={form.sport}
              onChange={(e) => update('sport', e.target.value)}
            >
              <option>Soccer</option>
              <option>Basketball</option>
              <option>Baseball / Softball</option>
              <option>Football</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Location
            <input
              name="location"
              value={form.location}
              onChange={(e) => update('location', e.target.value)}
              placeholder="Field / school / club"
              required
            />
          </label>
          <label className="booking__notes">
            Notes
            <textarea
              name="notes"
              rows={4}
              value={form.notes}
              onChange={(e) => update('notes', e.target.value)}
              placeholder="League, kickoff time, special requests…"
            />
          </label>

          {error && <p className="booking__error">{error}</p>}
          {sentNote && <p className="booking__sent">{sentNote}</p>}

          <button type="submit" className="booking__submit">
            Send request
          </button>
        </form>
      </div>
    </section>
  )
}
