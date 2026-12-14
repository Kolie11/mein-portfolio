/*
  ============================================================
  TOUT LE CONTENU DU SITE EST ICI.
  Pour modifier un texte, change-le dans ce fichier : les
  composants n'ont pas besoin d'être touchés.
  Chaque texte existe en allemand (de) et en anglais (en).
  ============================================================
*/
import type { CaseStudy, Job, Link, SkillGroup, T } from './types'

// ---------- Informations personnelles ----------
export const profile = {
  name: 'Fassou Mathias Kolie',
  initials: 'FK',
  // Mets le chemin d'une photo dans /public (ex. "/photo.jpg"), ou laisse "" pour afficher les initiales
  photo: '/photo.jpg',
  role: {
    de: 'Frontend-Entwickler & UX/UI-Designer',
    en: 'Frontend Developer & UX/UI Designer',
  } satisfies T,
  location: 'Gelsenkirchen · Ruhrgebiet',
  email: 'koliefassoumathias@gmail.com',
  // Laisse "" pour ne pas afficher le téléphone
  phone: '',
  github: 'https://github.com/Kolie11',
  // Ajoute ton lien LinkedIn ici, ex. "https://www.linkedin.com/in/ton-profil"
  linkedin: '',
  // Le CV se trouve dans /public. Remplace le fichier pour le mettre à jour.
  cv: '/Lebenslauf_Fassou_Kolie.pdf',
}

// ---------- Textes de l'interface ----------
export const ui = {
  nav: {
    work: { de: 'Projekte', en: 'Work' },
    process: { de: 'Arbeitsweise', en: 'Process' },
    experience: { de: 'Werdegang', en: 'Experience' },
    skills: { de: 'Kenntnisse', en: 'Skills' },
    about: { de: 'Über mich', en: 'About' },
    contact: { de: 'Kontakt', en: 'Contact' },
  },
  skipToContent: { de: 'Zum Inhalt springen', en: 'Skip to content' },
  switchTo: { de: 'Switch to English', en: 'Auf Deutsch wechseln' },
  viewWork: { de: 'Projekte ansehen', en: 'View my work' },
  downloadCv: { de: 'Lebenslauf (PDF)', en: 'CV (PDF, German)' },
  contactMe: { de: 'Kontakt aufnehmen', en: 'Get in touch' },
  problem: { de: 'Ausgangslage', en: 'Challenge' },
  approach: { de: 'Vorgehen', en: 'Approach' },
  result: { de: 'Ergebnis', en: 'Outcome' },
  learningNow: { de: 'Aktuell lerne ich', en: 'Currently learning' },
  education: { de: 'Ausbildung', en: 'Education' },
  languages: { de: 'Sprachen', en: 'Languages' },
  footer: {
    de: 'Gebaut mit React, TypeScript und Tailwind CSS.',
    en: 'Built with React, TypeScript and Tailwind CSS.',
  },
} satisfies Record<string, T | Record<string, T>>

// ---------- Accroche (haut de page) ----------
export const hero = {
  availability: {
    de: 'Verfügbar als Werkstudent · ab sofort · 16–20 Std./Woche',
    en: 'Available as a working student · now · 16–20 h/week',
  },
  headline: {
    de: 'Ich gestalte und entwickle Oberflächen, die Menschen gern benutzen.',
    en: 'I design and build interfaces people enjoy using.',
  },
  intro: {
    de: 'Masterstudent Mensch-Technik-Interaktion an der Hochschule Ruhr West. Ich verbinde UX/UI-Design in Figma mit der Umsetzung in React – zuletzt als alleiniger Entwickler beim Relaunch einer Unternehmenswebsite.',
    en: 'Master’s student in Human-Technology Interaction at Hochschule Ruhr West. I combine UX/UI design in Figma with implementation in React – most recently as the sole developer of a company website relaunch.',
  },
} satisfies Record<string, T>

