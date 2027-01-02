# MS Banking Consulting — site professionnel de Nicolas Schirmer

Portefeuille professionnel de Business Analyst senior et consultant MOA bancaire, spécialisé en crédit, affacturage et administration fonctionnelle IMX/CODIX.

Identité éditoriale du candidat Angular : MS Banking Consulting, « Conseil bancaire & transformation digitale ». Déploiement direct candidat : `https://nicolasschirmer-lab.github.io/ms-banking-consulting/` dans le futur dépôt `nicolasschirmer-lab/ms-banking-consulting`. L’ancien dépôt et son site restent en place, donc aucun changement de l’adresse historique n’est nécessaire. Disponibilité juridique et noms de domaine à vérifier avant exploitation commerciale.

Site statique, sans backend. Atlas est une FAQ locale. Les projets et calculateurs présentés sont des prototypes et des démonstrations pédagogiques.

Pour lancer en local, ouvrir `index.html` ou exécuter `python3 -m http.server 8000`. Hébergement prévu sur GitHub Pages, workflow Angular pilot, publication manuelle depuis `main` uniquement dans le dépôt cible.

## Qualification
- `node --test tests/site.test.cjs` : calculateurs, réponses d’Atlas et garde-fous.
- `python3 tests/test_structure.py` : intégrité des liens locaux, accessibilité de base, métadonnées et sitemap.
- Pipeline GitHub Actions : tests à chaque push ou pull request.

Dans Settings > Pages > Source, sélectionner GitHub Actions. Le workflow **Angular pilot** publie uniquement depuis `main` dans le dépôt cible et sur déclenchement manuel, après les tests. Il vérifie ensuite HTTP 200 et l’identité des fichiers publics. Si Pages n’est pas activé, vérifier la configuration dans le dépôt cible avant toute publication autorisée.

## Suivi du projet
Le [backlog](BACKLOG.md) et le [rapport de qualification](QUALIFICATION.md) portent les exigences, critères d’acceptation, résultats et limites. Atlas n’est pas une IA générative et aucun formulaire n’envoie de données à un serveur.
