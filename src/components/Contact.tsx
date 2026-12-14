import { contact, extraLinks, profile, ui } from '../content'
import { useLang } from '../lang'

export const Contact = () => {
  const { t } = useLang()

  const links = [
    { label: 'E-Mail', value: profile.email, href: `mailto:${profile.email}` },
    { label: t({ de: 'Telefon', en: 'Phone' }), value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
    { label: 'LinkedIn', value: profile.linkedin.replace('https://www.', ''), href: profile.linkedin },
    ...extraLinks.map((link) => ({ label: t(link.label), value: link.url.replace('https://', ''), href: link.url })),
  ].filter((link) => link.value)

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-accent text-paper">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <h2 id="contact-title" className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t(contact.title)}
        </h2>
        <p className="mb-10 max-w-2xl text-lg leading-relaxed opacity-90">{t(contact.text)}</p>

        <ul className="mb-10 grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="block rounded-2xl border border-paper/25 p-5 transition-colors hover:bg-paper/10"
              >
                <span className="block text-sm opacity-75">{link.label}</span>
                <span className="font-medium break-all">{link.value}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.cv}
          download
          className="inline-block rounded-full bg-paper px-5 py-2.5 font-medium text-accent transition-opacity hover:opacity-90"
        >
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
    <footer className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted sm:px-8">
      © {currentYear} {profile.name} · {t(ui.footer)}
    </footer>
  )
}
