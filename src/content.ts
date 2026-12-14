/*
  ============================================================
  TOUT LE CONTENU DU SITE EST ICI.
  Pour modifier un texte, change-le dans ce fichier : les
  composants n'ont pas besoin d'être touchés.
  Chaque texte existe en allemand (de), anglais (en) et français (fr).
  ============================================================
*/
import type { CaseStudy, Job, Lang, Link, Service, SkillGroup, T } from './types'

// ---------- Informations personnelles ----------
export const profile = {
  name: 'Fassou Mathias Kolie',
  firstName: 'Fassou',
  initials: 'FK',
  // Photo dans /public. Laisse "" pour afficher les initiales.
  photo: '/photo.jpg',
  role: {
    de: 'UX/UI-Designer & Frontend-Entwickler',
    en: 'UX/UI Designer & Frontend Developer',
    fr: 'Designer UX/UI & développeur frontend',
  } satisfies T,
  location: 'Gelsenkirchen · Ruhrgebiet',
  email: 'koliefassoumathias@gmail.com',
  // Laisse "" pour ne pas afficher le téléphone
  phone: '',
  github: 'https://github.com/Kolie11',
  // Ajoute ton lien LinkedIn ici, ex. "https://www.linkedin.com/in/ton-profil"
  linkedin: '',
  // Le CV se trouve dans /public. Remplace le fichier (même nom) pour le mettre à jour.
  cv: '/Lebenslauf_Fassou_Kolie.pdf',
}

// ---------- Textes de l'interface ----------
export const ui = {
  nav: {
    services: { de: 'Leistungen', en: 'Services', fr: 'Services' },
    work: { de: 'Projekte', en: 'Work', fr: 'Projets' },
    experience: { de: 'Werdegang', en: 'Experience', fr: 'Parcours' },
    about: { de: 'Über mich', en: 'About', fr: 'À propos' },
    contact: { de: 'Kontakt', en: 'Contact', fr: 'Contact' },
  },
  skipToContent: { de: 'Zum Inhalt springen', en: 'Skip to content', fr: 'Aller au contenu' },
  language: { de: 'Sprache', en: 'Language', fr: 'Langue' },
  themeToLight: { de: 'Helles Design aktivieren', en: 'Switch to light mode', fr: 'Passer en mode clair' },
  themeToDark: { de: 'Dunkles Design aktivieren', en: 'Switch to dark mode', fr: 'Passer en mode sombre' },
  viewWork: { de: 'Projekte ansehen', en: 'View my work', fr: 'Voir mes projets' },
  downloadCv: { de: 'Lebenslauf (PDF)', en: 'CV (PDF, German)', fr: 'CV (PDF, en allemand)' },
  problem: { de: 'Ausgangslage', en: 'Challenge', fr: 'Contexte' },
  approach: { de: 'Vorgehen', en: 'Approach', fr: 'Démarche' },
  result: { de: 'Ergebnis', en: 'Outcome', fr: 'Résultat' },
  learningNow: { de: 'Aktuell lerne ich', en: 'Currently learning', fr: 'J’apprends en ce moment' },
  education: { de: 'Ausbildung', en: 'Education', fr: 'Formation' },
  skills: { de: 'Kenntnisse', en: 'Skills', fr: 'Compétences' },
  languages: { de: 'Sprachen', en: 'Languages', fr: 'Langues' },
  footer: {
    de: 'Gebaut mit React, TypeScript und Tailwind CSS.',
    en: 'Built with React, TypeScript and Tailwind CSS.',
    fr: 'Réalisé avec React, TypeScript et Tailwind CSS.',
  },
} satisfies Record<string, T | Record<string, T>>