// ---------- Études de cas ----------
export const caseStudies: CaseStudy[] = [
  {
    id: 'kaasen',
    title: { de: 'Website-Relaunch Medizintechnik Kaasen', en: 'Website relaunch for Medizintechnik Kaasen' },
    role: { de: 'Werkstudent · alleiniger Entwickler', en: 'Working student · sole developer' },
    period: '09/2026 – 11/2026',
    summary: {
      de: 'Neuentwicklung der Unternehmenswebsite eines Medizintechnik-Unternehmens in React – von der UX/UI-Konzeption bis zum Code.',
      en: 'Rebuilding a medical technology company’s website in React – from UX/UI concept to code.',
    },
    problem: {
      de: 'Die bestehende Unternehmenswebsite sollte als moderne, responsive Website neu umgesetzt werden. Ich war im Projekt der einzige Entwickler.',
      en: 'The existing company website needed to be rebuilt as a modern, responsive site. I was the only developer on the project.',
    },
    approach: [
      {
        de: 'UX/UI-Konzeption der neuen Oberfläche, unterstützt durch Claude Design',
        en: 'UX/UI concept for the new interface, supported by Claude Design',
      },
      {
        de: 'Umsetzung der Entwürfe in wiederverwendbare React-Komponenten',
        en: 'Turning the designs into reusable React components',
      },
      {
        de: 'Implementierung mit Claude Code als Entwicklungswerkzeug – jeden generierten Code habe ich selbst geprüft',
        en: 'Implementation with Claude Code as a development tool – I reviewed all generated code myself',
      },
    ],
    result: {
      de: 'Ein vollständiger Entwurf der neuen Website, online als Vorschau.',
      en: 'A complete draft of the new website, online as a preview.',
    },
    tech: ['React', 'JavaScript', 'CSS', 'Claude Code', 'Claude Design', 'Netlify'],
    image: '',
    links: [{ label: { de: 'Entwurf ansehen', en: 'View draft' }, url: 'https://kaasen-entwurf.netlify.app/' }],
  },
  {
    id: 'cambridge',
    title: { de: 'Cambridge Rentals', en: 'Cambridge Rentals' },
    role: { de: 'Eigenes Projekt', en: 'Personal project' },
    // Ajoute l'année du projet ici, ex. '2025'
    period: '',
    summary: {
      de: 'Eine Webanwendung für die Wohnungssuche mit responsivem Layout für Desktop und Mobilgeräte.',
      en: 'A web app for finding apartments, with a responsive layout for desktop and mobile.',
    },
    problem: {
      de: 'Wohnungsangebote sollten übersichtlich dargestellt werden und auf jedem Gerät gut nutzbar sein.',
      en: 'Rental listings needed to be easy to scan and comfortable to use on any device.',
    },
    approach: [
      { de: 'Aufbau der Oberfläche aus React-Komponenten', en: 'Building the interface from React components' },
      { de: 'Responsives Layout mit CSS für Desktop und Mobilgeräte', en: 'Responsive CSS layout for desktop and mobile' },
      { de: 'Veröffentlichung über Netlify', en: 'Deployment on Netlify' },
    ],
    result: {
      de: 'Eine online nutzbare Anwendung. Als Nächstes: Umstellung auf TypeScript und Supabase.',
      en: 'A live, usable app. Next step: migrating to TypeScript and Supabase.',
    },
    tech: ['React', 'JavaScript', 'CSS', 'Netlify'],
    image: '',
    links: [{ label: { de: 'Live ansehen', en: 'View live' }, url: 'https://cambridge-rentals.netlify.app/' }],
  },
  {
    id: 'freelance',
    title: { de: 'Unternehmenswebsites Gestguinee & Exam224', en: 'Company websites for Gestguinee & Exam224' },
    role: { de: 'Freiberuflicher Frontend-Entwickler', en: 'Freelance frontend developer' },
    period: '01/2024 – 12/2025',
    summary: {
      de: 'Mitwirkung an den Websites zweier Unternehmen – von Wireframes in Figma bis zur veröffentlichten Seite.',
      en: 'Contributing to two companies’ websites – from Figma wireframes to the published site.',
    },
    problem: {
      de: 'Beide Unternehmen brauchten eine professionelle, responsive Website.',
      en: 'Both companies needed a professional, responsive website.',
    },
    approach: [
      { de: 'Anforderungsanalyse direkt mit den Kunden', en: 'Gathering requirements directly with the clients' },
      { de: 'Wireframes und Prototypen in Figma', en: 'Wireframes and prototypes in Figma' },
      {
        de: 'Umsetzung mit React und Tailwind CSS, Anbindung von REST-APIs',
        en: 'Implementation with React and Tailwind CSS, connecting REST APIs',
      },
    ],
    result: {
      de: 'Veröffentlichte Websites, die ich anschließend weiterentwickelt habe.',
      en: 'Published websites that I continued to improve afterwards.',
    },
    tech: ['React', 'Tailwind CSS', 'Figma', 'REST-APIs', 'Netlify'],
    image: '',
    links: [],
  },
]

