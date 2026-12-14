import { about, ui } from '../content'
import { useLang } from '../lang'
import { Section } from './Section'

export const About = () => {
  const { t } = useLang()
  return (
    <Section id="about" eyebrow={t({ de: 'Hintergrund', en: 'Background' })} title={t(ui.nav.about)}>
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed">
        {about.map((paragraph) => (
          <p key={paragraph.de}>{t(paragraph)}</p>
        ))}
      </div>
    </Section>
  )
}
