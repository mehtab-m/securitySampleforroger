'use client'

import { useEffect, useState } from 'react'
import Logo from './Logo'
import Icon from './Icon'
import { NAV } from '@/lib/data'

export default function Nav() {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav${stuck ? ' is-stuck' : ''}${open ? ' is-open' : ''}`}>
      <div className="topbar">
        <div className="container topbar__in">
          <span>
            <Icon name="pin" size={14} /> New York · Miami · Texas · Costa Rica · Nepal
          </span>
          <span className="topbar__right">
            <Icon name="chat" size={14} /> English · Español
          </span>
        </div>
      </div>

      <div className="nav__bar">
        <div className="container nav__in">
          <a href="#top" className="nav__brand" aria-label="Storm Security 300 — home" onClick={close}>
            <Logo />
          </a>

          <nav className="nav__links" aria-label="Primary">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} onClick={close}>
                {l.label}
              </a>
            ))}
            <a className="nav__mobile-cta" href="#request" onClick={close}>
              Request a consultation
            </a>
          </nav>

          <a className="btn btn--navy nav__cta" href="#request" onClick={close}>
            Request a consultation
          </a>

          <button
            className="nav__burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
