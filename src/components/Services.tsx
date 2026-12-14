import { useState } from 'react'
import { services, servicesIntro } from '../content'
import { useLang } from '../lang'
import { Section } from './Section'
import { ArrowUpRight, Eyebrow, SplitTitle } from './ui'

export const Services = () => {
  const { lang, t } = useLang()
  // Le service ouvert (le premier par défaut)
  const [open, setOpen] = useState(0)

  return (
    <Section id="services" labelledBy="services-title">
      <Eyebrow>{t(servicesIntro.eyebrow)}</Eyebrow>
      <div className="mb-12">
        <SplitTitle id="services-title" parts={servicesIntro.title[lang]} />
      </div>

      <ol className="space-y-3">
        {services.map((service, index) => {
          const isOpen = open === index
          const panelId = `service-panel-${index}`
          return (
            <li
              key={service.title.de}
              className={`overflow-hidden rounded-[1.75rem] border transition-colors duration-300 ${
                isOpen ? 'border-transparent bg-invert text-on-invert' : 'border-line bg-surface'
              }`}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-left sm:gap-8 sm:px-8 sm:py-6"
                >
                  <span
                    className={`rounded-full border px-3 py-1 font-display text-sm font-semibold tabular-nums ${
                      isOpen ? 'border-accent bg-accent text-on-accent' : 'border-line text-muted'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="flex-1 font-display text-xl font-semibold tracking-tight sm:text-3xl">{t(service.title)}</span>
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowUpRight />
                  </span>
                </button>
              </h3>
              <div id={panelId} hidden={!isOpen} className="px-5 pb-6 sm:pr-8 sm:pb-8 sm:pl-[6.5rem]">
                <ul className="mb-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-on-invert-muted/40 px-3 py-1 text-sm">
                      {tag}
                    </li>
                  ))}
                </ul>
                <p className="max-w-2xl leading-relaxed text-on-invert-muted">{t(service.text)}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
