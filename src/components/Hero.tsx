import { hero, profile, ui } from '../content'
import { useLang } from '../lang'

const Avatar = () =>
  profile.photo ? (
    <img
      src={profile.photo}
      alt={profile.name}
      className="size-28 rounded-2xl object-cover outline outline-1 -outline-offset-1 outline-black/10 sm:size-36"
    />
  ) : (
    <div
      aria-hidden="true"
      className="grid size-28 place-items-center rounded-2xl bg-accent font-display text-4xl font-semibold text-paper sm:size-36 sm:text-5xl"
    >
      {profile.initials}
    </div>
  )

export const Hero = () => {
  const { t } = useLang()

  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
      <div className="flex flex-col-reverse gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {t(hero.availability)}
          </p>
          <p className="mb-3 font-medium text-accent">
            {profile.name} · {t(profile.role)}
          </p>
          <h1 className="mb-6 text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl">{t(hero.headline)}</h1>
          <p className="mb-8 text-lg leading-relaxed text-muted">{t(hero.intro)}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-accent px-5 py-2.5 font-medium text-paper transition-opacity hover:opacity-90"
            >
              {t(ui.viewWork)}
            </a>
            <a
              href={profile.cv}
              download
              className="rounded-full border border-line bg-surface px-5 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent"
            >
              {t(ui.downloadCv)}
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">{profile.location}</p>
        </div>
        <Avatar />
      </div>
    </section>
  )
}
