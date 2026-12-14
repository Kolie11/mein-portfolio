# Portfolio – Fassou Mathias Kolie

Portfolio en **React + TypeScript + Tailwind CSS** (Vite), en allemand, anglais et français, avec thème clair et sombre.

## Démarrer en local

```bash
npm install
npm run dev
```

Ouvre ensuite l'adresse affichée (en général http://localhost:5173).

## Modifier le contenu

**Tout le texte du site est dans `src/content.ts`.** Tu n'as pas besoin de toucher aux composants.

Chaque texte existe en trois langues :

```ts
title: { de: 'Projekte', en: 'Work', fr: 'Projets' },
```

Si tu oublies une langue, TypeScript affiche une erreur au build : c'est voulu, pour qu'aucun texte ne manque.

Ce que tu peux changer facilement :

| Quoi | Où, dans `src/content.ts` |
|---|---|
| Nom, e-mail, GitHub, LinkedIn, téléphone | `profile` |
| Ta photo | Mets l'image dans `public/` (ex. `public/photo.jpg`) puis écris `photo: '/photo.jpg'` |
| Le texte du haut de page, les pastilles autour de la photo | `hero` |
| Les chiffres sous le haut de page | `stats` |
| Les mots du bandeau défilant | `marquee` |
| Les services (liste numérotée) | `services` |
| Les projets (études de cas) | `caseStudies` : copie un bloc `{ ... }` pour en ajouter un |
| Une capture d'écran de projet | Mets l'image dans `public/projects/` puis écris `image: '/projects/kaasen.png'` |
| Parcours, formation | `jobs`, `education` |
| Compétences, ce que tu apprends, langues | `skills`, `learning`, `languages` |
| À propos, contact | `about`, `contact` |

Un champ laissé vide (`''`) est caché automatiquement (par exemple `linkedin` ou `phone`).

**Ton CV :** remplace `public/Lebenslauf_Fassou_Kolie.pdf` par la nouvelle version, avec le même nom.

**Les couleurs et polices :** dans `src/index.css`. Le bloc `@theme` contient le thème sombre, le bloc `[data-theme='light']` le thème clair.

**L'ordre des sections :** dans `src/App.tsx`.

## Mettre en ligne sur Netlify

Le fichier `netlify.toml` est déjà prêt.

1. Mets le projet sur GitHub (un nouveau repository).
2. Sur Netlify : *Add new site → Import an existing project* → choisis le repository.
3. Netlify lit `netlify.toml` et lance `npm run build` tout seul.

Après chaque `git push`, le site se met à jour automatiquement.

## À vérifier avant de publier

- [ ] Les textes des études de cas correspondent exactement à ce que tu as fait.
- [ ] Kaasen t'autorise à montrer le site et à parler du projet.
- [ ] Ajouter l'année de Cambridge Rentals (`period`).
- [ ] Ajouter ton lien LinkedIn.
- [ ] Ajouter des captures d'écran des projets, avec l'accord des entreprises.

## Structure

```
src/
  content.ts        ← tout le contenu (à modifier)
  types.ts          ← la forme des données
  lang.tsx          ← le changement de langue DE/EN/FR
  theme.tsx         ← le thème clair/sombre
  App.tsx           ← l'ordre des sections
  components/       ← une section par fichier
public/
  Lebenslauf_Fassou_Kolie.pdf
  favicon.svg
```
