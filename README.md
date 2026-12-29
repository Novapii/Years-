# Years ??

Blind test de soirée, dans l'esprit de Hitster : on écoute un extrait sans voir le titre, puis on devine si la chanson est sortie avant ou après ses repères.

- De 2 à 8 joueurs ou équipes sur un seul téléphone, jusqu'à 12 avec chacun le sien.
- Chaque joueur commence avec une année au hasard et 2 jetons.
- Plus de 3 200 chansons, de 1946 à 2024. Les extraits de 30 secondes viennent de Deezer : il faut une connexion internet.

## Deux façons de jouer

- **Un seul téléphone** : on se le passe, chacun son tour, avec contestations.
- **Chacun son téléphone** : un appareil joue la musique (télé, ordinateur, tablette ou téléphone sur une enceinte). Les autres scannent un code et placent la chanson tous en même temps. Le premier qui buzze choisit la bonne chanson parmi 4 pour gagner un jeton.

## Mettre en ligne

- **Render** : New > Web Service, choisir ce dépôt, Build Command `npm install`, Start Command `node server.js`.

En Static Site, seul le mode à un téléphone marche.

En local : `node server.js`, puis http://localhost:3000

## Fichiers

- `index.html`, `jeu.js` : l'écran
- `manette.html`, `manette.js` : le téléphone avec le buzzer
- `commun.js`, `style.css` : partagés par les deux
- `server.js` : sert le jeu et relie l'écran aux téléphones, sans dépendance
- `qr.js` : QR code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT)
- `chansons.js` : la liste des chansons
- `manifest.webmanifest`, `icon-*.png` : installation sur l'écran d'accueil

## Ajouter une chanson

Dans `chansons.js`, une ligne par chanson dans la liste `F` (francophones) ou `I` (internationales) :

    titre|artiste|année|identifiant YouTube|identifiant Spotify|1 si grand tube

Seuls le titre, l'artiste et l'année sont obligatoires. L'année est celle de la première sortie, en single ou en album.
