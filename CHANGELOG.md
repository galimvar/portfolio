# Changelog

Toutes les évolutions notables de ce projet sont consignées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/)
et le projet respecte le [Versionnage sémantique](https://semver.org/lang/fr/).

## [Unreleased]

### Ajouté

- Navigation compacte sur mobile : un bouton « Menu » affiche les liens et l'interrupteur de mode.

- Ambiance de l'auberge : une bougie dont la flamme vacille à l'approche de la souris ou du doigt.

- Système d'ambiances en mode aventure : un décor animé par chapitre, chargé à la demande, avec la nuit étoilée comme premier décor.

- Lien actif dans la navigation : la section en cours de lecture est mise en évidence et annoncée aux lecteurs d'écran.
- En-tête collant en haut de l'écran pendant le défilement.

- Squelette de l'application : routes `/`, `/projets/:slug` et page introuvable, en-tête, six sections.
- Interrupteur entre le mode aventure et l'accès direct, qui change les noms des sections.
- Tokens de design (palette, typographie, espacements) et polices auto-hébergées (Cinzel, Alegreya Sans).
- `docs/design.md` : concept, modes de visite, chapitres, palette et typographie validés.
- `CONTRIBUTING.md` : workflow Git, conventions de commit et processus de publication.

## [0.1.1] - 2026-11-27

### Ajouté

- Mise en ligne sur Netlify : production (`main`), recette (`dev`) et aperçu pour chaque pull request.
- `CLAUDE.md` : contexte du projet pour les sessions Claude Code.

### Modifié

- README : lien vers le site en ligne, badge CI relié au dépôt et section « Développement assisté par IA » finalisée.

## [0.1.0] - 2026-11-27

### Ajouté

- Initialisation du projet React + Vite.
- Outillage qualité : oxlint, Prettier, Vitest + Testing Library.
- Hooks Git : husky, lint-staged, commitlint (Conventional Commits).
- CI GitHub Actions : lint, format, tests et build sur chaque PR.
- Configuration de déploiement Netlify (repli SPA).
- Templates d'issue et de pull request, licence MIT.

[Unreleased]: https://github.com/galimvar/portfolio/compare/v0.1.1...HEAD
[0.1.1]: https://github.com/galimvar/portfolio/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/galimvar/portfolio/releases/tag/v0.1.0
