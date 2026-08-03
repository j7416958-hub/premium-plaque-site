import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Mail, Clock } from 'lucide-react'
import logo from '@/assets/logo.png'

const NAV = [
  { name: 'Home', path: '/' },
  { name: 'Why It Works', path: '/why-it-works' },
  { name: 'Setup Guide', path: '/setup-guide' },
  { name: 'Contact', path: '/contact' },
]

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white/80 backdrop-blur-sm'} border-b border-[#0f1f4b]/[0.07]`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-black text-lg text-[#0f1f4b]">
            <img src={logo} alt="PremiumPlaque logo" className="h-9 w-9 object-contain" />
            Premium<span className="text-[#e8930e]">Plaque</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV.map(l => (
              <Link key={l.path} to={l.path}
                className={`text-sm font-semibold transition-colors ${pathname === l.path ? 'text-[#0f1f4b] border-b-2 border-[#f5a623] pb-0.5' : 'text-[#0f1f4b]/60 hover:text-[#0f1f4b]'}`}>
                {l.name}
              </Link>
            ))}
          </nav>

          <Link to="/contact"
            className="hidden md:inline-flex btn-gold items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#0f1f4b]">
            Get a Plaque
          </Link>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-[#0f1f4b]" aria-label="Toggle menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-[#0f1f4b]/[0.07] bg-white px-6 py-5 flex flex-col gap-4">
            {NAV.map(l => (
              <Link key={l.path} to={l.path} onClick={() => setOpen(false)}
                className={`text-sm font-semibold ${pathname === l.path ? 'text-[#0f1f4b]' : 'text-[#0f1f4b]/60'}`}>
                {l.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)}
              className="btn-gold text-center px-5 py-3 rounded-full text-sm font-bold text-[#0f1f4b]">
              Get a Plaque
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="navy-gradient text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 font-black text-lg mb-3">
              <img src={logo} alt="logo" className="h-8 w-8 object-contain" />
              Premium<span className="text-[#f5a623]">Plaque</span>
            </div>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              NFC-enabled Google review plaques that turn happy customers into 5-star reviews — with a single tap.
            </p>
          </div>
          <div>
            <h4 className="text-white/40 text-xs font-bold tracking-widest uppercase mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {NAV.map(l => (
                <li key={l.path}>
                  <Link to={l.path} className="text-white/60 hover:text-white text-sm transition-colors">{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white/40 text-xs font-bold tracking-widest uppercase mb-4">Get in Touch</h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:j7416958@gmail.com" className="hover:text-white transition-colors">j7416958@gmail.com</a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Request a Quote</Link>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 flex-shrink-0" />Mon–Fri · 9am–6pm
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-white/35 text-xs">© {new Date().getFullYear()} Premium Plaque. All rights reserved.</p>
            <p className="text-[#f5a623] text-xs font-bold tracking-wider">Tap. Review. Grow.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
