import { about, aboutIntro, hero, languages, learning, profile, skills, ui } from '../content'
import { useLang } from '../lang'
import { Section } from './Section'
import { Download, Eyebrow, PrimaryLink, SplitTitle } from './ui'

export const About = () => {
  const { lang, t } = useLang()

  return (
    <Section id="about" labelledBy="about-title" className="bg-surface-2/40">
      <div className="grid items-start gap-12 lg:grid-cols-[2fr_3fr]">
        {/* Photo sur fond vert citron, avec pastilles */}
        <div className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-[2rem] bg-accent p-4">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt=""
                loading="lazy"
                width={480}
                height={480}
                className="aspect-square w-full rounded-[1.5rem] object-cover"
              />
            ) : (
              <div className="grid aspect-square place-items-center font-display text-7xl font-bold text-on-accent" aria-hidden="true">
                {profile.initials}
              </div>
            )}
          </div>
          <ul aria-hidden="true" className="mt-4 flex flex-wrap justify-center gap-2">
            {hero.tags.map((tag, index) => (
              <li
                key={tag}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold ${index % 2 ? 'bg-accent text-on-accent' : 'bg-invert text-on-invert'}`}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Eyebrow>{t(aboutIntro.eyebrow)}</Eyebrow>
          <div className="mb-8">
            <SplitTitle id="about-title" parts={aboutIntro.title[lang]} />
          </div>
          <div className="mb-8 space-y-5 text-lg leading-relaxed text-muted">
            {about.map((paragraph) => (
              <p key={paragraph.de}>{t(paragraph)}</p>
            ))}
          </div>
          <PrimaryLink href={profile.cv} download>
            <span className="inline-flex items-center gap-2">
              <Download />
              {t(ui.downloadCv)}
            </span>
          </PrimaryLink>

          <h3 className="mt-14 mb-6 font-display text-2xl font-semibold">{t(ui.skills)}</h3>
          <div className="grid gap-8 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.label.de}>
                <h4 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">{t(group.label)}</h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h4 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">{t(ui.learningNow)}</h4>
              <ul className="flex flex-wrap gap-2">
                {learning.map((item) => (
                  <li key={item} className="rounded-full border border-dashed border-accent-ink px-3 py-1.5 text-sm text-accent-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">{t(ui.languages)}</h4>
              <ul className="space-y-1">
                {languages.map((language) => (
                  <li key={language.name.de}>
                    {t(language.name)} <span className="text-muted">· {t(language.level)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
