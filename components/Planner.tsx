'use client'

import { useMemo, useState } from 'react'
import Icon from './Icon'
import { REQUEST } from '@/lib/data'

type Lang = 'English' | 'Español'

const BASE_WEIGHT: Record<string, number> = { ep: 1, tour: 2, event: 2, property: 0, dignitary: 3, hostile: 4 }

const LEVELS = [
  { max: 2, label: 'Standard', note: 'Discreet close protection with a focused advance.' },
  { max: 5, label: 'Enhanced', note: 'Full advance, staged vehicles and a joint briefing with venue and police.' },
  { max: 99, label: 'Comprehensive', note: 'A larger team, dedicated advance personnel and a written security plan.' },
]

export default function Planner() {
  const [service, setService] = useState('ep')
  const [principal, setPrincipal] = useState(REQUEST.principals[0])
  const [factors, setFactors] = useState<string[]>(['crowd'])
  const [city, setCity] = useState('')
  const [date, setDate] = useState('')
  const [lang, setLang] = useState<Lang>('English')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [notes, setNotes] = useState('')
  const [sent, setSent] = useState(false)

  const toggle = (id: string) =>
    setFactors((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  const score = useMemo(
    () =>
      (BASE_WEIGHT[service] ?? 0) +
      factors.reduce((sum, id) => sum + (REQUEST.factors.find((f) => f.id === id)?.weight ?? 0), 0),
    [service, factors],
  )

  const level = LEVELS.findIndex((l) => score <= l.max)
  const coverage = LEVELS[level]
  const serviceLabel = REQUEST.services.find((s) => s.id === service)?.label ?? ''
  const planning = REQUEST.factors.filter((f) => factors.includes(f.id)).map((f) => f.note)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="request" id="request" aria-labelledby="request-title">
      <div className="container">
        <div className="request__head" data-rv="up">
          <p className="label">Request a consultation</p>
          <h2 id="request-title" className="h2">
            Tell us what is planned. We will tell you honestly what it requires.
          </h2>
        </div>

        <div className="request__grid" data-rv="up">
          <form className="request__form" onSubmit={onSubmit} onChange={() => setSent(false)}>
            <fieldset>
              <legend>Service required</legend>
              <div className="options">
                {REQUEST.services.map((s) => (
                  <label key={s.id} className={`option${service === s.id ? ' is-on' : ''}`}>
                    <input type="radio" name="service" checked={service === s.id} onChange={() => setService(s.id)} />
                    {s.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Who requires protection?</legend>
              <div className="options">
                {REQUEST.principals.map((p) => (
                  <label key={p} className={`option${principal === p ? ' is-on' : ''}`}>
                    <input type="radio" name="principal" checked={principal === p} onChange={() => setPrincipal(p)} />
                    {p}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>
                Considerations <span>(select any that apply)</span>
              </legend>
              <div className="options">
                {REQUEST.factors.map((f) => {
                  const on = factors.includes(f.id)
                  return (
                    <label key={f.id} className={`option option--check${on ? ' is-on' : ''}`}>
                      <input type="checkbox" checked={on} onChange={() => toggle(f.id)} />
                      <span className="option__box" aria-hidden="true">
                        {on && <Icon name="check" size={12} />}
                      </span>
                      {f.label}
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="fields">
              <label className="field">
                <span>City or venue</span>
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Manhattan, New York" />
              </label>
              <label className="field">
                <span>Date</span>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label className="field">
                <span>Full name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
              </label>
              <label className="field">
                <span>Phone or email</span>
                <input value={contact} onChange={(e) => setContact(e.target.value)} autoComplete="email" required />
              </label>
              <label className="field field--wide">
                <span>Additional details</span>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Schedule, known concerns, other teams on site…"
                />
              </label>
              <div className="field field--wide">
                <span>Preferred language</span>
                <div className="segmented" role="radiogroup" aria-label="Preferred language">
                  {(['English', 'Español'] as Lang[]).map((l) => (
                    <button
                      type="button"
                      key={l}
                      role="radio"
                      aria-checked={lang === l}
                      className={lang === l ? 'is-on' : ''}
                      onClick={() => setLang(l)}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="request__submit">
              <button className="btn btn--navy btn--lg" type="submit">
                Send request <Icon name="arrow" size={18} />
              </button>
              <p>All enquiries are handled in confidence.</p>
            </div>
          </form>

          <aside className="summary" aria-label="Your request summary">
            <p className="label">Your request</p>

            <div className="summary__level">
              <span>Suggested coverage</span>
              <strong aria-live="polite">{coverage.label}</strong>
              <div className="summary__bars" aria-hidden="true">
                {LEVELS.map((l, i) => (
                  <span key={l.label} className={i <= level ? 'is-on' : ''} />
                ))}
              </div>
              <p>{coverage.note}</p>
            </div>

            <dl className="summary__rows">
              <div>
                <dt>Service</dt>
                <dd>{serviceLabel}</dd>
              </div>
              <div>
                <dt>Principal</dt>
                <dd>{principal}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{city || 'To be confirmed'}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{date || 'To be confirmed'}</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>{lang}</dd>
              </div>
            </dl>

            <div className="summary__plan">
              <p>Planning will include</p>
              <ul>
                <li>
                  <Icon name="check" size={14} /> Arrival, holding and departure routes
                </li>
                {planning.map((n) => (
                  <li key={n}>
                    <Icon name="check" size={14} /> {n}
                  </li>
                ))}
              </ul>
            </div>

            {sent ? (
              <p className="summary__sent" role="status">
                <Icon name="check" size={16} /> Thank you, {name.split(' ')[0] || 'we have your request'}. On the
                live site this request goes directly to the Storm Security team.
              </p>
            ) : (
              <p className="summary__note">
                Final staffing is confirmed after our advance assessment. This summary is where the conversation
                begins.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
