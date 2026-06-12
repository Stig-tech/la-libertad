import { motion } from 'framer-motion'
import { ChevronDown, UtensilsCrossed, MapPin } from 'lucide-react'
import { images, siteInfo } from '../data/site'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${images.hero})` }}
        role="img"
        aria-label="Freshly made pupusas cooking on a traditional comal"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-royal-900/80 via-royal-900/55 to-royal-900/85" />
      <div className="textile-pattern-light absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-24 pb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-5 text-sm font-bold tracking-[0.35em] text-gold-300 uppercase"
        >
          Bienvenidos a La Libertad
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="font-display text-4xl leading-tight font-bold text-white sm:text-5xl md:text-7xl"
        >
          Authentic Salvadoran Flavor in the{' '}
          <span className="text-gold-300 italic">Heart of Pelham</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl"
        >
          {siteInfo.subTagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-base font-bold text-royal-900 shadow-xl shadow-royal-900/40 transition-all hover:-translate-y-0.5 hover:bg-gold-400"
          >
            <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            Explore Our Menu
          </a>
          <a
            href={siteInfo.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
          >
            <MapPin className="h-5 w-5" aria-hidden="true" />
            Visit Us Today
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to Our Story"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <ChevronDown className="h-8 w-8" />
      </motion.a>

      {/* Volcano silhouette into next section */}
      <div className="absolute right-0 bottom-0 left-0">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-12 w-full md:h-20" aria-hidden="true">
          <path
            d="M0 90 L0 72 L160 38 L300 70 L430 18 L560 64 L720 8 L880 60 L1010 26 L1150 68 L1300 34 L1440 70 L1440 90 Z"
            fill="var(--color-cream-50)"
          />
        </svg>
      </div>
    </section>
  )
}
