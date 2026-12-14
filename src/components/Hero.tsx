import { hero, marquee, profile, stats, ui } from '../content'
import { useLang } from '../lang'
import { Download, PrimaryLink, SecondaryLink, Sparkle } from './ui'

// Positions des pastilles autour de la photo (desktop)
const tagPositions = [
  'top-6 -left-6 -rotate-6',
  'top-24 -right-5 rotate-6',
  'bottom-28 -left-8 rotate-3',
  'bottom-12 -right-6 -rotate-3',
  'bottom-2 left-10 -rotate-2',
]

const Portrait = () => {
  const { t } = useLang()
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-accent">
        {profile.photo ? (
          <img
            src={profile.photo}
            alt={`${profile.name}, ${t(profile.role)}`}
            width={480}
            height={600}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full place-items-center font-display text-7xl font-bold text-on-accent" aria-hidden="true">
            {profile.initials}
          </div>
        )}
      </div>
      {/* Pastilles décoratives : la liste réelle des compétences est plus bas */}
      <ul aria-hidden="true" className="hidden sm:block">
        {hero.tags.map((tag, index) => (
          <li
            key={tag}
            className={`absolute rounded-full px-4 py-2 text-sm font-semibold shadow-lg ${tagPositions[index % tagPositions.length]} ${
              index % 2 === 0 ? 'bg-on-invert text-invert' : 'bg-accent text-on-accent'
            }`}
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  )
}

const Marquee = () => {
  // Le contenu est doublé pour un défilement continu
  const items = [...marquee, ...marquee]
  return (
    <div className="overflow-hidden bg-accent py-5 text-on-accent" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-8">
        {items.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center gap-8 font-display text-2xl font-semibold whitespace-nowrap sm:text-3xl">
            {word}
            <Sparkle className="size-5" />
          </span>
        ))}
      </div>
    </div>
  )
}

export const Hero = () => {
  const { lang, t } = useLang()
  const [before, highlight, after] = hero.headline[lang]

  return (
    <>
      <section id="top" aria-labelledby="hero-title" className="px-3 pt-6 sm:px-6 sm:pt-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-invert px-6 py-12 text-on-invert sm:px-12 sm:py-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-on-invert-muted/40 px-4 py-1.5 text-sm font-medium">
                <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {t(hero.availability)}
              </p>
              <p className="mb-4 font-semibold text-on-invert-muted">
                {profile.name} · {t(profile.role)}
              </p>
              <h1 id="hero-title" className="mb-6 text-4xl leading-[1.08] font-bold tracking-tight sm:text-6xl">
                {before}
                <mark className="box-decoration-clone rounded-xl bg-accent px-2 text-on-accent">{highlight}</mark>
                {after}
              </h1>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-on-invert-muted">{t(hero.intro)}</p>
              <div className="flex flex-wrap gap-3">
                <PrimaryLink href="#work">{t(ui.viewWork)}</PrimaryLink>
                <SecondaryLink href={profile.cv} download className="border-on-invert-muted/50 text-on-invert hover:border-on-invert">
                  <Download />
                  {t(ui.downloadCv)}
                </SecondaryLink>
              </div>
            </div>
            <Portrait />
          </div>
        </div>

        <dl className="mx-auto mt-4 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label.de} className="bg-bg px-6 py-6 text-center">
              <dt className="sr-only">{t(stat.label)}</dt>
              <dd>
                <span className="block font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-sm text-muted" aria-hidden="true">
                  {t(stat.label)}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-16">
        <Marquee />
      </div>
    </>
  )
}
