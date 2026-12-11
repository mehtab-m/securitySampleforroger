import { CLIENT_GROUPS, MARQUEE } from '@/lib/data'

export default function Clients() {
  return (
    <section className="clients" id="clients" aria-labelledby="clients-title">
      <div className="clients__strip">
        <div className="container clients__strip-in">
          <p className="label">Trusted by</p>
          <div className="marquee" aria-hidden="true">
            <div className="marquee__track">
              {[...MARQUEE, ...MARQUEE].map((n, i) => (
                <span key={n + i}>{n}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container clients__body">
        <div className="clients__intro" data-rv="up">
          <p className="label">Selected clients</p>
          <h2 id="clients-title" className="h2">
            Thirty years of trust, from world stages to private residences.
          </h2>
          <p className="lead">
            Current and former clients, served by Peter Storm as an executive protection specialist or through
            Storm Security 300 LLC.
          </p>
        </div>

        <div className="clients__grid">
          {CLIENT_GROUPS.map((g, i) => (
            <div className="clients__group" key={g.label} data-rv="up" style={{ transitionDelay: `${i * 70}ms` }}>
              <h3>{g.label}</h3>
              <ul>
                {g.names.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
