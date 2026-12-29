# Flashback

Deux jeux de soirée sur le même site, dans l'esprit de Hitster. À l'ouverture, on choisit :

- **Years ??** : on écoute un extrait sans voir le titre et on devine l'année de la chanson. Plus de 3 200 chansons, extraits Deezer.
- **Trailer** : une bande-annonce se lance sans son titre et on devine l'année du film. 2 176 films, vidéos YouTube.

Les deux se jouent sur un seul téléphone, ou chacun avec le sien et un buzzer. Le plus proche de la bonne année gagne 1 point (2 si elle est exacte), le titre trouvé en rapporte 3. Les règles de chaque jeu sont sur son écran d'accueil. Il faut une connexion internet.

## Mettre en ligne

- **Render** : New > Web Service, choisir ce dépôt, Build Command `npm install`, Start Command `node server.js`.

En Static Site, seul le mode à un téléphone marche.

En local : `node server.js`, puis http://localhost:3000

## Fichiers

- `index.html` : le choix du jeu
- `years/` et `trailer/` : un dossier par jeu. `jeu.js` est l'écran, `manette.js` le téléphone avec le buzzer
- `server.js` : sert les deux jeux et relie l'écran aux téléphones, sans dépendance
- `titres.js` : vérifie les titres écrits au buzzer, avec tolérance
- `qr.js` : QR code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT)
- polices : Bowlby One, Bungee et Instrument Sans (licence OFL)

## Ajouter une chanson

Dans `years/chansons.js`, une ligne par chanson dans la liste `F` (francophones) ou `I` (internationales) :

    titre|artiste|année|identifiant YouTube|identifiant Spotify|1 si grand tube

Seuls le titre, l'artiste et l'année sont obligatoires. L'année est celle de la première sortie, en single ou en album.

## Ajouter un film

Dans `trailer/films.js`, une ligne par film dans la liste `F` (français) ou `I` (étrangers) :

    titre|titre original|année|1 si grand film|affiche TMDB|bandes-annonces VF|bandes-annonces VO

Une bande-annonce s'écrit `identifiantYouTube:durée en secondes`. Plusieurs sont séparées par des virgules : si l'une a disparu, le jeu passe à la suivante.

Données des films : [TrailerDB](https://github.com/mhadifilms/trailerdb) (MIT) et TMDB. Ce site utilise TMDB mais n'est ni approuvé ni certifié par TMDB.
