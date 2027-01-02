# DTC — Conception technique

## Référentiel actualisé — 31/12/2026
Angular 22.3.2, TypeScript 6, Node 24, composants standalone, routes lazy, SSG, TitleStrategy, moteurs locaux. Branche isolée, noindex. Lockfile et préfixe Pages à finaliser.

Lockfile v3 versionné, npm ci en lecture seule, build SSG à la racine et sous /nicolas-schirmer-pro/. Design tokens et composants standalone. Playwright installé séparément : verrouillage du tooling à compléter.

GO technique périmètre testé ; NO-GO publication. Les réserves ci-dessus prévalent sur les mentions historiques.
Preuve : https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52993483522

## Décision branding (02/01/2027)
Centraliser le nom et la signature dans `angular/src/site-brand.ts` ; aligner le document HTML initial et les métadonnées SSR. Conserver routes, URL canonique, dépôt, base-href et conditions de publication.

Les anciens chemins de pages sont conservés par des fichiers d’alias statiques dans `angular/public/` (meta refresh relatif, lien de secours, canonical absolu, noindex). Aucun serveur de redirection ni changement de base d’hébergement.

## Palette éditoriale MS Banking Consulting (02/01/2027)
Tokens CSS partagés : bleu pastel #D8EAF8 pour en-tête et accueil, #EDF5FC pour le fond, #E2EFFA pour le pied de page, #15527B pour actions et liens, #142D45 pour le texte. Cartes blanches, contour de contrôles #6A8AA5. Aucun changement de routage, données, permissions ou API. Tests Playwright étendus aux contrastes et aux surfaces effectivement rendues. Publication soumise à qualification.
