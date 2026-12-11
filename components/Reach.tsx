'use client'

import { useState } from 'react'
import Icon from './Icon'
import { HUBS } from '@/lib/data'

/* Equirectangular projection onto a 1000 × 500 canvas, cropped by the viewBox. */
const project = (lon: number, lat: number) => ({
  x: ((lon + 180) / 360) * 1000,
  y: ((90 - lat) / 180) * 500,
})

const VIEW = { x: 170, y: 70, w: 620, h: 210 }

const DOTS = (() => {
  const out: { x: number; y: number }[] = []
  for (let x = VIEW.x + 6; x < VIEW.x + VIEW.w; x += 11) {
    for (let y = VIEW.y + 6; y < VIEW.y + VIEW.h; y += 11) out.push({ x, y })
  }
  return out
})()

export default function Reach() {
  const [active, setActive] = useState('nyc')
  const hq = HUBS.find((h) => h.hq)!
  const o = project(hq.lon, hq.lat)

  return (
    <section className="reach" id="reach" aria-labelledby="reach-title">
      <div className="container reach__in">
        <div className="reach__copy" data-rv="left">
          <p className="label">Reach</p>
          <h2 id="reach-title" className="h2">
            Based in New York, working wherever our clients go.
          </h2>
          <p className="lead">
            Our associates in Miami, Texas, Costa Rica and Nepal mean the person meeting you on arrival already
            knows the ground — and we deploy personnel to high-risk regions worldwide.
          </p>

          <ul className="reach__list">
            {HUBS.map((h) => (
              <li key={h.id}>
                <button
                  className={h.id === active ? 'is-active' : ''}
                  onMouseEnter={() => setActive(h.id)}
                  onFocus={() => setActive(h.id)}
                  onClick={() => setActive(h.id)}
                >
                  <span className="reach__dot" aria-hidden="true" />
                  <strong>{h.name}</strong>
                  <span className="reach__role">{h.role}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="map" data-rv="zoom">
          <svg
            viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
            role="img"
            aria-label="Map of Storm Security locations, with routes from New York to Miami, Texas, Costa Rica and Nepal."
          >
            <g className="map__dots">
              {DOTS.map((d) => (
                <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r={1} />
              ))}
            </g>

            {HUBS.filter((h) => !h.hq).map((h) => {
              const p = project(h.lon, h.lat)
              const dist = Math.hypot(p.x - o.x, p.y - o.y)
              const cx = (o.x + p.x) / 2
              const cy = Math.min(o.y, p.y) - Math.min(90, dist * 0.35)
              return (
                <path
                  key={h.id}
                  className={`map__arc${h.id === active ? ' is-active' : ''}`}
                  d={`M${o.x},${o.y} Q${cx},${cy} ${p.x},${p.y}`}
                />
              )
            })}

            {HUBS.map((h) => {
              const p = project(h.lon, h.lat)
              return (
                <g
                  key={h.id}
                  className={`map__hub${h.id === active ? ' is-active' : ''}${h.hq ? ' is-hq' : ''}`}
                  transform={`translate(${p.x} ${p.y})`}
                  onMouseEnter={() => setActive(h.id)}
                >
                  <circle className="map__halo" r={8} />
                  <circle className="map__pin" r={h.hq ? 4.2 : 3.2} />
                  <text x={8} y={-8}>
                    {h.name}
                  </text>
                </g>
              )
            })}
          </svg>
          <p className="map__foot">
            <Icon name="plane" size={15} /> Personnel also deployed to high-risk regions worldwide
          </p>
        </div>
      </div>
    </section>
  )
}
