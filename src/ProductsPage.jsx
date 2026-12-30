import { useEffect, useState } from 'react'
<<<<<<< HEAD
import { Gem, X, Home, User, Menu, ShoppingCart } from 'lucide-react'
=======
import { Gem, X, Home, User, Menu, ShoppingCart, ShoppingBag, Check } from 'lucide-react'
>>>>>>> abc0f7b (products fix v2)
import { TubelightNavBar } from './components/ui/tubelight-navbar.jsx'
import { SITE as S } from './siteData.js'
import { PRODUCTS } from './productsData.js'
import './ProductsPage.css'

// same scaling rule as the home page, so the navbar matches
const measure = () => {
  const m = innerWidth < 820 || innerWidth < innerHeight * 0.9
  return { m, s: Math.min(innerWidth / (m ? 390 : 1440), innerHeight / (m ? 844 : 900)) }
}
const load = () => { try { return JSON.parse(localStorage.getItem('cart')) || [] } catch { return [] } }
const tilt = (e) => {
  if (e.pointerType === 'touch') return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 14}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 14}deg) translateY(-8px)`
}

const TITLES = {
  Gemstones: 'Precious Gemstones', Rings: 'Rings Collection', Necklaces: 'Elegant Necklaces',
  Earrings: 'Fine Earrings', Bracelets: 'Signature Bracelets', Pendants: 'Timeless Pendants',
}

export default function ProductsPage() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled((window.scrollY || document.body.scrollTop) > 10)
    addEventListener('scroll', on, true)
    on()
    return () => removeEventListener('scroll', on, true)
  }, [])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [screen, setScreen] = useState(measure)
  const [cart, setCart] = useState(load)
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const num = (p) => Number(p.price.replace(/[^0-9.]/g, '')) || 0
  const shown = PRODUCTS.filter((p) => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(query.trim().toLowerCase()))
  if (sort !== 'featured') shown.sort((a, b) => (!num(a) - !num(b)) || (sort === 'low' ? num(a) - num(b) : num(b) - num(a)))
  useEffect(() => {
    const on = () => setScreen(measure())
    addEventListener('resize', on)
    return () => removeEventListener('resize', on)
  }, [])
  useEffect(() => { try { localStorage.setItem('cart', JSON.stringify(cart)) } catch {} }, [cart])
  const items = PRODUCTS.filter((p) => cart.includes(p.id))
  const order = `mailto:${S.email}?subject=Product%20enquiry&body=${encodeURIComponent(items.map((p) => p.name).join('\n'))}`

  return <main className={'products-page' + (screen.m ? ' mob' : '')} style={{ '--s': screen.s }}>
    <div className={'shop-navbg' + (scrolled ? ' show' : '')} />
    <nav data-r="nav" className="nav-light products-site-nav">
      <div className="nav-left in">
        <TubelightNavBar
          activeItem="Products"
          theme="light"
          items={[
            { name: 'Home', url: '/' , icon: Home },
            { name: 'About Us', url: 'https://www.priyanthagems.com/about-us.html', icon: User },
            { name: 'Products', url: '/products', icon: Gem },
          ]}
        />
      </div>
      <a className="nav-brand in" href="/" aria-label="Priyantha Gems home">
        <img src="/Priyantha%20Gems%20Gold%20Emblem.png" alt="Priyantha Gems" />
      </a>
      <div className="nav-group nav-right in">
        <a href="https://www.priyanthagems.com/contact-us.html">Contact Us</a>
        <a href={`mailto:${S.email}`}>Enquire</a>
      </div>
      <button type="button" className="mob-menu-btn in" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(v => !v)}>
        {mobileMenuOpen ? <X size={20}/> : <Menu size={20}/>}
      </button>
    </nav>
    {mobileMenuOpen && <div className="mob-drawer-backdrop products-mobile-backdrop" onClick={() => setMobileMenuOpen(false)}>
      <aside className="mob-drawer" aria-label="Mobile navigation" onClick={e => e.stopPropagation()}>
        <div className="mob-drawer-head"><img src="/Priyantha%20Gems%20Gold%20Emblem.png" alt="Priyantha Gems"/><button type="button" className="mob-drawer-close" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}><X size={20}/></button></div>
        <div className="mob-drawer-links">
          <a href="/"><Home size={17}/> Home</a>
          <a href="https://www.priyanthagems.com/about-us.html"><User size={17}/> About Us</a>
          <a href="/products"><Gem size={17}/> Products</a>
        </div>
        <div className="mob-drawer-actions"><a className="mob-btn-dark" href="https://www.priyanthagems.com/contact-us.html">Contact Us</a><a className="mob-btn-gold" href={`mailto:${S.email}`}>Enquire</a></div>
      </aside>
    </div>}

    <header className="shop-hero"><span aria-hidden="true">PRODUCTS</span><h1>Our Collection</h1></header>
    <div className="shop-filters">
      <div>{['All', ...new Set(PRODUCTS.map((p) => p.category))].map((c) => <button type="button" key={c} className={c === cat ? 'on' : ''} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      <input type="search" aria-label="Search products" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
      <select aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
      </select>
    </div>
    {!shown.length && <p className="shop-empty">No products match your search.</p>}
    {[...new Set(PRODUCTS.map((p) => p.category))].filter((line) => shown.some((p) => p.category === line)).map((line) => <div className="shop-line" key={line}>
      <h2>{TITLES[line] || line}</h2>
<<<<<<< HEAD
=======
      <div className="shop-arrows">{[-1, 1].map((d) => <button type="button" key={d} aria-label={(d < 0 ? 'Scroll left in ' : 'Scroll right in ') + line} onClick={(e) => { const row = e.currentTarget.closest('.shop-line').querySelector('.shop-grid'); row.scrollBy({ left: d * row.clientWidth * 0.8, behavior: 'smooth' }) }}>{d < 0 ? '‹' : '›'}</button>)}</div>
>>>>>>> abc0f7b (products fix v2)
      <div className="shop-grid">
        {shown.filter((p) => p.category === line).map((p, i) => <article className="shop-card" key={p.id} style={{ animationDelay: i * 0.1 + 's' }} onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>
          <img src={p.image} alt={p.name} />
          <div className="shop-title"><h3>{p.name}</h3><small><Gem size={13} /> Premium Jewelry</small></div>
          <div className="shop-buy">
            <span className="shop-price">{p.price || 'Price on request'}</span>
<<<<<<< HEAD
            <button type="button" disabled={cart.includes(p.id)} onClick={() => setCart([...cart, p.id])}><ShoppingCart size={15} /> {cart.includes(p.id) ? 'Added' : 'Add to Cart'}</button>
=======
            <button type="button" className="buy-icon" title={cart.includes(p.id) ? 'Added' : 'Buy'} aria-label={(cart.includes(p.id) ? 'Added: ' : 'Buy ') + p.name} disabled={cart.includes(p.id)} onClick={() => setCart([...cart, p.id])}>{cart.includes(p.id) ? <Check size={17} /> : <ShoppingBag size={17} />}</button>
>>>>>>> abc0f7b (products fix v2)
          </div>
        </article>)}
      </div>
    </div>)}
    {items.length > 0 && <div className="shop-cart"><ShoppingCart size={16} /> {items.length} in cart<a href={order}>Send enquiry</a><button type="button" aria-label="Empty cart" onClick={() => setCart([])}><X size={14} /></button></div>}
    <footer className="shop-footer">© {new Date().getFullYear()} Priyantha Gems · {S.address} · {S.email}</footer>
  </main>
}
