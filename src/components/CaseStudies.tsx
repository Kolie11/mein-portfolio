import { caseStudies, ui } from '../content'
import { useLang } from '../lang'
import type { CaseStudy } from '../types'
import { Section } from './Section'

// Visuel affiché quand aucune capture d'écran n'est fournie
const Placeholder = ({ study, index }: { study: CaseStudy; index: number }) => {
  const { t } = useLang()
  return (
    <div className="flex aspect-[4/3] flex-col justify-between rounded-xl bg-accent-soft p-6">
      <span className="font-display text-sm font-medium text-accent">0{index + 1}</span>
      <span className="font-display text-2xl leading-tight font-semibold text-accent">{t(study.title)}</span>
    </div>
  )
}

const CaseStudyCard = ({ study, index }: { study: CaseStudy; index: number }) => {
  const { t } = useLang()

  return (
    <article className="grid gap-8 rounded-2xl border border-line bg-surface p-5 sm:p-8 md:grid-cols-[2fr_3fr]">
      <div className="md:self-start">
        {study.image ? (
          <img
            src={study.image}
            alt={t(study.title)}
            className="w-full rounded-xl outline outline-1 -outline-offset-1 outline-black/10"
          />
        ) : (
          <Placeholder study={study} index={index} />
        )}
      </div>

      <div>
        <p className="mb-2 text-sm text-muted">
          {t(study.role)}
          {study.period && ` · ${study.period}`}
        </p>
        <h3 className="mb-3 text-2xl font-semibold tracking-tight">{t(study.title)}</h3>
        <p className="mb-6 leading-relaxed text-muted">{t(study.summary)}</p>

        <dl className="space-y-4 text-[15px] leading-relaxed">
          <div>
            <dt className="mb-1 font-semibold">{t(ui.problem)}</dt>
            <dd className="text-muted">{t(study.problem)}</dd>
          </div>
          <div>
            <dt className="mb-1 font-semibold">{t(ui.approach)}</dt>
            <dd>
              <ol className="list-decimal space-y-1 pl-5 text-muted marker:text-accent">
                {study.approach.map((step) => (
                  <li key={step.de}>{t(step)}</li>
                ))}
              </ol>
            </dd>
          </div>
          <div>
            <dt className="mb-1 font-semibold">{t(ui.result)}</dt>
            <dd className="text-muted">{t(study.result)}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologien">
          {study.tech.map((tech) => (
            <li key={tech} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
              {tech}
            </li>
          ))}
        </ul>

        {study.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-4">
            {study.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
              >
                {t(link.label)} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export const CaseStudies = () => {
  const { t } = useLang()
  return (
    <Section id="work" eyebrow={t({ de: 'Ausgewählte Arbeiten', en: 'Selected work' })} title={t(ui.nav.work)}>
      <div className="space-y-8">
        {caseStudies.map((study, index) => (
          <CaseStudyCard key={study.id} study={study} index={index} />
        ))}
      </div>
    </Section>
  )
}
