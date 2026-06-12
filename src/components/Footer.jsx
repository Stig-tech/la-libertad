import { MapPin, Phone, Mail } from 'lucide-react'
import { navLinks, siteInfo } from '../data/site'

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.75 8.44-4.92 8.44-9.94Z" />
    </svg>
  )
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  )
}

function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  )
}

const socials = [
  { icon: FacebookIcon, label: 'Facebook', href: siteInfo.social.facebook },
  { icon: InstagramIcon, label: 'Instagram', href: siteInfo.social.instagram },
  { icon: XIcon, label: 'X (Twitter)', href: siteInfo.social.twitter },
]

export default function Footer() {
  return (
    <footer className="relative bg-royal-900 text-white">
      {/* Volcano rim */}
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-8 w-full bg-cream-100 md:h-12" aria-hidden="true">
        <path
          d="M0 60 L0 48 L200 22 L380 46 L560 12 L740 44 L920 18 L1100 46 L1280 26 L1440 48 L1440 60 Z"
          fill="var(--color-royal-900)"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
                <rect width="64" height="64" rx="14" fill="#1a5fc4" />
                <path d="M10 48 L26 22 L32 30 L38 18 L54 48 Z" fill="#FFFFFF" />
                <circle cx="38" cy="12" r="3.5" fill="#D4A72C" />
                <rect x="10" y="50" width="44" height="4" rx="2" fill="#D4A72C" />
              </svg>
              <div>
                <p className="font-display text-lg font-bold">La Libertad</p>
                <p className="text-[0.65rem] font-bold tracking-[0.3em] text-gold-300 uppercase">Restaurant</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Authentic Salvadoran cooking made with family recipes, fresh ingredients, and a
              whole lot of cariño — right here in Pelham, Alabama.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit us on ${s.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all hover:-translate-y-0.5 hover:bg-gold-500 hover:text-royal-900"
                >
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="text-sm font-bold tracking-[0.2em] text-gold-300 uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/75 transition-colors hover:text-gold-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold tracking-[0.2em] text-gold-300 uppercase">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                {siteInfo.address}
              </li>
              <li>
                <a href={siteInfo.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-gold-300">
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  {siteInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteInfo.email}`} className="flex items-center gap-2.5 transition-colors hover:text-gold-300">
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  {siteInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-bold tracking-[0.2em] text-gold-300 uppercase">Hours</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {siteInfo.hours.map((h) => (
                <li key={h.days}>
                  <span className="block font-semibold text-white/90">{h.days}</span>
                  {h.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 text-xs text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} La Libertad Restaurant. All rights reserved.</p>
          <p>Hecho con orgullo salvadoreño en Pelham, Alabama</p>
        </div>
      </div>
    </footer>
  )
}
