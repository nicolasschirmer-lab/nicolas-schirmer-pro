# Qualification V1 publique — 31/12/2026

Source : archive V3 qualifiée. Neuf pages statiques et ressources conservées.

| Contrôle | Résultat local |
|---|---|
| Node — calculs, Atlas, limites, confidentialité, rotation | 5/5 réussis |
| Python — structure, liens, métadonnées, sitemap et audio | 3/3 réussis |
| Recette navigateur | 4/4 réussis : trois largeurs, navigation, calculateurs, Atlas |
| Pipeline GitHub Actions | Job qualification 12/12 réussi ; publication en échec : [run 52884748689](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52884748689) |
| GitHub Pages | HTTP 404 confirmé ; configure-pages échoue Not Found, activation administrateur requise |
| LinkedIn | URL non vérifiée |
| Google Search Console | Non configurée |

Qualification partielle seulement : aucun verdict de qualification globale sans preuve d’exécution des contrôles restants. Consultez BACKLOG.md pour les exigences et anomalies ouvertes.

Suivi de la recette finale : [issue #1](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/issues/1).

## Requalification de l’incident de publication — 31/12/2026
- Correctif 4912624 : déploiement après succès de la qualification, contrôle HTTP 200 et identité des fichiers publics. [Journal du job publication](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52884748689/job/163722249255) : configure-pages échoue (Get Pages site failed / Not Found), les étapes de publication et smoke test sont ignorées.
- 12/12 tests applicatifs réussis sur le correctif. Revue clavier, contraste et lecture/continuité audio encore partielle. Aucun test de production positif.
- **Sentinelle : NON QUALIFIÉ GLOBAL / NO GO PUBLICATION.** ANO-05 demeure ouverte. Activer la source GitHub Actions, relancer puis vérifier le smoke test public avant clôture.


## Qualification Angular — 31/12/2026

- Compilation confirmée : run 52986224773, commit 53403b6.
- Recette Angular : run 52986434569, compilation OK, tests navigateur non exécutés (Playwright 1.51.1 incompatible Ubuntu 26.04).
- ANG-ANO-01 : environnement CI corrigé par pin Ubuntu 24.04, commit 7a4e310 ; validation en attente, run 52986641188.
- ANG-ANO-02 : npm signale 19 vulnérabilités modérées et 6 élevées ; analyse des dépendances et de leur exposition requise. Rapport JSON prévu en artefact.
- Qualification historique : run 52986434639 réussi ; ne couvre pas le pilote Angular.
- IQC non mesuré ; NO-GO publication ; aucun déploiement.
