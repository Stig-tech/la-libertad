import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import VolcanoDivider from './VolcanoDivider'
import { menuItems } from '../data/site'

export default function Menu() {
  return (
    <section id="menu" className="relative bg-royal-800 pb-20 md:pb-28">
      <VolcanoDivider fill="var(--color-royal-800)" flip className="bg-cream-50" />
      <div className="textile-pattern-light absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <SectionHeading
          light
          eyebrow="El Menú"
          title="Featured Menu"
          subtitle="Handcrafted Salvadoran favorites, made fresh to order every single day."
        />

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-royal-900/30 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 rounded-full bg-terracotta-500 px-3 py-1 text-xs font-bold text-white shadow-md">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg leading-snug font-bold text-royal-800">
                    {item.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-gold-500/15 px-3 py-1 text-sm font-extrabold text-gold-600">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-wood-700">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-12 text-center text-white/80">
          Ask about our daily specials, weekend menudo, and fresh fruit licuados.
        </p>
      </div>
    </section>
  )
}
