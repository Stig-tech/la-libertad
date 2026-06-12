import { Star, Quote } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { reviews } from '../data/site'

function Stars({ rating }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`h-4.5 w-4.5 ${
            i < rating ? 'fill-gold-500 text-gold-500' : 'fill-cream-200 text-cream-200'
          }`}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="textile-pattern bg-cream-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Testimonios"
          title="What Our Guests Say"
          subtitle="Nothing makes us prouder than guests who leave feeling like family."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 0.1}>
              <article className="relative flex h-full flex-col rounded-2xl border border-cream-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <Quote className="absolute top-5 right-5 h-8 w-8 text-royal-600/10" aria-hidden="true" />
                <Stars rating={review.rating} />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-wood-700">
                  “{review.text}”
                </p>
                <footer className="mt-5 flex items-center gap-3 border-t border-cream-200 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-600 font-bold text-white">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-royal-800">{review.name}</p>
                    <p className="text-xs text-wood-500">{review.date}</p>
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
