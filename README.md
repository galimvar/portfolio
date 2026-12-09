# Portfolio · Rémy Lagarre

> Développeur web fullstack junior en reconversion, après plus de dix ans à concevoir des jeux et des escape games. Ce portfolio se visite de deux façons : en accès direct, ou comme une aventure guidée par Galimvar, mage de bataille.

[![CI](https://github.com/galimvar/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/galimvar/portfolio/actions/workflows/ci.yml)
[![Netlify Status](https://api.netlify.com/api/v1/badges/9cf7dac2-9d37-4742-bf49-c89bae0bb061/deploy-status)](https://app.netlify.com/projects/remy-lagarre/deploys)

🔗 **Site en ligne :** [remy-lagarre.netlify.app](https://remy-lagarre.netlify.app)

<table>
	<tr>
		<td><img src="docs/screenshots/direct.webp" alt="L'accueil en accès direct : le nom de Rémy Lagarre, son titre et sa phrase de présentation sur un fond sombre, sous la navigation." /></td>
		<td><img src="docs/screenshots/aventure.webp" alt="L'accueil en mode aventure : le même contenu devant le décor peint d'une auberge aux chandelles, avec les chapitres de l'aventure dans la navigation et le portrait de Galimvar en bas à droite." /></td>
	</tr>
	<tr>
		<td align="center"><strong>Accès direct</strong> : tout le portfolio sur une page</td>
		<td align="center"><strong>Mode aventure</strong> : le même contenu, mis en scène</td>
	</tr>
</table>

## Deux façons de visiter, un seul contenu

À l'arrivée, le visiteur choisit, et peut changer à tout moment avec l'interrupteur de l'en-tête.

- **Accès direct** : Profil, Compétences, Projets, FAQ et Contact sur une seule page, pour un recruteur pressé.
- **Mode aventure** : les mêmes sections deviennent six chapitres à découvrir, chacun dans son décor peint et animé (l'auberge, le village natal, la tour du mage, la guilde, le temple de l'oracle, la porte du village). Galimvar propose une visite guidée, une carte permet de voyager entre les chapitres, et trois objets secrets cachent chacun un mini-jeu.

Les textes sont strictement les mêmes dans les deux modes : seule la mise en scène change.

## Points techniques

- **React 19 et Vite, sans bibliothèque d'interface** : CSS Modules et variables CSS (`src/styles/tokens.css`), animations limitées à `transform` et `opacity`, avec un repli `prefers-reduced-motion` partout.
- **Performance** : le code de l'aventure et la page Projet ne sont chargés qu'à la demande. L'accès direct ne télécharge pas l'aventure.
- **Référencement et partage** : chaque page Projet est pré-rendue en HTML, avec ses balises Open Graph, son image de partage, un `sitemap.xml` et un `robots.txt`.
- **Accessibilité** : navigation complète au clavier, passe au lecteur d'écran NVDA, contrastes mesurés sur chaque décor, typographie française avec espaces insécables.
- **Tests** : plus de 800 tests avec Vitest et Testing Library, dont un test par texte pour la typographie. Les faux objets du navigateur (`IntersectionObserver`, `ResizeObserver`, `<dialog>`) se comportent comme les vrais.
- **Intégration continue** : à chaque pull request, lint, format, tests et build, puis **Lighthouse dans les deux modes**. Sous 90 dans l'une des quatre catégories, la fusion est bloquée.

## Stack

| Domaine          | Outils                                                   |
| ---------------- | -------------------------------------------------------- |
| Front-end        | React 19, React Router, Vite, CSS Modules                |
| Qualité          | oxlint, Prettier, Vitest, Testing Library, Lighthouse CI |
| Workflow         | Git (branches protégées), Conventional Commits, husky    |
| CI / Déploiement | GitHub Actions, Netlify (déploiement continu sur `main`) |
| Formulaire       | Netlify Forms                                            |

## Architecture

```text
src/
├── content/     textes du site (sections, profil, FAQ, répliques de Galimvar…)
├── data/        les projets, et les fonctions qui les filtrent
├── services/    accès aux projets (Promise, prêt pour une future API)
├── mode/        le mode de visite, mémorisé
├── opening/     la première scène de l'aventure
├── adventure/   visite guidée, voyage, carte, objets secrets et mini-jeux
├── ambiances/   un décor par chapitre, chargé à la demande
├── components/  composants d'interface
├── pages/       accueil, page Projet, page introuvable
├── hooks/       hooks réutilisables
├── seo/         métadonnées de partage
└── test/        configuration et faux objets du navigateur
```

## Lancer le projet en local

Prérequis : Node.js (version indiquée dans [`.nvmrc`](.nvmrc)).

```bash
npm install
npm run dev           # serveur de développement
npm test              # tests (Vitest)
npm run lint          # analyse statique (oxlint)
npm run format:check  # mise en forme (Prettier)
npm run build         # build de production dans dist/, pages Projet pré-rendues
```

## Workflow

- `main` : production, déployée automatiquement par Netlify.
- `dev` : branche d'intégration.
- `feat/*`, `fix/*`, `chore/*`, `docs/*` : branches de travail, fusionnées dans `dev` par pull request.

Les deux branches principales sont protégées : il faut passer par une pull request, et la CI (tests et Lighthouse compris) doit être verte. Les messages de commit suivent les [Conventional Commits](https://www.conventionalcommits.org/fr/), vérifiés à chaque commit. Les versions suivent le [SemVer](https://semver.org/lang/fr/) et sont listées dans le [CHANGELOG](CHANGELOG.md) et les [releases](https://github.com/galimvar/portfolio/releases).

Le détail du workflow (cycle d'une fonctionnalité, Lighthouse, publication d'une version) est décrit dans [CONTRIBUTING.md](CONTRIBUTING.md). Les décisions de design sont consignées dans [docs/design.md](docs/design.md).

## Développement assisté par IA

Ce portfolio est mon premier projet entièrement développé avec un agent IA, [Claude Code](https://claude.com/claude-code) (Anthropic), utilisé comme binôme de programmation :

- **Mon rôle :** conception, choix techniques, identité visuelle, contenus, relecture et validation de chaque pull request, et l'écriture de la logique qui porte une décision : les filtres et le carrousel des projets, la visite guidée (un réducteur), le voyage entre les chapitres, la logique des trois mini-jeux, la validation du formulaire de contact, le suivi du chapitre en cours ou encore les métadonnées de partage.
- **Le rôle de l'agent :** configuration et outillage, code d'interface répétitif, tests, relecture de mon code, explications sur les alternatives et leurs compromis.

Les commits écrits à deux portent la mention `Co-Authored-By`, ce qui rend la collaboration traçable dans l'historique. J'ai fait ce choix par transparence et parce que savoir travailler efficacement avec ces outils fait désormais partie du métier.

## Licence

Le code est sous licence [MIT](LICENSE). Les contenus personnels (textes, photos, captures, illustrations) restent ma propriété.