// ---------- Haut de page ----------
export const hero = {
  availability: {
    de: 'Verfügbar als Werkstudent · ab sofort',
    en: 'Available as a working student · now',
    fr: 'Disponible en tant que Werkstudent · dès maintenant',
  } satisfies T,
  // Le titre en trois morceaux : [début, partie mise en avant en vert, fin]
  headline: {
    de: ['Ich gestalte und entwickle Oberflächen, die Menschen ', 'gern benutzen', '.'],
    en: ['I design and build interfaces people ', 'enjoy using', '.'],
    fr: ['Je conçois et développe des interfaces que les gens ', 'aiment utiliser', '.'],
  } satisfies Record<Lang, [string, string, string]>,
  intro: {
    de: 'Masterstudent Mensch-Technik-Interaktion an der Hochschule Ruhr West. Ich verbinde UX/UI-Design in Figma mit der Umsetzung in React – zuletzt als alleiniger Entwickler beim Relaunch einer Unternehmenswebsite.',
    en: 'Master’s student in Human-Technology Interaction at Hochschule Ruhr West. I combine UX/UI design in Figma with implementation in React – most recently as the sole developer of a company website relaunch.',
    fr: 'Étudiant en Master Interaction humain-technologie à la Hochschule Ruhr West. J’allie le design UX/UI dans Figma au développement en React – dernièrement comme seul développeur de la refonte du site d’une entreprise.',
  } satisfies T,
  // Les pastilles autour de la photo
  tags: ['UX/UI Design', 'Figma', 'React', 'Prototyping', 'Claude Design'],
}

// Chiffres affichés sous le haut de page (uniquement des faits vérifiables)
export const stats: { value: string; label: T }[] = [
  { value: '3', label: { de: 'Praxisstationen im Web', en: 'Web roles', fr: 'expériences web' } },
  { value: '2', label: { de: 'Jahre freiberuflich', en: 'Years freelancing', fr: 'ans en freelance' } },
  { value: '3', label: { de: 'Sprachen', en: 'Languages', fr: 'langues' } },
  { value: 'M.Sc.', label: { de: 'Mensch-Technik-Interaktion', en: 'Human-Technology Interaction', fr: 'Interaction humain-technologie' } },
]

// Les mots du bandeau défilant
export const marquee: string[] = [
  'UX/UI Design',
  'React',
  'Figma',
  'Prototyping',
  'Responsive Design',
  'Claude Design',
  'Claude Code',
  'Tailwind CSS',
]

// ---------- Services ----------
export const servicesIntro = {
  eyebrow: { de: 'Was ich mache', en: 'What I do', fr: 'Ce que je fais' },
  title: {
    de: ['Wie ich Ideen ', 'zum Leben erwecke'],
    en: ['How I bring ', 'ideas to life'],
    fr: ['Comment je donne ', 'vie aux idées'],
  } satisfies Record<Lang, [string, string]>,
}

export const services: Service[] = [
  {
    title: { de: 'UX/UI Design', en: 'UX/UI Design', fr: 'Design UX/UI' },
    text: {
      de: 'Ich kläre, wer eine Oberfläche nutzt und was sie leisten soll, und übersetze das in klare Wireframes und Prototypen in Figma.',
      en: 'I clarify who uses an interface and what it needs to do, then turn that into clear wireframes and prototypes in Figma.',
      fr: 'Je clarifie qui utilise une interface et ce qu’elle doit permettre, puis je le traduis en wireframes et prototypes clairs dans Figma.',
    },
    tags: ['Figma', 'Wireframes', 'Prototyping', 'Interface-Design'],
  },
  {
    title: { de: 'Frontend-Entwicklung', en: 'Frontend Development', fr: 'Développement frontend' },
    text: {
      de: 'Ich setze Entwürfe selbst in wiederverwendbare React-Komponenten um – so bleibt das Design bis in den Code erhalten.',
      en: 'I build designs myself as reusable React components – so the design survives all the way into the code.',
      fr: 'Je transforme moi-même les maquettes en composants React réutilisables – le design reste intact jusque dans le code.',
    },
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'REST-APIs'],
  },
  {
    title: { de: 'Responsive Websites', en: 'Responsive Websites', fr: 'Sites responsive' },
    text: {
      de: 'Websites, die auf dem Smartphone genauso gut funktionieren wie auf dem Desktop – veröffentlicht über Netlify.',
      en: 'Websites that work as well on a phone as on a desktop – deployed on Netlify.',
      fr: 'Des sites qui fonctionnent aussi bien sur smartphone que sur ordinateur – mis en ligne sur Netlify.',
    },
    tags: ['Mobile', 'Tablet', 'Desktop', 'Netlify'],
  },
  {
    title: { de: 'KI-gestützte Workflows', en: 'AI-assisted Workflows', fr: 'Workflows assistés par IA' },
    text: {
      de: 'Ich nutze Claude Design und Claude Code gezielt, um schneller zu arbeiten. Die Entscheidungen und die Prüfung des Codes bleiben bei mir.',
      en: 'I use Claude Design and Claude Code deliberately to work faster. The decisions and the code review stay with me.',
      fr: 'J’utilise Claude Design et Claude Code de façon ciblée pour aller plus vite. Les décisions et la relecture du code restent les miennes.',
    },
    tags: ['Claude Design', 'Claude Code', 'Code Review'],
  },
]

