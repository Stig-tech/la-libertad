import { Mountain, Coffee, Users, Flame } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import VolcanoDivider from './VolcanoDivider'
import { cultureHighlights, images } from '../data/site'

const iconMap = {
  volcano: Mountain,
  coffee: Coffee,
  family: Users,
  cooking: Flame,
}

export default function Culture() {
  return (
    <section id="culture" className="relative pb-20 md:pb-28" aria-label="Experience El Salvador">
      <VolcanoDivider fill="var(--color-royal-900)" flip className="bg-royal-800" />

      {/* Landscape background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${images.culture})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-royal-900/85" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <SectionHeading
          light
          eyebrow="La Cultura"
          title="Experience El Salvador"
          subtitle="Salvadoran cuisine is corn, fire, and family — humble ingredients raised by volcanic soil and perfected over centuries. Every dish we serve carries that story."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cultureHighlights.map((h, i) => {
            const Icon = iconMap[h.icon]
            return (
              <Reveal key={h.title} delay={i * 0.12}>
                <div className="group h-full rounded-2xl border border-white/15 bg-white/10 p-7 text-center backdrop-blur-sm transition-all duration-300 hover:border-gold-400/50 hover:bg-white/15">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/20 ring-1 ring-gold-400/40 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-8 w-8 text-gold-300" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold text-white">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">{h.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
