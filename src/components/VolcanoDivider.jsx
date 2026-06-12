/**
 * Volcano-silhouette section divider inspired by El Salvador's skyline.
 * `fill` is the color of the section *below* the divider (the silhouette).
 */
export default function VolcanoDivider({ fill = 'var(--color-cream-50)', flip = false, className = '' }) {
  return (
    <div className={`pointer-events-none -mb-px w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={`block h-12 w-full md:h-20 ${flip ? 'rotate-180' : ''}`}
      >
        <path
          d="M0 90 L0 72 L160 38 L300 70 L430 18 L560 64 L720 8 L880 60 L1010 26 L1150 68 L1300 34 L1440 70 L1440 90 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}
