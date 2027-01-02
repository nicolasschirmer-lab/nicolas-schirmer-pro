# NS Banking Consulting — site professionnel de Nicolas Schirmer

Portefeuille professionnel de Business Analyst senior et consultant MOA bancaire, spécialisé en crédit, affacturage et administration fonctionnelle IMX/CODIX.

Identité éditoriale du candidat Angular : NS Banking Consulting, « Conseil bancaire & transformation digitale ». Le nom du dépôt et l’URL GitHub Pages existants sont conservés. Disponibilité juridique et noms de domaine à vérifier avant exploitation commerciale.

Site statique, sans backend. Atlas est une FAQ locale. Les projets et calculateurs présentés sont des prototypes et des démonstrations pédagogiques.

Pour lancer en local, ouvrir `index.html` ou exécuter `python3 -m http.server 8000`. Hébergement prévu sur GitHub Pages, workflow GitHub Actions sur la branche `main`.

## Qualification
- `node --test tests/site.test.cjs` : calculateurs, réponses d’Atlas et garde-fous.
- `python3 tests/test_structure.py` : intégrité des liens locaux, accessibilité de base, métadonnées et sitemap.
- Pipeline GitHub Actions : tests à chaque push ou pull request.

Dans Settings > Pages > Source, sélectionner GitHub Actions. Le workflow Qualification du site publie uniquement depuis main, après les tests et contrôle ensuite HTTP 200 et l’identité des fichiers publics. Si la configuration Pages renvoie 404, vérifier l’activation avant de relancer via Actions > Qualification du site > Run workflow.

## Suivi du projet
Le [backlog](BACKLOG.md) et le [rapport de qualification](QUALIFICATION.md) portent les exigences, critères d’acceptation, résultats et limites. Atlas n’est pas une IA générative et aucun formulaire n’envoie de données à un serveur.
