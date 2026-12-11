import Icon from './Icon'

export default function Recruit() {
  return (
    <section className="recruit" aria-labelledby="recruit-title">
      <div className="container">
        <div className="recruit__band" data-rv="up">
          <div>
            <p className="label">Careers</p>
            <h2 id="recruit-title" className="h2">
              Character first. Everything else, we can teach.
            </h2>
            <p>
              We look for people who are honest, consistent and good with people, then train the rest. If that
              describes you, we would like to hear from you for future tours, events and assignments.
            </p>
          </div>
          <a className="btn btn--line btn--lg" href="#request">
            Get in touch <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
