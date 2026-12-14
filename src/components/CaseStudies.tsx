import { caseStudies, ui, workIntro } from '../content'
import { useLang } from '../lang'
import type { CaseStudy } from '../types'
import { Section } from './Section'
import { ArrowUpRight, Eyebrow, Sparkle, SplitTitle } from './ui'

// Visuel affiché tant qu'aucune capture d'écran n'est fournie
const Placeholder = ({ study, index }: { study: CaseStudy; index: number }) => {
  const { t } = useLang()
  return (
    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-accent p-6 text-on-accent">
      <span className="font-display text-sm font-bold">0{index + 1}</span>
      <Sparkle className="absolute -top-6 -right-6 size-40 opacity-15" />
      <span className="font-display text-2xl leading-tight font-bold">{t(study.title)}</span>
    </div>
  )
}

const CaseStudyCard = ({ study, index }: { study: CaseStudy; index: number }) => {
  const { t } = useLang()

  return (
    <article className="grid gap-8 rounded-[2rem] border border-line bg-surface p-4 sm:p-6 md:grid-cols-[2fr_3fr] md:p-8">
      <div className="md:self-start">
        {study.image ? (
          <img
            src={study.image}
            alt={t(study.title)}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-[1.5rem] object-cover outline outline-1 -outline-offset-1 outline-black/10"
          />
        ) : (
          <Placeholder study={study} index={index} />
        )}
      </div>

      <div className="px-2 pb-2 sm:px-0 sm:pb-0">
        <p className="mb-2 text-sm text-muted">
          {t(study.role)}
          {study.period && ` · ${study.period}`}
        </p>
        <h3 className="mb-3 text-2xl font-semibold tracking-tight sm:text-3xl">{t(study.title)}</h3>
        <p className="mb-6 leading-relaxed text-muted">{t(study.summary)}</p>

        <dl className="space-y-5 text-[15px] leading-relaxed">
          <div>
            <dt className="mb-1 font-semibold">{t(ui.problem)}</dt>
            <dd className="text-muted">{t(study.problem)}</dd>
          </div>
          <div>
            <dt className="mb-2 font-semibold">{t(ui.approach)}</dt>
            <dd>
              <ol className="space-y-2">
                {study.approach.map((step, stepIndex) => (
                  <li key={step.de} className="flex gap-3 text-muted">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-surface-2 text-xs font-semibold text-ink">
                      {stepIndex + 1}
                    </span>
                    {t(step)}
                  </li>
                ))}
              </ol>
            </dd>
          </div>
          <div>
            <dt className="mb-1 font-semibold">{t(ui.result)}</dt>
            <dd className="text-muted">{t(study.result)}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech">
          {study.tech.map((tech) => (
            <li key={tech} className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium">
              {tech}
            </li>
          ))}
        </ul>

        {study.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {study.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-bg transition-opacity duration-200 hover:opacity-85"
              >
                {t(link.label)}
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:rotate-45" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export const CaseStudies = () => {
  const { lang, t } = useLang()
  return (
    <Section id="work" labelledBy="work-title" className="bg-surface-2/40">
      <Eyebrow>{t(workIntro.eyebrow)}</Eyebrow>
      <div className="mb-12">
        <SplitTitle id="work-title" parts={workIntro.title[lang]} />
      </div>
      <div className="space-y-6">
        {caseStudies.map((study, index) => (
          <CaseStudyCard key={study.id} study={study} index={index} />
        ))}
      </div>
    </Section>
  )
}