// ---------- Études de cas ----------
export const workIntro = {
  eyebrow: { de: 'Ausgewählte Arbeiten', en: 'Selected work', fr: 'Travaux choisis' },
  title: {
    de: ['Projekte mit ', 'echter Wirkung'],
    en: ['Projects with ', 'real impact'],
    fr: ['Des projets ', 'concrets'],
  } satisfies Record<Lang, [string, string]>,
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'kaasen',
    title: {
      de: 'Website-Relaunch Medizintechnik Kaasen',
      en: 'Website relaunch for Medizintechnik Kaasen',
      fr: 'Refonte du site de Medizintechnik Kaasen',
    },
    role: {
      de: 'Werkstudent · alleiniger Entwickler',
      en: 'Working student · sole developer',
      fr: 'Werkstudent · seul développeur',
    },
    period: '09/2026 – 11/2026',
    summary: {
      de: 'Neuentwicklung der Unternehmenswebsite eines Medizintechnik-Unternehmens in React – von der UX/UI-Konzeption bis zum Code.',
      en: 'Rebuilding a medical technology company’s website in React – from UX/UI concept to code.',
      fr: 'Refonte du site d’une entreprise de technologie médicale en React – de la conception UX/UI jusqu’au code.',
    },
    problem: {
      de: 'Die bestehende Unternehmenswebsite sollte als moderne, responsive Website neu umgesetzt werden. Ich war im Projekt der einzige Entwickler.',
      en: 'The existing company website needed to be rebuilt as a modern, responsive site. I was the only developer on the project.',
      fr: 'Le site existant devait être refait en un site moderne et responsive. J’étais le seul développeur du projet.',
    },
    approach: [
      {
        de: 'UX/UI-Konzeption der neuen Oberfläche, unterstützt durch Claude Design',
        en: 'UX/UI concept for the new interface, supported by Claude Design',
        fr: 'Conception UX/UI de la nouvelle interface, avec l’aide de Claude Design',
      },
      {
        de: 'Umsetzung der Entwürfe in wiederverwendbare React-Komponenten',
        en: 'Turning the designs into reusable React components',
        fr: 'Transformation des maquettes en composants React réutilisables',
      },
      {
        de: 'Implementierung mit Claude Code – jeden generierten Code habe ich selbst geprüft',
        en: 'Implementation with Claude Code – I reviewed all generated code myself',
        fr: 'Développement avec Claude Code – j’ai relu moi-même tout le code généré',
      },
    ],
    result: {
      de: 'Ein vollständiger Entwurf der neuen Website, online als Vorschau.',
      en: 'A complete draft of the new website, online as a preview.',
      fr: 'Une version complète du nouveau site, en ligne en aperçu.',
    },
    tech: ['React', 'JavaScript', 'CSS', 'Claude Code', 'Claude Design', 'Netlify'],
    image: '',
    links: [
      {
        label: { de: 'Entwurf ansehen', en: 'View draft', fr: 'Voir l’aperçu' },
        url: 'https://kaasen-entwurf.netlify.app/',
      },
    ],
  },
  {
    id: 'cambridge',
    title: { de: 'Cambridge Rentals', en: 'Cambridge Rentals', fr: 'Cambridge Rentals' },
    role: { de: 'Eigenes Projekt', en: 'Personal project', fr: 'Projet personnel' },
    // Ajoute l'année du projet ici, ex. '2025'
    period: '',
    summary: {
      de: 'Eine Webanwendung für die Wohnungssuche mit responsivem Layout für Desktop und Mobilgeräte.',
      en: 'A web app for finding apartments, with a responsive layout for desktop and mobile.',
      fr: 'Une application web de recherche de logement, responsive sur ordinateur et mobile.',
    },
    problem: {
      de: 'Wohnungsangebote sollten übersichtlich dargestellt werden und auf jedem Gerät gut nutzbar sein.',
      en: 'Rental listings needed to be easy to scan and comfortable to use on any device.',
      fr: 'Les annonces devaient être faciles à parcourir et agréables à utiliser sur tous les appareils.',
    },
    approach: [
      {
        de: 'Aufbau der Oberfläche aus React-Komponenten',
        en: 'Building the interface from React components',
        fr: 'Construction de l’interface en composants React',
      },
      {
        de: 'Responsives Layout mit CSS für Desktop und Mobilgeräte',
        en: 'Responsive CSS layout for desktop and mobile',
        fr: 'Mise en page responsive en CSS pour ordinateur et mobile',
      },
      { de: 'Veröffentlichung über Netlify', en: 'Deployment on Netlify', fr: 'Mise en ligne sur Netlify' },
    ],
    result: {
      de: 'Eine online nutzbare Anwendung. Als Nächstes: Umstellung auf TypeScript und Supabase.',
      en: 'A live, usable app. Next step: migrating to TypeScript and Supabase.',
      fr: 'Une application en ligne et utilisable. Prochaine étape : passage à TypeScript et Supabase.',
    },
    tech: ['React', 'JavaScript', 'CSS', 'Netlify'],
    image: '',
    links: [
      {
        label: { de: 'Live ansehen', en: 'View live', fr: 'Voir en ligne' },
        url: 'https://cambridge-rentals.netlify.app/',
      },
    ],
  },
  {
    id: 'freelance',
    title: {
      de: 'Unternehmenswebsites Gestguinee & Exam224',
      en: 'Company websites for Gestguinee & Exam224',
      fr: 'Sites d’entreprise Gestguinee & Exam224',
    },
    role: {
      de: 'Freiberuflicher Frontend-Entwickler',
      en: 'Freelance frontend developer',
      fr: 'Développeur frontend freelance',
    },
    period: '01/2024 – 12/2025',
    summary: {
      de: 'Mitwirkung an den Websites zweier Unternehmen – von Wireframes in Figma bis zur veröffentlichten Seite.',
      en: 'Contributing to two companies’ websites – from Figma wireframes to the published site.',
      fr: 'Participation aux sites de deux entreprises – des wireframes Figma jusqu’à la mise en ligne.',
    },
    problem: {
      de: 'Beide Unternehmen brauchten eine professionelle, responsive Website.',
      en: 'Both companies needed a professional, responsive website.',
      fr: 'Les deux entreprises avaient besoin d’un site professionnel et responsive.',
    },
    approach: [
      {
        de: 'Anforderungsanalyse direkt mit den Kunden',
        en: 'Gathering requirements directly with the clients',
        fr: 'Analyse des besoins directement avec les clients',
      },
      {
        de: 'Wireframes und Prototypen in Figma',
        en: 'Wireframes and prototypes in Figma',
        fr: 'Wireframes et prototypes dans Figma',
      },
      {
        de: 'Umsetzung mit React und Tailwind CSS, Anbindung von REST-APIs',
        en: 'Implementation with React and Tailwind CSS, connecting REST APIs',
        fr: 'Développement avec React et Tailwind CSS, connexion d’API REST',
      },
    ],
    result: {
      de: 'Veröffentlichte Websites, die ich anschließend weiterentwickelt habe.',
      en: 'Published websites that I continued to improve afterwards.',
      fr: 'Des sites en ligne que j’ai continué à faire évoluer ensuite.',
    },
    tech: ['React', 'Tailwind CSS', 'Figma', 'REST-APIs', 'Netlify'],
    image: '',
    links: [],
  },
]

