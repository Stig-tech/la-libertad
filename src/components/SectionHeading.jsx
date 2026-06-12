import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-bold tracking-[0.25em] uppercase ${
            light ? 'text-gold-300' : 'text-terracotta-500'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-bold md:text-5xl ${
          light ? 'text-white' : 'text-royal-800'
        }`}
      >
        {title}
      </h2>
      <div className="mx-auto mt-5 flex items-center justify-center gap-2" aria-hidden="true">
        <span className={`h-px w-10 ${light ? 'bg-gold-300/70' : 'bg-gold-500/70'}`} />
        <span className={`h-2 w-2 rotate-45 ${light ? 'bg-gold-300' : 'bg-gold-500'}`} />
        <span className={`h-px w-10 ${light ? 'bg-gold-300/70' : 'bg-gold-500/70'}`} />
      </div>
      {subtitle && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/85' : 'text-wood-700'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
