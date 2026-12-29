# Years ??

Blind test sur téléphone, dans l'esprit de Hitster : on écoute un extrait sans voir le titre, puis on devine si la chanson est sortie avant ou après ses repères.

- De 2 à 8 joueurs ou équipes sur un seul téléphone.
- Chaque joueur commence avec une année au hasard et 2 jetons.
- Les extraits de 30 secondes viennent de Deezer. Il faut une connexion internet.

## Mettre en ligne

Site statique, rien à compiler.

- **Render** : New > Static Site, choisir ce dépôt, Build Command vide, Publish Directory `.`
- **GitHub Pages** : Settings > Pages, branche `main`, dossier `/ (root)`

## Fichiers

- `index.html` : le jeu (styles et code)
- `chansons.js` : la liste des chansons, plus de 3 200 titres
- `manifest.webmanifest`, `icon-*.png` : installation sur l'écran d'accueil

## Ajouter une chanson

Dans `chansons.js`, une ligne par chanson dans la liste `F` (francophones) ou `I` (internationales) :

    titre|artiste|année|identifiant YouTube|identifiant Spotify|1 si grand tube

Seuls le titre, l'artiste et l'année sont obligatoires. L'année est celle de la première sortie, en single ou en album.
