# CLAUDE.md : contexte du projet pour Claude Code

Portfolio de Rémy Lagarre, développeur web fullstack junior en reconversion. C'est sa porte d'entrée dans le monde professionnel : le code, le dépôt et le workflow doivent faire pro. C'est aussi son premier projet développé avec un agent IA.

Maquettes fil de fer : `C:\Users\Galimvar\Downloads\wirefram portfolio*.png` (accueil, projets, page projet, arborescence).

## Stack et commandes

React 19 + React Router · Vite · oxlint · Prettier · Vitest + Testing Library · husky + lint-staged + commitlint · GitHub Actions · Netlify.

```bash
npm run dev           # serveur de développement
npm test              # tests (Vitest)
npm run lint          # oxlint
npm run format:check  # Prettier
npm run build         # build de production
```

## Règles de collaboration

- **Rémy valide tout ce qui est visuel** (polices, couleurs, thème, maquettes) et tous les contenus. Ne jamais coder d'interface stylée sans validation préalable.
- Décisions de design validées : `docs/design.md`. Toute nouvelle décision visuelle y est consignée.
- Mode pédagogique : Claude écrit la configuration et le code répétitif. La logique qui porte une décision de conception est laissée en `TODO(human)` pour Rémy, puis Claude fait une revue courte.
- **Demander confirmation avant chaque push, création de PR ou modification de réglage GitHub.** Claude ne merge jamais : Rémy merge toutes les PR.
- Les commits écrits avec Claude se terminent par la ligne `Co-Authored-By`.

## Workflow Git

- `main` : production (Netlify) · `dev` : intégration. Les deux sont protégées : PR obligatoire et CI verte.
- Branches de travail créées depuis `dev` : `feat/…`, `fix/…`, `chore/…`, `docs/…` → PR vers `dev`. Pour une version : PR `dev` → `main`, puis tag SemVer et GitHub Release.
- Messages au format Conventional Commits, en anglais. Mettre à jour la section `[Unreleased]` de `CHANGELOG.md` pour tout changement visible.
- Processus complet (méthodes de fusion, publication, rétro-fusion) : voir `CONTRIBUTING.md`.

## Conventions techniques

- **Architecture** : `src/content/` (données statiques : sections), `src/mode/` (mode de visite), `src/opening/` (première scène de l'aventure : géométrie du feu, séquence), `src/ambiances/` (un décor par chapitre, déclaré dans `registry.js` et chargé à la demande), `src/hooks/` (hooks réutilisables), `src/components/`, `src/pages/`, `src/test/` (setup et outils de test).
- **Deux modes, un seul contenu** : tout ce qui relève de la mise en scène (décors, Galimvar, écran d'ouverture) n'existe qu'en mode aventure. Jamais de contenu réservé à un seul mode.
- **Animations** : uniquement `transform` et `opacity` (plus `stroke-dashoffset` pour les tracés SVG, comme les chemins de la carte), toujours un repli `prefers-reduced-motion`. Pas de fonctionnalité CSS ou JS qui ne soit pas Baseline sans `@supports` ou repli (vérifier sur MDN ou caniuse).
- **Suivi du pointeur** : passer par `usePointer` (une lecture par image) et écrire des variables CSS plutôt que de l'état React.
- **Tests** : les faux objets de `src/test/` doivent se comporter comme le vrai navigateur (par exemple, `observe(null)` lève une erreur). Un test doit pouvoir échouer : le faire échouer une fois avant de le croire.

## Suivi

Issues et milestones GitHub. Chaque PR référence son issue (`Closes #n`, ou `Refs #n` si l'issue n'est pas entièrement traitée).

## Feuille de route

| Version | Contenu                                                                                                                                                |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| v0.1    | Fondations : outillage, CI, Netlify, dépôt GitHub et protections                                                                                       |
| —       | Phase design : questionnaire, maquettes, validation, `docs/design.md` et `tokens.css`                                                                  |
| v0.2    | Squelette et routes, mode de visite mémorisé, lien actif et en-tête collant, système d'ambiances, navigation mobile (#10)                              |
| v0.3    | Données (`data/projects.js` derrière `services/projectsService.js`), filtres, carrousel                                                                |
| v0.4    | Page Projet                                                                                                                                            |
| v0.5    | Aventure : carte et voyage entre les chapitres, Galimvar (menu, visite guidée `useTour`), objets secrets, dernière section active en bas de page (#11) |
| v0.6    | Contenus : Profil, Compétences, FAQ, Contact (Netlify Forms)                                                                                           |
| v0.7    | L'aventure se découvre : choix du mode à l'arrivée (#18), chapitres à découvrir en aventure (#80), favicon (#84)                                       |
| v0.8    | Les ambiances : un décor animé par chapitre (#12, #14 à #17), puis les cachettes des objets secrets (#77)                                              |
| v0.9    | Qualité : performance (aventure chargée à la demande), accessibilité, référencement et partage, navigateurs, Lighthouse ≥ 90                           |
| v1.0    | Mise en ligne : relecture finale des contenus, README avec capture, annonce                                                                            |
