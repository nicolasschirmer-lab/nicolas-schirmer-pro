# Nicolas Schirmer — Site professionnel

Portefeuille professionnel de Business Analyst senior et consultant MOA bancaire, spécialisé en crédit, affacturage et administration fonctionnelle IMX/CODIX.

Site statique, sans backend. Atlas est une FAQ locale. Les projets et calculateurs présentés sont des prototypes et des démonstrations pédagogiques.

Pour lancer en local, ouvrir `index.html` ou exécuter `python3 -m http.server 8000`. Hébergement prévu sur GitHub Pages, branche `main`, racine.

## Qualification
- `node --test tests/site.test.cjs` : calculateurs, réponses d’Atlas et garde-fous.
- `python3 tests/test_structure.py` : intégrité des liens locaux, accessibilité de base, métadonnées et sitemap.
- Pipeline GitHub Actions : tests à chaque push ou pull request.

La publication GitHub Pages doit utiliser la branche `main`, dossier `/ (root)`.

## Suivi du projet
Le [backlog](BACKLOG.md) et le [rapport de qualification](QUALIFICATION.md) portent les exigences, critères d’acceptation, résultats et limites. Atlas n’est pas une IA générative et aucun formulaire n’envoie de données à un serveur.
