import { useState, useRef } from 'react'
import data from './footer-data.json'

const IconLink = ({ item }) => (
  <a
    href={item.href}
    target={item.target}
    rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
    aria-label={item.label}
  >
    <img src={item.src} alt={item.label} />
  </a>
)

export default function App({ onBackToTop }) {
  const [privacy, setPrivacy] = useState(false)
  const [optOut, setOptOut] = useState(false)
  const privacyButton = useRef()
  const close = () => {
    setPrivacy(false)
    privacyButton.current?.focus()
  }

  return (
    <footer id="footer-navigation">
      <nav aria-label="Footer">
        <div className="navigation-row">
          <div className="logo-column">
            <a href={data.icons[0].href} target={data.icons[0].target} rel="noopener noreferrer" aria-label="Priyantha Gems">
              <img src={data.icons[0].src} alt="Priyantha Gems" />
            </a>
            <p className="brand-summary">
              Sri Lanka’s premier exporter of fine, natural Ceylon gemstones since 1970.
            </p>
            <a className="footer-cta" href="mailto:info@priyanthagems.com">
              Enquire Now
            </a>
            <div className="socials">
              {data.icons.slice(1, 6).map((item) => (
                <IconLink key={item.label} item={item} />
              ))}
            </div>
          </div>

          <div className="columns-grid">
            {data.cols.map((col) => (
              <div className="column" key={col.title}>
                <h2>{col.title}</h2>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.target}
                        rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© {new Date().getFullYear()} Priyantha Gems. All rights reserved.</p>
          <div className="footer-bottom-actions">
            <button ref={privacyButton} className="privacy-trigger" onClick={() => setPrivacy(!privacy)}>
              Your Privacy Choices
            </button>
            {onBackToTop && (
              <button className="back-to-top" onClick={onBackToTop}>
                Back to top ↑
              </button>
            )}
          </div>
        </div>
      </nav>

      {privacy && (
        <aside className="privacy-panel" aria-label="Do Not Sell or Share My Personal Information">
          <div className="privacy-heading">
            <img src="/Priyantha%20Gems%20Gold%20Emblem.png" alt="Priyantha Gems" />
            <strong>Do Not Sell or Share My Personal Information</strong>
            <button aria-label="Close privacy choices" onClick={close}>
              ×
            </button>
          </div>
          <p>
            Priyantha Gems does not disclose your personal information to third parties for monetary
            compensation. Under applicable privacy laws, some analytics or marketing activities may
            be considered a &quot;share&quot; or &quot;sale&quot; even if no money is received.
          </p>
          <p>
            We may share categories of information such as identifiers and internet activity with
            trusted partners for business purposes, without receiving monetary compensation.
          </p>
          <p>
            By opting out below, we will not disclose your personal information to third parties for
            cross-context targeted advertising.
          </p>
          <label className="choice">
            <button
              role="switch"
              aria-checked={optOut}
              aria-label="Opt out"
              className={'switch ' + (optOut ? 'selected' : '')}
              onClick={() => setOptOut(!optOut)}
            >
              <span />
            </button>
            Switch the toggle to opt out.
          </label>
        </aside>
      )}
    </footer>
  )
}
