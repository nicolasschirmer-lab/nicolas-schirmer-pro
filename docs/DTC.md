# DTC — Conception technique

## Référentiel actualisé — 31/12/2026
Angular 22.3.2, TypeScript 6, Node 24, composants standalone, routes lazy, SSG, TitleStrategy, moteurs locaux. Branche isolée, noindex. Lockfile et préfixe Pages à finaliser.

Lockfile v3 versionné, npm ci en lecture seule, build SSG à la racine et sous /nicolas-schirmer-pro/. Design tokens et composants standalone. Playwright installé séparément : verrouillage du tooling à compléter.

GO technique périmètre testé ; NO-GO publication. Les réserves ci-dessus prévalent sur les mentions historiques.
Preuve : https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52993483522

## Décision branding (02/01/2027)
Centraliser le nom et la signature dans `angular/src/site-brand.ts` ; aligner le document HTML initial et les métadonnées SSR. Conserver routes, URL canonique, dépôt, base-href et conditions de publication.

Les anciens chemins de pages sont conservés par des fichiers d’alias statiques dans `angular/public/` (meta refresh relatif, lien de secours, canonical absolu, noindex). Aucun serveur de redirection ni changement de base d’hébergement.

## ADR — hébergement direct
Nouveau dépôt et adresse de publication visés : `nicolasschirmer-lab/ms-banking-consulting` et `/ms-banking-consulting/`. Le dépôt historique est conservé sans renommage, sans publication automatique ni redirection imposée. Le code cible est préparé sur branche distincte ; une seule source active après bascule. Build SSG et tests à racine et au nouveau préfixe, métadonnées/alias/sitemap cohérents ; workflow de publication limité au dépôt cible sur main via déclenchement manuel.
