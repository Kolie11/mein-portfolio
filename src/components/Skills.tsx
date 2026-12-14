import { languages, learning, skills, ui } from '../content'
import { useLang } from '../lang'
import { Section } from './Section'

const Tag = ({ children }: { children: string }) => (
  <li className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm">{children}</li>
)

export const Skills = () => {
  const { t } = useLang()
  return (
    <Section id="skills" eyebrow={t({ de: 'Was ich mitbringe', en: 'What I bring' })} title={t(ui.nav.skills)}>
      <div className="grid gap-10 md:grid-cols-2">
        {skills.map((group) => (
          <div key={group.label.de}>
            <h3 className="mb-3 font-semibold">{t(group.label)}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-3 font-semibold">{t(ui.learningNow)}</h3>
          <ul className="flex flex-wrap gap-2">
            {learning.map((item) => (
              <li key={item} className="rounded-full border border-dashed border-accent px-3 py-1.5 text-sm text-accent">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">{t(ui.languages)}</h3>
          <ul className="space-y-1 text-[15px]">
            {languages.map((language) => (
              <li key={language.name.de}>
                {t(language.name)} <span className="text-muted">· {t(language.level)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
