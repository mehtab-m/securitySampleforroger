import Icon from './Icon'
import { APPROACH } from '@/lib/data'

export default function Method() {
  return (
    <section className="approach" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <div className="approach__head" data-rv="up">
          <p className="label">Our approach</p>
          <h2 id="approach-title" className="h2">
            The same four steps, from festival stages to state arrivals.
          </h2>
        </div>

        <ol className="approach__grid">
          {APPROACH.map((p, i) => (
            <li className="step" key={p.n} data-rv="up" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="step__n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <ul>
                {p.checks.map((c) => (
                  <li key={c}>
                    <Icon name="check" size={14} /> {c}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
