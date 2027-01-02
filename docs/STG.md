# STG — Stratégie de tests générale

## Référentiel actualisé — 31/12/2026
CI build SSG, contrôles HTML, navigateur Chromium, audit npm global/runtime. Compléter desktop/mobile, clavier, contraste, audio, SEO, liens historiques, rollback, IQC UX30 fiabilité25 sécurité20 performance15 maintenabilité10.

CI npm ci, SSG, Chromium sur 360/768/1280, deux bases URL, SEO sans JavaScript, huit contrastes texte AA, liens, clavier, audio et régression métier. Gate publication distinct ; IQC composite non mesuré.

GO technique périmètre testé ; NO-GO publication. Les réserves ci-dessus prévalent sur les mentions historiques.
Preuve : https://github.com/nicolasschirmer-lab/nicolas-schirmer-pro/actions/runs/52993483522

## Recette identité
Sur les neuf routes : marque dans l’en-tête, le pied et le titre ; Open Graph et SSR sans JavaScript conformes. Accueil : H1 de marque, consultant et signature visibles. Préserver les tests de préfixe Pages et de régression.

Contrôler le statut HTTP 200 et le parcours de redirection des huit alias sous `/` et `/nicolas-schirmer-pro/`, ainsi que l’accès à `index.html` ; ne pas confondre alias et redirection HTTP 301.

## Recette nouvelle adresse
Vérifier navigation, 9 routes, 8 alias `.html`, canonical et sitemap à racine et sous `/ms-banking-consulting/`. Ne pas déployer dans le dépôt historique. Après autorisation, contrôler les réponses publiques et l’identité de chaque fichier du paquet qualifié.
