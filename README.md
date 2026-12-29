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

- `index.html` : tout le jeu (styles, chansons, code)
- `manifest.webmanifest`, `icon-*.png` : installation sur l'écran d'accueil

## Ajouter une chanson

Dans `index.html`, une ligne par chanson dans la liste `F` (francophones) ou `I` (internationales) :

    titre|artiste|année|identifiant YouTube|identifiant Spotify
