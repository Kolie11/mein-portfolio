// Les deux langues du site
export type Lang = 'de' | 'en'

// Un texte dans les deux langues
export type T = Record<Lang, string>

export type Link = {
  label: T
  url: string
}

export type CaseStudy = {
  id: string
  title: T
  role: T
  period: string
  // Une phrase d'accroche affichée sous le titre
  summary: T
  // Les étapes de l'étude de cas : problème, approche, résultat
  problem: T
  approach: T[]
  result: T
  tech: string[]
  // Chemin d'une capture d'écran dans /public (ex. "/projects/kaasen.png").
  // Laisse vide ("") pour afficher un visuel neutre à la place.
  image: string
  links: Link[]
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