// ---------- Façon de travailler ----------
export const process: { title: T; text: T }[] = [
  {
    title: { de: 'Verstehen', en: 'Understand' },
    text: {
      de: 'Ich kläre zuerst, wer die Oberfläche nutzt und was sie erreichen soll.',
      en: 'I start by clarifying who will use the interface and what it should achieve.',
    },
  },
  {
    title: { de: 'Entwerfen', en: 'Design' },
    text: {
      de: 'Wireframes und Prototypen in Figma machen Ideen früh sichtbar und testbar.',
      en: 'Wireframes and prototypes in Figma make ideas visible and testable early on.',
    },
  },
  {
    title: { de: 'Entwickeln', en: 'Build' },
    text: {
      de: 'Ich setze die Entwürfe in wiederverwendbare React-Komponenten um – responsiv für alle Geräte.',
      en: 'I turn designs into reusable React components – responsive on every device.',
    },
  },
  {
    title: { de: 'Prüfen', en: 'Review' },
    text: {
      de: 'Code Reviews, Git und ein kritischer Blick auf jeden Code, auch auf den von KI-Werkzeugen.',
      en: 'Code reviews, Git and a critical eye on every line, including code from AI tools.',
    },
  },
]

export const aiNote: T = {
  de: 'Ich nutze KI-Agenten wie Claude Code und Claude Design gezielt, um schneller zu arbeiten. Die Entscheidungen und die Prüfung des Codes bleiben bei mir.',
  en: 'I use AI agents such as Claude Code and Claude Design deliberately to work faster. The decisions and the code review stay with me.',
}

// ---------- Parcours ----------
export const jobs: Job[] = [
  {
    title: { de: 'Werkstudent Frontend-Entwicklung', en: 'Working Student, Frontend Development' },
    company: 'Medizintechnik Kaasen GmbH',
    period: '09/2026 – 11/2026',
    points: [
      {
        de: 'Relaunch der Unternehmenswebsite in React als alleiniger Entwickler',
        en: 'Rebuilt the company website in React as the sole developer',
      },
      {
        de: 'Gestaltung der Oberfläche und Umsetzung in wiederverwendbare Komponenten',
        en: 'Designed the interface and built it from reusable components',
      },
    ],
  },
  {
    title: { de: 'Praktikant Frontend-Entwicklung', en: 'Frontend Development Intern' },
    company: 'Think3DDD',
    period: '05/2026 – 08/2026',
    points: [
      {
        de: 'Neue Features, Komponenten und UI-Elemente für eine Webanwendung in React',
        en: 'New features, components and UI elements for a React web app',
      },
      { de: 'Code Reviews und Versionsverwaltung mit Git im Team', en: 'Code reviews and version control with Git in a team' },
    ],
  },
  {
    title: { de: 'Freiberuflicher Frontend-Entwickler', en: 'Freelance Frontend Developer' },
    company: 'Gestguinee & Exam224',
    period: '01/2024 – 12/2025',
    points: [
      { de: 'Unternehmenswebsites mit React und Tailwind CSS', en: 'Company websites with React and Tailwind CSS' },
      { de: 'Wireframes und Prototypen in Figma', en: 'Wireframes and prototypes in Figma' },
    ],
  },
  {
    title: { de: 'IT-Techniker & Bankkassierer', en: 'IT Technician & Bank Teller' },
    company: 'BSIC, Conakry',
    period: '02/2019 – 01/2021',
    points: [
      {
        de: 'Installation und Wartung von Windows-Arbeitsplätzen, First-Level-Support',
        en: 'Installed and maintained Windows workstations, first-level support',
      },
    ],
  },
]

