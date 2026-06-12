import { MapPin, Phone } from 'lucide-react'
import Reveal from './Reveal'
import VolcanoDivider from './VolcanoDivider'
import { siteInfo } from '../data/site'

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-royal-700 via-royal-800 to-royal-900 pb-20 md:pb-24" aria-label="Visit us">
      <VolcanoDivider fill="var(--color-royal-700)" flip className="bg-cream-50" />
      <div className="textile-pattern-light absolute inset-0" aria-hidden="true" />

      {/* Decorative volcano artwork */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 h-48 w-full opacity-20 md:h-64"
        aria-hidden="true"
      >
        <path d="M0 320 L240 140 L340 200 L520 60 L700 220 L880 90 L1080 240 L1230 150 L1440 320 Z" fill="#021f4b" />
        <path d="M380 320 L620 110 L760 230 L980 80 L1200 320 Z" fill="#D4A72C" fillOpacity="0.25" />
        <circle cx="1180" cy="70" r="34" fill="#F0D489" fillOpacity="0.5" />
      </svg>

      <Reveal className="relative mx-auto max-w-4xl px-5 pt-14 text-center">
        <p className="mb-4 text-sm font-bold tracking-[0.3em] text-gold-300 uppercase">
          La mesa está servida
        </p>
        <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
          Come Taste the <span className="text-gold-300 italic">Tradition</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
          Fresh pupusas are on the comal and the coffee is hot. We can't wait to welcome you to
          our table.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={siteInfo.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-9 py-4 text-base font-bold text-royal-900 shadow-xl transition-all hover:-translate-y-0.5 hover:bg-gold-400"
          >
            <MapPin className="h-5 w-5" aria-hidden="true" />
            Get Directions
          </a>
          <a
            href={siteInfo.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-9 py-4 text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call Now
          </a>
        </div>
      </Reveal>
    </section>
  )
}