// ---------- Parcours ----------
export const experienceIntro = {
  eyebrow: { de: 'Berufserfahrung', en: 'Career', fr: 'Expérience' },
}

export const jobs: Job[] = [
  {
    title: {
      de: 'Werkstudent Frontend-Entwicklung',
      en: 'Working Student, Frontend Development',
      fr: 'Werkstudent développement frontend',
    },
    company: 'Medizintechnik Kaasen GmbH',
    period: '09/2026 – 11/2026',
    points: [
      {
        de: 'Relaunch der Unternehmenswebsite in React als alleiniger Entwickler',
        en: 'Rebuilt the company website in React as the sole developer',
        fr: 'Refonte du site de l’entreprise en React, en tant que seul développeur',
      },
      {
        de: 'UX/UI-Konzeption und Umsetzung in wiederverwendbare Komponenten',
        en: 'UX/UI concept and implementation as reusable components',
        fr: 'Conception UX/UI et réalisation en composants réutilisables',
      },
    ],
  },
  {
    title: {
      de: 'Praktikant Frontend-Entwicklung',
      en: 'Frontend Development Intern',
      fr: 'Stagiaire développement frontend',
    },
    company: 'Think3DDD',
    period: '05/2026 – 08/2026',
    points: [
      {
        de: 'Neue Features, Komponenten und UI-Elemente für eine Webanwendung in React',
        en: 'New features, components and UI elements for a React web app',
        fr: 'Nouvelles fonctionnalités, composants et éléments d’interface pour une application React',
      },
      {
        de: 'Code Reviews und Versionsverwaltung mit Git im Team',
        en: 'Code reviews and version control with Git in a team',
        fr: 'Revues de code et gestion de versions avec Git en équipe',
      },
    ],
  },
  {
    title: {
      de: 'Freiberuflicher Frontend-Entwickler',
      en: 'Freelance Frontend Developer',
      fr: 'Développeur frontend freelance',
    },
    company: 'Gestguinee & Exam224',
    period: '01/2024 – 12/2025',
    points: [
      {
        de: 'Unternehmenswebsites mit React und Tailwind CSS',
        en: 'Company websites with React and Tailwind CSS',
        fr: 'Sites d’entreprise avec React et Tailwind CSS',
      },
      {
        de: 'Wireframes und Prototypen in Figma',
        en: 'Wireframes and prototypes in Figma',
        fr: 'Wireframes et prototypes dans Figma',
      },
    ],
  },
  {
    title: {
      de: 'IT-Techniker & Bankkassierer',
      en: 'IT Technician & Bank Teller',
      fr: 'Technicien informatique & caissier',
    },
    company: 'BSIC, Conakry',
    period: '02/2019 – 01/2021',
    points: [
      {
        de: 'Installation und Wartung von Windows-Arbeitsplätzen, First-Level-Support',
        en: 'Installed and maintained Windows workstations, first-level support',
        fr: 'Installation et maintenance de postes Windows, support de premier niveau',
      },
    ],
  },
]

