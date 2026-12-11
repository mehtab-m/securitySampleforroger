import Icon from './Icon'
import { ENGAGEMENTS, SERVICES } from '@/lib/data'

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div data-rv="up">
            <p className="label">Services</p>
            <h2 id="services-title" className="h2">
              Whatever your security needs are, we are here to meet them.
            </h2>
          </div>
          <p className="lead" data-rv="up">
            Every assignment is planned around the client — their schedule, their public profile and the places
            they need to be. The same standards apply whether we are protecting one person or managing a festival.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <article className="svc" key={s.id} data-rv="up" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <span className="svc__icon">
                <Icon name={s.icon} size={22} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.line}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={15} /> {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="engagements" data-rv="up">
          <p className="label">Current engagements</p>
          <ul>
            {ENGAGEMENTS.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <span>{e.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
