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


### Qualification SSG et sécurité — 31/12/2026
- Run 52987606970 : 9 routes pré-rendues, 36 contrôles statiques et 14 contrôles navigateur réussis ; initial 233.56 kB / transfert estimé 64.56 kB contre 250.33 / 68.60 auparavant.
- Run 52987963105 : qualification réussie ; audit global 24 (19 modérées, 5 élevées), audit --omit=dev 0. ANG-ANO-01 validée ; ANG-ANO-02 ouverte pour chaîne de build. Angular CLI/build 22.3.2 proposé par npm, changement majeur à qualifier séparément ; aucune mise à jour forcée.
- GO périmètre testé, NO-GO publication : audit chaîne de build, IQC, base GitHub Pages et autorisation restent à traiter.


### Candidat Angular 22 — qualification du 31/12/2026
- Run 52988363304, commit 55e11377d2e5b6c436de63a74b9285e5ef3ac113 : succès compilation, 9 routes SSG, contrôles statiques et navigateur (50 contrôles planifiés).
- Audit npm global et --omit=dev : 0 vulnérabilité signalée, contre 24 globales auparavant. ANG-ANO-02 corrigée sur le candidat uniquement, sous réserve de reproductibilité.
- Initial 238.16 kB (+1.97% vs 233.56), transfert estimé 65.53 kB (+1.50%). Objectif de poids non atteint, compromis accepté par Architecte pour la sécurité.
- GO technique candidat sur périmètre testé ; NO-GO publication : lockfile reproductible, parité visuelle/fonctionnelle complète, IQC et GitHub Pages à qualifier. Aucun merge.


## 31 décembre 2026 — Qualification Angular, incrément SEO et responsive

- Run [52991930519](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52991930519) : succès SEO, sitemap, robots et audio.
- Run [52992000814](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52992000814) : succès des contrôles responsive sur neuf routes et trois résolutions, accessibilité structurelle, calculatrices et Atlas de base.
- Run [52992121366](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52992121366) : recette Atlas enrichie et navigation en attente de résultat au moment de la rédaction.
- Audio déplacé sans modification du blob Git. Pipeline historique isolé sur la branche Angular. Couverture historique complète non démontrée.
- GO technique limité au commit 031392db0abda57d9722130ac9ab952930cbeef1 ; NO-GO publication. IQC composite non calculé faute de mesures complètes.

- Complément : run 52992121366 terminé avec succès ; confidentialité FAQ, matching, absence de résultat résiduel, navigation et retour arrière validés sur le périmètre testé. GO technique au commit dc53137a30f9b0e5661340d3f0f6f23df7026940 ; publication toujours NO-GO.

## Qualification reproductibilité, accessibilité et préfixe Pages

- Run [52993483522](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52993483522), commit 29519d5bda6b5cf437380284885e14a12049a1f4 : succès complet, npm ci, compilation SSG, SEO, recette navigateur à la racine et sous /nicolas-schirmer-pro/.
- 9 routes x 3 largeurs pour chaque base, clavier et focus, lecture/pause audio, calculateurs, Atlas, 9 liens internes par base. 8/8 couples de tokens contrastés (6.60 à 15.27:1, seuil 4.5:1). Correction du calcul hex abrégé validée. Pas de certification WCAG exhaustive.
- Lockfile version 3 commité ; CI lecture seule. GO technique sur le périmètre testé ; NO-GO publication réelle : Pages, autorisation, smoke test public, IQC composite et parité exhaustive restent ouverts.

## 02/01/2027 — Identité MS Banking Consulting

- Candidat Angular uniquement : marque dans l’en-tête, accueil, pied, titres et Open Graph. Identité personnelle, parcours, contact et routes conservés.
- Contrôles Playwright ajoutés sur les neuf routes (SSR sans JavaScript, navigateur avec JavaScript et préfixe Pages). CI à vérifier sur la PR de branding, puis revue visuelle et qualification indépendante.
- La capture du sponsor indique Pages en ligne et source GitHub Actions ; elle ne prouve pas l’identité du paquet Angular effectivement servi. Le verdict de publication reste inchangé faute de preuve du paquet public et d’autorisation.
- Aucun verdict GO sur ce nouvel incrément avant exécution ; disponibilité juridique et domaines non attestés.

- Compatibilité : les huit liens historiques `.html` ont été relevés sur le site effectivement publié le 02/01/2027. Ajout d’alias statiques à destination des routes Angular, avec contrôle du contenu, de la redirection et des canoniques. Nouvelle qualification requise sur le commit qui les introduit.

## 02/01/2027 — Vérification des preuves CI du candidat MS Banking Consulting

- Commit applicatif `3cb5e59b291f24413dd8a962e86d7a8de1c2cf88`, PR #5 : [run 53223965743](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/53223965743), job build réussi ; publication délibérément ignorée (PR, pas de lancement manuel sur main).
- Journaux consultés : 9 HTML statiques ; 9 routes × 3 largeurs × 2 bases (54 contrôles responsive), 8 couples de contraste par base, 9 liens internes par base, 8 alias historiques par base, calculatrices et Atlas. SEO SSR, canoniques des alias, robots/sitemap et audio contrôlés. Les scripts exécutés contrôlent également MS Banking Consulting, l’expérience 25+ ans et l’URL LinkedIn confirmée par Nicolas.
- Artefact `angular-pages-verified` disponible (ID 18435033477), associé au commit applicatif testé. Audit JSON global et runtime : zéro signalement ; le journal de l’installation additionnelle de Playwright affiche néanmoins « 1 high severity vulnerability ». Écart à analyser sur l’arbre de dépendances de test avant qualification de sécurité globale ; ne pas assimiler l’audit JSON à une absence certifiée de risque.
- GO pour les contrôles CI effectivement exécutés ; qualification globale et publication restent NO-GO : revue visuelle et parité exhaustive, IQC, analyse de l’écart d’audit, autorisation et vérification du contenu public encore nécessaires. Aucune fusion ni publication. Mise à jour documentaire uniquement.

## Palette bleu pastel — 02/01/2027
- Implémentation candidate c2b286f3ddb87da0340b357bf4f6a98356f52011 ; contrastes calculés à partir des tokens : texte principal/pastel 11,43:1, texte secondaire/pastel 5,61:1, accent/pastel 6,75:1, accent/blanc 8,32:1. Les tests navigateur étendent le contrôle aux surfaces pastel et vérifient les trois fonds effectivement rendus. Exécution CI et revue visuelle à confirmer. Aucun déploiement.

## Correction du nom — 02/01/2027
Le sponsor confirme **NS Banking Consulting** (initiales Nicolas Schirmer) et non l’ancienne appellation. Le changement couvre le nom éditorial, les métadonnées et les assertions de test. La palette pastel est inchangée (CI du candidat précédent : run 53224548640 réussi). Les preuves historiques portant l’ancienne appellation sont conservées ; une nouvelle qualification du candidat corrigé est requise. L’URL publique et les branches techniques existantes ne sont pas renommées. La PR #6 d’hébergement direct doit être réalignée avant toute bascule : son ancienne cible n’est pas approuvée. Aucun déploiement.
