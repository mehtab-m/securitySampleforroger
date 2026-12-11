const STEPS = [
  {
    title: 'First on site',
    body: 'Storm Security arrived before every other team — ahead of the NYPD, the Secret Service and the D.A.’s office.',
  },
  {
    title: 'Leading the briefing',
    body: 'Being there first meant we briefed each agency as it arrived, so everyone worked from a single plan.',
  },
  {
    title: 'Difficult conditions',
    body: 'A strong nor’easter, and a crowd of family and friends with many complete strangers among them.',
  },
  {
    title: 'Judgement in the moment',
    body: 'The President wished to greet everyone personally. We made that possible while staying ready to move him at any time.',
  },
]

export default function FieldReport() {
  return (
    <section className="case" id="case-study" aria-labelledby="case-title">
      <div className="container case__in">
        <div className="case__copy" data-rv="left">
          <p className="label">Case study · U.N. week, New York</p>
          <h2 id="case-title" className="h2">
            Protecting a head of state during the busiest week in New York.
          </h2>
          <p className="lead">
            During U.N. week, Storm Security had the honor of providing the security detail for the President of
            Albania — a first for the company. The detail was delivered alongside the NYPD, the U.S. Secret
            Service and the District Attorney’s office.
          </p>

          <figure className="case__quote">
            <blockquote>
              “There were still a lot of people that were complete strangers — and that gets you nervous when the
              principal wants to shake everyone’s hands.”
            </blockquote>
            <figcaption>
              <strong>Peter Storm</strong>
              <span>Founder, Storm Security 300</span>
            </figcaption>
          </figure>
        </div>

        <ol className="case__steps" data-rv="right">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="case__num">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
