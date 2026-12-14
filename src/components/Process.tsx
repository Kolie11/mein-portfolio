import { aiNote, process, ui } from '../content'
import { useLang } from '../lang'
import { Section } from './Section'

export const Process = () => {
  const { t } = useLang()
  return (
    <Section id="process" eyebrow={t({ de: 'So arbeite ich', en: 'How I work' })} title={t(ui.nav.process)}>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((step, index) => (
          <li key={step.title.de} className="rounded-2xl border border-line bg-surface p-6">
            <span className="mb-4 block font-display text-sm font-medium text-accent">0{index + 1}</span>
            <h3 className="mb-2 text-lg font-semibold">{t(step.title)}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{t(step.text)}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-3xl rounded-2xl bg-accent-soft p-6 leading-relaxed">{t(aiNote)}</p>
    </Section>
  )
}