export const education: { title: T; school: string; period: T }[] = [
  {
    title: {
      de: 'M.Sc. Mensch-Technik-Interaktion',
      en: 'M.Sc. Human-Technology Interaction',
      fr: 'Master Interaction humain-technologie',
    },
    school: 'Hochschule Ruhr West',
    period: {
      de: '09/2025 – voraussichtlich Ende 2027',
      en: '09/2025 – expected end of 2027',
      fr: '09/2025 – fin prévue : fin 2027',
    },
  },
  {
    title: {
      de: 'Bachelor Elektronikingenieur (in Deutschland anerkannt)',
      en: 'Bachelor in Electronic Engineering (recognised in Germany)',
      fr: 'Licence d’ingénieur en électronique (reconnue en Allemagne)',
    },
    school: 'Universität Gamal Abdel Nasser, Conakry',
    period: { de: '2013 – 2017', en: '2013 – 2017', fr: '2013 – 2017' },
  },
  {
    title: { de: 'Deutschkurse A2–C1', en: 'German courses A2–C1', fr: 'Cours d’allemand A2–C1' },
    school: 'Conakry, ÖSW Bochum & Hochschule Ruhr West',
    period: { de: '2021 – 2024', en: '2021 – 2024', fr: '2021 – 2024' },
  },
]

