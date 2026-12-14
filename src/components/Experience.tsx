import { education, experienceIntro, jobs, ui } from '../content'
import { useLang } from '../lang'
import { Section } from './Section'
import { Eyebrow } from './ui'

export const Experience = () => {
  const { t } = useLang()
  return (
    <Section id="experience" labelledBy="experience-title">
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div>
          <Eyebrow>{t(experienceIntro.eyebrow)}</Eyebrow>
          <h2 id="experience-title" className="mb-10 text-4xl font-semibold tracking-tight sm:text-5xl">
            {t(ui.nav.experience)}
          </h2>
          <ol className="space-y-4">
            {jobs.map((job) => (
              <li key={job.company + job.period} className="rounded-[1.75rem] border border-line bg-surface p-6">
                <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-on-accent tabular-nums">
                    {job.period}
                  </span>
                  <span className="text-sm text-muted">{job.company}</span>
                </div>
                <h3 className="mb-2 text-xl font-semibold">{t(job.title)}</h3>
                <ul className="list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-muted marker:text-accent-ink">
                  {job.points.map((point) => (
                    <li key={point.de}>{t(point)}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="mb-6 font-display text-2xl font-semibold lg:mt-[7.5rem]">{t(ui.education)}</h3>
          <ul className="space-y-4">
            {education.map((item) => (
              <li key={item.school} className="rounded-[1.75rem] bg-invert p-6 text-on-invert">
                <p className="mb-2 text-sm text-on-invert-muted tabular-nums">{t(item.period)}</p>
                <p className="mb-1 font-display text-lg font-semibold">{t(item.title)}</p>
                <p className="text-[15px] text-on-invert-muted">{item.school}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
