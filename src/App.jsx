import { useEffect, useState } from 'react'
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Projects from './pages/Projects.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import { logo } from './photos.js'

const links = [
  ['/', 'Αρχική'],
  ['/ypiresies', 'Υπηρεσίες'],
  ['/erga', 'Έργα'],
  ['/etaireia', 'Εταιρεία'],
]

export default function App() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setOpen(false)
  }, [pathname])

  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <Link to="/" className="brand">
            <img src={logo} alt="" width="34" height="34" />
            <span>Synapse Networks</span>
          </Link>
          <button className="burger" aria-expanded={open} aria-label="Μενού" onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
          <nav className={open ? 'open' : ''} aria-label="Κύρια πλοήγηση">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
            ))}
            <NavLink to="/epikoinonia" className="nav-cta">Επικοινωνία</NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ypiresies" element={<Services />} />
          <Route path="/erga" element={<Projects />} />
          <Route path="/etaireia" element={<About />} />
          <Route path="/epikoinonia" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <strong>Synapse Networks Ο.Ε.</strong>
            <p className="mono">INTELLIGENT CONNECTIVITY</p>
          </div>
          <div className="foot-links">
            {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
            <a href="mailto:info@synapse-networks.gr">info@synapse-networks.gr</a>
          </div>
        </div>
        <div className="wrap copy">© {new Date().getFullYear()} Synapse Networks Ο.Ε.</div>
      </footer>
    </>
  )
}
