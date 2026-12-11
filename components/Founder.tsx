import Icon from './Icon'
import { QUOTES } from '@/lib/data'

const TRAITS = [
  'Executive protection specialist',
  'Martial arts instructor',
  'Fluent in English & Spanish',
  'Owner, Storm Security 300 LLC',
]

export default function Founder() {
  return (
    <section className="founder" id="founder" aria-labelledby="founder-title">
      <div className="container founder__in">
        <div className="founder__card" data-rv="left">
          <div className="founder__portrait" aria-hidden="true">
            <span>PS</span>
          </div>
          <div className="founder__id">
            <h3>Peter Storm</h3>
            <p>Founder &amp; Owner</p>
          </div>
          <ul>
            {TRAITS.map((t) => (
              <li key={t}>
                <Icon name="check" size={15} /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="founder__copy" data-rv="right">
          <p className="label">About the founder</p>
          <h2 id="founder-title" className="h2">
            Well mannered, full of common sense, and thirty years in the field.
          </h2>
          <p className="lead">
            Peter Storm has protected pop stars on world stages, lived and worked on Palm Beach Island, and managed
            physical security for some of the largest festivals in the United States. He built Storm Security 300
            on the belief that clear communication and trust matter as much as the plan itself.
          </p>
          <p className="founder__body">
            Every new assignment begins the same way: understand what the client truly needs, plan for it
            properly, and send people who will represent them well. We believe in consistency, honesty and
            relationships — it is who you know, not only what you know.
          </p>

          <div className="quotes">
            {QUOTES.map((q, i) => (
              <figure className="quote" key={q} data-rv="up" style={{ transitionDelay: `${i * 90}ms` }}>
                <Icon name="quote" size={22} />
                <blockquote>{q}</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