export const education: { title: T; school: string; period: string }[] = [
  {
    title: { de: 'M.Sc. Mensch-Technik-Interaktion', en: 'M.Sc. Human-Technology Interaction' },
    school: 'Hochschule Ruhr West',
    period: '09/2025 – voraussichtlich Ende 2027',
  },
  {
    title: { de: 'Bachelor Elektronikingenieur (in Deutschland anerkannt)', en: 'Bachelor in Electronic Engineering (recognised in Germany)' },
    school: 'Universität Gamal Abdel Nasser, Conakry',
    period: '2013 – 2017',
  },
  {
    title: { de: 'Deutschkurse A2–C1', en: 'German courses A2–C1' },
    school: 'Conakry, ÖSW Bochum & Hochschule Ruhr West',
    period: '2021 – 2024',
  },
]

// ---------- Compétences ----------
export const skills: SkillGroup[] = [
  {
    label: { de: 'Frontend', en: 'Frontend' },
    items: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design', 'REST-APIs'],
  },
  {
    label: { de: 'UX/UI Design', en: 'UX/UI Design' },
    items: ['Figma', 'Wireframes', 'Prototyping', 'Photoshop', 'Canva'],
  },
  {
    label: { de: 'KI-Werkzeuge', en: 'AI tools' },
    items: ['Claude Code', 'Claude Design', 'GitHub Copilot'],
  },
  {
    label: { de: 'Werkzeuge', en: 'Tools' },
    items: ['Git', 'GitHub', 'VS Code', 'Netlify'],
  },
]

export const learning: string[] = ['TypeScript', 'SQL', 'Supabase', 'Full Stack Open (Universität Helsinki)']

export const languages: { name: T; level: T }[] = [
  { name: { de: 'Französisch', en: 'French' }, level: { de: 'Muttersprache', en: 'Native' } },
  { name: { de: 'Deutsch', en: 'German' }, level: { de: 'C1, fließend', en: 'C1, fluent' } },
  { name: { de: 'Englisch', en: 'English' }, level: { de: 'C1', en: 'C1' } },
]

// ---------- À propos ----------
export const about: T[] = [
  {
    de: 'Ich habe Elektronik in Conakry (Guinea) studiert und dort als IT-Techniker gearbeitet. Danach habe ich Deutsch bis C1 gelernt und studiere heute Mensch-Technik-Interaktion an der Hochschule Ruhr West.',
    en: 'I studied electronics in Conakry, Guinea, and worked there as an IT technician. I then learned German to C1 level, and today I study Human-Technology Interaction at Hochschule Ruhr West.',
  },
  {
    de: 'Mich interessiert die Schnittstelle zwischen Mensch und Technik: Wie wird eine Oberfläche so klar, dass niemand darüber nachdenken muss? Diese Frage begleitet mich vom Entwurf in Figma bis zur letzten Zeile Code.',
    en: 'I care about the point where people meet technology: how does an interface become so clear that nobody has to think about it? That question follows me from the Figma draft to the last line of code.',
  },
]

// ---------- Contact ----------
export const contact = {
  title: { de: 'Lassen Sie uns sprechen', en: 'Let’s talk' },
  text: {
    de: 'Ich suche eine Werkstudentenstelle in der Frontend-Entwicklung oder im UX/UI-Design – im Ruhrgebiet oder remote. Ich freue mich über Ihre Nachricht.',
    en: 'I’m looking for a working student role in frontend development or UX/UI design – in the Ruhr area or remote. I look forward to hearing from you.',
  },
} satisfies Record<string, T>

export const extraLinks: Link[] = []
