# Backlog — Site professionnel Nicolas Schirmer

Pilotage BA Banking Assistant / Sentinelle : exigences, qualification, anomalies et preuves. Ce registre est versionné ici ; synchronisation avec BA Banking Assistant à réaliser si aucun connecteur de projet n’est disponible.

| ID | User story / exigence | Critère d’acceptation | Statut | Preuve |
|---|---|---|---|---|
| PRO-01 | En tant que recruteur, identifier rapidement le profil | Accueil et parcours avec expertise crédit, affacturage, IMX | Qualifié localement | Structure des 9 pages |
| PRO-02 | Comprendre les compétences et études de cas | Pages métier et cas accessibles | Qualifié localement | Liens et titres |
| PRO-03 | Découvrir BA Banking Assistant et Copro Optimizer | Prototypes clairement identifiés | Qualifié localement | applications.html |
| PRO-04 | Essayer des calculs bancaires | Financement et DSO, entrées limites contrôlées | Qualifié localement | 2 tests Node |
| PRO-05 | Interroger Atlas | FAQ locale, repli et refus des informations privées | Qualifié localement | 2 tests Node |
| PRO-06 | Trouver le profil via moteur de recherche | Métadonnées, URLs canoniques, sitemap, robots | Qualifié structurellement | Test Python ; indexation non garantie |
| PRO-07 | Contacter Nicolas | Lien professionnel exact et accessible | À confirmer | URL LinkedIn à valider |
| PRO-08 | Consulter sur mobile et desktop | Navigation, clavier, calculs, FAQ et audio | Partiellement qualifié | Chromium 4/4 ; clavier/contraste/audio à compléter |
| PRO-09 | Déployer sur GitHub Pages | HTTP 200, neuf pages accessibles | Bloqué (ANO-05) | HTTP 404 ; configuration Pages requise |
| PRO-10 | Contrôler les régressions | CI automatique et résultats visibles | Tests qualifiés | [Run CI/CD](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52884748689), 12/12 ; job publication en échec |
| PRO-11 | Fournir un CV téléchargeable | PDF autorisé pour publication, contrôlé et accessible | À faire | Validation du CV public avant diffusion |
| PRO-12 | Référencer dans Google Search Console | Propriété vérifiée et sitemap soumis | À faire | Accès propriétaire requis |
| PRO-13 | Suivre ce projet dans BA Banking Assistant | Backlog, tests et anomalies synchronisés | Suivi documentaire synchronisé | Import dans interface BA non attesté |

## Anomalies et risques ouverts
- A-01 : URL LinkedIn non vérifiée. Valider le profil exact avant diffusion auprès des recruteurs.
- A-02 : recette Chromium réussie ; contrôle visuel, clavier, contraste et audio encore partiels.
- A-03 : indexation Google et publication Pages distinctes du commit GitHub.
- A-04 : Copro Optimizer présenté comme projet, pas comme service déployé.

