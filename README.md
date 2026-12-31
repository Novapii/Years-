# Flashback

Quatre jeux de soirée sur le même site, dans l'esprit de Hitster. À l'ouverture, on choisit :

- **Years ??** (`years/`) : l'année d'une chanson. Plus de 3 200 chansons, extraits Deezer.
- **Trailer** (`trailer/`) : l'année d'un film, d'après sa bande-annonce. 2 176 films, vidéos YouTube.
- **Pilote** (`series/`) : l'année de la première saison d'une série, d'après sa bande-annonce. 833 séries, vidéos YouTube.
- **Guess My Age** (`age/`) : l'âge d'une personnalité, d'après sa photo et des indices.

Tous se jouent sur un seul téléphone, ou chacun avec le sien et un buzzer, avec les mêmes règles. Le plus proche de la bonne année gagne 1 point (2 si elle est exacte), le titre (ou le nom) trouvé en rapporte 3. Dans Years ??, l'artiste seul compte aussi et rapporte 2. Les règles de chaque jeu sont sur son écran d'accueil. Il faut une connexion internet.

## Mettre en ligne

- **Render** : New > Web Service, choisir ce dépôt, Build Command `npm install`, Start Command `node server.js`.

En Static Site, seul le mode à un téléphone marche.

En local : `node server.js`, puis http://localhost:3000

## Fichiers

- `index.html` : le choix du jeu
- `years/`, `trailer/`, `series/`, `age/` : un dossier par jeu. `jeu.js` est l'écran, `manette.js` le téléphone avec le buzzer
- `server.js` : sert les quatre jeux et relie l'écran aux téléphones, sans dépendance
- `ui.js`, `ui.css` : éléments communs aux quatre jeux (choix du mode, réglages, classement, podium, confettis)
- `titres.js` : vérifie les titres écrits au buzzer, avec tolérance
- `years/artistes.js` : accepte aussi l'artiste dans Years ??
- `age/photos.js` : demande la photo à Wikipédia pendant la partie (aucune photo dans le dépôt)
- `garde.js` : recharge la page si un fichier manque ou vient d'une autre version du site
- `lien.js` : échanges entre l'écran, les téléphones et le serveur
- `qr.js` : QR code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT)
- polices : Bowlby One, Bungee, Figtree et Instrument Sans (licence OFL)

## Ajouter une chanson

Dans `years/chansons.js`, une ligne par chanson dans la liste `F` (francophones) ou `I` (internationales) :

    titre|artiste|année|identifiant YouTube|identifiant Spotify|1 si grand tube

Seuls le titre, l'artiste et l'année sont obligatoires. L'année est celle de la première sortie, en single ou en album.

## Ajouter un film

Dans `trailer/films.js`, une ligne par film dans la liste `F` (français) ou `I` (étrangers) :

    titre|titre original|année|1 si grand film|affiche TMDB|bandes-annonces VF|bandes-annonces VO

Une bande-annonce s'écrit `identifiantYouTube:durée en secondes`. Plusieurs sont séparées par des virgules : si l'une a disparu, le jeu passe à la suivante.

## Ajouter une série

Dans `series/series.js`, même format que les films. L'année est celle de la première saison. La durée peut rester à 0 : le jeu la lit au lancement.

## Ajouter une personnalité

Dans `age/personnes.js`, dans la liste `F` (France et francophones) ou `I` (international) :

    nom|date de naissance AAAA-MM-JJ|indice 1|indice 2|indice 3|autre nom accepté

L'âge se calcule tout seul. Les moins de 18 ans ne sont jamais proposés.

Données des films et des séries : [TrailerDB](https://github.com/mhadifilms/trailerdb) (MIT) et TMDB. Ce site utilise TMDB mais n'est ni approuvé ni certifié par TMDB.
