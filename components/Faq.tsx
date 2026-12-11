import Icon from './Icon'
import { FAQ } from '@/lib/data'

export default function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__in">
        <div data-rv="left">
          <p className="label">Questions</p>
          <h2 id="faq-title" className="h2">
            What clients ask before the first conversation.
          </h2>
          <p className="lead">
            If your question is not here, include it in your request and we will answer it directly.
          </p>
        </div>

        <div className="faq__list" data-rv="right">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <span>{f.q}</span>
                <span className="faq__icon" aria-hidden="true">
                  <Icon name="plus" size={16} />
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
