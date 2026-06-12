import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu as MenuIcon, X, Phone } from 'lucide-react'
import { navLinks, siteInfo } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  const handleNavClick = (e, href) => {
    if (!href?.startsWith('#')) return
    const target = document.querySelector(href)
    if (!target) return
    e.preventDefault()
    setOpen(false)
    const headerOffset = 80
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({
      top,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
    history.replaceState(null, '', href)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-royal-800/95 shadow-lg shadow-royal-900/30 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Main navigation">
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="group flex items-center gap-3" aria-label="La Libertad Restaurant — back to top">
          <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#0047AB" />
            <path d="M10 48 L26 22 L32 30 L38 18 L54 48 Z" fill="#FFFFFF" />
            <circle cx="38" cy="12" r="3.5" fill="#D4A72C" />
            <rect x="10" y="50" width="44" height="4" rx="2" fill="#D4A72C" />
          </svg>
          <span className="leading-tight">
            <span className="font-display block text-lg font-bold text-white">La Libertad</span>
            <span className="block text-[0.65rem] font-bold tracking-[0.3em] text-gold-300 uppercase">
              Restaurant
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-sm font-semibold tracking-wide text-white/90 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:text-white hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={siteInfo.phoneHref}
              className="flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-royal-900 shadow-md transition-all hover:bg-gold-400 hover:shadow-lg"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {siteInfo.phone}
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-md p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-royal-800/95 backdrop-blur-md lg:hidden"
          >
            <ul className="space-y-1 px-5 pt-2 pb-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block rounded-lg px-4 py-3 text-base font-semibold text-white/90 transition-colors hover:bg-royal-700 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href={siteInfo.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-bold text-royal-900"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {siteInfo.phone}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
