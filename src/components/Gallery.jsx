import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import VolcanoDivider from './VolcanoDivider'
import { galleryImages } from '../data/site'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  const close = useCallback(() => setActiveIndex(null), [])
  const prev = useCallback(
    () => setActiveIndex((i) => (i + galleryImages.length - 1) % galleryImages.length),
    [],
  )
  const next = useCallback(() => setActiveIndex((i) => (i + 1) % galleryImages.length), [])

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeIndex, close, prev, next])

  return (
    <section id="gallery" className="relative bg-cream-100 pb-20 md:pb-28">
      <VolcanoDivider fill="var(--color-cream-100)" flip className="bg-royal-900" />

      <div className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <SectionHeading
          eyebrow="La Galería"
          title="A Taste of Our World"
          subtitle="From our kitchen to the volcanic landscapes that inspire it — a glimpse into life at La Libertad."
        />

        {/* Masonry layout via CSS columns */}
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {galleryImages.map((img, i) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setActiveIndex(i)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-xl shadow-md transition-shadow hover:shadow-xl focus-visible:ring-4 focus-visible:ring-royal-600 focus-visible:outline-none"
              aria-label={`Open image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full transition-transform duration-500 group-hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-royal-900/95 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={galleryImages[activeIndex].alt}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25 md:left-8"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            <motion.figure
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[activeIndex].src}
                alt={galleryImages[activeIndex].alt}
                className="max-h-[78vh] w-auto rounded-lg object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-sm text-white/85">
                {galleryImages[activeIndex].alt} · {activeIndex + 1} / {galleryImages.length}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/25 md:right-8"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
