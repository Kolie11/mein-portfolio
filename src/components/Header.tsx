import { profile, ui } from '../content'
import { useLang } from '../lang'
import { useTheme } from '../theme'
import { LANGS } from '../types'
import { Moon, Sun } from './ui'

const navItems = [
  { id: 'services', label: ui.nav.services },
  { id: 'work', label: ui.nav.work },
  { id: 'experience', label: ui.nav.experience },
  { id: 'about', label: ui.nav.about },
]

const LangSwitch = () => {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t(ui.language)} className="flex rounded-full border border-line p-1">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`h-9 min-w-9 cursor-pointer rounded-full px-2 text-xs font-semibold uppercase transition-colors duration-200 ${
            lang === code ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLang()
  const label = theme === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark)
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-line transition-colors duration-200 hover:border-ink"
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  )
}

export const Header = () => {
  const { t } = useLang()

  return (
    <header className="sticky top-3 z-30 px-3 sm:top-4 sm:px-6">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        {t(ui.skipToContent)}
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-line bg-bg/80 py-1.5 pr-1.5 pl-2 backdrop-blur-md">
        <a href="#top" className="flex items-center gap-2.5" aria-label={profile.name}>
          <span className="grid size-10 place-items-center rounded-full bg-accent font-display text-sm font-bold text-on-accent">
            {profile.initials}
          </span>
          <span className="hidden font-display font-semibold tracking-tight lg:inline">{profile.name}</span>
        </a>

        <nav aria-label="Navigation" className="hidden md:block">
          <ul className="flex gap-1 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="rounded-full px-3 py-2 text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-ink"
                >
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <LangSwitch />
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden min-h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-bg transition-opacity duration-200 hover:opacity-85 sm:inline-flex"
          >
            {t(ui.nav.contact)}
          </a>
        </div>
      </div>
    </header>
  )
}
