import { profile, ui } from '../content'
import { useLang } from '../lang'

const navItems = [
  { id: 'work', label: ui.nav.work },
  { id: 'process', label: ui.nav.process },
  { id: 'experience', label: ui.nav.experience },
  { id: 'skills', label: ui.nav.skills },
  { id: 'about', label: ui.nav.about },
]

export const Header = () => {
  const { lang, toggle, t } = useLang()

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/85 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-surface focus:px-3 focus:py-2"
      >
        {t(ui.skipToContent)}
      </a>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          {profile.name}
        </a>

        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex gap-6 text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-ink">
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={t(ui.switchTo)}
            className="rounded-full border border-line px-3 py-1.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {lang === 'de' ? 'EN' : 'DE'}
          </button>
          <a
            href="#contact"
            className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            {t(ui.nav.contact)}
          </a>
        </div>
      </div>
    </header>
  )
}
