import Icon from './Icon'
import { HERO_IMAGE, HERO_STATS } from '@/lib/data'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__in">
        <div className="hero__copy">
          <p className="label hero__fade" style={{ '--d': '60ms' } as React.CSSProperties}>
            Executive protection &amp; security management
          </p>

          <h1 className="hero__title hero__fade" style={{ '--d': '160ms' } as React.CSSProperties}>
            Discreet protection, <em>planned before you arrive.</em>
          </h1>

          <p className="lead hero__fade" style={{ '--d': '300ms' } as React.CSSProperties}>
            Storm Security 300 provides executive protection, tour and event security for artists, executives,
            dignitaries and private families. Led by Peter Storm, with thirty years in the field and associates
            across the Americas and Asia.
          </p>

          <div className="hero__actions hero__fade" style={{ '--d': '420ms' } as React.CSSProperties}>
            <a className="btn btn--navy btn--lg" href="#request">
              Request a consultation <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn--line btn--lg" href="#services">
              Our services
            </a>
          </div>

          <dl className="hero__stats hero__fade" style={{ '--d': '540ms' } as React.CSSProperties}>
            {HERO_STATS.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__media hero__fade" style={{ '--d': '240ms' } as React.CSSProperties}>
          <figure className="hero__frame">
            {/* Above the fold, so loaded eagerly — it is the page's largest paint. */}
            <img
              src={HERO_IMAGE}
              alt="Glass office towers in New York, seen from street level"
              width={1400}
              height={1750}
              loading="eager"
              fetchPriority="high"
            />
          </figure>

          <aside className="hero__card">
            <p className="label">Recent assignment</p>
            <h2>Head-of-state detail, U.N. week</h2>
            <p>Security detail for the President of Albania in New York, working alongside:</p>
            <ul>
              <li>NYPD</li>
              <li>U.S. Secret Service</li>
              <li>District Attorney’s office</li>
            </ul>
            <a href="#case-study">
              Read the case study <Icon name="arrow" size={16} />
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
