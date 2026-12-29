# Trailer

Jeu de soirée sur téléphone, dans l'esprit de Hitster : une bande-annonce se lance sans son titre, et on devine si le film est sorti avant ou après ses repères.

- De 2 à 8 joueurs ou équipes sur un seul téléphone, jusqu'à 12 avec chacun le sien.
- Chaque joueur commence avec une année au hasard. L'année bien placée rapporte 1 point, l'année exacte 2, le titre 3.
- 2 176 films, de 1931 à 2025. Les bandes-annonces viennent de YouTube : il faut une connexion internet.

## Deux façons de jouer

- **Un seul téléphone** : on se le passe, chacun son tour, avec contestations.
- **Chacun son téléphone** : un écran (télé, ordinateur, tablette) montre les bandes-annonces. Les autres scannent un code et placent le film tous en même temps. Le premier qui buzze bloque la partie et écrit le titre : juste, il gagne 3 points et la manche ; faux, c'est au tour des autres.

## Mettre en ligne

- **Render** : New > Web Service, choisir ce dépôt, Build Command `npm install`, Start Command `node server.js`.

En Static Site, seul le mode à un téléphone marche. Le jeu doit être ouvert depuis une adresse en ligne : YouTube refuse la lecture depuis un fichier ouvert directement.

En local : `node server.js`, puis http://localhost:3000

## Fichiers

- `index.html`, `jeu.js` : l'écran
- `manette.html`, `manette.js` : le téléphone avec le buzzer
- `commun.js`, `style.css` : partagés par les deux
- `titres.js` : vérifie les titres écrits, avec tolérance
- `server.js` : sert le jeu et relie l'écran aux téléphones, sans dépendance
- `qr.js` : QR code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT)
- `films.js` : la liste des films
- `bungee.woff2`, `instrument-sans.woff2` : polices (licence OFL)
- `manifest.webmanifest`, `icon-*.png` : installation sur l'écran d'accueil

## Ajouter un film

Dans `films.js`, une ligne par film dans la liste `F` (français) ou `I` (étrangers) :

    titre|titre original|année|1 si grand film|affiche TMDB|bandes-annonces VF|bandes-annonces VO

Une bande-annonce s'écrit `identifiantYouTube:durée en secondes`. Plusieurs sont séparées par des virgules : si l'une a disparu, le jeu passe à la suivante.

Données : [TrailerDB](https://github.com/mhadifilms/trailerdb) (MIT) et TMDB. Ce jeu utilise TMDB mais n'est ni approuvé ni certifié par TMDB.
