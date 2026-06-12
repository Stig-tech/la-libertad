import { Leaf, Heart, Users } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { images } from '../data/site'

const values = [
  {
    icon: Heart,
    title: 'Family Recipes',
    text: 'Three generations of recipes carried from La Libertad, El Salvador to Alabama.',
  },
  {
    icon: Leaf,
    title: 'Fresh Every Day',
    text: 'Masa ground daily, curtido fermented in-house, salsas made each morning.',
  },
  {
    icon: Users,
    title: 'Community Table',
    text: 'Every guest is family. Pull up a chair — there is always room at our table.',
  },
]

export default function About() {
  return (
    <section id="about" className="textile-pattern bg-cream-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Nuestra Historia"
          title="Our Story"
          subtitle="A family kitchen from the Salvadoran coast, now serving the community of Pelham."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 rotate-2 rounded-2xl bg-gold-500/30" aria-hidden="true" />
              <div className="absolute -inset-3 -rotate-2 rounded-2xl border-2 border-royal-600/30" aria-hidden="true" />
              <img
                src={images.about}
                alt="Salvadoran family hands preparing fresh corn masa for pupusas"
                className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl shadow-wood-900/20"
                loading="lazy"
              />
              <div className="absolute -right-4 -bottom-6 rounded-2xl bg-royal-700 px-6 py-4 text-center shadow-xl md:-right-8">
                <p className="font-display text-3xl font-bold text-gold-300">25+</p>
                <p className="text-xs font-bold tracking-widest text-white uppercase">Years of Tradition</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <h3 className="font-display text-2xl font-bold text-royal-800 md:text-3xl">
                From La Libertad, El Salvador — with love
              </h3>
              <p className="mt-5 leading-relaxed text-wood-700">
                Our story begins on the Pacific coast of El Salvador, in the port town of La
                Libertad, where our family gathered each evening around a wood-fired comal. The
                smell of toasting masa, the rhythm of hands patting pupusas, the laughter of
                cousins crowded around one table — that is the feeling we brought with us to
                Alabama.
              </p>
              <p className="mt-4 leading-relaxed text-wood-700">
                When we opened our doors in Pelham, we made one promise: never cut corners. Our
                masa is ground fresh every morning, our curtido ferments slowly in-house, and
                every pupusa is shaped by hand the moment you order it — just like home.
              </p>
              <p className="mt-4 leading-relaxed text-wood-700">
                Today, La Libertad Restaurant is more than a place to eat. It is a little piece of
                El Salvador in Alabama, where neighbors become friends and friends become family.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={0.15 + i * 0.1}>
                  <div className="h-full rounded-xl border border-cream-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                    <v.icon className="h-7 w-7 text-terracotta-500" aria-hidden="true" />
                    <h4 className="mt-3 font-bold text-royal-800">{v.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-wood-700">{v.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