Suivi opérationnel : [issue #1](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/issues/1).

- ANO-05 (bloquante, ouverte) : le site répond HTTP 404. Le nouveau job publication échoue à configure-pages (Get Pages site failed / Not Found) ; choisir GitHub Actions dans Settings > Pages, relancer et contrôler le contenu public. [Preuve](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52884748689/job/163722249255).

## Atlas V2 — Lot rapprochement de missions
| ID | User story | Acceptation | Statut |
|---|---|---|---|
| WEB-61 | En tant que recruteur, analyser une offre | Formulaire local, limite 6000 caractères | Développé, qualification en attente |
| WEB-62 | Comprendre les correspondances | Compétences documentées, preuves, inconnues, aucun score inventé | Développé, qualification en attente |
| WEB-64 | Protéger le texte de mission | Pas de transmission ni persistance applicative | Développé, contrôle à compléter |
| WEB-66 | Qualifier Atlas | Quatre tests unitaires et scénario navigateur direct/navigation interne | Tests écrits, CI à vérifier |
| WEB-67 | Évaluer la pertinence | Corpus représentatif, négations, niveaux, exigences obligatoires | À faire |

Sentinelle : risque ouvert de faux positifs lexicaux ; pas de décision automatique de recrutement. Publication bloquée tant que la qualification et Pages ne sont pas validés. Synchronisation interface BA Assistant non attestée.

## Migration Angular — pilote isolé
| ID | Exigence | Acceptation | Statut |
|---|---|---|---|
| PRO-ANG-01 | Socle Angular 22 / TypeScript 6 | Build reproductible, lockfile, CI | Build validé ; lockfile restant |
| PRO-ANG-02 | Design System commun | Navigation, composants accessibles, identité conservée | À faire |
| PRO-ANG-03 | Migrer les neuf pages | Parité fonctionnelle, liens historiques conservés | 9 routes validées ; accueil complet et anciens liens à finaliser |
| PRO-ANG-04 | Migrer Atlas, audio et calculateurs | Tests de non-régression | Atlas et calculateurs validés ; audio restant |
| PRO-ANG-05 | SEO | Prérendu, canonical, sitemap, métadonnées par page | SSG et descriptions validés ; canonical/sitemap restants |
| PRO-ANG-06 | Qualification | IQC avant/après, mobile, accessibilité, rollback, Sentinelle | 50 contrôles réussis ; IQC et recette approfondie restants |

Le pilote est noindex, non publié; main inchangée. Version Angular choisie par le Tech Lead, compatibilité à vérifier. Publication Pages toujours bloquée indépendamment de la migration.

## Incréments complémentaires
| ID | Exigence | Acceptation | Statut |
|---|---|---|---|
| PRO-ANG-07 | Sécurité Angular 22 | Audit npm global et runtime, non-régression | GO candidat : 0 signalement, run 52988363304 |
| PRO-ANG-08 | Reproductibilité | Lockfile versionné, npm ci, audit sur arbre figé | À faire |
| PRO-ANG-09 | Déploiement statique | Préfixe Pages, anciens liens, HTTP 200 | Bloqué Pages ; non publié |

Référence de qualification : https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52988363304. GO technique candidat, NO-GO publication. Aucun merge.

## Identité éditoriale — 02/01/2027

| ID | Exigence | Acceptation | Statut |
|---|---|---|---|
| PRO-BRAND-01 | Afficher NS Banking Consulting sur le candidat Angular | En-tête, accueil, pied de page, titres et métadonnées des 9 routes ; parcours et contact de Nicolas conservés | Nom NS confirmé ; nouvelle CI et revue visuelle à réaliser |
| PRO-BRAND-02 | Vérifier disponibilité commerciale | Antériorités à l’identique et similaires, noms de domaine, validation du sponsor avant frais ou lancement | À faire ; aucun achat ni dépôt de marque |
| PRO-BRAND-03 | Préserver les liens historiques `.html` lors de la bascule | Huit alias statiques avec redirection relative, lien de secours et canonical ; accueil `index.html` conservé ; tests sur les deux bases | CI réussie : huit alias sur les deux bases (run 53223965743) |

Le dépôt, les URL canoniques, le noindex de prévisualisation et la publication restent inchangés. Aucun déploiement.

- PRO-07 : URL LinkedIn exacte confirmée par le sponsor et testée structurellement dans le candidat Angular ; accessibilité externe du profil non attestée.
- PRO-ANG-08 : `npm ci` et lockfile validés sur le candidat ; audit complémentaire de la chaîne de test nécessaire (écart message npm installation Playwright / audit JSON).
- PRO-ANG-09 : paquet Pages préparé et vérifié localement sur la CI ; publication Angular non attestée. Voir [run 53223965743](https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/53223965743) et QUALIFICATION.md.

- PRO-BRAND-04 (P1) : palette bleu pastel demandée le 02/01/2027. En-tête et accueil #D8EAF8, fond #EDF5FC, pied #E2EFFA, accent #15527B, texte #142D45 ; cartes blanches. Critères : palette appliquée, contrastes texte/fond ≥ 4,5:1 et recette responsive sur les deux bases. Implémenté, tests CI à confirmer sur c2b286f3ddb87da0340b357bf4f6a98356f52011.

- PRO-BRAND-05 : corriger l’appellation NS Banking Consulting (Nicolas Schirmer), préserver l’adresse publique et la palette. Tests à relancer ; PR #6 d’hébergement direct à réaligner (ancienne cible non approuvée).
