import { contact, extraLinks, profile, ui } from '../content'
import { useLang } from '../lang'
import { ArrowUpRight, Download } from './ui'

export const Contact = () => {
  const { lang, t } = useLang()
  const [before, highlight] = contact.title[lang]

  const links = [
    { label: 'E-Mail', value: profile.email, href: `mailto:${profile.email}` },
    {
      label: t({ de: 'Telefon', en: 'Phone', fr: 'Téléphone' }),
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, '')}`,
    },
    { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
    { label: 'LinkedIn', value: profile.linkedin.replace('https://www.', ''), href: profile.linkedin },
    ...extraLinks.map((link) => ({ label: t(link.label), value: link.url.replace('https://', ''), href: link.url })),
  ].filter((link) => link.value)

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-3 pb-6 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-accent px-6 py-14 text-on-accent sm:px-12 sm:py-20">
        <h2 id="contact-title" className="mb-5 text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl">
          {before}
          <span className="underline decoration-4 underline-offset-8">{highlight}</span>
        </h2>
        <p className="mb-10 max-w-2xl text-lg leading-relaxed">{t(contact.text)}</p>

        <ul className="mb-10 grid gap-3 sm:grid-cols-2">
          {links.map((link) => {
            const external = link.href.startsWith('http')
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between gap-4 rounded-[1.5rem] bg-on-accent px-6 py-5 text-accent transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>
                    <span className="block text-sm opacity-75">{link.label}</span>
                    <span className="font-semibold break-all">{link.value}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 transition-transform duration-200 group-hover:rotate-45" />
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href={profile.cv}
          download
          className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-on-accent px-6 font-semibold transition-colors duration-200 hover:bg-on-accent hover:text-accent"
        >
          <Download />
          {t(ui.downloadCv)}
        </a>
      </div>
    </section>
  )
}

const currentYear = new Date().getFullYear()

export const Footer = () => {
  const { t } = useLang()
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-8 text-sm text-muted sm:px-8">
      <span>
        © {currentYear} {profile.name}
      </span>
      <span>{t(ui.footer)}</span>
    </footer>
  )
}
