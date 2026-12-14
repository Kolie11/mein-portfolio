import { education, jobs, ui } from '../content'
import { useLang } from '../lang'
import { Section } from './Section'

export const Experience = () => {
  const { t } = useLang()
  return (
    <Section id="experience" eyebrow={t({ de: 'Berufserfahrung', en: 'Career' })} title={t(ui.nav.experience)}>
      <ol className="relative space-y-10 border-l border-line pl-6">
        {jobs.map((job) => (
          <li key={job.company + job.period} className="relative">
            <span className="absolute top-2 -left-[29px] size-2.5 rounded-full bg-accent" aria-hidden="true" />
            <p className="mb-1 text-sm text-muted tabular-nums">{job.period}</p>
            <h3 className="text-lg font-semibold">
              {t(job.title)} <span className="font-normal text-muted">· {job.company}</span>
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-muted">
              {job.points.map((point) => (
                <li key={point.de}>{t(point)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 mb-6 text-xl font-semibold">{t(ui.education)}</h3>
      <ul className="grid gap-4 md:grid-cols-3">
        {education.map((item) => (
          <li key={item.school} className="rounded-2xl border border-line bg-surface p-5">
            <p className="mb-2 text-sm text-muted tabular-nums">{item.period}</p>
            <p className="font-semibold">{t(item.title)}</p>
            <p className="text-[15px] text-muted">{item.school}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
