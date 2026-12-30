import { useEffect, useRef, useState } from 'react'
import { Home, User, Gem, Menu, X } from 'lucide-react'
import { SITE as S } from './siteData.js'
import { TubelightNavBar } from './components/ui/tubelight-navbar.jsx'
import FooterNavigation from './sections/footer-navigation/App.jsx'
import ProductsPage from './ProductsPage.jsx'
import './sections/footer-navigation/style.css'

const img = (k, w) =>
  S[k].includes('cloudfront.net')
    ? `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(S[k])}&w=${w}&q=85`
    : S[k]

const clamp = (t) => Math.max(0, Math.min(1, t))
const sub = (u, a, b) => clamp((u - a) / (b - a))
const mix = (a, b, t) => a + (b - a) * t
const cubic = (t) => 1 - (1 - t) ** 3
const quad = (t) => 1 - (1 - t) ** 2
const expo = (t) => (t >= 1 ? 1 : t <= 0 ? 0 : 1 - 2 ** (-10 * t))
const inout = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const DUR = [1.9, 0.75, 0.5, 3.45, 0.7]

function HomePage() {
  const root = useRef()
  const api = useRef({})
  const [navTheme, setNavTheme] = useState('light')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const el = (n) => root.current.querySelector('[data-r="' + n + '"]')
    const all = (s) => [...root.current.querySelectorAll(s)]
    const css = (n, o) => Object.assign(el(n).style, o)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let pos = 0,
      busy = false,
      last = 0,
      queued = 0,
      raf,
      timer

    const place = (n, x, y, I, sx, sy) =>
      css(n, {
        width: I + 'px',
        height: I + 'px',
        left: x - (sx / 2048) * I + 'px',
        top: y - (sy / 2048) * I + 'px',
      })

    function render() {
      const vw = innerWidth,
        vh = innerHeight,
        m = vw < 820 || vw < vh * 0.9,
        W = m ? 390 : 1440,
        H = m ? 844 : 900
      const s = Math.min(vw / W, vh / H),
        ox = (vw - W * s) / 2,
        oy = (vh - H * s) / 2
      root.current.className = m ? 'mob' : ''
      for (const [k, v] of [
        ['--s', s],
        ['--ox', ox + 'px'],
        ['--oy', oy + 'px'],
      ]) {
        root.current.style.setProperty(k, v)
      }

      const [uA, uB, uC, uD, uE] = [0, 1, 2, 3, 4].map((i) => clamp(pos - i))
      const a = cubic(sub(uA, 0, 0.63)),
        b = cubic(uB),
        c = expo(uC),
        d = quad(sub(uD, 0, 0.52)),
        f = quad(uE)
      const Y = [-vh * a, vh * (1 - a) - vh * b, vh * (1 - b) - vh * d, vh * (1 - d) - vh * f, vh * (1 - f)]
      Y.forEach((y, i) =>
        css('s' + i, {
          transform: `translate3d(0,${y}px,0)`,
          visibility: Math.abs(y) >= vh ? 'hidden' : 'visible',
        })
      )

      // ring 1: hero to box
      const B = m ? [121, 377, 340] : [108, 24, 888],
        P = m ? [195, 490, 320] : [720, 505, 760],
        r = cubic(sub(uA, 0.03, 0.66))
      const w = mix(P[2], (721 / 2048) * B[2], r)
      place(
        'ring',
        mix(P[0], B[0] + (1020 / 2048) * B[2], r),
        mix(P[1], B[1] + (1059 / 2048) * B[2] + Y[1] / s, r),
        (w * 2048) / 1772,
        1013,
        800
      )
      css('ring', { display: pos < 2 ? 'block' : 'none' })
      css('glow', { opacity: 0 })
      css('refl', { opacity: 0 })
      css('lip', {
        left: B[0] + 'px',
        top: B[1] + 'px',
        width: B[2] + 'px',
        transform: `translateY(${Y[1] / s}px)`,
        opacity: pos < 2 ? sub(r, 0.8, 0.97) : 0,
      })

      // Hero parallax (scroll depth)
      el('ghost').style.setProperty('--sy', `${-110 * a}px`)
      el('ghost').style.setProperty('--sc', `${1 + 0.05 * a}`)
      el('ghost').style.setProperty('--op', `${1 - sub(uA, 0, 0.48)}`)
      el('heroLeft').style.setProperty('--sy', `${-190 * a}px`)
      el('heroLeft').style.setProperty('--op', `${1 - sub(uA, 0, 0.36)}`)
      el('heroRight').style.setProperty('--sy', `${-145 * a}px`)
      el('heroRight').style.setProperty('--op', `${1 - sub(uA, 0, 0.4)}`)

      all('.line').forEach((l, i) => {
        l.style.opacity = sub(uA, 0.57, 0.6)
        l.style.setProperty('--fill', sub(uA, 0.6 + 0.06 * i, 0.76 + 0.06 * i) * 100 + '%')
      })
      all('.gem').forEach((g, i) => {
        const t = cubic(sub(uA, 0.66 + 0.02 * i, 0.84 + 0.02 * i))
        g.style.opacity = t
        g.style.transform = `translateY(${14 * (1 - t)}px)`
      })

      // cards
      const L = m ? [16, 24, 358, 392] : [58, 40, 649, 820],
        R = m ? [16, 428, 358, 392] : [734, 40, 647, 820]
      const full = [-ox / s, -oy / s, vw / s, vh / s],
        C = R.map((v, i) => mix(v, full[i], c))
      const box = (n, q) =>
        css(n, { left: q[0] + 'px', top: q[1] + 'px', width: q[2] + 'px', height: q[3] + 'px' })
      box('c1', L)
      box('c2', C)
      css('c1', { transform: `translateX(${-(L[0] + L[2] + 40) * c}px)`, opacity: 1 - c })
      css('c2', {
        borderRadius: 24 * (1 - c) + 'px',
        borderColor: `rgba(255,255,255,${0.2 * (1 - c)})`,
      })
      place('p1', L[2] / 2, L[3] * 0.6, L[2], 516 * 2, 644 * 2)
      const cx = m ? 195 : 720,
        cy = m ? 440 : 470,
        dd = mix(R[2], m ? 430 : 1000, c)
      place('p2', mix(R[2] / 2, cx - C[0], c), mix(R[3] * 0.6, cy - C[1], c), dd, 490 * 2, 618 * 2)
      css('p2', { opacity: 1 - sub(uD, 0, 0.03) })
      all('.ct').forEach((t) => (t.style.opacity = 1 - clamp(1.6 * c)))

      // hand and ring 2
      const hh = m ? 560 : 1010,
        k = hh / 2048,
        hx = m ? -10 : -20,
        hy = m ? 360 : -40
      const e = inout(sub(uD, 0.64, 0.86)),
        sc = 0.8 + 0.2 * e,
        dx = (W / 2 - hx - 602 * k) * (1 - e),
        rise = (1 - cubic(sub(uD, 0.06, 0.5))) * (m ? 260 : 360)
      css('hand', {
        left: hx + 'px',
        top: hy + 'px',
        height: hh + 'px',
        width: 1360 * k + 'px',
        transformOrigin: `${602 * k}px ${hh}px`,
        transform: `translate(${dx}px,${rise}px) scale(${sc})`,
      })
      const t = cubic(sub(uD, 0, 0.52)),
        land = sub(uD, 0.5, 0.56)
      css('ringed', { opacity: land })
      const I0 = ((676 / 1024) * (m ? 430 : 1000) * 2048) / 1732,
        I1 = (80 * k * sc * 2048) / 700
      place(
        'ring2',
        mix(cx, hx + 602 * k + dx + 254 * k * sc, t),
        mix(cy + Y[2] / s, hy + hh + rise - 1266 * k * sc + Y[3] / s, t),
        mix(I0, I1, t),
        1016,
        997
      )
      css('ring2', { opacity: Math.min(sub(uD, 0, 0.025), 1 - land) })

      all('.copy').forEach((n, i) => {
        const q = cubic(sub(uD, 0.8 + 0.03 * i, 0.92 + 0.03 * i))
        n.style.opacity = q
        n.style.transform = `translateY(${24 * (1 - q)}px)`
      })

      const nav = pos <= 1 ? 1 - sub(uA, 0, 0.25) : pos <= 2 ? 0 : pos <= 3 ? c : 1 - sub(uD, 0, 0.2)
      css('nav', { opacity: nav, pointerEvents: nav > 0.5 ? 'auto' : 'none' })
      el('nav').className = pos < 1.5 ? 'nav-light' : 'nav-dark'
      setNavTheme(pos < 1.5 ? 'light' : 'dark')
      if (pos > 0.01) css('tilt', { transform: 'none' })
    }

    function step(dir) {
      const to = pos + dir
      if (busy) {
        queued = dir
        return
      }
      if (to < 0 || to > 5 || !Number.isInteger(to)) return
      const wait = 1100 - (performance.now() - last)
      if (wait > 0) {
        queued = dir
        clearTimeout(timer)
        timer = setTimeout(() => {
          const q = queued
          queued = 0
          step(q)
        }, wait)
        return
      }
      const from = pos,
        t0 = (last = performance.now()),
        T = still ? 0 : DUR[Math.min(from, to)] * 1000
      busy = true
      const tick = (now) => {
        const p = T ? clamp((now - t0) / T) : 1
        pos = mix(from, to, p)
        render()
        if (p < 1) raf = requestAnimationFrame(tick)
        else {
          busy = false
          const q = queued
          queued = 0
          q && step(q)
        }
      }
      raf = requestAnimationFrame(tick)
    }

    api.current = {
      step,
      open: () => pos === 2 && step(1),
      goTop: () => {
        pos = 0
        busy = false
        queued = 0
        render()
      },
    }

    let armed = true,
      prev = 0,
      quiet,
      ty = null
    const on = {
      wheel: (e) => {
        e.preventDefault()
        const n = Math.abs(e.deltaY)
        clearTimeout(quiet)
        quiet = setTimeout(() => (armed = true), 300)
        if (n > 4 && (armed || (n >= 20 && n > 1.8 * prev && performance.now() - last > 600))) {
          armed = false
          step(Math.sign(e.deltaY))
        }
        prev = n
      },
      touchstart: (e) => (ty = e.touches[0].clientY),
      touchmove: (e) => e.preventDefault(),
      touchend: (e) => {
        const n = ty - e.changedTouches[0].clientY
        if (Math.abs(n) > 40) step(Math.sign(n))
      },
      keydown: (e) => {
        const d = ['ArrowDown', 'PageDown', ' '].includes(e.key)
          ? 1
          : ['ArrowUp', 'PageUp'].includes(e.key)
            ? -1
            : 0
        if (d) {
          e.preventDefault()
          step(d)
        }
      },
      pointermove: (e) => {
        if (still || pos || e.pointerType === 'touch') return
        const nx = e.clientX / innerWidth - 0.5
        const ny = e.clientY / innerHeight - 0.5
        css('tilt', {
          transform: `perspective(900px) rotateY(${nx * 28}deg) rotateX(${-ny * 20}deg)`,
        })
        el('s0').style.setProperty('--px', `${nx * 2}px`)
        el('s0').style.setProperty('--py', `${ny * 2}px`)
      },
      resize: render,
    }
    Object.entries(on).forEach(([k, f]) => addEventListener(k, f, { passive: false }))
    render()

    if (!still) {
      el('intro').animate(
        [
          { opacity: 0, transform: 'translateY(8.5%)', filter: 'brightness(.6)' },
          { opacity: 1, transform: 'none', filter: 'none' },
        ],
        { duration: 800, delay: 400, easing: 'cubic-bezier(.33,1,.68,1)', fill: 'backwards' }
      )
      all('.in').forEach((n, i) =>
        n.animate([{ opacity: 0 }, {}], { duration: 500, delay: 60 + i * 60, fill: 'backwards' })
      )
    }

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      Object.entries(on).forEach(([k, f]) => removeEventListener(k, f))
    }
  }, [])

  const site = 'https://www.priyanthagems.com/'
  const card = (n, pn, pos, title, subt, extra = {}) => (
    <div className="card3d" data-r={n} {...extra}>
      <div className="ct">
        <h3>{title}</h3>
        <small>{subt}</small>
      </div>
      <div
        className="photo"
        data-r={pn}
        style={{ backgroundImage: `url("${img('cards', 2048)}")`, backgroundPosition: pos }}
      />
    </div>
  )

  return (
    <div ref={root}>
      <section data-r="s0" className="hero-light">
        <div className="f">
          <div
            data-r="ghost"
            className="ghost-bebas in"
            onPointerMove={(e) => {
              const letters = e.currentTarget.querySelectorAll('.ghost-letter')
              letters.forEach((el) => {
                const rect = el.getBoundingClientRect()
                const cx = rect.left + rect.width / 2
                const cy = rect.top + rect.height / 2
                const dx = e.clientX - cx
                const dy = e.clientY - cy
                const dist = Math.hypot(dx, dy)
                const maxR = Math.max(rect.width, rect.height) * 1.15
                const prox = Math.max(0, Math.min(1, 1 - dist / maxR))
                const deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90
                el.style.setProperty('--lp', prox.toFixed(3))
                el.style.setProperty('--la', `${deg < 0 ? deg + 360 : deg}deg`)
              })
            }}
            onPointerLeave={(e) => {
              e.currentTarget
                .querySelectorAll('.ghost-letter')
                .forEach((el) => el.style.setProperty('--lp', '0'))
            }}
          >
            {S.ghost.split('').map((ch, idx) => (
              <span key={idx} className="ghost-letter" data-char={ch}>
                {ch}
              </span>
            ))}
          </div>
          <div className="hero-panel">
            <div data-r="heroLeft" className="hero-left in">
              <p>
                <strong>{S.title}</strong> — {S.body}
              </p>
              <a className="about-link" href={S.button_url}>
                ABOUT US <span aria-hidden="true">↗ ↗</span>
              </a>
            </div>
            <div data-r="heroRight" className="hero-right in">
              <div className="thumb-card">
                <img src={img('oval', 800)} alt={S.card1} />
              </div>
              <div className="thumb-label">{S.card1} RING</div>
              <button className="plus-btn" aria-label="Next" onClick={() => api.current.step(1)}>
                +
              </button>
            </div>
          </div>
        </div>
      </section>

      <section data-r="s1" className="light">
        <div className="f">
          <ul>
            {S.gems.split('\n').map((g) => (
              <li className="gem" key={g}>
                {g}
              </li>
            ))}
          </ul>
          <img className="ringbox" src={img('box', 1200)} alt="Sapphire ring in a velvet box" />
          <h1>
            {S.headline.split('\n').map((l, i) => (
              <span key={i} className={'line' + (i === 1 ? ' blue' : '')}>
                {l}
              </span>
            ))}
          </h1>
        </div>
      </section>

      <section data-r="s2" className="dark">
        <div className="f">
          {card('c1', 'p1', '0 0', S.card1, S.card1sub)}
          {card('c2', 'p2', '100% 0', S.card2, S.card2sub, {
            role: 'button',
            tabIndex: 0,
            onClick: () => api.current.open(),
            onKeyDown: (e) => e.key === 'Enter' && api.current.open(),
          })}
        </div>
      </section>

      <section data-r="s3" className="light">
        <div className="f">
          <div data-r="hand" className="hand">
            <img src={img('handBare', 1360)} alt="" />
            <img data-r="ringed" src={img('hand', 1360)} alt="Hand wearing a sapphire ring" />
          </div>
          <div className="text">
            <h2 className="copy">{S.title}</h2>
            <p className="copy">{S.body}</p>
            <a className="copy pill gold" href={S.button_url}>
              {S.button}
            </a>
            <address className="copy">
              {S.address}
              <br />
              {S.phone}
              <br />
              <a href={'mailto:' + S.email}>{S.email}</a>
            </address>
          </div>
        </div>
      </section>

      <section data-r="s4" className="dark">
        <div className="footer-navigation-root">
          <FooterNavigation onBackToTop={() => api.current.goTop?.()} />
        </div>
      </section>

      <div className="top">
        <div className="f">
          <div data-r="ring" className="abs">
            <div data-r="intro" className="full">
              <div data-r="tilt" className="full">
                <div data-r="glow" className="glow" />
                <img data-r="refl" className="refl" src={img('ring', 1600)} alt="" />
                <img className="full" src={img('ring', 1600)} alt="" />
              </div>
            </div>
          </div>
          <img data-r="lip" className="abs lip" src={img('box', 1200)} alt="" />
          <img data-r="ring2" className="abs" src={img('oval', 1600)} alt="" />
        </div>
      </div>

      <nav data-r="nav" className="nav-light">
        <div className="nav-left in">
          <TubelightNavBar
            theme={navTheme}
            items={[
              { name: 'Home', url: site + 'index.html', icon: Home, onClick: () => api.current.goTop?.() },
              { name: 'About Us', url: site + 'about-us.html', icon: User },
              { name: 'Products', url: '/products', icon: Gem },
            ]}
          />
        </div>
        <a className="nav-brand in" href={site + 'index.html'}>
          <img src="/Priyantha%20Gems%20Gold%20Emblem.png" alt={S.title} />
        </a>
        <div className="nav-group nav-right in">
          <a href={site + 'contact-us.html'}>Contact Us</a>
          <a href={'mailto:' + S.email}>Enquire</a>
        </div>
        <button
          type="button"
          className="mob-menu-btn in"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="mob-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <aside className="mob-drawer" aria-label="Mobile navigation" onClick={(e) => e.stopPropagation()}>
            <div className="mob-drawer-head">
              <img src="/Priyantha%20Gems%20Gold%20Emblem.png" alt={S.title} />
              <button type="button" className="mob-drawer-close" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="mob-drawer-links">
              <a
                href={site + 'index.html'}
                onClick={(e) => {
                  e.preventDefault()
                  setMobileMenuOpen(false)
                  api.current.goTop?.()
                }}
              >
                <Home size={17} /> Home
              </a>
              <a href={site + 'about-us.html'} onClick={() => setMobileMenuOpen(false)}>
                <User size={17} /> About Us
              </a>
              <a href="/products" onClick={() => setMobileMenuOpen(false)}>
                <Gem size={17} /> Products
              </a>
            </div>
            <div className="mob-drawer-actions">
              <a className="mob-btn-dark" href={site + 'contact-us.html'} onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </a>
              <a className="mob-btn-gold" href={'mailto:' + S.email} onClick={() => setMobileMenuOpen(false)}>
                Enquire
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  return path === '/products' || path === '/products.html' ? <ProductsPage /> : <HomePage />
}
