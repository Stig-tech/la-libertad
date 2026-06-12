import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { siteInfo } from '../data/site'

const contactCards = [
  {
    icon: MapPin,
    title: 'Location',
    lines: [siteInfo.address],
    href: siteInfo.directionsUrl,
    linkLabel: 'Get directions',
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: [siteInfo.phone],
    href: siteInfo.phoneHref,
    linkLabel: 'Call us',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: [siteInfo.email],
    href: `mailto:${siteInfo.email}`,
    linkLabel: 'Send an email',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-cream-100 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contáctanos"
          title="Find Us in Pelham"
          subtitle="Stop by for lunch, call ahead for takeout, or just come say hola."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Info column */}
          <div className="space-y-5 lg:col-span-2">
            {contactCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-cream-200 bg-white p-6 shadow-sm">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-royal-600/10">
                    <card.icon className="h-6 w-6 text-royal-600" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-royal-800">{card.title}</h3>
                    {card.lines.map((line) => (
                      <p key={line} className="mt-0.5 text-sm text-wood-700">
                        {line}
                      </p>
                    ))}
                    <a
                      href={card.href}
                      target={card.href.startsWith('http') ? '_blank' : undefined}
                      rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="mt-1.5 inline-block text-sm font-bold text-terracotta-500 hover:text-terracotta-600"
                    >
                      {card.linkLabel} →
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.25}>
              <div className="rounded-2xl bg-royal-700 p-6 text-white shadow-lg">
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-gold-300" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold">Business Hours</h3>
                </div>
                <dl className="mt-4 space-y-2.5">
                  {siteInfo.hours.map((h) => (
                    <div key={h.days} className="flex items-center justify-between gap-4 border-b border-white/15 pb-2.5 text-sm last:border-0 last:pb-0">
                      <dt className="font-semibold text-white/90">{h.days}</dt>
                      <dd className="text-gold-300">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="h-full min-h-[420px] overflow-hidden rounded-2xl border border-cream-200 shadow-lg">
              <iframe
                src={siteInfo.mapEmbedUrl}
                title="Map showing the location of La Libertad Restaurant in Pelham, Alabama"
                className="h-full min-h-[420px] w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
