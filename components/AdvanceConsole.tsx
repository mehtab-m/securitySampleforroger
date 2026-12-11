'use client'

import { useEffect, useState } from 'react'
import Icon from './Icon'

const STEPS = [
  { t: 'Route walked', d: 'Arrival, holding, exit' },
  { t: 'Venue checked', d: 'Back-of-house cleared' },
  { t: 'Exits counted', d: '3 primary · 2 alternate' },
  { t: 'Agencies briefed', d: 'One plan, one channel' },
  { t: 'Vehicles staged', d: 'Engines on at door' },
  { t: 'Principal moving', d: 'Close cover in place' },
]

const BLIPS = [
  { x: 64, y: 30, d: '0s' },
  { x: 30, y: 58, d: '1.1s' },
  { x: 72, y: 70, d: '2.3s' },
  { x: 44, y: 24, d: '3.2s' },
]

/** The hero's signature visual: a live "advance status" console that ticks through a detail. */
export default function AdvanceConsole() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(STEPS.length)
      return
    }
    const id = window.setInterval(() => {
      setStep((s) => (s >= STEPS.length + 2 ? 0 : s + 1))
    }, 1300)
    return () => window.clearInterval(id)
  }, [])

  const done = Math.min(step, STEPS.length)
  const pct = Math.round((done / STEPS.length) * 100)
  const complete = done === STEPS.length

  return (
    <div className="console" role="img" aria-label="Illustration: an advance checklist completing step by step before the principal moves.">
      <div className="console__head">
        <span className="mono">ADVANCE / DETAIL 300</span>
        <span className={`console__state mono${complete ? ' is-green' : ''}`}>
          <span className="live-dot" aria-hidden="true" />
          {complete ? 'CLEAR' : 'IN PROGRESS'}
        </span>
      </div>

      <div className="console__body">
        <div className="radar" aria-hidden="true">
          <span className="radar__ring" />
          <span className="radar__ring radar__ring--2" />
          <span className="radar__ring radar__ring--3" />
          <span className="radar__cross" />
          <span className="radar__sweep" />
          {BLIPS.map((b) => (
            <span
              key={b.d}
              className="radar__blip"
              style={{ left: `${b.x}%`, top: `${b.y}%`, animationDelay: b.d } as React.CSSProperties}
            />
          ))}
          <span className="radar__core">
            <Icon name="shield" size={18} />
          </span>
        </div>

        <ol className="checklist">
          {STEPS.map((s, i) => (
            <li key={s.t} className={i < done ? 'is-done' : i === done ? 'is-active' : ''}>
              <span className="checklist__box">{i < done && <Icon name="check" size={14} />}</span>
              <span>
                <strong>{s.t}</strong>
                <small>{s.d}</small>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="console__foot">
        <div className="meter" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
        <span className="mono">{String(pct).padStart(3, '0')}%</span>
      </div>

      <div className="console__tag mono" aria-hidden="true">
        T-MINUS <b>{complete ? '00:00' : `0${STEPS.length - done}:00`}</b>
      </div>
    </div>
  )
}