// ---------- Compétences ----------
export const skills: SkillGroup[] = [
  {
    label: { de: 'UX/UI Design', en: 'UX/UI Design', fr: 'Design UX/UI' },
    items: ['Figma', 'Wireframes', 'Prototyping', 'Responsive Design', 'Photoshop', 'Canva'],
  },
  {
    label: { de: 'Frontend', en: 'Frontend', fr: 'Frontend' },
    items: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'REST-APIs'],
  },
  {
    label: { de: 'KI-Werkzeuge', en: 'AI tools', fr: 'Outils IA' },
    items: ['Claude Code', 'Claude Design', 'GitHub Copilot'],
  },
  {
    label: { de: 'Werkzeuge', en: 'Tools', fr: 'Outils' },
    items: ['Git', 'GitHub', 'VS Code', 'Netlify'],
  },
]

export const learning: string[] = ['TypeScript', 'SQL', 'Supabase', 'Full Stack Open']

export const languages: { name: T; level: T }[] = [
  {
    name: { de: 'Französisch', en: 'French', fr: 'Français' },
    level: { de: 'Muttersprache', en: 'Native', fr: 'Langue maternelle' },
  },
  {
    name: { de: 'Deutsch', en: 'German', fr: 'Allemand' },
    level: { de: 'C1, fließend', en: 'C1, fluent', fr: 'C1, courant' },
  },
  { name: { de: 'Englisch', en: 'English', fr: 'Anglais' }, level: { de: 'C1', en: 'C1', fr: 'C1' } },
]

// ---------- À propos ----------
export const aboutIntro = {
  eyebrow: { de: 'Über mich', en: 'About me', fr: 'À propos' },
  title: {
    de: ['Wer ist ', 'Fassou?'],
    en: ['Who is ', 'Fassou?'],
    fr: ['Qui est ', 'Fassou ?'],
  } satisfies Record<Lang, [string, string]>,
}

export const about: T[] = [
  {
    de: 'Ich habe Elektronik in Conakry (Guinea) studiert und dort als IT-Techniker gearbeitet. Danach habe ich Deutsch bis C1 gelernt und studiere heute Mensch-Technik-Interaktion an der Hochschule Ruhr West.',
    en: 'I studied electronics in Conakry, Guinea, and worked there as an IT technician. I then learned German to C1 level, and today I study Human-Technology Interaction at Hochschule Ruhr West.',
    fr: 'J’ai étudié l’électronique à Conakry (Guinée) et j’y ai travaillé comme technicien informatique. J’ai ensuite appris l’allemand jusqu’au niveau C1, et j’étudie aujourd’hui l’interaction humain-technologie à la Hochschule Ruhr West.',
  },
  {
    de: 'Mich interessiert die Schnittstelle zwischen Mensch und Technik: Wie wird eine Oberfläche so klar, dass niemand darüber nachdenken muss? Diese Frage begleitet mich vom Entwurf in Figma bis zur letzten Zeile Code.',
    en: 'I care about the point where people meet technology: how does an interface become so clear that nobody has to think about it? That question follows me from the Figma draft to the last line of code.',
    fr: 'Ce qui m’intéresse, c’est le point de rencontre entre l’humain et la technologie : comment rendre une interface si claire que personne n’a besoin d’y réfléchir ? Cette question m’accompagne de la maquette Figma jusqu’à la dernière ligne de code.',
  },
]

// ---------- Contact ----------
export const contact = {
  title: {
    de: ['Lassen Sie uns ', 'sprechen'],
    en: ['Let’s ', 'talk'],
    fr: ['Parlons ', 'ensemble'],
  } satisfies Record<Lang, [string, string]>,
  text: {
    de: 'Ich suche eine Werkstudentenstelle im UX/UI-Design oder in der Frontend-Entwicklung – im Ruhrgebiet oder remote. Ich freue mich über Ihre Nachricht.',
    en: 'I’m looking for a working student role in UX/UI design or frontend development – in the Ruhr area or remote. I look forward to hearing from you.',
    fr: 'Je cherche un poste de Werkstudent en design UX/UI ou en développement frontend – dans la Ruhr ou à distance. Écrivez-moi, je serai ravi d’échanger.',
  } satisfies T,
}

export const extraLinks: Link[] = []
