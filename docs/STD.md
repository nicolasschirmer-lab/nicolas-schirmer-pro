# STD — Spécifications de tests détaillées

## Référentiel actualisé — 31/12/2026
Run 52988363304 : neuf routes SSG, contrôles statiques et navigateur (50 planifiés), financement 20000→18000, DSO 36 jours, Atlas FAQ et rapprochement, erreurs navigateur. Audit npm 0 global/runtime. Poids 238.16 kB vs 233.56. Tests approfondis et IQC non mesurés.

Run 52993483522 réussi : 9 routes x 3 largeurs par base, 9 liens par base, 8/8 contrastes (6.60–15.27), focus, audio, Atlas et calculateurs. Anomalie hex abrégé corrigée et requalifiée. Pas de certification WCAG exhaustive.

GO technique périmètre testé ; NO-GO publication. Les réserves ci-dessus prévalent sur les mentions historiques.
Preuve : https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52993483522

## Contrôles PRO-BRAND-01
Tests `angular/tests/seo.cjs` et `angular/tests/browser.cjs` étendus. Attendre la preuve CI et une revue visuelle (mobile/desktop) avant qualification globale.

PRO-BRAND-03 : vérifier huit fichiers `.html`, canonical et lien de secours, URL finale et identité cible dans Chromium aux deux préfixes.
