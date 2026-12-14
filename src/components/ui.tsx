import type { ReactNode } from 'react'

// ---------- Icônes (SVG, décoratives) ----------
type IconProps = { className?: string }

export const ArrowUpRight = ({ className = 'size-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const Download = ({ className = 'size-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
  </svg>
)

export const Sparkle = ({ className = 'size-5' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2c.4 4.6 2.4 7.6 10 10-7.6 2.4-9.6 5.4-10 10-.4-4.6-2.4-7.6-10-10 7.6-2.4 9.6-5.4 10-10Z" />
  </svg>
)

export const Sun = ({ className = 'size-5' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)

export const Moon = ({ className = 'size-5' }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
)

// ---------- Éléments de texte ----------

// Petite étiquette au-dessus d'un titre de section
export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted">
    <span className="flex" aria-hidden="true">
      <span className="size-2.5 rounded-full bg-ink" />
      <span className="-ml-1 size-2.5 rounded-full bg-accent" />
    </span>
    {children}
  </p>
)

// Mot mis en avant : fond vert citron, texte sombre (lisible dans les deux thèmes)
export const Highlight = ({ children }: { children: ReactNode }) => (
  <mark className="box-decoration-clone rounded-lg bg-accent px-2 text-on-accent">{children}</mark>
)

// Titre de section en deux parties : [texte normal, texte mis en avant]
export const SplitTitle = ({ id, parts }: { id: string; parts: [string, string] }) => (
  <h2 id={id} className="text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl">
    {parts[0]}
    <Highlight>{parts[1]}</Highlight>
  </h2>
)

// Bouton-lien principal (vert citron)
export const PrimaryLink = ({ href, children, download }: { href: string; children: ReactNode; download?: boolean }) => (
  <a
    href={href}
    download={download}
    className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent py-1.5 pr-1.5 pl-6 font-semibold text-on-accent transition-transform duration-200 hover:-translate-y-0.5"
  >
    {children}
    <span className="grid size-9 place-items-center rounded-full bg-on-accent text-accent transition-transform duration-200 group-hover:rotate-45">
      <ArrowUpRight />
    </span>
  </a>
)

// Bouton-lien secondaire (contour)
export const SecondaryLink = ({
  href,
  children,
  download,
  className = 'border-line text-ink hover:border-ink',
}: {
  href: string
  children: ReactNode
  download?: boolean
  className?: string
}) => (
  <a
    href={href}
    download={download}
    className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-6 font-semibold transition-colors duration-200 ${className}`}
  >
    {children}
  </a>
)
