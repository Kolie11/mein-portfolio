// Les trois langues du site
export type Lang = 'de' | 'en' | 'fr'

export const LANGS: Lang[] = ['de', 'en', 'fr']

// Un texte dans les trois langues
export type T = Record<Lang, string>

export type Link = {
  label: T
  url: string
}

export type CaseStudy = {
  id: string
  title: T
  role: T
  // Laisse "" si tu ne veux pas afficher de date
  period: string
  summary: T
  problem: T
  approach: T[]
  result: T
  tech: string[]
  // Chemin d'une capture d'écran dans /public (ex. "/projects/kaasen.png"), ou "" pour un visuel neutre
  image: string
  links: Link[]
}

export type Service = {
  title: T
  text: T
  tags: string[]
}

export type Job = {
  title: T
  company: string
  period: string
  points: T[]
}

export type SkillGroup = {
  label: T
  items: string[]
}
