import Logo from './Logo'
import Icon from './Icon'
import { NAV, LEGAL } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cta">
          <h2>
            Protection planned with care, <em>delivered with discretion.</em>
          </h2>
          <a className="btn btn--brass btn--lg" href="#request">
            Request a consultation <Icon name="arrow" size={18} />
          </a>
        </div>

        <div className="footer__grid">
          <div>
            <Logo light />
            <p className="footer__tag">Consistency, honesty and relationships.</p>
          </div>
          <div>
            <p className="footer__label">Company</p>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer__label">Locations</p>
            <ul>
              <li>New York, NY — Headquarters</li>
              <li>Miami · Texas</li>
              <li>Costa Rica · Nepal</li>
            </ul>
          </div>
          <div>
            <p className="footer__label">Services</p>
            <ul>
              <li>Executive protection</li>
              <li>Tour &amp; event security</li>
              <li>Residential &amp; property</li>
              <li>High-risk deployments</li>
            </ul>
          </div>
        </div>

        <div className="footer__base">
          <span>
            © {new Date().getFullYear()} {LEGAL}. All rights reserved.
          </span>
          <span>English · Español</span>
        </div>
      </div>
    </footer>
  )
}
