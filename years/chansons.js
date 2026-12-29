// Une ligne par chanson : titre|artiste|année de première sortie|identifiant YouTube|identifiant Spotify|1 si grand tube
// Les deux identifiants sont facultatifs : l'extrait est cherché sur Deezer avec le titre et l'artiste.
const F=`La Mer|Charles Trenet|1946||1n29R9nsoyeFbUuvmnmw1y|1
Douce France|Charles Trenet|1947||1YwQo6MrcSn0RQfnk0iG8D|1
La Vie en rose|Édith Piaf|1947|-0KvBnIvTFs|6RKuyWarJu8SMrflntmyXx|1
Hymne à l'amour|Édith Piaf|1950||7vBb8Ls4yNkNah0Lbo5jTY|1
Une chanson douce|Henri Salvador|1950|||1
Padam, padam|Édith Piaf|1951|||1
Le Gorille|Georges Brassens|1952|||1
Bambino|Dalida|1956|||1
La Foule|Édith Piaf|1957||2xZfPZxInlDXDKc6NDts8Z|1
Le Poinçonneur des Lilas|Serge Gainsbourg|1958|||1
Mon manège à moi|Édith Piaf|1958|||1
Milord|Édith Piaf|1959|||1
Ne me quitte pas|Jacques Brel|1959|oR_SZR_tmxM|6IRA4KOVbtiGiTdYoEThJN|1
J'me voyais déjà|Charles Aznavour|1960|||1
L'Eau à la bouche|Serge Gainsbourg|1960|||1
Non, je ne regrette rien|Édith Piaf|1960|i4hTBhClt6M|6MqxXla8FnO99tgQ9vUHGd|1
Souvenirs, souvenirs|Johnny Hallyday|1960|||1
Retiens la nuit|Johnny Hallyday|1961|||1
Santiano|Hugues Aufray|1961||4fYqKBJQDep6s2f74pkUXZ|1
Belles ! Belles ! Belles !|Claude François|1962|F6anG1hPs44|7wYpB83H0dKcV7yw8tlwId|1
J'entends siffler le train|Richard Anthony|1962||2Dk2RtmsXPjhHEa8OAp684|1
L'Idole des jeunes|Johnny Hallyday|1962||6bWCSMKgyxe2HZz80hFnTD|1
Le Plat Pays|Jacques Brel|1962|||1
Le Temps de l'amour|Françoise Hardy|1962||6rqUOLt9dpfMANLMKTzoWj|1
Les Bourgeois|Jacques Brel|1962|||1
Tous les garçons et les filles|Françoise Hardy|1962|XPkBMqehr5k|43gOitahk8OYNSlz1nUL5D|1
Biche oh ma biche|Frank Alamo|1963|||1
Da dou ron ron|Johnny Hallyday|1963|||1
L'école est finie|Sheila|1963|||1
La Javanaise|Serge Gainsbourg|1963|V6gjzNm6dA0|7cUKT1Wiwve4E5iRFOLVmz|1
La Mamma|Charles Aznavour|1963|||1
Nuit et Brouillard|Jean Ferrat|1963|||1
Si j'avais un marteau|Claude François|1963|||1
Tombe la neige|Salvatore Adamo|1963|_64nc_NLE_I|6NVx24kOU2B8IZ0HsY2fUz|1
Amsterdam|Jacques Brel|1964|||1
Couleur café|Serge Gainsbourg|1964|||1
Hier encore|Charles Aznavour|1964||0DXyFek0JfbNE34s2u2bDD|1
La Montagne|Jean Ferrat|1964||1IsYgxPzYd4cBB2qMGZ1mG|1
Laisse tomber les filles|France Gall|1964|FWRCJhsz5t4|6ZIkH0yQk0E5hfOVL7CyoQ|1
Le Pénitencier|Johnny Hallyday|1964||6phMPtxOkjdXR8ax9xoCJ9|1
Les Copains d'abord|Georges Brassens|1964||1RarFtujsd7NHoe0mFtVLx|1
Mon amie la rose|Françoise Hardy|1964||1rMX4XuW4KzgYlAyEaDmpO|1
Nantes|Barbara|1964|||1
Sacré Charlemagne|France Gall|1964|||1
Vous les copains|Sheila|1964||0iBuBfrOhxRgOWS0OS5GfP|1
Vous permettez, monsieur ?|Salvatore Adamo|1964||0BZkhtJceF2dcvazRrfguv|1
Aline|Christophe|1965|-E_Hyn53acA|7Jqh8o6yV7EeFokJX5gQsa|1
Capri c'est fini|Hervé Vilard|1965||0PIAMCcvkLZ6P2YwWZ1e5H|1
Ces gens-là|Jacques Brel|1965|||1
Chez Laurette|Michel Delpech|1965||4vLqJ8khGI4VpdINhXrxi9|1
La Bohème|Charles Aznavour|1965|fVfnEyLOkrM|5j2Qx8BIDeYehq2u4MtENU|1
Poupée de cire, poupée de son|France Gall|1965|rRva0YOVtcI|6D5KhpY0TFfZWTYriDgErp|1
Et moi, et moi, et moi|Jacques Dutronc|1966|||1
La Fille du Père Noël|Jacques Dutronc|1966|||1
La Poupée qui fait non|Michel Polnareff|1966||3OqYJWnF2v4B88YHEPuOmD|1
Les Cactus|Jacques Dutronc|1966|||1
Les Cornichons|Nino Ferrer|1966|||1
Les Jolies Colonies de vacances|Pierre Perret|1966||1EBRccpQwsdgKHDkzOgAtp|1
Les Play-boys|Jacques Dutronc|1966|||1
Les Sucettes|France Gall|1966|||1
Love Me, Please Love Me|Michel Polnareff|1966||2edyuIOPsZrZLBwnsC1u80|1
Noir c'est noir|Johnny Hallyday|1966|||1
Comme d'habitude|Claude François|1967||3oHpcWfXvtA6RrzgYahuAT|1
Emmenez-moi|Charles Aznavour|1967||7A0piuknKPVbFtf9gxI6le|1
J'aime les filles|Jacques Dutronc|1967||196fYCjVMKAQb8uwOWxpUo|1
Je n'aurai pas le temps|Michel Fugain|1967|||1
La Musique|Nicoletta|1967||3fVhJWtJvWOFWriulfKBh3|1
Le Téléfon|Nino Ferrer|1967||5MkRyZiEyNnosHTAYs23Mx|1
Adieu monsieur le professeur|Hugues Aufray|1968|||1
Bonnie and Clyde|Serge Gainsbourg et Brigitte Bardot|1968||1XUfolhiz741z4WLMOnKmd|1
Comment te dire adieu|Françoise Hardy|1968||6g5qyQrAcoBX4X7XjxBoTO|1
Il est cinq heures, Paris s'éveille|Jacques Dutronc|1968|3WcCg6rm3uM|2CLeotsLhEUu0qkj56vbUj|1
Initials B.B.|Serge Gainsbourg|1968||5hjsmSnUefdUqzsDogisiX|1
La Cavalerie|Julien Clerc|1968|||1
Le Bal des Laze|Michel Polnareff|1968||4F7sAuWOLpyL1EzuwFDeL8|1
Requiem pour un con|Serge Gainsbourg|1968|||1
Siffler sur la colline|Joe Dassin|1968||3gvUS6JaXzbXNihHQlRWBW|1
69 année érotique|Serge Gainsbourg et Jane Birkin|1969|||1
C'est extra|Léo Ferré|1969|||1
Elisa|Serge Gainsbourg|1969|||1
Je t'aime... moi non plus|Serge Gainsbourg et Jane Birkin|1969||0la075AtuMGjnVtbHSBYUA|1
La Californie|Julien Clerc|1969|||1
Le Métèque|Georges Moustaki|1969||2TjuDrTCg04AIad0p6021c|1
Les Champs-Élysées|Joe Dassin|1969|1JhYYUWOBBs|4VWbPQUPvLes814r6T11Jz|1
Ma solitude|Georges Moustaki|1969|||1
Que je t'aime|Johnny Hallyday|1969|||1
Wight Is Wight|Michel Delpech|1969|||1
Darla dirladada|Dalida|1970|||1
L'Aigle noir|Barbara|1970|kDqtyruAd4Q|6BUmAt5KqUCN74bgXzzrAK|1
L'Amérique|Joe Dassin|1970|||1
Les Bals populaires|Michel Sardou|1970|||1
Aimer à perdre la raison|Jean Ferrat|1971|EpjcSFNj4BQ|5okI57GiUG0innS360o2bH|1
Avec le temps|Léo Ferré|1971||4zr0ivSuOhX7qwk0r3uk5E|1
Ballade de Melody Nelson|Serge Gainsbourg|1971|||1
Ce n'est rien|Julien Clerc|1971||0klbnFP6UwMYpUuKjhleKT|1
La Maison près de la fontaine|Nino Ferrer|1971|||1
Mamy Blue|Nicoletta|1971||66GLDVt5iyBBGfoWQ2WmbC|1
Non, non, rien n'a changé|Les Poppys|1971|||1
Pour un flirt|Michel Delpech|1971|ODti1POj86A|10TsFYqusA7KKiUC1IhPDw|1
Amoureuse|Véronique Sanson|1972||31gv9xltjx4MWyg3Y7g2dA|1
Attention mesdames et messieurs|Michel Fugain|1972|||1
Besoin de personne|Véronique Sanson|1972|dF6Z83zSiqQ|2EdqnePuFG7FDPsiy5YGov|1
Chanson sur ma drôle de vie|Véronique Sanson|1972||4lJKn6cDD3vpZrcg6oVTr1|1
Comme ils disent|Charles Aznavour|1972||7pO5P9AWsB9cQE6McCNgIH|1
Le Lundi au soleil|Claude François|1972|||1
Mon frère|Maxime Le Forestier|1972|||1
On ira tous au paradis|Michel Polnareff|1972|DBXaKjMsTbI|58bRgUVRgeHrrGfqR7v96k|1
Salut les amoureux|Joe Dassin|1972|||1
San Francisco|Maxime Le Forestier|1972||4EucYViqJKQ4lCECHnec1P|1
Si on chantait|Julien Clerc|1972|||1
Une belle histoire|Michel Fugain|1972||5jWaYdEILLzuElA854tfXV|1
Chanson populaire|Claude François|1973|||1
Chante|Michel Fugain|1973|||1
Di doo dah|Jane Birkin|1973|||1
Il venait d'avoir 18 ans|Dalida|1973||1S39BVV8IFikZtlmPjchBd|1
Je suis malade|Serge Lama|1973|HDbpZpm9j9c|62GT0wOiBHAQroGSfDBpMi|1
Je suis venu te dire que je m'en vais|Serge Gainsbourg|1973||5cC9RZFMzrpbA9U1m4zSPm|1
La Fête|Michel Fugain|1973|||1
La Maladie d'amour|Michel Sardou|1973||7jEU2PWW32lv8DIfDdNtap|1
Les Divorcés|Michel Delpech|1973|||1
Message personnel|Françoise Hardy|1973||1E1fwQ5Wmls13iEf4QjL9y|1
Paroles, paroles|Dalida et Alain Delon|1973|LYAvhujK4nA|6TQwGGVZgUnUGjIWnNLPyJ|1
Toute la musique que j'aime|Johnny Hallyday|1973|||1
Emmanuelle|Pierre Bachelet|1974|||1
Gigi l'Amoroso|Dalida|1974||4ArgA1vhM4y4qSd3DvYIhy|1
J'ai dix ans|Alain Souchon|1974||3pWBtajUyESxMhyxWD78zR|1
La Bonne du curé|Annie Cordy|1974|||1
La Déclaration d'amour|France Gall|1974|||1
Le Chasseur|Michel Delpech|1974||69rHFP4fPoWr8lBSST9km0|1
Le Mal aimé|Claude François|1974||36JTsxq9ywTGHpBjg3Wf4J|1
Le Téléphone pleure|Claude François|1974||4cAeq0pjjvWxFfy7NL3XSD|1
Le Zizi|Pierre Perret|1974|||1
Les Mots bleus|Christophe|1974|xJq3g5jG8Vo|2g0iE5qCFBlT86XalEsfKf|1
Et si tu n'existais pas|Joe Dassin|1975||1GeszH3DWCOKwK0d8D5gEZ|1
Hexagone|Renaud|1975||1kctI6izBtrYuGvNsUUA3B|1
L'Été indien|Joe Dassin|1975|Y3dpuBpi9Bk|7BNeFchpHDCWYSUV4hfU89|1
La Ballade des gens heureux|Gérard Lenorman|1975|Wzkz9IABhPk|3f1kUjxpiIf6cqOn71acN9|1
Le France|Michel Sardou|1975|||1
Le Sud|Nino Ferrer|1975||7zjkSx1EUums3s1Yg2jPJD|1
Les Acadiens|Michel Fugain|1975|||1
Seras-tu là|Michel Berger|1975|||1
This Melody|Julien Clerc|1975|||1
Bidon|Alain Souchon|1976|||1
Cette année-là|Claude François|1976|ItQvCmmnF-A|23ITHe1yTMZyDEq323xClf|1
Derrière l'amour|Johnny Hallyday|1976|||1
Gabrielle|Johnny Hallyday|1976|||1
Je vais t'aimer|Michel Sardou|1976||3TqoXM2sHgEFXgd1ywgyZf|1
Pas de boogie-woogie|Eddy Mitchell|1976|||1
Requiem pour un fou|Johnny Hallyday|1976|||1
Sur la route de Memphis|Eddy Mitchell|1976||6NQ1iVoOqcYKDdsrkLi1PK|1
Vancouver|Véronique Sanson|1976|||1
Alexandrie Alexandra|Claude François|1977||2e9Sa881KIjKK0y86iNZ6C|1
Allô maman bobo|Alain Souchon|1977||6feRXBskplLVuNov74Rep3|1
Big bisou|Carlos|1977|||1
Hygiaphone|Téléphone|1977||3O6Hqq7ol3CgsEqlobDMRH|1
Jaurès|Jacques Brel|1977|||1
La Chenille|La Bande à Basile|1977|||1
La Dernière Séance|Eddy Mitchell|1977||1LMMoxkBJe9NfGEQikGK0B|1
La Java de Broadway|Michel Sardou|1977|||1
Laisse béton|Renaud|1977|||1
Le Loir-et-Cher|Michel Delpech|1977||4bqzWAxQdzwW8BGjFI02CJ|1
Lettre à France|Michel Polnareff|1977||3KHzadkhdMB6hD4lJU0I5U|1
Lily|Pierre Perret|1977||1vVqeVk2xv1NClP8Q1w4ol|1
Magnolias for Ever|Claude François|1977|||1
Musique|France Gall|1977||0TrSWhokDH5OfUdvU2qIdJ|1
Petite Marie|Francis Cabrel|1977|||1
Prendre un enfant|Yves Duteil|1977||5ArboR4WpgNf6bClJA8Xiw|1
Rockollection|Laurent Voulzy|1977||1jL4dBrmBpkAwxiMFzHulz|1
Salma ya salama|Dalida|1977|||1
Si maman si|France Gall|1977||6NvKOWV0UnBPAaO76D4JxS|1
Un lapin|Chantal Goya|1977|||1
Ça plane pour moi|Plastic Bertrand|1977|8soQkubMk1g|4sf4Lq52b2iCoAgpge7a9g|1
Born to Be Alive|Patrick Hernandez|1978|9UaJAnnipkY|3XIEWK1V9n25PS9Vb6axj5|1
Celui qui chante|Michel Berger|1978|||1
En chantant|Michel Sardou|1978||4agHyTtI7txejGgCciL6fX|1
Ex-fan des sixties|Jane Birkin|1978|||1
Je vole|Michel Sardou|1978|||1
Le Blues du businessman|Claude Dubois|1978|||1
Le Chanteur|Daniel Balavoine|1978||0VKxd6VnCZMv5uQCdC7qXf|1
Le monde est stone|Fabienne Thibeault|1978|||1
Ma préférence|Julien Clerc|1978||3N9Vibj1SwLn4SRtWJVDVO|1
SOS d'un terrien en détresse|Daniel Balavoine|1978|||1
Sea, Sex and Sun|Serge Gainsbourg|1978||2RJBXZ8bWc6DDOuIlPdF7R|1
Tu verras|Claude Nougaro|1978||1YVd6hMLgMWk5wAfjFaH53|1
Viens je t'emmène|France Gall|1978||7ISPUu8DqZHipkP8B4p5YH|1
Aux armes et cætera|Serge Gainsbourg|1979|||1
Banana Split|Lio|1979|sJZ1G0e5bWU|67IqnuAkobMaPub7lGGcN5|1
Je l'aime à mourir|Francis Cabrel|1979|WRHZoMq3TXc|40U2kuipBVRrReD32J2lmO|1
La Bombe humaine|Téléphone|1979|||1
Ma gueule|Johnny Hallyday|1979|||1
Ma révérence|Véronique Sanson|1979||6dANcqE3caWkNHWQDaq7Ga|1
Nous|Hervé Vilard|1979|||1
Amoureux solitaires|Lio|1980|||1
Antisocial|Trust|1980||1jO4l4FhDK46ccYxBlSf4h|1
Argent trop cher|Téléphone|1980|||1
Couleur menthe à l'eau|Eddy Mitchell|1980||0PHjhFcDWWtZeQBWC12V4l|1
Dans mon HLM|Renaud|1980|||1
Elle est d'ailleurs|Pierre Bachelet|1980|||1
Gaby oh Gaby|Alain Bashung|1980|||1
Il jouait du piano debout|France Gall|1980|7l7eXx_8DHY|3GfUHAoOSGy3hhEaTU34WV|1
L'Encre de tes yeux|Francis Cabrel|1980||2mLFPvKfZ6LI9NaAtFDyUL|1
La Dame de Haute-Savoie|Francis Cabrel|1980|||1
La Dolce Vita|Christophe|1980|||1
La Groupie du pianiste|Michel Berger|1980|_hQrpgVK-r0|496eQC5FPo3dmfNRXPcmps|1
Marche à l'ombre|Renaud|1980|||1
Mon fils ma bataille|Daniel Balavoine|1980||45lVyYMczW7frscKgfd09O|1
Quelques mots d'amour|Michel Berger|1980||6qbieXHVuCIIlzi55j6E5i|1
Chacun fait (c'qui lui plaît)|Chagrin d'amour|1981||5TpIQ1tVlPnm4SHObswUU6|1
Confidence pour confidence|Jean Schultheis|1981||6qfjUmIxPluNISxBgJfvM3|1
Il est libre Max|Hervé Cristiani|1981||0ZuHb82X30zwYP8TVnIi8K|1
Il suffira d'un signe|Jean-Jacques Goldman|1981|||1
Les Lacs du Connemara|Michel Sardou|1981|bpEmjxobvbY|3vHswuqTNO0hIiW6am0tKB|1
Manu|Renaud|1981|||1
Pour le plaisir|Herbert Léonard|1981||3UbjLaV37WezwuvT2pdsIL|1
Rox et Rouky|Dorothée|1981|||1
Répondez-moi|Francis Cabrel|1981|||1
Résiste|France Gall|1981|I5mlAZkibgw|51BbACodhBnd9lBs2TI0YT|1
Tout pour la musique|France Gall|1981|||1
Vertige de l'amour|Alain Bashung|1981||4JhUljpTRmzjzlXGXNpt76|1
Être une femme|Michel Sardou|1981||3cXteS7JTe3VtA8OIoWwAb|1
Au bout de mes rêves|Jean-Jacques Goldman|1982|o3hX0DU1QoI|6QSwxzWUeF0w4N7qRxonbb|1
Cendrillon|Téléphone|1982|_tHbSMQeCdk|3uZyx7GfVWJh2Aum6xS6my|1
Comme toi|Jean-Jacques Goldman|1982|||1
Femme que j'aime|Jean-Luc Lahaye|1982||6PJSivydXfVpPlJ0eocefx|1
Femmes... je vous aime|Julien Clerc|1982|oz_fK97ggwc|1Cis3BiUs6rLpT3BnRy1TR|1
Hou ! la menteuse|Dorothée|1982|||1
Il tape sur des bambous|Philippe Lavil|1982|||1
L'Aventurier|Indochine|1982|M7X6oYg6iro|2UC5XnHA1Wn9FjQmbjNca9|1
Les Corons|Pierre Bachelet|1982||1bIupoWqwPhmPbXekHD5QR|1
Lili voulait aller danser|Julien Clerc|1982|||1
Quand la musique est bonne|Jean-Jacques Goldman|1982|-boDeijWuOY|0Wh6e5EkmQseBGVeJqzC9X|1
Vivre ou survivre|Daniel Balavoine|1982|||1
Ça c'est vraiment toi|Téléphone|1982||3yOaL1e5FtOjUU7FAJjKpG|1
Amoureux fous|Herbert Léonard et Julie Pietri|1983|||1
C'est bon pour le moral|La Compagnie Créole|1983|||1
Dès que le vent soufflera|Renaud|1983||4fUWOQk8Qk0KjRxQ0FH0zp|1
En cloque|Renaud|1983|||1
Idées noires|Bernard Lavilliers et Nicoletta|1983|||1
Mise au point|Jakie Quartz|1983||2hSSHgViCLNwV5TozS0otN|1
Morgane de toi|Renaud|1983||3v6ClatJ2nG0TIpfL3HwY1|1
Mourir sur scène|Dalida|1983|||1
Pull marine|Isabelle Adjani|1983|||1
Vive le Douanier Rousseau !|La Compagnie Créole|1983|||1
Voyou|Michel Berger|1983|||1
Cézanne peint|France Gall|1984|||1
Débranche|France Gall|1984|||1
Encore un matin|Jean-Jacques Goldman|1984|||1
Envole-moi|Jean-Jacques Goldman|1984|||1
Femme libérée|Cookie Dingler|1984|JAQRWmAcmW4|7H90dG9HiJ05b5NMNccm5C|1
Le Bal masqué|La Compagnie Créole|1984||6mB2CTqOIiF18RFSGBJM4X|1
Lemon Incest|Serge Gainsbourg et Charlotte Gainsbourg|1984|||1
Love on the Beat|Serge Gainsbourg|1984|||1
Maman a tort|Mylène Farmer|1984|||1
Marcia Baïla|Les Rita Mitsouko|1984|1zWlnzFXcKY|43THPstJP6RXLMd7ryXyNf|1
Marre de cette nana-là|Patrick Bruel|1984|||1
Mélissa|Julien Clerc|1984||4YkRb6KIi03YSfGuTDJrZG|1
New York avec toi|Téléphone|1984||2CYhWKhQMMYM1mspEoYEqI|1
T'as le look coco|Laroche Valmont|1984||4SUywsuljKsUnFm0sE63Mq|1
Un autre monde|Téléphone|1984|xqnZPHo6qx4|3I4ecHrrMuD8FFfFCVy4g5|1
Week-end à Rome|Étienne Daho|1984||0hMUcAdD9QT8apFfjv26A5|1
Zouk-la sé sèl médikaman nou ni|Kassav'|1984|||1
3e sexe|Indochine|1985||1HkQYQyt8Pufc7HK5Jb9Gh|1
Belle-Île-en-Mer, Marie-Galante|Laurent Voulzy|1985||5EvgjXjbPxzDf2dzIB4Xbm|1
Canary Bay|Indochine|1985|||1
Elle a les yeux revolver|Marc Lavoine|1985|cuLZs39okbY|3uXVAyaaYadFSbbj1SQBK4|1
Elle préfère l'amour en mer|Philippe Lavil|1985||5ZhLMUNyZWRjVWwHKDNF6H|1
Encore et encore|Francis Cabrel|1985||2KzUa9x2TNzHVsx4sVuHsx|1
Famille|Jean-Jacques Goldman|1985|||1
Je marche seul|Jean-Jacques Goldman|1985||64RjISJL1FHd2QljKi41Ga|1
Je te donne|Jean-Jacques Goldman et Michael Jones|1985|493R05ifNsI|55mXuPsEm6aboDIM68RM74|1
Johnny, Johnny|Jeanne Mas|1985|||1
L'Aziza|Daniel Balavoine|1985||4YNig3AVQEPUjhJ7EcdTqH|1
Miss Maggie|Renaud|1985||3mrD89s4Ua9IS3Aw5kxMU7|1
Mistral gagnant|Renaud|1985|_YqzuE-5RE8|4JSBfXhgPkpdprAVafbTE3|1
Papa chanteur|Jean-Luc Lahaye|1985|||1
Partenaire particulier|Partenaire Particulier|1985||0S4dVpqBLnBFj4wdB4UDMd|1
Pas toi|Jean-Jacques Goldman|1985||0UcPuBlICvhGbCjnGOHyHj|1
Quelque chose de Tennessee|Johnny Hallyday|1985|||1
Sauver l'amour|Daniel Balavoine|1985|||1
Tes yeux noirs|Indochine|1985|||1
Tombé pour la France|Étienne Daho|1985||5DlrHsAjvzsR1z4vOLZPN3|1
Tous les cris les SOS|Daniel Balavoine|1985||2rkw1gqH62Tc9ydm9jsEJ1|1
Trois nuits par semaine|Indochine|1985||3X9XJLwQPWqRnsNaL9z6ss|1
Andy|Les Rita Mitsouko|1986||3o79QyIdcJohu4c9DFdkG0|1
C'est comme ça|Les Rita Mitsouko|1986||3y9FzflARxBDRuARWGDWmq|1
C'est la ouate|Caroline Loeb|1986||2dgbgBcWg5iKQ0jmChAb3l|1
Duel au soleil|Étienne Daho|1986||0DmECgkk7chNyhf4kaHaLN|1
En rouge et noir|Jeanne Mas|1986|OplDIhyp31Y|1Gcv4C4s4aJTtm8THwEdFN|1
Eve lève-toi|Julie Pietri|1986|PDOxbkj6KXg|3MPmRgJHfD7CADCibQfNgG|1
Je te promets|Johnny Hallyday|1986||66qec4opk3ESgF5SqYlux2|1
L'Amour à la plage|Niagara|1986||68JrQUo61GVs5Rcn7FYpbw|1
L'Envie|Johnny Hallyday|1986||1DssiNss5G9n0SuB7c4Cem|1
Les Démons de minuit|Images|1986||2ShTk16F2cHvhQtHGlxTR7|1
Les Histoires d'A.|Les Rita Mitsouko|1986|||1
Les brunes comptent pas pour des prunes|Lio|1986||0m3nRJ6mqWIY4LRvuy98n7|1
Libertine|Mylène Farmer|1986||1zlYAnYJD7TzHiXnA6oQEW|1
Musulmanes|Michel Sardou|1986|||1
Noir et blanc|Bernard Lavilliers|1986|||1
Nuit magique|Catherine Lara|1986||0YxdyPaSGBTOo2ebZzIrif|1
On se retrouvera|Francis Lalanne|1986|||1
Ouragan|Stéphanie|1986||3qd96R8vwARMzD8uBSNui5|1
T'en va pas|Elsa|1986||6JCIbXPH5LIawW4NRLvYE8|1
Tchiki boum|Niagara|1986|||1
Voyage voyage|Desireless|1986|NlgmH5q9uNk|2d8D7uk3tbAThjRkdfrx9c|1
Ça fait rire les oiseaux|La Compagnie Créole|1986||1k5W5sE306l2rDTIux3cW0|1
Épaule tattoo|Étienne Daho|1986|||1
Babacar|France Gall|1987|||1
Ella, elle l'a|France Gall|1987|lgHGU8gqz9U|67CfbIKKTCKFqmQLJwUftX|1
Elle a fait un bébé toute seule|Jean-Jacques Goldman|1987|||1
Jodie|Les Innocents|1987|||1
Joe le taxi|Vanessa Paradis|1987|Ulay2FvUEd8|7nZCg1jgmXIjSBRifWkmaJ|1
Là-bas|Jean-Jacques Goldman|1987|||1
Mademoiselle chante le blues|Patricia Kaas|1987|||1
Mon légionnaire|Serge Gainsbourg|1987|||1
Nougayork|Claude Nougaro|1987|||1
Né quelque part|Maxime Le Forestier|1987|||1
Puisque tu pars|Jean-Jacques Goldman|1987|||1
Qu'est-ce que t'es belle|Marc Lavoine et Catherine Ringer|1987|||1
Sans contrefaçon|Mylène Farmer|1987||2WT5SeljRZ4zBP5Inc6Gs9|1
Vingt ans|Pierre Bachelet|1987|||1
À cause des garçons|À cause des garçons|1987|||1
Évidemment|France Gall|1987||1kYi6X7VMmU3rCiE2aWjV1|1
Ainsi soit je...|Mylène Farmer|1988|||1
Bleu comme toi|Étienne Daho|1988||0RX7zew3vhJLHJKK9LBcAd|1
D'Allemagne|Patricia Kaas|1988|||1
Le Petit Train|Les Rita Mitsouko|1988|||1
Mala Vida|Mano Negra|1988||0UY0JLj9kxOlgF6FHogCmX|1
Marilyn et John|Vanessa Paradis|1988|||1
Mon mec à moi|Patricia Kaas|1988|2bAMyiaIwNk|6ea6MMRFAILWDDePFlFoHY|1
Nuit de folie|Début de Soirée|1988|yTzyJ7kDLL4|2pXzTDfEoA19Fqhtl08Hiw|1
On the road again|Bernard Lavilliers|1988|||1
Pourvu qu'elles soient douces|Mylène Farmer|1988||2gNyCHDGyHrw3lCpT9LqlY|1
Soleil d'hiver|Niagara|1988|||1
Trop de bla bla|Princess Erika|1988|||1
Ultra moderne solitude|Alain Souchon|1988|||1
Un roman d'amitié|Elsa et Glenn Medeiros|1988|||1
Zobi la mouche|Les Négresses Vertes|1988|||1
Aimons-nous vivants|François Valéry|1989|||1
Alors regarde|Patrick Bruel|1989|||1
Aux sombres héros de l'amer|Noir Désir|1989||1rifJF9k8aU9zHViNs6sx8|1
C'est écrit|Francis Cabrel|1989||1nlG27VjnsZqh5t4PqPcPB|1
Cœur de loup|Philippe Lafontaine|1989||0XrmPFVFpZy9ty4Rx6CG6f|1
Goodbye Marylou|Michel Polnareff|1989|||1
Hélène|Roch Voisine|1989|SDipM1y1DC8|1CgOx7wQjNc3J4PDWpMKV2|1
J'te l'dis quand même|Patrick Bruel|1989||1Ek1OEhcEw9gRr5fxVizhk|1
King Kong Five|Mano Negra|1989|||1
Lèche-bottes blues|Eddy Mitchell|1989|||1
Pas assez de toi|Mano Negra|1989||59MF5YSJd2qT4PWbImxbv0|1
Place des grands hommes|Patrick Bruel|1989||20RHWjtCLr7ODGQEItdZXg|1
Rosie|Francis Cabrel|1989|||1
Sarbacane|Francis Cabrel|1989||3joYxf5x8kQv2eEpZg6jCm|1
Voilà, c'est fini|Jean-Louis Aubert|1989||3KCLtcuYgPLLRJmQNXTvWR|1
Au fur et à mesure|Liane Foly|1990|||1
Bouge de là|MC Solaar|1990|||1
Dans la salle du bar-tabac de la rue des Martyrs|Pigalle|1990||6SOuIgfdDRAiSgQ7F8Eaje|1
Fais-moi une place|Julien Clerc|1990|||1
J'ai vu|Niagara|1990||6pM80ZxhSw1TdF1SP0oHRR|1
Le Jerk|Thierry Hazard|1990||5aRh9MryKg4B8NC1X6DvF1|1
Le Monde de demain|Suprême NTM|1990|||1
Le Paradis blanc|Michel Berger|1990||6N6uTt8e1vLLgIZK5FgSYh|1
Les hommes qui passent|Patricia Kaas|1990|||1
Nuit|Jean-Jacques Goldman|1990|||1
Né en 17 à Leidenstadt|Jean-Jacques Goldman|1990|||1
Tandem|Vanessa Paradis|1990|||1
À nos actes manqués|Jean-Jacques Goldman|1990||49l4Fv41jWi2TGCsPmseKY|1
Auteuil Neuilly Passy|Les Inconnus|1991|||1
Caroline|MC Solaar|1991||7esR7jO5Fyl78B6CwwhZJy|1
Des mots qui sonnent|Céline Dion|1991|||1
Déjeuner en paix|Stephan Eicher|1991||6DFzpa0eHyEkvQ2oeewmA2|1
Désenchantée|Mylène Farmer|1991|vkiyW0vqat8|3Znw6uf5RObcwcXK7DDuyq|1
Je t'aime mélancolie|Mylène Farmer|1991|||1
Madame rêve|Alain Bashung|1991|||1
Osez Joséphine|Alain Bashung|1991|MaIDRUp2Luo|3XJG4svqKswsr2ixWNgjg1|1
Paris|Marc Lavoine|1991|||1
Premier baiser|Emmanuelle|1991|||1
Qui a le droit...|Patrick Bruel|1991|||1
Regrets|Mylène Farmer et Jean-Louis Murat|1991|||1
Saga Africa|Yannick Noah|1991|||1
Saudade|Étienne Daho|1991|||1
Sous le soleil de Bodega|Les Négresses Vertes|1991||009RK7haVVIsa0seuyNSFR|1
Sur un prélude de Bach|Maurane|1991||5zfkEYXMQPXO7usJOPm7cB|1
Suzette|Dany Brillant|1991|||1
Un homme heureux|William Sheller|1991|||1
Victime de la mode|MC Solaar|1991|||1
Ziggy|Céline Dion|1991|||1
Be My Baby|Vanessa Paradis|1992||5UkoitnvaDUSsq7cVsOdOh|1
Didi|Khaled|1992||39GNZAuUKTvX1sSEfMUKGf|1
Dur dur d'être bébé !|Jordy|1992|||1
L'Autre Finistère|Les Innocents|1992|||1
Le Chat|Pow Wow|1992|||1
Le Rêve du pêcheur|Laurent Voulzy|1992|||1
Marlène|Noir Désir|1992|||1
Pour l'amour d'un garçon|Hélène|1992|||1
Que mon cœur lâche|Mylène Farmer|1992|||1
Rien que de l'eau|Véronique Sanson|1992|||1
Tostaky|Noir Désir|1992||0gK79vjy7hKz3HRMR1iayq|1
Un homme extraordinaire|Les Innocents|1992|||1
Utile|Julien Clerc|1992|||1
Doucement|Liane Foly|1993|||1
Entrer dans la lumière|Patricia Kaas|1993|||1
Foule sentimentale|Alain Souchon|1993|V_SNDGwwGFM|2W4ZxAHZAXOf6r65pCskGR|1
Il me dit que je suis belle|Patricia Kaas|1993||19faTtoozaabdpDnj1rxZy|1
Je danse le Mia|IAM|1993|7ceNf9qJjgc|6P8YkdLMTBA7z5nhKXgyi3|1
Je m'appelle Hélène|Hélène|1993|||1
Mon manège à moi|Étienne Daho|1993|||1
Rouge|Jean-Jacques Goldman|1993|||1
Sensualité|Axelle Red|1993|iXKkxZ7U-lo|6ri4yWOtcfGpTcigL2YeBe|1
Si la vie demande ça|Native|1993||0bvNKwSk0nxBaf9moIyIzy|1
Y'a d'la haine|Les Rita Mitsouko|1993|||1
C'est quand qu'on va où ?|Renaud|1994|||1
Chacun sa route|Tonton David|1994|||1
Je t'aimais, je t'aime, je t'aimerai|Francis Cabrel|1994||1sTWIzAlg8HapeWz2fXvfJ|1
Juste quelqu'un de bien|Enzo Enzo|1994|||1
La Cabane du pêcheur|Francis Cabrel|1994|||1
La Corrida|Francis Cabrel|1994||5MtP6QGoOkA1L5ynZyQEiv|1
Nouveau Western|MC Solaar|1994|||1
Obsolète|MC Solaar|1994||0vbxOnEj10QBsFswwU4Hsv|1
Octobre|Francis Cabrel|1994|||1
Samedi soir sur la terre|Francis Cabrel|1994|||1
Tombé pour elle|Pascal Obispo|1994|||1
California|Mylène Farmer|1995||6jGhyUxVBGimLwyVckwQmv|1
Colore|Les Innocents|1995|||1
Destin|Céline Dion|1995|||1
Dieu m'a donné la foi|Ophélie Winter|1995||4QlC4HmIyo2nO0l0bRrgdm|1
Faut pas me prendre pour un âne|Raggasonic|1995|||1
J'irai où tu iras|Céline Dion et Jean-Jacques Goldman|1995||2dMLZBAf1mnrtviUHiwd7J|1
Je sais pas|Céline Dion|1995||19ncRYEjjcGiRQgvqXOExO|1
La Fièvre|Suprême NTM|1995||0t4J6vsfIb5wtYcSdht9yy|1
Larsen|Zazie|1995|||1
Métèque et mat|Akhenaton|1995|||1
Pour que tu m'aimes encore|Céline Dion|1995|AzaTyxMduH4|6qlpXtA29VcxCNgLWR5IWx|1
Quelle aventure|Ménélik|1995|||1
Respect|Alliance Ethnik|1995|||1
Sûr et certain|Tonton David|1995|||1
Tout n'est pas si facile|Suprême NTM|1995|||1
XXL|Mylène Farmer|1995|||1
Zen|Zazie|1995|||1
Aïcha|Khaled|1996|gzlHucbD76U|75RPg4d3v0Tjh4qklTieTe|1
Dans ma rue|Doc Gynéco|1996|||1
L'Homme pressé|Noir Désir|1996||637T4loKlXPwfUdQVZjPTV|1
Les Poèmes de Michelle|Teri Moïse|1996||7o66Lbfoq3QGkBpZpt3VCd|1
Lucie|Pascal Obispo|1996||67Www67fihpybVpEztTdHK|1
Ma prière|Axelle Red|1996|||1
Mon papa à moi est un gangster|Stomy Bugsy|1996||230WQfgxWrDowOttZT7Lhq|1
Nirvana|Doc Gynéco|1996|||1
Né ici|Doc Gynéco|1996|||1
Passement de jambes|Doc Gynéco|1996|||1
Personne|Pascal Obispo|1996|||1
Quand je vois tes yeux|Dany Brillant|1996|||1
Un jour en France|Noir Désir|1996||5cYrrz28M629ZyiV5gz1f3|1
Viens voir le docteur|Doc Gynéco|1996||1fMN6QQvt84UTmOd4izgD1|1
Demain, c'est loin|IAM|1997|||1
J't'emmène au vent|Louise Attaque|1997|BRTDC9Z5UdE|15rn9UNrC8bx2sTXCJQYc0|1
Je zappe et je mate|Passi|1997|||1
L'Empire du côté obscur|IAM|1997|||1
L'École du micro d'argent|IAM|1997|||1
Les Nuits parisiennes|Louise Attaque|1997|||1
Léa|Louise Attaque|1997|||1
Machistador|-M-|1997|||1
Nés sous la même étoile|IAM|1997||66ZtqKhYSA8XyPr0aAUFsm|1
On ira|Jean-Jacques Goldman|1997|||1
Partir un jour|2Be3|1997|||1
Petit frère|IAM|1997|||1
Quand tu danses|Jean-Jacques Goldman|1997||0NZTCM482lCDSDtvNgeeuz|1
Sache que je|Jean-Jacques Goldman|1997|||1
Savoir aimer|Florent Pagny|1997||0x8GIrcAO8msuslNoTKIXM|1
Temps à nouveau|Jean-Louis Aubert|1997|||1
Ton invitation|Louise Attaque|1997||1xsRqL4cvEaOQ5TbXpqaAV|1
Vivo per lei|Hélène Ségara et Andrea Bocelli|1997|||1
Allumer le feu|Johnny Hallyday|1998|s3O1Xro7oAI|60VNmTr9ox1PaCIOCprfIa|1
Belle|Garou, Daniel Lavoie et Patrick Fiori|1998||7fLWUJpyNbEfrLFKLo8ymN|1
Chanter pour ceux qui sont loin de chez eux|Lââm|1998|||1
Emma|Matmatah|1998||1XIuwgrZsB0FQpad2ZMVYa|1
L'Hymne de nos campagnes|Tryo|1998|||1
La Tribu de Dana|Manau|1998|80hMEKlLVgQ|64gCM9yZv2jpNflclKUnXu|1
La nuit je mens|Alain Bashung|1998||7AOmyblplMezwpYuuh9Ltr|1
Laisse pas traîner ton fils|Suprême NTM|1998|||1
Lambé an dro|Matmatah|1998||4TQxGBi80EZbm6COxwIcGR|1
Le Premier Jour|Étienne Daho|1998||7ycDyrJEPBwzy2uAvtTZyh|1
Le Temps des cathédrales|Bruno Pelletier|1998||3YGu8R8qOorKrfhpdeluyW|1
Ma Benz|Suprême NTM|1998||4G01edX97eZlCmEbYewboU|1
Mais qui est la belette ?|Manau|1998|||1
On ne change pas|Céline Dion|1998|||1
Parisien du Nord|Cheb Mami et K-Mel|1998|||1
S'il suffisait d'aimer|Céline Dion|1998||5QsVz6hMVGPia0NOMQ8wOS|1
Seine-Saint-Denis Style|Suprême NTM|1998|||1
That's My People|Suprême NTM|1998||1RWXFHOJ6XjK8a9pitucrX|1
Tomber la chemise|Zebda|1998||1oYBDCV6FgdaP4cH0K1d0r|1
Tout le monde|Zazie|1998|||1
Tu m'oublieras|Larusso|1998|PhhlsC1q4TU|616O2jmafiModH0RgonGqf|1
Zora sourit|Céline Dion|1998|||1
Angela|Saïan Supa Crew|1999||76a47vlZKvdJeotrpMYuvQ|1
Au café des délices|Patrick Bruel|1999|||1
Il y a trop de gens qui t'aiment|Hélène Ségara|1999||1fxXW27caC5yWWt1vFTqnF|1
Je dis aime|-M-|1999||5cwlOmStS0IdMEH0nAuXNO|1
Je te rends ton amour|Mylène Farmer|1999|||1
Jeune et con|Saez|1999||0xLWMbuXHlW2O1DouU57AK|1
L'important c'est d'aimer|Pascal Obispo|1999|||1
L'Âme-Stram-Gram|Mylène Farmer|1999|||1
Les Princes de la ville|113|1999||4zu2xquA7ZcrjPZylino4Z|1
On ne s'aimera plus jamais|Larusso|1999|||1
Onde sensuelle|-M-|1999|||1
Premier gaou|Magic System|1999||5gdM1wTSYyRus22N6jXeFF|1
Rester femme|Axelle Red|1999|||1
Sang pour sang|Johnny Hallyday|1999|||1
Soledad|Pascal Obispo|1999|||1
Tonton du bled|113|1999||18lEJ1SEujElAbdRGjNTZh|1
Un jour viendra|Johnny Hallyday|1999|||1
Vivre pour le meilleur|Johnny Hallyday|1999|||1
Aimer|Damien Sargue et Cécilia Cara|2000|||1
Elle, tu l'aimes...|Hélène Ségara|2000||08nsSNtxmSCCjq546wZ2E7|1
Gitan|Garou|2000|||1
J'pète les plombs|Disiz La Peste|2000|||1
L'Alizé|Alizée|2000|||1
L'Envie d'aimer|Daniel Lévi|2000||5H9PjygodoXzyX45g7Pm6n|1
Les Lionnes|Yannick Noah|2000|||1
Les Rois du monde|Damien Sargue, Philippe d'Avilla et Grégori Baquet|2000|||1
Millésime|Pascal Obispo|2000|||1
Moi... Lolita|Alizée|2000|QpbHdIrtpNo|6e0LjNPkRqxIAlmmdjWSV8|1
Parle-moi|Isabelle Boulay|2000||5A0JnNTjhuvuIQcWD5Pji9|1
Seul|Garou|2000||7MRyru6giOwdtFYL5KQEVq|1
Sous le vent|Garou et Céline Dion|2000||6VZB0ttlqGjpGMAcaomXh9|1
Trop peu de temps|Nuttea|2000|||1
Alter ego|Jean-Louis Aubert|2001|||1
Art de rue|Fonky Family|2001||6Xo7NrY0dDj6pQQ2XIph1Y|1
C'est une belle journée|Mylène Farmer|2001||5S7mQHUAKFYsEQOrtTKMth|1
Ensemble|Jean-Jacques Goldman|2001|||1
Hasta la vista|MC Solaar|2001|||1
J'ai tout oublié|Marc Lavoine et Cristina Marocco|2001|||1
Je serai (ta meilleure amie)|Lorie|2001||4FL6ttDXeXjgxXLII24wEX|1
Le vent nous portera|Noir Désir|2001|NrgcRvBJYBE|2g4oQ1siRRrg8yAkQLVx0c|1
Les Mots|Mylène Farmer et Seal|2001|||1
Rue de la Paix|Zazie|2001|||1
Solaar pleure|MC Solaar|2001|||1
Sur toi|Zazie|2001|||1
Tournent les violons|Jean-Jacques Goldman|2001|||1
Au soleil|Jenifer|2002||3J7L4214bjQfnry4dKjZZt|1
Docteur Renaud, Mister Renard|Renaud|2002|||1
En apesanteur|Calogero|2002|jasIqn8IifQ|51fnKEBEOLUxSoOad4jcA9|1
J'ai demandé à la lune|Indochine|2002|KAOmC5qT02w|2QSAj76Ba6aMFX9RlXdUdO|1
J'attends l'amour|Jenifer|2002|||1
Manhattan-Kaboul|Renaud et Axelle Red|2002||6lvkgqpLRNlF0Re01WX8dZ|1
Marie|Johnny Hallyday|2002||0ITqkmf62Q0Izdyo3PkNeU|1
Prendre racine|Calogero|2002|||1
Quelqu'un m'a dit|Carla Bruni|2002||5lIOhDGfy2lQJWWwxBm8L4|1
Stach Stach|Bratisla Boys|2002|||1
Sur un air latino|Lorie|2002|||1
Tchi-Cum-Bah|Superbus|2002||78thhVErKiQ6QG8n6GY1p5|1
Tu trouveras|Natasha St-Pier|2002||6kaD0ve95sXjnq6EITyVkv|1
Cassé|Nolwenn Leroy|2003||1YqHug87ndn6HN6D00Smuw|1
DJ|Diam's|2003||4D0dgZLZWkaWG25NBuxOfS|1
Dernière danse|Kyo|2003||7mNErWes3YegbRLgZuILl5|1
Gravé dans la roche|Sniper|2003||0LZ90308GB1Tp05STjabeC|1
Hey Oh|Tragédie|2003||15RB3lFt2Mhc16m5fTTYkh|1
J'en ai marre !|Alizée|2003|||1
Je cours|Kyo|2003||15RN1rfzBWaAv6B9RBWLGu|1
Le Chemin|Kyo et Sita|2003||5T37zS90GkaMHRj5uNaJpb|1
Le Frunkp|Alphonse Brown|2003|||1
Le Mur du son|Willy Denzey|2003|||1
Manu Chao|Les Wampas|2003||3iP2zPzKv47zEB6FsQ5gKW|1
Qui de nous deux|-M-|2003||0PZiPbrDCdORrSW6IIICRG|1
Respire|Mickey 3D|2003||2xcuDxTLlp0ro2GYlS1i9G|1
Serre-moi|Tryo|2003|||1
Sur la route|Raphaël|2003|||1
Tout l'or des hommes|Céline Dion|2003|||1
À tes souhaits|-M-|2003|||1
Contact|Kyo|2004|||1
Des hommes pareils|Francis Cabrel|2004|||1
Elle me contrôle|M. Pokora|2004||27kV1kvGUacbiRpf1VsQWe|1
Et c'est parti...|Nâdiya|2004||1zwJikF2MYUwqcVnqtGxVj|1
Face à la mer|Calogero et Passi|2004||1FNGLwdi2avksFJKIkTnok|1
Femme Like U|K-Maro|2004|8qfM7offtiA|4iVnfuAmwJNAGsiHz8Po6Y|1
Je saigne encore|Kyo|2004|||1
La Positive Attitude|Lorie|2004|||1
La Ritournelle|Sébastien Tellier|2004||0qG1teoBvooRo7Z5Z8edCk|1
La Rivière de notre enfance|Michel Sardou et Garou|2004|||1
Le Droit à l'erreur|Amel Bent|2004|||1
Ma philosophie|Amel Bent|2004|D38EUIll1pM|1HOtCYTuOCISpTn9cW6fcz|1
Ne retiens pas tes larmes|Amel Bent|2004|||1
Petite sœur|Lââm|2004||5caNvNBHlyOlpBZQXSH9Jd|1
Si seulement je pouvais lui manquer|Calogero|2004|||1
Tout le bonheur du monde|Sinsemilia|2004|dGBQUcQZmYQ|2l1ovp6orGRxysHpzhU7lu|1
Yalla|Calogero|2004|||1
Alice et June|Indochine|2005|||1
Caravane|Raphaël|2005||2UXjdnCvgGGIXLrAwCVVQT|1
Et dans 150 ans|Raphaël|2005||7vlLFUFZKochwQGnoRnWcM|1
Et si en plus y'a personne|Alain Souchon|2005|||1
Je fais de toi mon essentiel|Emmanuel Moire|2005||5OjDTNdv2lM4e3WOb7OqEU|1
La Femme chocolat|Olivia Ruiz|2005|||1
Le Dîner|Bénabar|2005|||1
Louxor j'adore|Katerine|2005|||1
Mon cœur mon amour|Anaïs|2005||0oWAz88alrwkNvnfaRokhn|1
Ta douleur|Camille|2005|||1
Écris l'histoire|Grégory Lemarchal|2005||5YfWtM9VGkkuDeoPfdgDf0|1
Aux arbres citoyens|Yannick Noah|2006||2poOtKwdjc39DRNmY6wRV2|1
Boulbi|Booba|2006||5NfigFlUBUEBgMFOq1rfkB|1
Butterfly|Superbus|2006||7el6SEqok66QW0WqqhYEsI|1
Confessions nocturnes|Diam's et Vitaa|2006||0C9qil6cXEEJ8AzrMUEHv6|1
Donne-moi une vie|Yannick Noah|2006|||1
Façon sexe|Tribal King|2006|||1
Femme de couleur|Shy'm|2006|||1
Fous ta cagoule|Fatal Bazooka|2006||5IXh97bXm3Xf04REp19HqK|1
Jeune demoiselle|Diam's|2006|||1
La Boulette|Diam's|2006|NjDpTzBtHjk|1Vf09Cxf2jqSkU6sfueYAq|1
La Lettre|Renan Luce|2006||3GRSNZGISh570blCys6RZb|1
Les Bobos|Renaud|2006|||1
Les Sardines|Patrick Sébastien|2006|||1
Les Voisines|Renan Luce|2006|||1
Les Voyages en train|Grand Corps Malade|2006||1fhKFixA1BKke1I2evNUxQ|1
Lola|Superbus|2006||2UC24t5kdAucpeFtVONiYZ|1
Ma France à moi|Diam's|2006|||1
Roc|Nâdiya|2006|||1
Saint-Denis|Grand Corps Malade|2006|||1
Un ange frappe à ma porte|Natasha St-Pier|2006|||1
Belle demoiselle|Christophe Maé|2007|||1
Dis-moi|BB Brunes|2007||4e7bYFhQe4OWwecjtHyq1m|1
Divine Idylle|Vanessa Paradis|2007|||1
Double je|Christophe Willem|2007|||1
Halla Halla|Soprano|2007|||1
Je suis un homme|Zazie|2007|oSIoP7h4B_M|33X8PxVlOvREs4URnDj9Fw|1
On s'attache|Christophe Maé|2007||4E8hgGDOwG5CpiEke6qZMT|1
Parce qu'on sait jamais|Christophe Maé|2007|||1
Parle à ma main|Fatal Bazooka et Yelle|2007|||1
Pomme C|Calogero|2007|||1
Ulysse|Ridan|2007||6OPNvqvtQf9QT5zPh8wDk7|1
Assis par terre|Louisy Joseph|2008|||1
Ce que l'on s'aime|Tryo|2008|||1
Comme des enfants|Cœur de pirate|2008||3xuGzgRYAXHmj0dT1EOtzv|1
Divine|Sébastien Tellier|2008|||1
Kif'n'dir|Zaho|2008|||1
L'Effet papillon|Bénabar|2008|||1
Les Limites|Julien Doré|2008|||1
Toi + moi|Grégoire|2008|kOru9ITtVIg|1cl6UxttwMTjJXsdyMDUde|1
Toi et moi|Tryo|2008|||1
Alors on danse|Stromae|2009|VHoT4N43jK8|6LXRvh3S8TB5P1PKy4lY1S|1
Berlin|Christophe Willem|2009|||1
C'est dit|Calogero|2009|||1
Changement|Orelsan|2009|||1
J'aimerais tellement|Jena Lee|2009|||1
L'Assasymphonie|Florent Mothe|2009|||1
Little Dolls|Indochine|2009|||1
Même pas fatigué|Magic System et Khaled|2009|||1
Tatoue-moi|Mikelangelo Loconte|2009|||1
Ça m'énerve|Helmut Fritz|2009|||1
Allez Ola Olé|Jessy Matador|2010|||1
Casquette à l'envers|Sexion d'Assaut|2010|||1
Demain sera parfait|Jean-Louis Aubert|2010|||1
Dingue, dingue, dingue|Christophe Maé|2010|||1
Désolé|Sexion d'Assaut|2010|||1
Hiro|Soprano|2010|VLPRQUbhIT0||1
Je veux|Zaz|2010|0TFNGRYMz1U|734dz1YaFITwawPpM25fSt|1
Juste un instant|M. Pokora|2010|||1
La Banane|Katerine|2010|||1
Non non non (Écouter Barbara)|Camélia Jordana|2010|||1
Oui mais... non|Mylène Farmer|2010|||1
Peace or Violence|Stromae|2010|||1
Roméo kiffe Juliette|Grand Corps Malade|2010|||1
Soulman|Ben l'Oncle Soul|2010|||1
Te quiero|Stromae|2010|||1
Éblouie par la nuit|Zaz|2010|||1
Adieu|Cœur de pirate|2011|||1
Aurélie|Colonel Reyel|2011|||1
Celui|Colonel Reyel|2011|||1
Elle me dit|Mika|2011|NiHWwKC8WjU|2CFGQXM3exBO8U9WGve2GY|1
French Cancan (Monsieur Sainte Nitouche)|Inna Modja|2011|||1
Golden Baby|Cœur de pirate|2011|||1
J'aimerais trop|Keen'V|2011|||1
La Seine|Vanessa Paradis et -M-|2011|||1
La Tristitude|Oldelaf|2011|||1
La terre est ronde|Orelsan|2011|oGdhZyS2ozo|3IM7zXywZ6sRTtkRjRLxJ8|1
Suicide social|Orelsan|2011|||1
Wati House|Sexion d'Assaut|2011|||1
À nos actes manqués|M. Pokora|2011|||1
Avant qu'elle parte|Sexion d'Assaut|2012|||1
C'est la vie|Khaled|2012|||1
Coups et blessures|BB Brunes|2012||1yY1yMkoDuKtQTyL3vMvIT|1
Destination Rio|Collectif Métissé|2012|||1
Et alors !|Shy'm|2012|||1
Le Sens de la vie|Tal|2012|||1
Lettre à la République|Kery James|2012|||1
Mojo|-M-|2012||3XwQ8ks84wlj3YcRyxXrlN|1
On se connaît|Youssoupha et Ayna|2012|||1
Parler à mon père|Céline Dion|2012|||1
Wati by Night|Sexion d'Assaut|2012||4g0kyRLFKBYFxDF1vCxj8v|1
Ave Cesaria|Stromae|2013|||0
Bella|Gims|2013|rMltoD1jCGI|1vELwZM3uBYWd8HrtddD4l|1
Carmen|Stromae|2013|||0
Changer|Gims|2013|||0
Chou wasabi|Julien Doré et Micky Green|2013|||0
College Boy|Indochine|2013|||0
Dernière danse|Indila|2013|K5KAc5CoCuk|65uoaqX5qcjXZRheAj1qQT|1
Formidable|Stromae|2013|S_xH7noaqTA|4YKSyNLSB3CBvHYsjU0EEb|1
J'me tire|Gims|2013|F_rEHfLgdcY||0
Ma meuf|La Fouine|2013|||0
On ira|Zaz|2013|||0
Papaoutai|Stromae|2013|oiKj0Z_Xnjc|1QFw2xxyQtgKjlrMCEqsNj|1
Paris-Seychelles|Julien Doré|2013||4xSZWcXvu6w4I3dQyQ7QND|1
S.O.S|Indila|2013|m65jhGwtWrg||0
Ta fête|Stromae|2013|ublchJYzhao||0
Tombé sous le charme|Christophe Maé|2013|||1
Tourner dans le vide|Indila|2013|vtNJMAyeP0s||0
Tous les mêmes|Stromae|2013|CAMWdvo71ls||0
Zombie|Gims|2013|||0
Zoo|Kaaris|2013|||0
Andalouse|Kendji Girac|2014|FndmvPkI1Ms|7l9bZwKHMT7wMaxpE6yVpi|1
Avenir|Louane|2014|W6cp9FakTlo|7culxZiBjN3w3yXqxgKIpD|1
Boum boum boum|Mika|2014|||0
Christine|Christine and the Queens|2014|rs40yxHjTxQ|6tNDVXXaYWsBd3Mqhfelvl|1
Clown|Soprano|2014|||0
Color Gitano|Kendji Girac|2014|||0
Conmigo|Kendji Girac|2014|||1
Cool|Kendji Girac|2014|||0
Cosmo|Soprano|2014|3-IUHJdiE5Q||0
Dans ma paranoïa|Jul|2014|||0
Fresh Prince|Soprano|2014|||0
Je garde le sourire|Black M|2014|||0
Je vole|Louane|2014|||0
Jour 1|Louane|2014|||0
Le Chant des sirènes|Fréro Delavega|2014||0gSvEcIBXqiYqomjp6hKHj|1
Le Graal|Kyo|2014||4hMsrR2JpxCeybyWN786qk|1
Le Portrait|Calogero|2014|||0
Magic in the Air|Magic System et Chawki|2014|||0
Mme Pavoshko|Black M|2014|||0
On s'fait du mal|Black M|2014|||0
Pas là|Vianney|2014|||1
Saint Claude|Christine and the Queens|2014|||0
Sweet Darling|Fréro Delavega|2014|||0
Un jour au mauvais endroit|Calogero|2014|||0
Veronica|Vianney|2014|||0
A7|SCH|2015|||0
Aujourd'hui|Bigflo et Oli|2015|||0
Brisé|Gims|2015|||0
Come|Jain|2015|||0
Comme d'hab|Bigflo et Oli|2015|||0
Emmène-moi|Boulevard des Airs|2015|||0
Est-ce que tu m'aimes ?|Gims|2015|||0
Inachevés|Casseurs Flowters|2015|||0
J'suis QLF|PNL|2015|||0
Laissez passer|Gims|2015|||0
Le Monde ou rien|PNL|2015|||0
Les Yeux de la mama|Kendji Girac|2015|||0
Ma dope|Nekfeu|2015|||0
Makeba|Jain|2015|||1
Maman|Louane|2015||1iJ9cSEWYQsd2M7ROFyIZx|1
No me mirès más|Kendji Girac et Soprano|2015|||0
On verra|Nekfeu|2015|YltjliK0ZeA||1
On écrit sur les murs|Kids United|2015|||0
Sapés comme jamais|Gims|2015|4bPGxLxogvw|0CJ31BEjjl1tPIj0CKi9kH|1
Si facile|Casseurs Flowters|2015|||0
Si jamais j'oublie|Zaz|2015|||0
Tempête|Nekfeu|2015|||0
Ton visage|Fréro Delavega|2015|||0
Validée|Booba|2015|IWftfp5cLCk||0
Vanille fraise|L'Impératrice|2015|||0
Wesh alors|Jul|2015|||0
Égérie|Nekfeu|2015|||0
Coco Câline|Julien Doré|2016|||0
DA|PNL|2016|||0
DKR|Booba|2016|||0
En feu|Soprano|2016|iUCJhD_2zmA||1
Encore un soir|Céline Dion|2016|||0
Folie arcadienne|Arcadian|2016|||0
Freestyle du sale|Lorenzo|2016|||0
Il est où le bonheur|Christophe Maé|2016|||0
J'ai cherché|Amir|2016|kQysGibXphE|1lzRxwbdl86iJlYMz48KoD|1
Je m'en vais|Vianney|2016||6cZDf3mpynxrZbnx95j0tp|1
Le Lac|Julien Doré|2016||0fQIB0rVuLNDNlq3B0hij9|1
Naha|PNL|2016|IOwom_Gp__Q||0
On dirait|Amir|2016|||0
On m'appelle l'ovni|Jul|2016|||0
Onizuka|PNL|2016|YdjO4EpEzZw|4GCIYE1x1TWJCChPkpy9by|1
Où va le monde|La Femme|2016|||0
Paname|Slimane|2016|||0
Tchikita|Jul|2016|||1
Tchoin|Kaaris|2016|||0
Toujours debout|Renaud|2016|||0
Un homme debout|Claudio Capéo|2016||0OgXPbATscAIQscpu4QffP|1
Ça va ça va|Claudio Capéo|2016|||0
1987|Calogero|2017|||0
Basique|Orelsan|2017|||1
Comportement|Aya Nakamura|2017||2nOZaGwMYt07nXtIeYbEiu|1
Dommage|Bigflo et Oli|2017|8AF-Sm8d8yk|4BEWiTPV0v87mBryf7gdxK|1
Défaite de famille|Orelsan|2017|||0
Fête de trop|Eddy de Pretto|2017|||1
Hit Sale|Therapie Taxi et Roméo Elvis|2017|||0
La Loi de Murphy|Angèle|2017|||0
La Pluie|Orelsan et Stromae|2017|||0
La vie est belle|Indochine|2017||42z3DqNB88hUKzbTQxklxR|1
Les Menottes (Tching Tchang Tchong)|L'Algérino|2017|||0
Macarena|Damso|2017|GGhKPm18E48|2ewjMyCbNv2X1dB2qIDCwD|1
Nanã|Polo & Pan|2017|||0
On était beau|Louane|2017|||0
Papa|Bigflo et Oli|2017|||0
Petite Fille|Booba|2017|QHuo2pIyTH8||1
Reine|Dadju|2017|tVKaN_H35xs|1bxP4M9ICllcg7mel8kH89|1
Réseaux|Niska|2017|tul6zYBp9tA||0
Si t'étais là|Louane|2017||1iQ9W74bGFDAbiRIKn0PuH|1
Tout va bien|Orelsan|2017|||0
Un été français|Indochine|2017|||0
Yeux disent|Lomepal|2017|FmUDe7P0fzg||0
À la folie|Juliette Armanet|2017|||0
Écoute chérie|Vendredi sur Mer|2017|||0
États d'amour|Amir|2017|||0
1000°C|Lomepal et Roméo Elvis|2018|||0
91's|PNL|2018|||0
Air Max|Rim'K et Ninho|2018|||0
Allez reste|Boulevard des Airs et Vianney|2018||3heHzzI6Grlj4xTeoLOO56|1
Alright|Jain|2018|||1
Amour plastique|Videoclub|2018|||0
Bad Boy|Marwa Loud|2018|||0
Balance ton quoi|Angèle|2018|Hi7Rx3En7-k|2jX5c5RFp0A9E1GDsvGxIa|1
Bienvenue chez moi|Bigflo et Oli|2018|||0
Caméléon|Gims|2018|||0
Copines|Aya Nakamura|2018|EkGiGf8utCM||0
Dalida|Soolking|2018|||0
Damn, dis-moi|Christine and the Queens|2018|||0
Djadja|Aya Nakamura|2018|iPGgnzc34tY|7sKDftgGirHWTVFMtJoDoh|1
Désaccordé|Vald|2018|||0
Feu de bois|Damso|2018|||0
Flemme|Angèle|2018|||0
Guérilla|Soolking|2018|||0
Habitué|Dosseh|2018|||0
Jalousie|Angèle|2018|||0
Je te le donne|Vitaa et Slimane|2018|||0
La Même|Gims et Vianney|2018||3sjqktglX8F6EWvjUmHe0y|1
La grenade|Clara Luciani|2018|APeiyYpTEz4|7ixCRBD0FZMRBeOBhTu2KD|1
Le Coach|Soprano et Vincenzo|2018|8NyParAaNos||0
Longtemps|Amir|2018||73yB2HMz9zu0VcueZ4P1UU|1
Luna|Moha La Squale|2018|||0
Mafiosa|Lartiste et Caroliina|2018|||0
Mercy|Madame Monsieur|2018|||0
Nue|Clara Luciani|2018||3rfDjFBGWeDW88inQfLzmm|1
Pookie|Aya Nakamura|2018|||1
Pour oublier|Kendji Girac|2018|||0
Ramenez la coupe à la maison|Vegedream|2018|RHb5LKnnxLg|1m0UFnuTktOkksvjbF9z0m|1
Rolling Stone|Mylène Farmer|2018|||0
Smog|Damso|2018|||0
Ta marinière|Hoshi|2018||2JFmiASjHttT8AK7WeZjAb|1
Ta reine|Angèle|2018|XQKYEs4llzg|3iXhLi33EpUfcOwasC8un1|1
Toto et Ninetta|Jul|2018|||0
Tout oublier|Angèle|2018|Fy1xQSiLx8U|06O3hxudc6V0BOuoCFSy71|1
Trop beau|Lomepal|2018|Bkm03KcnKHE|4WB9OeauHXnGOMUK4s80gM|1
Viens on s'aime|Slimane|2018||1KSFqVqZm5QQXr9FLsppSL|1
À l'ammoniaque|PNL|2018|||0
À la vie à la mort|Soprano|2018|||0
À nos souvenirs|Trois Cafés Gourmands|2018||3LgrzjwX7RVTtAX9Ai12Qm|1
Au DD|PNL|2019|BtyHYIpykN0|5lCxlSBFyP5g4EhVypAoOu|1
Avant toi|Vitaa et Slimane|2019||4iNPp0BZ4lBu7bipdWLcWk|1
Candide Crush|Therapie Taxi|2019|||0
Compliqué|Dadju|2019|||1
Deux frères|PNL|2019|vNpl-M3_9_o|6hzi3AGB39FjxFqcjgbWs7|1
Du lundi au lundi|Niska|2019|||0
Goutte d'eau|Ninho|2019|0uLp-tejcSo||0
Hola Señorita|Gims et Maluma|2019|4j725wScY0E||0
Hé oh|Gambi|2019|||0
Je me dis que toi aussi|Boulevard des Airs|2019|||0
La vie qu'on mène|Ninho|2019||0Jh6iWjna1wk5le0Ahn7No|1
Les Gens|Christophe Maé|2019|||0
Madrina|Maes et Booba|2019|||0
Malade|Roméo Elvis|2019|||0
Médicament|Niska et Booba|2019|||0
Oh la folle|Marwa Loud|2019|||0
Oui ou non|Angèle|2019|XqAiGeEzctQ|7rBP4bLjMLNkix1nGHjheP|1
Perdus|Angèle|2019|||0
Popopop|Gambi|2019|||0
Promesses|Bigflo et Oli|2019|||0
Roi|Bilal Hassani|2019|||0
Tricheur|Nekfeu et Damso|2019|||0
Ça va ça vient|Vitaa et Slimane|2019|||0
911|Damso|2020||2chIkORxBLpPVgruGiMY8k|1
Angela|Hatik|2020|||0
Bande organisée|Jul, SCH, Naps|2020|-CVn3-3g_BI|717QGTmZdkemDaCo1vQHG0|1
Beau-papa|Vianney|2020||5wXkbtZO1HsOQ1P75zi35p|1
Coco|Wejdene|2020|||0
Donne-moi ton cœur|Louane|2020|||0
Doudou|Aya Nakamura|2020||3V6NCwBywAwpAlAyGL7h0p|1
Fever|Dua Lipa et Angèle|2020||3wJVBz7gvGTwTWVAxFa6ny|1
Habibi|Kendji Girac|2020|||0
Jolie nana|Aya Nakamura|2020|||0
La Fièvre|Julien Doré|2020|||0
La Rue|Amir|2020|||0
Lettre à une femme|Ninho|2020|ifNfpzkoY9s||0
Mais je t'aime|Grand Corps Malade et Camille Lellouche|2020||17NQyo1HsqDX7mbzsTWMuX|1
Mesdames|Grand Corps Malade|2020|||0
N'y pense plus|Tayc|2020|-kG7RlDD7tg||1
Nos célébrations|Indochine|2020|||0
Nous|Julien Doré|2020||5KURaCww90G5JWY3HAZ5tn|1
Plus jamais|Aya Nakamura et Stormzy|2020|||0
Pour de vrai|Vianney|2020||6ixKI6i2vg8mTVtdzsGHYD|1
Voilà|Barbara Pravi|2020||0UVlOQ3EEiTVOctUOnJ00w|1
Alors la zone|Jul|2021||3JuVcIgT9s0uvbmuQCyClB|1
Best Life|Naps et Gims|2021|jdRE5jJUWhg|2kUKeN9ZpYHqfBjB8Gphb2|1
Bruxelles je t'aime|Angèle|2021||0iqk44gA8PaId0Fwa6eesN|1
Du propre|Orelsan|2021|QG_yHZDlFqE|17gkoi8EGPO1XssTOYK5ki|1
Démons|Angèle et Damso|2021|5TqetBMBTww|3gAEAmxdP1GIjgQ3Zud2mE|1
Jefe|Ninho|2021|gMUX6ATN-ZY|6HTJgY7iWWlVLSDHsfHePf|1
Jour meilleur|Orelsan|2021|ZT6IYZor9e8|6VOUfCrjmxH62oijWgbC6O|1
L'Odeur de l'essence|Orelsan|2021|zFknl7OAV0c|4c3TC1eWvz6BgOqSlOAKdT|1
La Quête|Orelsan|2021|rXF1Si3LEEU|0w6lsLBvhtGcqMYA7MB7r6|1
La kiffance|Naps|2021|3r9vJI5OiV8|4CWcaGtaOyAqBDKIeZMUe0|1
Le Dernier Jour du disco|Juliette Armanet|2021||2Yu8DEe4uc8ApN7t7q0P4s|1
Le Reste|Clara Luciani|2021||73oVDoxJHbqOIkZ0C9ir31|1
Libre|Angèle|2021|Y1sWOW23md0|5h9OvsTeNydBaZp7swQubV|1
Mannschaft|SCH et Freeze Corleone|2021||03cOUvF1fyW60AuUfUNiDc|1
Marché noir|SCH|2021||3BDHFeYIrqGpL8HNkuI6zv|1
Monde nouveau|Feu! Chatterton|2021|||0
Respire encore|Clara Luciani|2021|||0
Santé|Stromae|2021|P3QS83ubhHE|3vXnuFnC5RhPGwsFi0ORcI|1
Été 90|Therapie Taxi|2021||1p9dxTMtG4gZpLp7yzvT54|1
Autobahn|SCH|2022|pN-TLYBDkWc|03o8WSqd2K5rkGvn9IsLy2|1
Bolide allemand|SDM|2022||0EzNyXyU7gHzj2TN8qYThj|1
Coup de vieux|Bigflo et Oli et Julien Doré|2022||63siBeZzxXVaY0uASns1V2|1
Die|Gazo|2022|AHAcwzQJS4M|3D29kjUyWxsT3jUUTtARVQ|1
Décrescendo|Lomepal|2022|eEOm_6OjEc4|4otT81iBBpaf36roGtzT4a|1
Fils de joie|Stromae|2022|M7Z2tgJo8Hg|6w2jx3gzQAtoKP22czcANv|1
L'enfer|Stromae|2022|DO8NSL5Wyeg|7bp3zmEvpHLa0h32nhDUkB|1
Le Feu|Kendji Girac et Vianney|2022||7tChNCtleS9bUPD4uDXvJf|1
Meuda|Tiakola|2022||4wNyrbY6B2Okii8VeKo2B2|1
Mon amour|Stromae et Camila Cabello|2022||6lBCjH1gpm5sk9KBll9akT|1
Rencontre|Disiz et Damso|2022||2toEys3zZ8rRB242Na7FZh|1
Sacré bordel|Bigflo et Oli|2022||4jp2u0M51xHAVACTTKnGWu|1
Secret|Louane|2022||3g8XEpjHvbt2KfilEIh0Jj|1
Tout va bien|Alonzo, Ninho et Naps|2022|dhULgVfjrt4|6OZwia8loN0aPS0vTvsBjR|1
Un jour je marierai un ange|Pierre de Maere|2022||5klPZRehMLpiKUchPAzKyR|1
Casanova|Soolking et Gazo|2023||30D9x5LFgL2o9xidjX2wtE|1
La symphonie des éclairs|Zaho de Sagazan|2023||4QIH0XYnCLoCl1WZIV08Pn|1
Mon amour|Slimane|2023||4BVcVEp6Df9VQN5qFwxDn3|1
Notre dame|Gazo et Tiakola|2023||5RJcEoBhxDo8QgmKfr3JG8|1
Petit génie|Jungeli|2023||6z0GwK274ToNmvxfyYPuHw|1
Popcorn salé|Santa|2023||4MpqiN2moRQR2t0DO43MZH|1
Spider|Gims et Dystinct|2023||2fFTn0f94EopgZyfSGQuyK|1
Tristesse|Zaho de Sagazan|2023||5FjLuHP3oJYLxqPZ3APut1|1
Évidemment|La Zarra|2023||18ZX6YaDSOopXPRvfIh8DM|1
Ceux qu'on était|Pierre Garnier|2024|xhG45EjK14I|5Pzh42xn3oAXHh4U7tVHMr|1
Ciel|Gims|2024||1RiCNSkK4AfT1j8ZM4JnVs|1
Imagine|Carbonne|2024||3C0AfnuQGVmW9ww5mnBypl|1
Kongolese sous BBL|Theodora|2024||7eqwODSSwRSniktCjCXZyW|1
Ma meilleure ennemie|Stromae et Pomme|2024||2LwsunYgfRoqyIsNtgOCQx|1
Mauvais garçon|Helena|2024||0doFYnqgcStWu1Emh8DTVo|1
Recommence-moi|Santa|2024||40dY4995mT1ZJAD0lyDkST|1
Summer Body|Helena|2024||2jg0zwe6fa4oWjzy1EvcWg|1`,
I=`Rock Around the Clock|Bill Haley & His Comets|1954|ZgdufzXvjqw|34AmZ4PMz9iNZVp9AMIGZj|1
Ain't That a Shame|Fats Domino|1955||4ZfQwNx3FlCN07cnUvekh3|1
Tutti Frutti|Little Richard|1955||2iXcvnD3d1gfLBum0cE5Eg|1
Be-Bop-A-Lula|Gene Vincent|1956||0TMrV95mP7sDlvbE4iVfKP|1
Blue Suede Shoes|Elvis Presley|1956||47gmoUrZV3w20JAnQOZMcO|0
Hound Dog|Elvis Presley|1956||64Ny7djQ6rNJspquof2KoX|0
I Walk the Line|Johnny Cash|1956||0e1mMD6Pkn7zd9mhCQnrsY|0
Bye Bye Love|The Everly Brothers|1957||6OPMgzdjWaxR0P8mCql03S|1
Great Balls of Fire|Jerry Lee Lewis|1957||64VP3skE86iTvdOlbzuIcO|0
Jailhouse Rock|Elvis Presley|1957|gj0Rz-uP4Mk|4gphxUgq0JSFv2BCLhNDiE|1
All I Have to Do Is Dream|The Everly Brothers|1958||72nqbbrKjhXmDdRXQGq115|1
Johnny B. Goode|Chuck Berry|1958|Y-9Y4CCIWnM|5py1PCd305Y7lKf55KCnnz|1
Lollipop|The Chordettes|1958||4A6Wc861ATCUC9tZe5S52X|1
Summertime Blues|Eddie Cochran|1958||1ZWIQXfAquWtLDK5aOUczS|0
Tequila|The Champs|1958||14bUqUj1EUnQabWeAqnj39|1
Volare|Domenico Modugno|1958|||1
Put Your Head on My Shoulder|Paul Anka|1959||7eqNATKM78MkWP6aHGXHEV|0
What'd I Say|Ray Charles|1959|||0
At Last|Etta James|1960|S-cbOl96RFM|4Hhv2vrOTy89HFRcjU3QOx|0
Georgia on My Mind|Ray Charles|1960|||0
It's Now or Never|Elvis Presley|1960||2JBz3M7PTOPoJuompDiFlI|1
Wonderful World|Sam Cooke|1960|||0
Can't Help Falling in Love|Elvis Presley|1961|vGJTaP6anOU|44AyOl4qVkzS48vBsbNXaC|1
Hit the Road Jack|Ray Charles|1961|uSiHqxgE2d0|4UGxnxGlpc7BB8Cbu8vITC|1
Let's Twist Again|Chubby Checker|1961||50ZhLFpAf5nWUH9GlCwrWn|1
Stand by Me|Ben E. King|1961|hwZNL7QVJjE|7jmHyHMEqm9MJWiMAneF05|1
Green Onions|Booker T. & the M.G.'s|1962|||0
Love Me Do|The Beatles|1962||5JT7CoUSGNk7mMNkHMQjqr|0
The Loco-Motion|Little Eva|1962||1hClDWPgajpLIFjLOkFuau|1
Be My Baby|The Ronettes|1963||1WN4uNclrDuczTO3bCr8s1|1
Blowin' in the Wind|Bob Dylan|1963|MMFj8uDubsE|18GiV1BaXzPVYpp9rmOg0E|0
I Want to Hold Your Hand|The Beatles|1963|v1HDt1tknTc|4pbG9SUmWIvsROVLF0zF9s|0
Ring of Fire|Johnny Cash|1963||5rDkA2TFOImbiVenmnE9r4|1
Surfin' U.S.A.|The Beach Boys|1963||0wz1LjDb9ZNEYwOmDJ3Q4b|1
Twist and Shout|The Beatles|1963|2RicaUqd9Hg|5ZBeML7Lf3FMEVviTyvi8l|1
A Hard Day's Night|The Beatles|1964||1pctwlBtIcKIjQMzsVcGHB|0
Baby Love|The Supremes|1964|ZAWSiWtUK2s|5uES1C2NgkdrNHiCwf9jRr|0
Downtown|Petula Clark|1964||0hgWgToJgb7O1tT12YWRCz|1
Fly Me to the Moon|Frank Sinatra|1964|ZEcqHA7dbwM|5b7OgznPJJr1vHNYGyvxau|1
My Girl|The Temptations|1964|y3KJ7d2qBoA|7sMjzdbSUuhcJIFdR3D8pS|1
Oh, Pretty Woman|Roy Orbison|1964|_PLq0_7k1jk|52HAHV1j93s5B8GoTNI7DJ|1
The House of the Rising Sun|The Animals|1964||3TETmhGNWOcquUTtcr6RIR|1
Under the Boardwalk|The Drifters|1964||65jrjEhWfAvysKfnojk1i0|0
You Really Got Me|The Kinks|1964|fTTsY-oz6Go|29SyMC0plk6qw8NMF7lfRL|0
(I Can't Get No) Satisfaction|The Rolling Stones|1965|nrIPxlFzDi0|5FKkbyGm42hw1y08l2knlO|1
California Dreamin'|The Mamas & the Papas|1965|||0
Feeling Good|Nina Simone|1965|oHRNrgDIJfo|6Rqn2GFlmvmV4w9Ala0I1e|0
Help!|The Beatles|1965||7DD7eSuYSC5xk2ArU62esN|0
I Got You (I Feel Good)|James Brown|1965||7E8VSUdBkRURoqzEQ7jQgb|1
Like a Rolling Stone|Bob Dylan|1965|IwOfCgkyEj0|3AhXZa8sUQht0UEdBJgpGc|0
My Generation|The Who|1965||40bvnVS14b2gF3ZfiTKPAf|0
Ticket to Ride|The Beatles|1965|||0
Unchained Melody|The Righteous Brothers|1965||2qhASBzpbFhPRtrnZ5lLnz|1
Yesterday|The Beatles|1965|NrgmdOz227I|3BQHpFgAp4l80e1XslIjNI|1
Bang Bang|Nancy Sinatra|1966||4JLcAU2xY90qTkTSNM1lUa|0
Eleanor Rigby|The Beatles|1966|||0
Good Vibrations|The Beach Boys|1966|apBWI6xrbLY|5t9KYe0Fhd5cW6UYT4qP8f|1
Hey Joe|Jimi Hendrix|1966|rXwMrBb2x1Q|0NWPxcsf5vdjdiFUI8NgkP|0
I'm a Believer|The Monkees|1966||3G7tRC24Uh09Hmp1KZ7LQ2|1
It's a Man's Man's Man's World|James Brown|1966|H77fRz1rybs||0
Paint It Black|The Rolling Stones|1966|O4irXQhgMqg|63T7DJ1AFDD6Bn8VzG6JE8|1
Strangers in the Night|Frank Sinatra|1966|ZwAERaRUsp0|74VR3AkGPhbYXnxcOYa16x|0
Sunny|Bobby Hebb|1966||2JdM4xPoCuHrMzOGQrMUBj|0
When a Man Loves a Woman|Percy Sledge|1966||51FpzuGkRYXFgsE2zXt9av|1
Yellow Submarine|The Beatles|1966|||0
You Can't Hurry Love|The Supremes|1966|fQ7uXX9K7Sk|2mTjtdoxpffwa5rXVyZZaS|1
A Whiter Shade of Pale|Procol Harum|1967||3qitymULqEibr7yknRMKU4|0
Ain't No Mountain High Enough|Marvin Gaye|1967|IC5PL0XImjw|7tqhbajSfrz2F7E1Z75ASX|1
All You Need Is Love|The Beatles|1967||68BTFws92cRztMS1oQ7Ewj|0
Brown Eyed Girl|Van Morrison|1967|UfmkgQRmmeE|3yrSvpt2l1xhsV9Em88Pul|1
Light My Fire|The Doors|1967|tEXlWgMOtqc|5uvosCdMlFdTXhoazkTI5R|1
Nights in White Satin|The Moody Blues|1967||3D1Xnj2Q7oh7Vz3RH9fDvC|0
Penny Lane|The Beatles|1967|||0
Purple Haze|Jimi Hendrix|1967||0wJoRiX5K5BxlqZTolB2LD|0
Respect|Aretha Franklin|1967|A134hShx_gw|7s25THrKz86DM225dOYwnr|1
San Francisco|Scott McKenzie|1967||6vcNJUWtUPB0hKC6VbZriY|1
Somebody to Love|Jefferson Airplane|1967||4uGIJG1jYFonGc4LGp5uQL|0
Soul Man|Sam & Dave|1967|||0
Suzanne|Leonard Cohen|1967|svitEEpI07E|2L93TdW2GMue1H2zlkt30F|0
What a Wonderful World|Louis Armstrong|1967|rBrd_3VMC3c|6Z5XZ8fjmWGbkdahOgreVe|1
White Rabbit|Jefferson Airplane|1967||4vpeKl0vMGdAXpZiQB2Dtd|0
(Sittin' On) The Dock of the Bay|Otis Redding|1968|rTVjnBo96Ug|4Y4Gd3ty8uut6Qw43c7yJc|1
Ain't Got No, I Got Life|Nina Simone|1968|||0
All Along the Watchtower|Jimi Hendrix|1968||7xdLNxZCtY68x5MAOBEmBq|1
Born to Be Wild|Steppenwolf|1968||63OFKbMaZSDZ4wtesuuq6f|1
Hey Jude|The Beatles|1968|mQER0A0ej0M|3m7V717IKZqZLW5qUIOxdD|1
I Heard It Through the Grapevine|Marvin Gaye|1968||1tqT6DhmsrtQgyCKUwotiw|1
Jumpin' Jack Flash|The Rolling Stones|1968||269rUyj7DapVabdn6Fuz2M|0
Mrs. Robinson|Simon & Garfunkel|1968|||0
Son of a Preacher Man|Dusty Springfield|1968|oAZLgsDRUv4|3SMQvRU807fzOwZGagys3n|0
Sympathy for the Devil|The Rolling Stones|1968|Jwtyn-L-2gQ|4sFbojhVXQv7dBC9PVCcRn|1
Bad Moon Rising|Creedence Clearwater Revival|1969|zUQiUFZ5RDw|20OFwXhEXf12DzwXmaV7fj|1
Come Together|The Beatles|1969|oolpPmuK2I8|0MKqeOVdZcUFGJvWpGCKbG|1
Fortunate Son|Creedence Clearwater Revival|1969|ZWijx_AgPiA|3yI282DoIJyERd0vGukMoB|1
Get Back|The Beatles|1969|||1
Gimme Shelter|The Rolling Stones|1969|RbmS3tQJ7Os|1dv3ePjze9tPq2pk8eWJdR|1
Here Comes the Sun|The Beatles|1969|KQetemT1sWc|45yEy5WJywhJ3sDI28ajTm|1
I Want You Back|The Jackson 5|1969|x0q1H9xWOA8|5LxvwujISqiB8vpRYv887S|1
In the Ghetto|Elvis Presley|1969|6am8V5KNJ4A|2pCwNrjm7IoAHAj2XqflCu|0
My Way|Frank Sinatra|1969||40tAOP3DPqmVD6L1h45Jp6|0
Proud Mary|Creedence Clearwater Revival|1969|MqoAwtgFziA|6pxWv6GV35VGmcPf5dh6CH|1
Something|The Beatles|1969|UelDrZ1aFeY||0
Space Oddity|David Bowie|1969|iYYRH4apXDo|72Z17vmmeQKAg8bptWvpVG|1
Sugar, Sugar|The Archies|1969||6MTd61g9zq6CB1FnJydjEb|1
Suspicious Minds|Elvis Presley|1969|WrMGGouem3c|1H5IfYyIIAlgDX8zguUzns|0
Sweet Caroline|Neil Diamond|1969||62AuGbAkt8Ox2IrFFb8GKV|1
The Boxer|Simon & Garfunkel|1969|||0
Venus|Shocking Blue|1969||5Zi5WxBEBRkucpP79iRjGR|0
Whole Lotta Love|Led Zeppelin|1969|HQmmM_qwG4k|0hCB0YR03f6AmQaHbwWDe8|1
ABC|The Jackson 5|1970|ho7796-au8U|6D8kc7RO0rqBLSo2YPflJ5|1
Black Magic Woman|Santana|1970|9wT1s96JIb0|4nmne9J3YCEdhvjTzwiAgu|0
Bridge over Troubled Water|Simon & Garfunkel|1970|4G-YQA_bsOU|6l8EbYRtQMgKOyc1gcDHF9|1
Child in Time|Deep Purple|1970|4wAPTsjhrjM||0
Father and Son|Cat Stevens|1970|||0
Have You Ever Seen the Rain|Creedence Clearwater Revival|1970|u1V8YRJnr4Q|2LawezPeJhN4AWuSB0GtAU|1
Immigrant Song|Led Zeppelin|1970||78lgmZwycJ3nzsdgmPPGNx|1
In the Summertime|Mungo Jerry|1970||4OT4AvPAq1o0rscVNdC20X|1
Layla|Derek and the Dominos|1970|||0
Let It Be|The Beatles|1970|QDYfEBY9NM4|7iN1s7xHE4ifF5povM6A48|1
Lola|The Kinks|1970|6CzrYXcXweI|0UAJH0k4k3slcE83a9UGCe|1
My Sweet Lord|George Harrison|1970|04v-SdKeEpE|0SESMeut7QCvKdJLB6pHLM|1
Paranoid|Black Sabbath|1970|0qanF-91aJo||0
Sex Machine|James Brown|1970|||0
War|Edwin Starr|1970||4ZEEcEMGjkWOfZNBcIB9yE|0
Wild World|Cat Stevens|1970|||0
Your Song|Elton John|1970|CrznwpD-2tk|38zsOOcu31XbbYj9BIPUF1|1
A Horse with No Name|America|1971|na47wMFfQCo|54eZmuggBFJbV7k248bTTt|1
Ain't No Sunshine|Bill Withers|1971|YuKfiH0Scao|1k1Bqnv2R0uJXQN4u6LKYt|1
American Pie|Don McLean|1971|Z4q_MZ7CRvI|2QgWuCtBpNIpl5trmKCxRf|1
Baba O'Riley|The Who|1971|Gu9HhYv0C7E|3qiyyUfYe7CRYLucrPmulD|1
Black Dog|Led Zeppelin|1971|yBuub4Xe1mw|3qT4bUD1MaWpGrTwcvguhb|0
Brown Sugar|The Rolling Stones|1971||61UuPxxYUvacEH6SHIK3sU|1
Changes|David Bowie|1971|4BgF7Y3q-as||0
Imagine|John Lennon|1971|YkgkThdzX-8|7pKfPomDEeI4TPT6EOYjn9|1
Let's Stay Together|Al Green|1971|uSu6tcbMOu0|63xdwScd1Ai1GigAwQxE8y|1
Life on Mars?|David Bowie|1971|AZKcl4-tcuo|3ZE3wv8V3w2T2f7nOCjV0N|1
Riders on the Storm|The Doors|1971|W1hn1pF-ilQ|14XWXWv5FoCbFzLksawpEe|0
Shaft|Isaac Hayes|1971|||0
Stairway to Heaven|Led Zeppelin|1971|QkF3oxziUI4|5CQ30WqJwcep0pYcV4AMNc|1
Take Me Home, Country Roads|John Denver|1971||5LV3AJZ7KOKCpoou8kny79|1
Tiny Dancer|Elton John|1971|yYcyacLRPNs|2TVxnKdb3tqe1nhQWwwZCO|1
What's Going On|Marvin Gaye|1971|o5TmORitlKk|34b3a3Pz9Jlz0092LMyNAB|0
Ben|Michael Jackson|1972||0ZFqB9g2FujbmMSrjqsL3j|0
Crocodile Rock|Elton John|1972||6WCeFNVAXUtNczb7lqLiZU|0
Heart of Gold|Neil Young|1972||1Q1b8eVkUPGlpSArl8JAVw|1
Lean on Me|Bill Withers|1972||3M8FzayQWtkvOhqMn2V4T2|0
Papa Was a Rollin' Stone|The Temptations|1972||1zC9mSQAH2fn3DGscYRuCY|0
Perfect Day|Lou Reed|1972||4TOMI010Sd4ZAX4aZ5TS85|0
Popcorn|Hot Butter|1972|||0
Rocket Man|Elton John|1972|DtVBCG6ThDk|3gdewACMIVMEWVbyb8O9sY|1
School's Out|Alice Cooper|1972|2Oo8QzDHimQ||1
Smoke on the Water|Deep Purple|1972|eu5lv2Umn3M|5SAUIWdZ04OxYfJFDchC7S|1
Starman|David Bowie|1972|aBKEt3MhNMM|0pQskrTITgmCMyr85tb9qq|0
Superstition|Stevie Wonder|1972|7_tmeHCO1IM|4dwrL3Z5U2RZ6MZiKE2PgL|1
Walk on the Wild Side|Lou Reed|1972||5p3JunprHCxClJjOmcLV8G|0
You're So Vain|Carly Simon|1972|mQZmCJUSC6g|2DnJjbjNTV9Nd5NOa1KGba|1
Angie|The Rolling Stones|1973|RcZn2-bGXqQ|1GcVa4jFySlun4jLSuMhiq|1
Dream On|Aerosmith|1973|54BCLYNkFKg|5MxNLUsfh7uzROypsoO5qe|1
Free Bird|Lynyrd Skynyrd|1973|D0W1v0kOELA|4qsAYBCJnu2OkTKUVbbOF1|1
Get Up, Stand Up|Bob Marley|1973|||0
Goodbye Yellow Brick Road|Elton John|1973|wy709iNG6i8|4IRHwIZHzlHT1FQpRa5RdE|0
Higher Ground|Stevie Wonder|1973|||0
Jolene|Dolly Parton|1973||2SpEHTbUuebeLkgs9QB7Ue|1
Killing Me Softly with His Song|Roberta Flack|1973||3gsCAGsWr6pUm1Vy7CPPob|0
Knockin' on Heaven's Door|Bob Dylan|1973|cJpB_AEZf6U|6HSXNV0b4M4cLJ7ljgVVeh|0
La Grange|ZZ Top|1973||0u6JFVn0KHHlidZxNL9gVE|1
Let's Get It On|Marvin Gaye|1973|9vAiESu5wrA|0jHkgTtTaqg5LNCiYDQPUB|0
Live and Let Die|Wings|1973|||0
Money|Pink Floyd|1973|-0kcet4aPpQ|0vFOzaXqZHahrZp6enQwQb|0
Piano Man|Billy Joel|1973|gxEPV4kolz0|70C4NyhjD5OZUMzvWZ3njJ|1
Time|Pink Floyd|1973|||0
Autobahn|Kraftwerk|1974|||0
Can't Get Enough of Your Love, Babe|Barry White|1974||0hSAR39xfxXXs2LmwjTWUI|0
Hooked on a Feeling|Blue Swede|1974||6Ac4NVYYl2U73QiTt11ZKd|0
Killer Queen|Queen|1974|2ZBtPf7FOoM|2AKOOhml62GZNFWDN7VqzT|1
Kung Fu Fighting|Carl Douglas|1974||40hgbG1iX08Apyy0FesR7p|1
Lady Marmalade|Labelle|1974||6i1Ju7CHV7YPK71pfS0e7I|0
No Woman, No Cry|Bob Marley|1974|||1
Porque te vas|Jeanette|1974||11rsK9GDZ9UdWsxtDqnMmN|0
Rebel Rebel|David Bowie|1974|Vy-rvsHsi1o|2EC9IJj7g0mN1Q5VrZkiYY|0
Rock Your Baby|George McCrae|1974||1lmfsSEuxU4PpT739Kihno|1
School|Supertramp|1974|||0
Sugar Baby Love|The Rubettes|1974||1WZ7nC1GSk8rCF3X4cRiOv|1
Sweet Home Alabama|Lynyrd Skynyrd|1974||7e89621JPkKaeDSTQ3avtg|1
Waterloo|ABBA|1974|Sj_9CiNkkn4|3Dy4REq8O09IlgiwuHQ3sk|1
You're the First, the Last, My Everything|Barry White|1974||3rqXP37YkEnizabzjM7uIu|1
Bohemian Rhapsody|Queen|1975|fJ9rUzIMcZQ|7tFiyTwD0nx5a1eklYtX2J|1
Born to Run|Bruce Springsteen|1975|IxuThNgl3YA|6hTcuIQa0sxrrByu9wTD7s|0
Fame|David Bowie|1975||1PehfITh0TTRx3LkDdV4h3|0
Hurricane|Bob Dylan|1975|bpZvg_FjL3Q|1lqMLr9Wj7SM2F9AikGcxN|0
I'm Not in Love|10cc|1975||5HQEmiV2lKnSO6qa2fsR7x|0
Kashmir|Led Zeppelin|1975||2nVHqZbOGkKWzlcy1aMbE7|0
Love to Love You Baby|Donna Summer|1975|||0
Mamma Mia|ABBA|1975|unfzfe8f9NI|2TxCwUlqaOH3TIyJqGgR91|1
Rock and Roll All Nite|Kiss|1975|EFMD7Usflbg|6KTv0Z8BmVqM7DPxbGzpVC|0
SOS|ABBA|1975||6yZv0Nl6BXABbXoPVpfF5y|0
Shine On You Crazy Diamond|Pink Floyd|1975|||0
T.N.T.|AC/DC|1975|||0
That's the Way (I Like It)|KC and the Sunshine Band|1975|||0
The Hustle|Van McCoy|1975|||1
Walk This Way|Aerosmith|1975|4B_UYYPb-Gk|6qUEOWqOzu1rLPUPQ1ECpx|1
Wish You Were Here|Pink Floyd|1975||6iMjntVYkchLBJcqsiSNYZ|1
You Sexy Thing|Hot Chocolate|1975||714hERk9U1W8FMYkoC83CO|1
Anarchy in the U.K.|Sex Pistols|1976|||0
Blitzkrieg Bop|Ramones|1976|268C3N2dDYk|4KcH1ZRV2W1q7Flq0QqC76|0
Daddy Cool|Boney M.|1976|FYGTT7YhywA|702Xo5V8OhlY2cQEczCT2j|1
Dancing Queen|ABBA|1976|xFrGuyw1V8s|2ATDkfqprlNNe9mYWodgdc|1
Dirty Deeds Done Dirt Cheap|AC/DC|1976|||0
Disco Inferno|The Trammps|1976||3GXo1eWlT2flv4x01l5OTu|1
Fernando|ABBA|1976||4BM8yJ0PzBi2ZewpMTOxtx|0
Go Your Own Way|Fleetwood Mac|1976|ozl3L9fhKtE|07GvNcU1WdyZJq3XxP0kZa|1
Hotel California|Eagles|1976|BciS5krYL80|4Vn7TykT27PIygBiZjTR2s|1
If You Leave Me Now|Chicago|1976|j1ykMNtzMT8|0KMGxYKeUzK9wc5DZCt3HT|1
Isn't She Lovely|Stevie Wonder|1976||3vqlZUIT3rEmLaYKDBfb4Q|0
Knowing Me, Knowing You|ABBA|1976||46ou4l4zvrZMada0TgoVH9|0
Money, Money, Money|ABBA|1976||3lKN03PDeBnXZS7sDukRBt|0
More Than a Feeling|Boston|1976|t4QK8RxCAwo|1QEEqeFIZktqIpPI4jSVSF|1
Oxygène, Pt. 4|Jean-Michel Jarre|1976||2t9r7v0StZZraI1l6wgTgw|0
Play That Funky Music|Wild Cherry|1976||5uuJruktM9fMdN9Va0DUMl|0
Sir Duke|Stevie Wonder|1976|hmKshpLXnxE|4pNiE4LCVV74vfIBaUHm1b|0
Somebody to Love|Queen|1976||4rDbp1vnvEhieiccprPMdI|0
Sunny|Boney M.|1976|S-u6qdeaPoE|3pf96IFggfQuT6Gafqx2rt|0
You Should Be Dancing|Bee Gees|1976|FgXTygS865M|2xiOdusRnZezQok1RgLNeS|0
"Heroes"|David Bowie|1977|lXgkuM2NhYI|7Jh1bpe76CNTCgdgAdBw4Z|1
Black Betty|Ram Jam|1977||6kooDsorCpWVMGc994XjWN|0
Cocaine|Eric Clapton|1977||2udGjDmpK1dH9VGyw7nrei|1
Dreams|Fleetwood Mac|1977|Y3ywicffOj4|0ofHAoxe9vBkTCp2UQIavz|1
Easy|Commodores|1977||1JQ6Xm1JrvHfvAqhl5pwaA|1
Give a Little Bit|Supertramp|1977||6XUHsYE38CEbYunT983O9G|0
God Save the Queen|Sex Pistols|1977||2mHchPRtQWet3iIS3jANr1|0
How Deep Is Your Love|Bee Gees|1977|XpqqjU7u5Yc|2JoZzpdeP2G6Csfdq5aLXP|1
I Feel Love|Donna Summer|1977|nTNcCKq6V2c|4lvNaO9CiRQN5AgGvBmuKx|1
Jamming|Bob Marley|1977||3GIChxHmuLmBm5PTNZGDtj|1
Let There Be Rock|AC/DC|1977|||0
Love Is in the Air|John Paul Young|1977||3c4OULLWwgRqBfA2dJtRuY|1
Lovely Day|Bill Withers|1977|bEeaS6fuUoA|0bRXwKfigvpKZUurwqAlEh|1
Lust for Life|Iggy Pop|1977|jQvUBf5l7Vw|21YxK0klhpfLW8budkJaMF|0
Ma Baker|Boney M.|1977|9c5yPIQ3LQI|1BqnZOkYJbvYLOhN0qPJDm|1
Magic Fly|Space|1977|||0
Mr. Blue Sky|Electric Light Orchestra|1977|aQUlA8Hcv4s|2RlgNHKcydI9sayD2Df2xp|1
Psycho Killer|Talking Heads|1977|CKti7QixnJI|1i6N76fftMZhijOzFQ5ZtL|0
Stayin' Alive|Bee Gees|1977|fNFzfwLM72c|4UDmDIqJIbrW0hMBQMFOsM|1
Supernature|Cerrone|1977|||0
The Chain|Fleetwood Mac|1977|iLC-tHvkNvI|5e9TFTbltYBg2xThimr0rU|1
The Passenger|Iggy Pop|1977|-fWw7FE9tTo|15BQ7vEDv2LJuh8TxWIhtd|1
Three Little Birds|Bob Marley|1977||6A9mKXlFRPMPem6ygQSt7z|1
Trans-Europe Express|Kraftwerk|1977|||0
We Are the Champions|Queen|1977|04854XqcfCY|1lCRw5FEZ1gPDNPzy1K4zW|1
We Will Rock You|Queen|1977|-tJYN-eG1zk|54flyrjcdnQdco7300avMJ|1
Whole Lotta Rosie|AC/DC|1977|||0
Wonderful Tonight|Eric Clapton|1977||6zC0mpGYwbNTpk9SKwh08f|1
Yes Sir, I Can Boogie|Baccara|1977||2LScqpywMqGcnum6nNaxXX|1
Baker Street|Gerry Rafferty|1978||5gOd6zDC8vhlYjqbQdJVWP|0
Because the Night|Patti Smith|1978||0lIoY4ZQsdn5QzhraM9o9u|0
Da Ya Think I'm Sexy?|Rod Stewart|1978|Hphwfq1wLJs|4z7maGZkAonDlXlwo8q69f|0
Don't Stop Me Now|Queen|1978|HgzGwKwLmgM|5T8EDUDqKcs6OSOwEsfqG7|1
Dreadlock Holiday|10cc|1978||1LOZMYF5s8qhW7Rv4w2gun|0
Heart of Glass|Blondie|1978|WGU_4-5RaxU|41AE8ODX2JETBCa6muhSLY|1
Hold the Line|Toto|1978|htgr3pvBr-I|4aVuWgvD0X63hcOCnZtNFA|1
I Will Survive|Gloria Gaynor|1978|6dYWe1c3OyU|7wNYqliW0LVNT3B25gGXtw|1
In the Navy|Village People|1978|||0
Le Freak|Chic|1978|aXgSHL7efKg|28NBmftocOzTPEb6OYA9fW|1
Miss You|The Rolling Stones|1978|hic-dnps6MU|3hJLKtTpgct9Y9wKww0BiR|0
Night Fever|Bee Gees|1978|SkypZuY6ZvA|33ALuUDfftTs2NEszyvJRm|0
One Way or Another|Blondie|1978|4kg9LasvLFE|2ZUOmCodNzWpzaomqle7aW|0
Rasputin|Boney M.|1978|16y1AkoZkmQ|0b18g3G5spr4ZCkz7Y6Q0Q|1
Rivers of Babylon|Boney M.|1978|l3QxT-w3WMo|78His8pbKjbDQF7aX5asgv|0
Roxanne|The Police|1978|3T1c7GkzRQQ|3EYOJ48Et32uATr9ZmLnAo|1
September|Earth, Wind & Fire|1978|Gs069dndIYk|3wpLkju0bJy89kjgdRys0j|1
So Lonely|The Police|1978|MX6MvV8cbh8||0
Sultans of Swing|Dire Straits|1978|h0ffIJ7ZO4U|37Tmv4NnfQeb0ZgUC4fOJj|0
Summer Nights|John Travolta et Olivia Newton-John|1978|ZW0DfsCzfq4|2AVkArcfALVk2X8sfPRzya|0
The Model|Kraftwerk|1978||1FL9DHDSED6lxNMDJUJQvB|0
Wuthering Heights|Kate Bush|1978|-1pMMIe4hb4|5YSI1311X8t31PBjkBG4CZ|0
Y.M.C.A.|Village People|1978|gj2LOqSugfw|54OR1VDpfkBuOY5zZjhZAY|1
You Make Me Feel (Mighty Real)|Sylvester|1978|||1
You're the One That I Want|John Travolta et Olivia Newton-John|1978|itRFjzQICJU|0B9x2BRHqj3Qer7biM3pU3|1
Another Brick in the Wall|Pink Floyd|1979|HrxX9TBj2zY|7pmNNEJcBcODkrPHEIf7Cy|1
Bad Girls|Donna Summer|1979|HzxW4eu9heY|3n48NtvOovv1UMTA41zxMn|0
Boogie Wonderland|Earth, Wind & Fire|1979||6ztstiyZL6FXzh4aG46ZPD|0
Breakfast in America|Supertramp|1979||4a5pNRjwmzYQuEY1E7O6pj|0
Cars|Gary Numan|1979|||0
Chiquitita|ABBA|1979|p4QqMKe3rwY|762B4bOcXF7I2Y8UlKTyTy|0
Comfortably Numb|Pink Floyd|1979|||0
Crazy Little Thing Called Love|Queen|1979|zO6D_BAuYCI|35ItUJlMtjOQW3SSiTCrrw|1
Does Your Mother Know|ABBA|1979|||0
Don't Stop 'Til You Get Enough|Michael Jackson|1979|yURRmWtbTbo|46eu3SBuFCXWsPT39Yg3tJ|1
Funkytown|Lipps Inc.|1979||3JU7GqkbT5S51rgCbYJ20t|1
Gimme! Gimme! Gimme!|ABBA|1979|XEjLoHdbVeE|3vkQ5DAB1qQMYO4Mr9zJN6|1
Good Times|Chic|1979||0G3fbPbE1vGeABDEZF0jeG|0
Highway to Hell|AC/DC|1979|l482T0yNkeo|2zYzyRzz6pRmhPzyfMEC8s|1
Hot Stuff|Donna Summer|1979|KhcaPNuaJNU|2zMJN9JvDlvGP4jB03l1Bz|1
I Was Made for Lovin' You|Kiss|1979|ZhIsAZO5gl0|07q0QVgO56EorrSGHC48y3|1
Knock on Wood|Amii Stewart|1979||6120uJUyg6QDzaAJUosTx5|1
London Calling|The Clash|1979|EfK-WX2pa8c|5jzma6gCzYtKB1DbEwFZKH|0
Message in a Bottle|The Police|1979|MbXWrmQW-OE|1oYYd2gnWZYrt89EBXdFiO|1
My Sharona|The Knack|1979|bbr60I0u2Ng|1HOMkjp0nHMaTnfAkslCQj|1
One Step Beyond|Madness|1979|||0
Rapper's Delight|The Sugarhill Gang|1979|||0
Ring My Bell|Anita Ward|1979|||0
Rock with You|Michael Jackson|1979|5X-Mrc2l1d0|7oOOI85fVQvVnK5ynNMdW7|0
The Logical Song|Supertramp|1979||6mHOcVtsHLMuesJkswc0GZ|0
Video Killed the Radio Star|The Buggles|1979||7o7E1nrHWncYY7PY94gCiX|1
Voulez-Vous|ABBA|1979||17OqI90oTFZ3J8PVu6j07V|0
Walking on the Moon|The Police|1979|zPwMdZOlPo8||0
We Are Family|Sister Sledge|1979||5IKLwqBQG6KU6MP2zP80Nu|1
(Just Like) Starting Over|John Lennon|1980|pZCxyOcvp5A||0
9 to 5|Dolly Parton|1980|UbxUSsFXYo4|4w3tQBXhn5345eUXDGBWZG|1
A Forest|The Cure|1980|xik-y0xlpZ0||0
Ace of Spades|Motörhead|1980|3mbvWn1EY6g||0
Another One Bites the Dust|Queen|1980|rY0WxgSXdEE|57JVGBtBLCfHw2muk5416J|1
Ashes to Ashes|David Bowie|1980|||0
Back in Black|AC/DC|1980|pAgnJDJN4VA|08mG3Y1vljYA6bvDt4Wqkj|1
Call Me|Blondie|1980|StKVS0eI85I|0vLwL4xuJ3s7SeaCdvMqkY|1
Celebration|Kool & the Gang|1980|||0
Could You Be Loved|Bob Marley|1980||5O4erNlJ74PIF6kGol1ZrC|1
Don't Stand So Close to Me|The Police|1980|KNIZofPB8ZM|5veJDT0MLsLbhYsx42GXUD|0
Enola Gay|Orchestral Manoeuvres in the Dark|1980||3WIg3fd3W8I5HU8g3Y6P0k|0
Fade to Grey|Visage|1980|||0
Fame|Irene Cara|1980||7yBl8YmvcgwwYlazJcvowE|0
Hells Bells|AC/DC|1980|||0
Hungry Heart|Bruce Springsteen|1980|0My2AqPFpFg|1KsI8NEeAna8ZIdojI3FiT|0
I'm Coming Out|Diana Ross|1980|F-mjl63e0ms|3SnGymj6ijE2iuUfWxLo1q|1
Love Will Tear Us Apart|Joy Division|1980|zuuObGsB0No|34iOH7LY3vme5rQxsVILZ4|0
Master Blaster|Stevie Wonder|1980||5EAgXGJ8Kw5QAfhQkZXYqT|0
Once in a Lifetime|Talking Heads|1980|5IsSpAOD6K8||0
Redemption Song|Bob Marley|1980|||0
Super Trouper|ABBA|1980|BshxCIjNEjY|0J2p4KYdr6Mg4ET6JPlbe1|0
The Winner Takes It All|ABBA|1980|92cwKCU8Z5c|3oEkrIfXfSh9zGnE7eBzSV|0
Upside Down|Diana Ross|1980|GIAtE6ywgwA|57Y3UccJEJqT8w8RWkUAz0|1
Woman|John Lennon|1980|ZhfWiU8wGCc|4eug5z9kaJbQ65C7IteNFF|0
Woman in Love|Barbra Streisand|1980|CzQPJy8Q6qE|1pTGc8pwyo6xtgXBKCBcFn|1
You Shook Me All Night Long|AC/DC|1980|||0
Bette Davis Eyes|Kim Carnes|1981||0odIT9B9BvOCnXfS0e4lB5|0
Centerfold|The J. Geils Band|1981||1ynmMEK1fkyiZ6Z6F3ThEt|1
Computer Love|Kraftwerk|1981|||0
Don't Stop Believin'|Journey|1981|1k8craCGpgs|77NNZQSqzLNqh2A9JhLRkg|1
Don't You Want Me|The Human League|1981||3L7RtEcu1Hw3OXrpnthngx|1
Down Under|Men at Work|1981|XfR9iY5y94s|46RVKt5Edm1zl0rXhPJZxz|1
Every Little Thing She Does Is Magic|The Police|1981|aENX1Sf3fgQ|44aTAUBF0g6sMkMNE8I5kd|0
Get Down on It|Kool & the Gang|1981|||0
Hands Up|Ottawan|1981|||0
I Love Rock 'n' Roll|Joan Jett|1981||2Cdvbe2G4hZsnhNMKyGrie|1
In the Air Tonight|Phil Collins|1981|YkADj0TPrJA|18AXbzPzBS8Y3AkgSxzJPb|1
Just Can't Get Enough|Depeche Mode|1981|_6FBfAQ-NDE|0qi4b1l0eT3jpzeNHeFXDT|1
Kids in America|Kim Wilde|1981||1YGZyfvdgZxzipWoWYVKxi|0
Let's Groove|Earth, Wind & Fire|1981||3koCCeSaVUyrRo3N2gHrd8|1
O Superman|Laurie Anderson|1981|||0
Physical|Olivia Newton-John|1981||4gitetlGHZ9LfuJhwUhEhF|1
Private Eyes|Hall & Oates|1981|||0
Sarà perché ti amo|Ricchi e Poveri|1981||6FofVmsYAs2FNeOdzQJnnW|1
Start Me Up|The Rolling Stones|1981|SGyOaCXr8Lw|7HKez549fwJQDzx3zLjHKC|1
Super Freak|Rick James|1981|||1
Tainted Love|Soft Cell|1981|XZVpR3Pk-r8|6eTZyUjg4ZoGElNcAINIwJ|1
Under Pressure|Queen et David Bowie|1981|a01QQZyl-_I|2fuCquhmrzHpu5xcA1ci9x|1
1999|Prince|1982|rblt2EtFfC4|2H7PHVdQ3mXqEHXcvclTB0|0
Africa|Toto|1982|FTQbiNvZqaY|2374M0fQpWi3dLnB54qaLX|1
Beat It|Michael Jackson|1982|oRdxUFDoQe0|1OOtq8tRnDM8kG2gqUPjAj|1
Billie Jean|Michael Jackson|1982|Zi_XLOBDo_Y|7J1uxwnxfQLu4APicE5Rnj|1
Come On Eileen|Dexys Midnight Runners|1982||5uzNa0SBGOe5pPnstWHMCt|1
Der Kommissar|Falco|1982|||0
Do You Really Want to Hurt Me|Culture Club|1982||1I6q6nwNjNgik1Qe8Oi0Y7|0
Don't Go|Yazoo|1982||5JOVSWohrjXW0BFTboh8XO|1
Eye in the Sky|The Alan Parsons Project|1982|||0
Eye of the Tiger|Survivor|1982|btPJPFnesV4|2KH16WveTQWT6KOG9Rg6e2|1
Felicità|Al Bano et Romina Power|1982|||0
Hungry Like the Wolf|Duran Duran|1982|oJL-lCzEXgI|39lSeqnyjZJejRuaREfyLL|0
I'm So Excited|The Pointer Sisters|1982|8iwBM_YB1sE|53NWOfQXdEmbHqg5FGeXlG|1
It's Raining Again|Supertramp|1982|YZUE4_PtOk0||0
It's Raining Men|The Weather Girls|1982||5TgD3Wh5ZUZnUU4tmVvJbx|1
Last Night a D.J. Saved My Life|Indeep|1982||6NSqiyQWIyZLouviktad9X|0
Mad World|Tears for Fears|1982|u1ZvPSpLxCg||0
Major Tom|Peter Schilling|1982|||0
Maneater|Hall & Oates|1982|||0
Only You|Yazoo|1982||15Mh8m2BGTUptR8yy7fNAS|0
Our House|Madness|1982||0BTsVL5VMdq5zGNRSTHozJ|1
Pass the Dutchie|Musical Youth|1982|||0
Private Investigations|Dire Straits|1982|||0
Rio|Duran Duran|1982|nTizYn3-QN0|43eBgYRTmu5BJnCJDBU5Hb|0
Rock the Casbah|The Clash|1982|bJ9r8LMU9bQ|56KqaFSGTb7ifpt16t5Y1N|0
Sexual Healing|Marvin Gaye|1982|rjlSiASsUIs|3VZmChrnVW8JK6ano4gSED|0
Should I Stay or Should I Go|The Clash|1982|xMaE6toi4mk|3v8PlUFGQQDBIk1J86waCo|1
The Message|Grandmaster Flash|1982|||0
Thriller|Michael Jackson|1982||1D9KEXIrlmPUkMTdYzqgX4|0
Town Called Malice|The Jam|1982|||0
Wanna Be Startin' Somethin'|Michael Jackson|1982||1hu2s7qkm5bo03eODpRQO3|0
White Wedding|Billy Idol|1982||0bvpSvOYt4KTfZIZJmyFOs|1
Words|F.R. David|1982||1HPJOoIVdUPuaebxzMrVaD|0
99 Luftballons|Nena|1983||2IJftBfq7pJ43tfnOR0RB3|0
Ain't Nobody|Chaka Khan|1983||2NVpYQqdraEcQwqT7GhUkh|0
All Night Long|Lionel Richie|1983|nqAvFx3NxUM|4czNORk5MjW5WOn98bki32|1
Blue Monday|New Order|1983|9GMjH1nR0ds||0
Borderline|Madonna|1983||4SuabhTNPBTBFjfOjhvRNQ|0
Buffalo Soldier|Bob Marley|1983|||1
China Girl|David Bowie|1983||1bki22ZoLCkqb0QIJ5PtJF|0
Every Breath You Take|The Police|1983|OMOGaugKpzs|2PnNomkEqlg9ADKCVG0Wt0|1
Everything Counts|Depeche Mode|1983|||0
Flashdance... What a Feeling|Irene Cara|1983||3cbV252akVZInSvJk7jAYX|1
Girls Just Want to Have Fun|Cyndi Lauper|1983|PIb6AZdTr-A|7sMGwiS4vOMcz86ZY3vKYM|1
Gold|Spandau Ballet|1983||2X9fsxb6O6bYEopJYmUbNC|0
Hello|Lionel Richie|1983|mHONNcZbwDY|6HMvJcdw6qLsyV1b5x29sa|0
Here Comes the Rain Again|Eurythmics|1983|TzFnYcIqj6I|78RIER8V6EhrqVPOBi2GYa|0
Holiday|Madonna|1983||3ibAzRj9JnowdoLkyllk3n|0
I'm Still Standing|Elton John|1983|ZHwVBirqD2s|1jDJFeK9x3OZboIAHsY9k2|1
Karma Chameleon|Culture Club|1983||48O0GrGJWml3DzHhC5sJ7a|1
L'Italiano|Toto Cutugno|1983|||0
Let's Dance|David Bowie|1983|VbD_kBJc_gI|3ix6K4wZY29bCujrSznwFZ|1
Lucky Star|Madonna|1983||2hWI9GNr3kBrxZ7Mphho4Q|0
Maniac|Michael Sembello|1983||4owSXetN7Yeq8h3ppIPdkF|1
Modern Love|David Bowie|1983|HivQqTtiHVw|7LyIoUsiMtelB1I0I4drEF|0
Moonlight Shadow|Mike Oldfield|1983||4WpmwEdc4RBos8W8icSSxW|1
New Year's Day|U2|1983|||0
Rebel Yell|Billy Idol|1983|VdphvuyaV_I|2ZTIw0fZhFp3nnvF41nvVc|0
Red Red Wine|UB40|1983|zXt56MB-3vc|4uOKFydzAejjSFqYbv1XPt|1
Reggae Night|Jimmy Cliff|1983|||1
Relax|Frankie Goes to Hollywood|1983||2K22nUTdyr48JDwI5t906t|0
Say Say Say|Paul McCartney et Michael Jackson|1983||1db0gbTSKdRQum8VlbNkiO|0
Sharp Dressed Man|ZZ Top|1983|7wRHBLwpASw|0bRNszTbTFLNlunAeh7eom|0
Sunday Bloody Sunday|U2|1983||4nuUssdgKFy2QyYHHNkZQW|0
Sunshine Reggae|Laid Back|1983||0z0JSkE5Nw3i3nin3BBSuG|0
Sweet Dreams|Eurythmics|1983|qeMFqkcPYcg|1TfqLAPs4K3s2rJMoCokcS|1
The Lovecats|The Cure|1983|mcUza_wWCfA||0
The Reflex|Duran Duran|1983|xl_mWGyEUm8||0
This Must Be the Place|Talking Heads|1983||6aBUnkXuCEQQHAlTokv9or|0
Time After Time|Cyndi Lauper|1983|VdQY7BusJNU|1Jj6MF0xDOMA3Ut2Z368Bx|1
Total Eclipse of the Heart|Bonnie Tyler|1983|lcOxhH8N3Bo|7wuJGgpTNzbUyn26IOY6rj|1
Tour de France|Kraftwerk|1983|||0
True|Spandau Ballet|1983||0CsM8VGDi38kusMv3pxyj1|1
Uptown Girl|Billy Joel|1983|hCuMWrfXG4E|5zA8vzDGqPl2AzZkEYQGKh|1
Vamos a la playa|Righeira|1983||3oQhgsBwOGaxr5dWKAim7Y|0
Walking on Sunshine|Katrina and the Waves|1983|||0
Axel F|Harold Faltermeyer|1984||2kgqupahrJpYB4r1poTXEY|1
Big in Japan|Alphaville|1984|tl6u2NASUzU|3BZGi1yUqQyCNC868AqUGG|0
Born in the U.S.A.|Bruce Springsteen|1984|EPhWR4d3FJQ|310epXrlbXmfGcD1qSdgVV|1
Careless Whisper|George Michael|1984|izGwDsrQ1eQ|4jDmJ51x1o9NZB5Nxxc7gY|1
Dancing in the Dark|Bruce Springsteen|1984|129kuDCQtHs|7FwBtcecmlpc1sLySPXeGE|1
Do They Know It's Christmas?|Band Aid|1984|||0
Drive|The Cars|1984|xuZA6qiJVfU|3wfujdbamR3Z46F4xav7LM|0
Easy Lover|Philip Bailey et Phil Collins|1984||7INi4pMPG4IE0Smx5y4KVf|0
Footloose|Kenny Loggins|1984|ltrMfT4Qz5Y|6W2VbtvMrDXm5vYeB7amkO|1
For Whom the Bell Tolls|Metallica|1984|B_HSa1dEL9s||0
Forever Young|Alphaville|1984|YHRvDo8rUoQ|6XHNIbru8xGohLzHNgxQvF|1
Freedom|Wham!|1984|BFwOs-jy53A||0
Ghostbusters|Ray Parker Jr.|1984||300zfRaCgTmEm5Eqe3HqZZ|1
Hallelujah|Leonard Cohen|1984|||0
Holding Out for a Hero|Bonnie Tyler|1984|bWcASV2sey0|5Hyr47BBGpvOfcykSCcaw9|1
I Just Called to Say I Love You|Stevie Wonder|1984|VtPLdL5GWDg|6RNDeRnWsRMjPdNVgupZCs|0
I Want to Break Free|Queen|1984|f4Mc-NYPHaQ|7h2yhVxcZOGyQdOwD4Hu8J|1
I Want to Know What Love Is|Foreigner|1984|r3Pr1_v7hsw|1JLn8RhQzHz3qDqsChcmBl|1
I'm on Fire|Bruce Springsteen|1984|lrpXArn3hII|3PzsbWSQdLCKDLxn7YZfkM|0
It's My Life|Talk Talk|1984||4jhsuQCUCJKA5f0bXb6XdJ|0
Jump|Van Halen|1984|SwYN7mTi6HM|2PfBSkCKZDXMsJogMT0wML|1
Last Christmas|Wham!|1984|E8gmARGvPlI|2FRnf9qhLbvw8fu4IBXx78|1
Like a Virgin|Madonna|1984|s__rX_WL100|1ZPlNanZsJSPK5h9YZZFbZ|1
Master and Servant|Depeche Mode|1984|||0
Material Girl|Madonna|1984|6p-lDYPR2P8|22sLuJYcvZOSoLLRYev1s5|1
Never Ending Story|Limahl|1984||1F43XlPBiwAUUIhrUGzylO|1
People Are People|Depeche Mode|1984|||0
Pride (In the Name of Love)|U2|1984|LHcP4MWABGY|65E62rOSbm7SZbAMYjNTJq|0
Private Dancer|Tina Turner|1984|FCMsBpkFJHM|5JjdJK0uGRUk4skRTuQdUZ|0
Purple Rain|Prince|1984|347vCib_lMs|54X78diSLoUDI3joC2bjMz|1
Radio Ga Ga|Queen|1984|azdwsXLmrHE|1nQRg9q9uwALGzouOX5OyQ|1
Rock You Like a Hurricane|Scorpions|1984|UCxgbOBVSfM|0XIvZ82aDF7JiSi3ZE320u|1
Self Control|Laura Branigan|1984||6JNJERZGJwDVgkmbohBw7u|1
Shout|Tears for Fears|1984|Ye7FKc1JQe4|11leihwcsTVOTo1gxpgYNG|1
Smalltown Boy|Bronski Beat|1984|88sARuFu-tc|5vmRQ3zELMLUQPo2FLQ76x|1
Smooth Operator|Sade|1984|4TYv2PhG89A|1Hv1VTm8zeOeybub15mA2R|0
Somebody's Watching Me|Rockwell|1984||7jwQlYGpOml9ETGre1HqGA|0
Still Loving You|Scorpions|1984|7pOr3dBFAeY|0RdUX4WE0fO30VnlUbDVL6|0
Such a Shame|Talk Talk|1984|||0
Summer of '69|Bryan Adams|1984|eFjjO_lhf9c|0GONea6G2XdnHWjNZd6zt3|1
The Wild Boys|Duran Duran|1984|||0
Two Tribes|Frankie Goes to Hollywood|1984|||0
Wake Me Up Before You Go-Go|Wham!|1984|pIgZ7gMze7A|5XsMz0YfEaHZE0MTb1aujs|1
What's Love Got to Do with It|Tina Turner|1984|oGpFcHTxjZs|4kOfxxnW1ukZdsNbCKY9br|0
When Doves Cry|Prince|1984|UG3VcCAlUgE|51H2y6YrNNXcy3dfc3qSbA|0
When the Rain Begins to Fall|Jermaine Jackson et Pia Zadora|1984||030RDC2ayPOUM32F9IH7eE|0
You Spin Me Round (Like a Record)|Dead or Alive|1984||1ChulFMnwxoD74Me8eX2TU|0
You're My Heart, You're My Soul|Modern Talking|1984|4kHl4FoK1Ys||0
Your Love Is King|Sade|1984|k1ljpLQ1V6Y||0
A View to a Kill|Duran Duran|1985|Fp4CR2HcHLQ||0
Alive and Kicking|Simple Minds|1985|ljIQo1OHkTI||0
Brothers in Arms|Dire Straits|1985|jhdFe3evXpk|0CzeAbfKFnxnWjwo5iYiCG|0
Burning Heart|Survivor|1985|yL3lJfpenAc|2avaSeKHI5l4sLruVfLdi2|1
Cheri Cheri Lady|Modern Talking|1985|eNvUS-6PTbs|2aEuA8PSqLa17Y4hKPj5rr|0
Close to Me|The Cure|1985||7ABE6G4uQxbNtYgVrpBBPA|0
Cloudbusting|Kate Bush|1985|pllRW9wETzw||0
Conga|Miami Sound Machine|1985||3FdHgoJbH3DXNtGLh56pFu|1
Don't You (Forget About Me)|Simple Minds|1985|CdqoNKCCt7A|3fH4KjXFYMmljxrcGrbPj9|0
Everybody Wants to Rule the World|Tears for Fears|1985|aGCdLKXNF3w|40dJCw4xU6Bd5ie9rfagNo|1
In Between Days|The Cure|1985|scif2vfg1ug||0
Into the Groove|Madonna|1985||2m0M7YqCy4lXfedh18qd8N|0
Living on My Own|Freddie Mercury|1985||06yKyyDsxcGICRoLyafHtW|0
Money for Nothing|Dire Straits|1985|wTP2RUD_cL0|31DvHUCSioX0JD7B4kZMJ9|1
Nikita|Elton John|1985||3G0ENKW9vzV0SuYKaWFflI|0
One Vision|Queen|1985|||0
Part-Time Lover|Stevie Wonder|1985||7fjcn8o8kZuPBW2WvFxXVQ|1
Road to Nowhere|Talking Heads|1985|LQiOA7euaYA||0
Rock Me Amadeus|Falco|1985|||0
Running Up That Hill|Kate Bush|1985|wp43OdtAAkM|75FEaRjZTKLhTrFGsfMUXR|1
Saving All My Love for You|Whitney Houston|1985|ewxmv2tyeRs|1lx8ddGT5wCD6W2xmLeRKG|0
Say You, Say Me|Lionel Richie|1985|lCP5rawjPKA|17CPezzLWzvGfpZW6X8XT0|0
Slave to the Rhythm|Grace Jones|1985|||0
Sussudio|Phil Collins|1985|r0qBaBb1Y-U|4qM461TqtpnP4GLRIXwEnW|0
Tarzan Boy|Baltimora|1985||273uCXd7NPrInaiNqtkOrA|0
The Power of Love|Huey Lewis and the News|1985|||0
There Must Be an Angel|Eurythmics|1985|RCdneDxFRYQ|1YJ4vpxPL6Wgo8gmRnvqSp|0
Walk of Life|Dire Straits|1985|kd9TlGDZGkI|4tyl9OMKMG8F2L0RUYQMH3|1
We Are the World|USA for Africa|1985||3Z2tPWiNiIpg8UMMoowHIk|0
A Kind of Magic|Queen|1986||5RYLa5P4qweEAKq5U1gdcK|0
Bizarre Love Triangle|New Order|1986|tkOr12AQpnU||0
Brother Louie|Modern Talking|1986|Lp2qcCrdBLA|5zWZ9iNevP0397xB3jWV2z|0
Danger Zone|Kenny Loggins|1986|siwpn14IE7E|34x6hEJgGAOQvmlMql5Ige|1
Don't Leave Me This Way|The Communards|1986||0ire4j2mcGovF5JA1D2cTp|0
Fight for Your Right|Beastie Boys|1986||5NLuC70kZQv8q34QyQa1DP|0
In the Army Now|Status Quo|1986||6TPAhgpBvhMIDUzmDnWJmj|0
Invisible Touch|Genesis|1986|epOBenUjIHw|480dDrqG7LO6qDaphHeXlM|0
Kiss|Prince|1986|H9tEvfIsDyo|62LJFaYihsdVrrkgUOJC05|0
La Isla Bonita|Madonna|1986|zpzdgmqIHOQ|6r8k1vznHrzlEKYxL4dZEe|0
Land of Confusion|Genesis|1986|TlBIa8z_Mts|2oiMNaVCul7qmMzpRStjCg|0
Lessons in Love|Level 42|1986||3EGI5qmVmGlfgy9BmNb1R8|0
Live to Tell|Madonna|1986|||0
Livin' on a Prayer|Bon Jovi|1986|lDK9QqIzhwk|37ZJ0p5Jm13JPevGcx4SkF|1
Manic Monday|The Bangles|1986||798fUF6UnRn27xiVuKyJCi|1
Master of Puppets|Metallica|1986|E0ozmU9cJDg|2MuWTIM3b0YEAskbeeFE1i|1
Papa Don't Preach|Madonna|1986|G333Is7VPOg|6A8OnjnpShshNpcqWtZRjr|0
Scatterlings of Africa|Johnny Clegg|1986|||0
Sledgehammer|Peter Gabriel|1986|OJWJE0x7T4Q|029NqmIySn1kOY305AAhxT|0
Stripped|Depeche Mode|1986|||0
Sweet Freedom|Michael McDonald|1986|||0
Take My Breath Away|Berlin|1986||15MJ5NThPjj6xhPcts8MiY|0
The Final Countdown|Europe|1986|9jK-NcRmVcw|6I9HXaU8zbTgASGe7evWnu|1
There Is a Light That Never Goes Out|The Smiths|1986|3r-qDvD3F3c|0WQiDwKJclirSYG9v5tayI|1
Touch Me (I Want Your Body)|Samantha Fox|1986|||0
True Blue|Madonna|1986|||0
True Colors|Cyndi Lauper|1986|LPn0KFlbqX8|2A6yzRGMgSQCUapR2ptm6A|1
Venus|Bananarama|1986||4XX1pFUkQOZTYp6Hb6a6Ae|0
Walk Like an Egyptian|The Bangles|1986|Cv6tuzHUuuk|3BGbqEDio3ocx1v4egIYr6|1
Walk This Way|Run-DMC et Aerosmith|1986||6qUEOWqOzu1rLPUPQ1ECpx|0
Who Wants to Live Forever|Queen|1986|||0
You Can Call Me Al|Paul Simon|1986|uq-gYOrU8bA|6wLr2oR8eqUG5Beleh2Crm|1
You Give Love a Bad Name|Bon Jovi|1986|KrZHPOeOxQQ|0rmGAIH9LNJewFw7nKzZnc|1
You're the Voice|John Farnham|1986||5NwkWwfRJaT55hEPtCmJHx|0
(I've Had) The Time of My Life|Bill Medley et Jennifer Warnes|1987||2JCTiiJQFWQNC0Zp8rsJRB|1
Always on My Mind|Pet Shop Boys|1987|wDe60CbIagg|07ABETRdek3ACMpRPvQuaT|0
Asimbonanga|Johnny Clegg|1987|||0
Bad|Michael Jackson|1987||5lWFrW5T3JtxVCLDb7etPu|1
Bamboléo|Gipsy Kings|1987|7qbEt_lSib4|4EveU9Zb50mjgi5avDNqlK|1
Barcelona|Freddie Mercury et Montserrat Caballé|1987|||0
Beds Are Burning|Midnight Oil|1987||1CtAzw53AIXKjAemxy4b1j|1
Behind the Wheel|Depeche Mode|1987|||0
Boys (Summertime Love)|Sabrina|1987||4DhFKDNG7R94j5UVhd2hnG|0
Call Me|Spagna|1987|||0
Dirty Diana|Michael Jackson|1987|||0
Djobi Djoba|Gipsy Kings|1987|oxNK7VBizac||0
Englishman in New York|Sting|1987|d27gTrPPAyk|5wVylZHmBid99XzEsz8Fk7|0
Everywhere|Fleetwood Mac|1987|YF1R0hc5Q2I|6i8ecOsx4J2Px1maiqzqoG|1
Faith|George Michael|1987|6Cs3Pvmmv0E|0HEmnAUT8PHznIAAmVXqFJ|1
Fragile|Sting|1987|lB6a-iD6ZOY|5oE6INocVL9viDow5y8QNM|0
Heaven Is a Place on Earth|Belinda Carlisle|1987||37Q5anxoGWYdRsyeXkkNoI|1
Hungry Eyes|Eric Carmen|1987||25BxqC9Yo7TQ175DLAyMJs|0
I Still Haven't Found What I'm Looking For|U2|1987|e3-5YC_oHjE|6wpGqhRvJGNNXwWlPmkMyO|1
I Wanna Dance with Somebody|Whitney Houston|1987|eH3giaIzONA|2tUBqZG2AbRi7Q0BIrVrEj|1
I'm Gonna Be (500 Miles)|The Proclaimers|1987||66S14BkJDxgkYxLl5DCqOz|0
Is This Love|Whitesnake|1987||0LIEDX1qDrcsFbWCUsYJmR|0
It's a Sin|Pet Shop Boys|1987|dRHetRTOD1Q|6IDHh3FcwLVcG5NsmpQgg2|0
It's the End of the World as We Know It|R.E.M.|1987|Z0GFRcFm-aY||0
Just Like Heaven|The Cure|1987|n3nPiBai66M|4NnWuGQujzWUEg0uZokO5M|0
La Bamba|Los Lobos|1987|bfAZvP83-74|6uU5OBhGUE1ngSKDj4wtoq|1
Little Lies|Fleetwood Mac|1987|uCGD9dT12C0|5uw9UIOXj6R8pOwXte8F5h|0
Man in the Mirror|Michael Jackson|1987||2u2udGmop1z67EPpr91km7|0
Need You Tonight|INXS|1987|w-rv2BQa2OU|3h04eZTnmFLRMjZajbrp2R|0
Never Gonna Give You Up|Rick Astley|1987|dQw4w9WgXcQ|4uLU6hMCjMI75M1A2tKUQC|1
Never Let Me Down Again|Depeche Mode|1987||2H1BmB1b6Px9KJXIUpD03u|0
Paradise City|Guns N' Roses|1987|Rbm6GXllBiw|6eN1f9KNmiWEhpE2RhQqB5|1
Pump Up the Volume|MARRS|1987|||0
Sign o' the Times|Prince|1987|||0
Smooth Criminal|Michael Jackson|1987|q8w1d01Y2vY|2bCQHF9gdG5BNDVuEIEnNk|1
Strangelove|Depeche Mode|1987|MHRabky4Ajc|2dQd2qrFB5VtuUMp45G41p|0
Sweet Child o' Mine|Guns N' Roses|1987|1w7OgIMMRc4|7snQQk1zcKl8gZ92AnueZW|1
The One I Love|R.E.M.|1987|j7oQEPfe-O8||0
The Way You Make Me Feel|Michael Jackson|1987|HzZ_urpj4As|0sKlV58cODrjxGFOyf9IXY|0
True Faith|New Order|1987|mfI1S0PKJR8|4fpxnJGDWFxjGvLJOqPPt8|0
Welcome to the Jungle|Guns N' Roses|1987|o1tj2zJ2Wvg|0bVtevEgtDIeRjCJbK3Lmv|1
Where the Streets Have No Name|U2|1987|GzZWSrr5wFI|4qgZs0RNjdzKAS22lP0QjY|0
With or Without You|U2|1987|ujNeHIo7oTE|6ADSaE87h8Y3lccZlBJdXH|1
Yé ké yé ké|Mory Kanté|1987|||0
A Little Respect|Erasure|1988||7aS418hRnOnYrXeyrZilwk|0
Baby Can I Hold You|Tracy Chapman|1988|DqoLMGSBGYc|2DjWsDGgL1xNbhnr7f6t5F|0
Big Fun|Inner City|1988|||0
Buffalo Stance|Neneh Cherry|1988|||1
Desire|U2|1988|||0
Don't Worry, Be Happy|Bobby McFerrin|1988||5YbgcwHjQhdT1BYQ4rxWlD|1
Eternal Flame|The Bangles|1988||793zMrBCSBOYgD7JhYB97f|1
Fast Car|Tracy Chapman|1988|AIOAlaACuv4|2M9ro2krNb7nr7HSprkEgo|1
First Time|Robin Beck|1988|||0
Get Outta My Dreams, Get into My Car|Billy Ocean|1988||2D4D3hiOf5U0W6SvJoCQph|0
Gimme Hope Jo'anna|Eddy Grant|1988|||1
One|Metallica|1988|||0
Orinoco Flow|Enya|1988|LTrk4X9ACtw|4bQNusmmVudLxIiexglzh6|1
Perfect|Fairground Attraction|1988||29KiGwvYBw6JGQWrAlLhGg|1
She Drives Me Crazy|Fine Young Cannibals|1988||4d6eqRtpDX7tydHJGDZUBQ|1
Straight Outta Compton|N.W.A|1988|TMZi25Pq3T8||0
Talkin' 'bout a Revolution|Tracy Chapman|1988||0YMFcrMtBowDdD5bPz0cgy|1
Teardrops|Womack & Womack|1988|||0
The Look|Roxette|1988|LlVI7ZNiFlI|0ZfM5XfJTtFPhOxAERRnNY|1
Where Is My Mind?|Pixies|1988|N3oCS85HvpY||1
All Around the World|Lisa Stansfield|1989||1DapqOfkDAQCiKnvfwKo0g|0
Another Day in Paradise|Phil Collins|1989|Qt2mbGP6vFI|1NCuYqMc8hKMb4cpNTcJbD|1
Back to Life|Soul II Soul|1989||7vvRkLPIvfjjmCIqNxBuEZ|0
Black Velvet|Alannah Myles|1989||1KU5EHSz04JhGg3rReGJ0N|0
Express Yourself|Madonna|1989|||0
Fight the Power|Public Enemy|1989|||0
Fools Gold|The Stone Roses|1989|||0
Free Fallin'|Tom Petty|1989|1lWJXDG2i0A|5tVA6TkbaAH9QMITTQRrNv|1
French Kiss|Lil Louis|1989|||0
Here Comes Your Man|Pixies|1989|tPgf_btTFlc||0
I Don't Want a Lover|Texas|1989||000u1dTg7y1XCDXi80hbBX|0
I Want It All|Queen|1989|||0
If I Could Turn Back Time|Cher|1989|9n3A_-HRFfc|0eHZ7dpv4iT7bMEYDoILIa|1
Lambada|Kaoma|1989|iyLdoQGBchQ|6xepovPqjvrkEw9Y5AMmTm|1
Like a Prayer|Madonna|1989|79fzeNUqQbQ|2v7ywbUzCgcVohHaKUcacV|1
Love Shack|The B-52's|1989||4W4wYHtsrgDiivRASVOINL|1
Love in an Elevator|Aerosmith|1989|||0
Lovesong|The Cure|1989|ks_qOI0lzho|2mIrfke7vosXAEWfz6ucyo|0
Lullaby|The Cure|1989|ijxk-fgcg7c||0
Me Myself and I|De La Soul|1989|||0
Personal Jesus|Depeche Mode|1989|u1xrNaTO1bI|7dhM0KUBxuZV9z5iNodLyn|1
Pictures of You|The Cure|1989|UmFFTkjs-O0||0
Poison|Alice Cooper|1989|Qq4j1LtCdww|5XcZRgJv3zMhTqCyESjQrF|1
Pump Up the Jam|Technotronic|1989||21qnJAMtzC6S5SESuqQLEK|1
Ride on Time|Black Box|1989||4YACgyR9xdAcyJMBV8H6oX|0
Right Here Waiting|Richard Marx|1989|S_E2EHVxNAE|4LFwNJWoj74Yd71fIr1W8x|1
Rockin' in the Free World|Neil Young|1989|||0
Swing the Mood|Jive Bunny and the Mastermixers|1989|||0
The Best|Tina Turner|1989|GC5E8ie2pdM|4OeFQtRyT7vsLnRTv7t8YT|1
The Miracle|Queen|1989|||0
Volare|Gipsy Kings|1989|qmbx4_TQbkA|4OjJAGDDZTLlTNeOMBl7UM|1
We Didn't Start the Fire|Billy Joel|1989|eFTLKWw542g|3Cx4yrFaX8CeHwBMReOWXI|0
Wicked Game|Chris Isaak|1989|jd-qI62gNJM|57MbOuT7s2ES3IW9KuZQzI|1
Enjoy the Silence|Depeche Mode|1990|aGSKrC7dGcY|6WK9dVrRABMkUXFLNlgWFh|1
Freedom! '90|George Michael|1990|diYAc7gB-0A|4dT3qLUU6fFUmomLzk2cUA|0
Gonna Make You Sweat|C+C Music Factory|1990|||0
Groove Is in the Heart|Deee-Lite|1990||2He3NOyqtLNE3RQPpeDdSb|0
Hold On|Wilson Phillips|1990||4VZDv8sASBS8UruUBGTFdk|0
Ice Ice Baby|Vanilla Ice|1990||3XVozq1aeqsJwpXrEZrDJ9|1
Infinity|Guru Josh|1990|||0
Justify My Love|Madonna|1990|||0
More Than Words|Extreme|1990||1gVgkQFOKa8Wc1HYsJtPdH|0
Nah neh nah|Vaya Con Dios|1990|||1
Nothing Compares 2 U|Sinéad O'Connor|1990|0-EF60neguk|6QYH8cjdC23Qt2HT4UtycH|1
Policy of Truth|Depeche Mode|1990|M2VBmHOYpV8||0
Sadeness|Enigma|1990|||0
Send Me an Angel|Scorpions|1990|1UUYjd2rjsE||0
Step by Step|New Kids on the Block|1990||6J6RWKCPN5RFKHUKEUFjxS|1
Still Got the Blues|Gary Moore|1990|||0
Suicide Blonde|INXS|1990|Ma4TOv2f_WY||0
The Power|Snap!|1990||0nQLxiNGbbUoSGrxksETLm|1
Thunderstruck|AC/DC|1990|||0
Tom's Diner|Suzanne Vega et DNA|1990||0Ww1dujmNHu8mcxLnhCAB3|0
U Can't Touch This|MC Hammer|1990|gDCRrvtY78g|30QHLGxSaFtyMUxOvhK2rr|1
Unbelievable|EMF|1990||1FneEQoaS41dMjX76qAVL3|0
Vogue|Madonna|1990|GuJQSAiODqI|7j5TIXPi0cCbSSqItmbyZy|1
What's a Woman?|Vaya Con Dios|1990|||0
Wind of Change|Scorpions|1990|n4RjJKxsamQ|3ovjw5HZZv43SxTwApooCM|1
World in My Eyes|Depeche Mode|1990|||0
(Everything I Do) I Do It for You|Bryan Adams|1991|Y0pdQU87dc8|1Eb90nmqTrxylKFhcUzW8P|1
3 a.m. Eternal|The KLF|1991|||0
Alive|Pearl Jam|1991|qM0zINtulhM|1L94M3KIu7QluZe63g64rv|1
Baila me|Gipsy Kings|1991|||1
Black or White|Michael Jackson|1991|pTFE8cirkdQ|7EsjkelQuoUlJXEw7SeVV4|1
Calling Elvis|Dire Straits|1991|||0
Come as You Are|Nirvana|1991|vabnZ9-ex7o|2RsAajgo0g7bMCHxwH3Sk0|1
Crazy|Seal|1991|4Fc67yQsPqQ|10tdqQKFhddpkjzxllTVRj|0
Cream|Prince|1991|||0
Don't Cry|Guns N' Roses|1991|zRIbf6JqkNc|2N2yrmodOnVF10mKvItC9P|1
Enter Sandman|Metallica|1991|CD-E-LDc384|5sICkBXVmaCQk5aISGR3x1|1
Even Better Than the Real Thing|U2|1991|||0
Give It Away|Red Hot Chili Peppers|1991|Mr_uHJPUlO8|0uppYCG86ajpV2hSR3dJJ0|1
Gypsy Woman (She's Homeless)|Crystal Waters|1991||1SShxVVBeZBCY7WddnksPz|1
Heal the World|Michael Jackson|1991||7woW97CfcWaKtuC6W5BP2K|0
I'm Too Sexy|Right Said Fred|1991||2WElktskrNJEwgpp5Vouxk|1
Innuendo|Queen|1991|||0
It Ain't Over 'til It's Over|Lenny Kravitz|1991|TmENMZFUU_0|6VnpKLtfNH4Dk09YSGPSyR|0
Jam|Michael Jackson|1991|||0
Jeremy|Pearl Jam|1991|MS91knuzoOA||0
Joyride|Roxette|1991|xCorJG9mubk|7CBy5lwwNECPDjsksQrxxB|1
Lithium|Nirvana|1991|pkcJEvMcnEg|26D1PRJjD9Jj1JGRk88KVc|1
Losing My Religion|R.E.M.|1991|xwtdhWltSIg|74EV0g12ihUoOUXMprFpZB|1
Mysterious Ways|U2|1991|||0
No Son of Mine|Genesis|1991|||1
Nothing Else Matters|Metallica|1991|tAGnKpE4NCI|0nLiqZ6A27jJri2VCalIUs|0
November Rain|Guns N' Roses|1991|8SbUC-UaAxE|3YRCqOhFifThpSRFJ1VWFM|1
Now That We Found Love|Heavy D & the Boyz|1991|||0
One|U2|1991|ftjEcrrf7r0|3G69vJMWsX6ZohTykad2AU|1
Remember the Time|Michael Jackson|1991|LeiFF0gvqcc|4jnFqNWeJCeCRHc4HCdxfd|0
Shiny Happy People|R.E.M.|1991|YYOKMUTTDdA|1v2zyAJrChw5JnfafSkwkJ|0
Smells Like Teen Spirit|Nirvana|1991|hTWKbfoikeg|5ghIJDpPoe3CfHMGu71E6T|1
The Show Must Go On|Queen|1991|||0
The Unforgiven|Metallica|1991|Ckom3gf57Yw||0
To Be with You|Mr. Big|1991||3bP47tw8MOgtrwdO1iahVl|0
Two Princes|Spin Doctors|1991||4ePP9So5xRzspjLFVVbj90|1
Under the Bridge|Red Hot Chili Peppers|1991|GLvohMXgcBo|3d9DChrdc6BOeFsbrZ3Is0|1
Unfinished Sympathy|Massive Attack|1991|ZWmrfgj0MZI|0j5FJJOmmnXPd0XajFWkMF|0
You Could Be Mine|Guns N' Roses|1991|MXx9S2nDouY|0dlTGl67UFWcKupzkxZYOn|0
All That She Wants|Ace of Base|1992|d73tiBBzvFM|6kWJvPfC4DgUpRsXKNa9z9|1
Baby Got Back|Sir Mix-a-Lot|1992||1SAkL1mYNJlaqnBQxVZrRl|0
Conquest of Paradise|Vangelis|1992|||0
Creep|Radiohead|1992|XFkzRNyygfk|70LcF31zb1H0PyJoS1Sx1r|1
End of the Road|Boyz II Men|1992|zDKO6XYXioc|3l3xTXsUXeWlkPqzMs7mPD|0
Erotica|Madonna|1992|||0
Everybody Hurts|R.E.M.|1992|5rOiW_xY-kc|6PypGyiu0Y2lCDBN1XZEnP|1
Friday I'm in Love|The Cure|1992|mGgMZpGYiy8|4QlzkaRHtU8gAdwqjWmO8n|1
Happy Nation|Ace of Base|1992|HWjCStB6k4o||0
I Have Nothing|Whitney Houston|1992|FxYw0XPEoKE|76puoNshqjAAocKl5KbmpQ|0
I Will Always Love You|Whitney Houston|1992|3JWTaaS7LdU|6XQz4HwNIQZ652JFa7putY|1
In These Arms|Bon Jovi|1992|||0
Informer|Snow|1992||2LjiPAQOVazT8sRyXL3XRs|1
It's My Life|Dr. Alban|1992||4539Tbm6Rt5BaNKXJJj9RH|0
Jump|Kris Kross|1992||27AHAtAirQapVldIm4c9ZX|1
Jump Around|House of Pain|1992||3TZwjdclvWt7iPJUnMpgcs|0
Killing in the Name|Rage Against the Machine|1992|bWXazVhlyxQ||1
Linger|The Cranberries|1992|G6Kspj3OO0s|0gEyKnHvgkrkBM6fbeHdwK|1
Man on the Moon|R.E.M.|1992|dLxpNiF0YKs||0
Nuthin' but a 'G' Thang|Dr. Dre et Snoop Dogg|1992||5Tbpp3OLLClPJF8t1DmrFD|0
Ordinary World|Duran Duran|1992|FqIACCH20JU|0wokCRaKD0zPNhMRXAgVsr|0
Please Don't Go|Double You|1992||0bwNb4KRkhzahJJMFsGoPR|0
Rhythm Is a Dancer|Snap!|1992|JYIaWeVL1JM|5mFQCdbvuzVATC7tP7XsPp|1
Runaway Train|Soul Asylum|1992||3TW48DvQ7ChwY1Yy1tkMaP|0
Show Me Love|Robin S.|1992||4t0UsYzmmmZRMTWn77jiGF|0
Sweat (A La La La La Long)|Inner Circle|1992||7kTvXtMERxvwCGcWv68ssH|1
Tears in Heaven|Eric Clapton|1992|JxPj3GAYYZ0|2lJOKQmXQ5yiRyCTE5FyDE|1
Walk|Pantera|1992|AkFqg5wAuFk||0
Walking on Broken Glass|Annie Lennox|1992|y25stK5ymlA|4CcSw8wQAHYf4XNckayPoc|0
What's Up?|4 Non Blondes|1992|6NXnxTNIWkc|7f0jXNMu2xjQUtmKMuWhGA|1
Why|Annie Lennox|1992|HG7I4oniOyA|2fYYmPNwDaNpw1KRSxpQ5H|1
Would I Lie to You?|Charles & Eddie|1992|||0
All Apologies|Nirvana|1993|aWmkuH1k7uA||0
All I Wanna Do|Sheryl Crow|1993|ClbmWkbocoY|3ZpQiJ78LKINrW9SQTgbXd|0
Are You Gonna Go My Way|Lenny Kravitz|1993|8LhCd1W2V0Q|45Ia1U4KtIjAPPU7Wv1Sea|1
C.R.E.A.M.|Wu-Tang Clan|1993|or5C2jV1qRc||0
Come Undone|Duran Duran|1993|Epj84QVw2rc|0yfNXxlyXdmP0ue1iJijx1|0
Crazy|Aerosmith|1993|NMNgbISmF4I|2cBGl1Ehr1D9xbqNmraqb4|0
Cryin'|Aerosmith|1993|qfNmyxV2Ncw|0NJC0FDCODpPUntRTTQq97|1
Disarm|The Smashing Pumpkins|1993|d1acEVmnVhI|7A8caPxvrT8ZgLvQPPUCcj|0
Dreamlover|Mariah Carey|1993|||0
Dreams|The Cranberries|1993|Yam5uK6e-bQ||0
Fields of Gold|Sting|1993|KLVq0IAzh1A||0
Gin and Juice|Snoop Dogg|1993||0WKYRFtH6KKbaNWjsxqm70|0
Go West|Pet Shop Boys|1993|LNBjMRvOB5M||1
Heart-Shaped Box|Nirvana|1993|n6P0SitRwy8|11LmqTE2naFULdEP94AUBa|1
Hero|Mariah Carey|1993|0IA3ZvCkRkQ|4FCb4CUbFCMNRkI6lYc1zI|0
Human Behaviour|Björk|1993|p0mRIhK9seg|5OnyZ56HLhrWOXdzeETqLk|0
I Feel You|Depeche Mode|1993|||0
I Like to Move It|Reel 2 Real|1993||4l2ljvyXOCVNbD5ff7NpM7|1
I'd Do Anything for Love|Meat Loaf|1993|9X_ViIPA-Gc|4UrgDocbHywDZv2f3mBhCq|1
Insane in the Brain|Cypress Hill|1993|RijB8wnJCN0|1oTHteQbmJw15rPxPVXUTv|0
It's Alright|East 17|1993|||0
Macarena|Los del Río|1993|||1
Mr. Jones|Counting Crows|1993|-oqAU5VxFWs|5DiXcVovI0FcY2s0icWWUu|1
Mr. Vain|Culture Beat|1993||4ih3dyFZoeTdaeJW9mPbOI|1
No Limit|2 Unlimited|1993|||1
Return to Innocence|Enigma|1993|||0
Shape of My Heart|Sting|1993|NlwIDxCjL-8||0
Sing Hallelujah!|Dr. Alban|1993||6RQtvdmW0fnWv1VOKpgYcq|1
Stay (Faraway, So Close!)|U2|1993|||0
Streets of Philadelphia|Bruce Springsteen|1993|4z2DtNW79sQ|33PYfsUghmJi6rcKCfJ7my|0
The Rhythm of the Night|Corona|1993||0ofMkI3jzmGCElAOgOLeo3|1
The Sign|Ace of Base|1993|iqu132vTl5Y|0hrBpAOgrt8RXigk83LLNE|0
Think Twice|Céline Dion|1993||5T0VoskNbpJIqm2RSPU2Xt|0
Today|The Smashing Pumpkins|1993|xmUZ6nCFNoU||0
What Is Love|Haddaway|1993|HEXWRTEbj1I|3NvS0SxNWIPiAJoPWUpZzr|1
What's My Name?|Snoop Dogg|1993|||0
Without You|Mariah Carey|1993||1kMOJBmpfWD9fir6st9uqS|1
7 Seconds|Youssou N'Dour et Neneh Cherry|1994||0PrlpSOlCkA1SJlqaSzpou|1
All I Want for Christmas Is You|Mariah Carey|1994|yXQViqx6GMY|0bYg9bo50gSsH3LtXe2SQn|1
Always|Bon Jovi|1994|9BMwcO6_hyA|2RChe0r2cMoyOvuKobZy44|1
Another Night|Real McCoy|1994|||0
Basket Case|Green Day|1994|NUTGr5t3MoY|6L89mwZXSOwYl76YXfX13s|1
Better Man|Pearl Jam|1994|||0
Black Hole Sun|Soundgarden|1994|3mbBbFH9fAg|2EoOZnxNgtmZaD8uUmz2nD|1
Boom Boom Boom|The Outhere Brothers|1994||1m3YR95r3ZuLtu66T8l4Ab|1
Buddy Holly|Weezer|1994|kemivUKb4f4|0gOyllwzM7IvfuYZ903zNv|0
Can You Feel the Love Tonight|Elton John|1994||67HKtdqchK0rmODxsBeWT8|0
Circle of Life|Elton John|1994||5vKkaZHPzuqQheytfKuXzp|0
Closer|Nine Inch Nails|1994|||0
Come Out and Play|The Offspring|1994|1jOk8dk-qaU||0
Cotton Eye Joe|Rednex|1994||06hsdMbBxWGqBO0TV0Zrkf|1
Eins, zwei, Polizei|Mo-Do|1994|||0
Girls & Boys|Blur|1994|WDswiT87oo8|5CeL9C3bsoe4yzYS1Qz8cw|0
Glory Box|Portishead|1994|||0
Hallelujah|Jeff Buckley|1994||74X1epeRufHckhuX1KFD04|0
Here Comes the Hotstepper|Ini Kamoze|1994||3QRM0qZB7oMYavveH0iEqx|1
I Swear|All-4-One|1994||4WUnM4KNZ0kjp0CUeoyOnS|0
I'll Be There for You|The Rembrandts|1994||1lfjTOtTRUDkzcmahA4lcs|1
Juicy|The Notorious B.I.G.|1994||2b7FqlHc3JrzlYtGEkzq22|1
Kiss from a Rose|Seal|1994|yivLt9cTaio|3YKptz29AsOlm7WAVnztBh|1
Live Forever|Oasis|1994|||0
Loser|Beck|1994|YgSPaXgAdzE|5PntSbMHC1ud6Vvl8x56qd|0
Love Is All Around|Wet Wet Wet|1994||0PCGfA36HrVPmsBZJ57zOU|1
Missing|Everything but the Girl|1994||79WrmdVsLbwRTUCiH7cPsa|0
No Good (Start the Dance)|The Prodigy|1994|svJvT6ruolA||0
Ode to My Family|The Cranberries|1994|Zz-DJr1Qs54|1AWXiUQjoQfcmqaBEtaOoL|0
Parklife|Blur|1994|YSuHrTfcikU||0
Protection|Massive Attack|1994|Epgo8ixX6Wo||0
Regulate|Warren G et Nate Dogg|1994|1plPyJdXKIY|3Q8PSzpMJknr3rzuVwDYrR|1
Sabotage|Beastie Boys|1994|z5rRZdiu1UE||0
Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John|1994||623rRTKwGmgjH6sjE9uWLh|1
Secret|Madonna|1994|||0
Self Esteem|The Offspring|1994|Abrn8aVQ76Q|1FkoVC85Ds3mFoK0fVqEqP|1
Sweet Dreams|La Bouche|1994||2wz5weI4PREzpexKfrKgwv|0
Take a Bow|Madonna|1994|||0
Voodoo People|The Prodigy|1994|YV78vobCyIo||0
Waterfalls|TLC|1994|8WEtxJ4-sh4|6qspW4YKycviDFjHBOaqUY|1
When I Come Around|Green Day|1994|i8dh9gDzmz8|1Dr1fXbc2IxaK1Mu8P8Khz|1
Zombie|The Cranberries|1994|6Ejga4kJUts|7EZC6E7UjZe63f1jRmkWxt|1
1979|The Smashing Pumpkins|1995|4aeETEoNfOg|5QLHGv0DfpeXLNFo7SFEy1|1
Aeroplane|Red Hot Chili Peppers|1995|||0
Alright|Supergrass|1995||4Ayu1BbmKCLw8tBztvHFBE|0
Army of Me|Björk|1995|6KxtgS2lU94|3vEmpJQC2p8h0U3OiBufQm|0
Back for Good|Take That|1995|N2ICtCO8TCw|24fQpRwKFkC3Fe8QtvvrNw|1
Be My Lover|La Bouche|1995||3vSn1frPgFcRXrjWOfhMLl|1
Boombastic|Shaggy|1995|6W5pq4bIzIw|4fxF8ljwryMZX5c9EKrLFE|0
Born Slippy|Underworld|1995|||0
Bullet with Butterfly Wings|The Smashing Pumpkins|1995|8-r-V0uK4u0|6GtX0jaNL8IjVQfrDBx81z|0
California Love|2Pac et Dr. Dre|1995|omfz62qu_Bc|1JClFT74TYSXlzpagbmj0S|1
Children|Robert Miles|1995||4wtR6HB3XekEengMX17cpc|0
Common People|Pulp|1995||2fXKyAyPrEa24c6PJyqznF|1
Con te partirò|Andrea Bocelli|1995|||0
Da Funk|Daft Punk|1995||0MyY4WcN7DIfbSmp5yej5z|0
Disco 2000|Pulp|1995||2aC8wwfrM0YeTAzzk8hxqC|0
Don't Look Back in Anger|Oasis|1995|YZG7z4FOn0g|698mT3CTx8JEnp7twwJrGG|0
Don't Speak|No Doubt|1995|TR3Vdo5etCQ|7H8zey5My6uNdD2TxeCb9F|1
Earth Song|Michael Jackson|1995||4GCGH6TJ69neckwITeBFXK|0
Fake Plastic Trees|Radiohead|1995|n5h0qHwNrHk||0
Fantasy|Mariah Carey|1995|qq09UkPRdFY|6xkryXuiZU360Lngd4sx13|0
Gangsta's Paradise|Coolio|1995|fPO76Jlnz6c|7lQWRAjyhTpCWFC0jmclT4|1
High and Dry|Radiohead|1995||2a1iMaoWQ5MnvLFBDv4qkf|0
Hyperballad|Björk|1995|||0
Insomnia|Faithless|1995||3VARvuAse3BGcthh63pUeg|0
Ironic|Alanis Morissette|1995|Jne9t8sHpUc|1d6KS9GH06JAd19uiBy9IE|1
It's Oh So Quiet|Björk|1995||0OMNQyneWmmZtTQpULYJcl|0
Just a Girl|No Doubt|1995|PHzOOQfhPFg|1VA38sp5Jr6vWxgoIcnxKN|1
Lemon Tree|Fools Garden|1995||1yN2z5XVtaAOYGdeEqEuqd|1
My Friends|Red Hot Chili Peppers|1995|||0
One of Us|Joan Osborne|1995||39aRmixB9qNtCU2t8BmsC1|0
Only Happy When It Rains|Garbage|1995||1yea9mxOFUgcXOt5cgiBT6|0
Shimmy Shimmy Ya|Ol' Dirty Bastard|1995|h2zgB93KANE||0
Shy Guy|Diana King|1995||3ldG6XCLDXxWg1N6XhrSKo|0
Stupid Girl|Garbage|1995||7fI96JHMnvd3Ft70Zzv74G|0
They Don't Care About Us|Michael Jackson|1995|QNJL6nfu__Q|3wuCCNCnBhJlwkIJTBZFiv|0
This Is How We Do It|Montell Jordan|1995||1zZQqAVzY4FS8jSOXt8RTm|1
Tonight, Tonight|The Smashing Pumpkins|1995|NOG3eus4ZSo|7bu0znpSbTks0O6I98ij0W|0
Wonderwall|Oasis|1995|vU05Eksc_iM|7ygpwy2qP3NbrxVkHvUhXY|1
You Are Not Alone|Michael Jackson|1995||3AoeaZs8dFemFJr3JdzOL0|0
You Oughta Know|Alanis Morissette|1995|NPcyTyilmYY|3jS7bB0oXVOwGFZn3aE5NV|0
2 Become 1|Spice Girls|1996|FA5jsa1lR9c|36AWdhZIGLUTkWpJDhe7va|0
Because You Loved Me|Céline Dion|1996|f-b8i4aT3us|1NOeZ7ZIVKMebuza26rofd|1
Breathe|The Prodigy|1996|rmHDhAohJlQ|5FCyoZGaN6nRod1oNDJIWZ|0
Bulls on Parade|Rage Against the Machine|1996|3L4YrGaR8E4||0
Coco Jamboo|Mr. President|1996||5fRvePkRGdpn2nKacG7I6d|1
Cosmic Girl|Jamiroquai|1996|D-NvQ6VJYtE|3nrVwwePAYIRzUNH9ig6mO|1
Fastlove|George Michael|1996|||0
Firestarter|The Prodigy|1996|wmin5WkOuPw||0
Freed from Desire|Gala|1996|p3l7fgvrEKM|5n56ImOTTDbUORTq3Eyong|1
Hit 'Em Up|2Pac|1996|41qC3w3UUkU||1
How Bizarre|OMC|1996||6RT3PxDEQOa7m6tK502DNa|0
I Want You|Savage Garden|1996|HQt6jIKNwgU|3XorCFmcupSm5QS6hA9g4N|1
It's All Coming Back to Me Now|Céline Dion|1996|j8fHNdrZTSI|5EQzuYfTZt7B2LqlvTF49l|0
Jesus to a Child|George Michael|1996|zNBj4EV_hAo||0
Killing Me Softly|Fugees|1996|oKOtzIo-uYw|1MAqR81Tz28IIqMJ2KUDAO|1
Lovefool|The Cardigans|1996||7aQjPecQdIuNd1sz3KCDhD|1
No Diggity|Blackstreet|1996|3KL9mRus19o|6MdqqkQ8sSC0WB4i8PyRuQ|1
Novocaine for the Soul|Eels|1996|||0
Più bella cosa|Eros Ramazzotti|1996|eTOKcxIujgE|4UutvpXhqzToPI8oNc4C2F|1
Pony|Ginuwine|1996|lbnoG2dsUk0|6mz1fBdKATx6qP4oP1I65G|1
Quit Playing Games (With My Heart)|Backstreet Boys|1996|Ug88HO2mg44|0Uqs7ilt5kGX9NzFDWTBrP|0
Ready or Not|Fugees|1996|aIXyKmElvv8|3vZO25GdYuqFrR1kzZADnp|0
Return of the Mack|Mark Morrison|1996|uB1D9wWxd2w|3jDdpx9PMlfMBS5tOBHFm9|1
Salvation|The Cranberries|1996|||0
Say You'll Be There|Spice Girls|1996|9ro0FW9Qt-4|1yTQ39my3MoNROlFw3RDNy|0
Un-Break My Heart|Toni Braxton|1996|p2Rch6WvPJE|5Ihd9HrPvOADyVoonH9ZjB|1
Until It Sleeps|Metallica|1996|||0
Virtual Insanity|Jamiroquai|1996|OeTFAiYbR9o|49TQfrsm60j5ZFKS59JOdU|0
Wannabe|Spice Girls|1996|gJLIiF15wjQ|1Je1IMUlBXcx1Fz0WE7oPT|1
What I Got|Sublime|1996|0Uc3ZrmhDN4||1
Woman|Neneh Cherry|1996||1eOCyaSRBdFGofbLYjgGM2|0
Ain't That Just the Way|Lutricia McNeal|1997||7tHYA0eEH6dAAzMurBNvT9|0
Angels|Robbie Williams|1997|luwAMFcc2f8|1M2nd8jNUkkwrc1dgBPTJz|1
Around the World|Daft Punk|1997|K0HSD_i2DvA|1pKYYY0dkg23sQQXi0Q5zN|1
As Long As You Love Me|Backstreet Boys|1997|0Gl2QnHNpkA|3UpS7kBnkVQYG13pDDFTC4|0
Barbie Girl|Aqua|1997|ZyhrYis509A|5ZrDlcxIDZyjOzHdYW1ydr|1
Bitter Sweet Symphony|The Verve|1997|1lyu1KKwC74|5yEPxDjbbzUzyauGtnmVEC|1
Block Rockin' Beats|The Chemical Brothers|1997|||0
Doctor Jones|Aqua|1997||6EBDmMZBQkWrj7jWlGhFU1|0
Drinking in L.A.|Bran Van 3000|1997||4WEaJQLlhlkOU7YJDLhn7x|0
Ecuador|Sash!|1997|||0
Encore une fois|Sash!|1997||1WC0C89uOEHw7BZ44chkVx|0
Everlong|Foo Fighters|1997|eBG7P-K-r1Y||1
Everybody (Backstreet's Back)|Backstreet Boys|1997||1di1BEgJYzPvXUuinsYJGP|1
Gettin' Jiggy wit It|Will Smith|1997|3JcmQONgXJM|0weAUscowxeqDtpCgtbpgp|1
Hypnotize|The Notorious B.I.G.|1997|glEiPXAYE-U|6Tsu3OsuMz4KEGKbOYd6A0|1
I'll Be Missing You|Puff Daddy et Faith Evans|1997|||0
It's Like That|Run-DMC et Jason Nevins|1997|||0
It's No Good|Depeche Mode|1997|||0
Karma Police|Radiohead|1997|1uYWYWPc9HU|3SVAN3BRByDmHOhKyIDxfC|1
Kelly Watch the Stars|Air|1997|||0
Let Me Entertain You|Robbie Williams|1997|ymPu2PdLW3I|0SLtqCrXBRrnkxSOMA3X4W|0
Lucky Man|The Verve|1997|MH6TJU0qWoY|0bw1li9y32rw40HGodRShs|0
MMMBop|Hanson|1997||1reVP49LT6RsV6kYY9lTZz|1
Man! I Feel Like a Woman!|Shania Twain|1997|ZJL4UGSbeFg|6sxptembJVty4sNtcPMAVz|1
Men in Black|Will Smith|1997|fiBLgEx6svA|2FK7fxjzQEXD7Z32HSF0Hl|1
Miami|Will Smith|1997|IwBS6QGsH_4|5n276uEKrEFohrt42pP8Tf|0
Mo Money Mo Problems|The Notorious B.I.G.|1997||4INDiWSKvqSKDEu7mh8HFz|1
My Heart Will Go On|Céline Dion|1997|9bFHsd3o1w0|3oEHQmhvFLiE7ZYES0ulzv|1
My Hero|Foo Fighters|1997|EqWRaAF6_WY|4dVbhS6OiYvFikshyaQaCN|0
No Surprises|Radiohead|1997|u5CVsCnxyXg|1bSpwPhAxZwlR2enJJsv7U|1
Paranoid Android|Radiohead|1997|||0
Samba de Janeiro|Bellini|1997||5aIfLbdgkbH7NbQryd1poB|1
Save Tonight|Eagle-Eye Cherry|1997||51a0aYE5c9JjbYyJHNA7Vh|1
Smack My Bitch Up|The Prodigy|1997|20tWDFxQq5A|3tehrxZR8eaANHov4cEctL|0
Song 2|Blur|1997|SSbBvKaM6sk|1FTSo4v6BOZH9QxKc3MbVM|1
Spice Up Your Life|Spice Girls|1997|9wfpXI5PKlw|5qGwqO0lkbBXw4xNfzT7SF|0
Stop|Spice Girls|1997|5JD6ejmlpa8|3FteycP8CaXS1MhjcXekVT|1
Tellement je t'aime|Faudel|1997||4leqIALehUHLsdMSWZAdGG|0
That Don't Impress Me Much|Shania Twain|1997|mqFLXayD6e8|0KvLsZYwodakWxOQUYAR5I|1
The Drugs Don't Work|The Verve|1997|ToQ0n3itoII|15kLz0zNFdtsaJdXKSGmTU|0
Together Again|Janet Jackson|1997|7SXKHiPQPhk|1GrikfH0jDejDvrxo84n4P|0
Torn|Natalie Imbruglia|1997|VV1XWJN3nJo|3APayTEWiUl9Ssep4BOXR2|1
Truly Madly Deeply|Savage Garden|1997|WQnAxOQxQIU|013AWvizllIUEC2FOBzOnh|1
Tubthumping|Chumbawamba|1997||22HYEJveCvykVDHDiEEmjZ|1
...Baby One More Time|Britney Spears|1998|C-u5WLJ9Yk4|3MjUtNVVq3C8Fn0MP3zhXa|1
Angel|Massive Attack|1998|hbe3CQamF8k||0
Believe|Cher|1998|nZXRV4MezEw|2goLsvvODILDzeeiT4dAoR|1
Big Big World|Emilia|1998||6nzZXE4iUSpG4LSlSGNH5e|0
Blue (Da Ba Dee)|Eiffel 65|1998|68ugkg9RePc|2yAVzRiEQooPEJ9SYx11L3|1
Bongo Bong|Manu Chao|1998|cfLIlP-GAmg||0
Boom, Boom, Boom, Boom!!|Vengaboys|1998|llyiQ4I-mcQ|2Ld2LehpgQNREMxl9LlIzm|1
Carnaval de Paris|Dario G|1998|||0
Clandestino|Manu Chao|1998|TyA-oz7lSrc||0
Crush|Jennifer Paige|1998||6YXWauQKn5nQVhcC4KVplQ|0
Doo Wop (That Thing)|Lauryn Hill|1998|||0
Dragula|Rob Zombie|1998|EqQuihD0hoI||0
Every You Every Me|Placebo|1998|OMaycNcPsHI||0
Ex-Factor|Lauryn Hill|1998|||0
Fly Away|Lenny Kravitz|1998|EvuL5jyCHOw|1OxcIUqVmVYxT6427tbhDW|1
Follow the Leader|The Soca Boys|1998|||0
Freak on a Leash|Korn|1998|jRGrNDV2mKc||0
Frozen|Madonna|1998|XS088Opj9o0|2II03llydk4YnkBBvoYB3B|0
Ghetto Supastar|Pras|1998||31bf9SEOppLU6lQ85d8om6|0
God Is a DJ|Faithless|1998|||1
Goodbye|Spice Girls|1998|||0
Got the Life|Korn|1998|VAWjsVoDpm0||0
Gym and Tonic|Bob Sinclar|1998|||0
Hard Knock Life|Jay-Z|1998|||0
Horny|Mousse T. et Hot 'n' Juicy|1998|||0
I Don't Want to Miss a Thing|Aerosmith|1998|JkK8g6FMEXE|5qlJg0Wbj3sslxfwiaRNpq|1
Intergalactic|Beastie Boys|1998|qORYO0atB6g|5fpizYGbi5IQoEraj6FP0R|0
Iris|Goo Goo Dolls|1998|NdYWuo9OFAw|6Qyc6fS4DsZjB2mRW9DsQs|1
Je ne t'aime plus|Manu Chao|1998|Qn6IBCYVQAY|7Deb4scGmEv4fY2CZcVnSb|0
La copa de la vida|Ricky Martin|1998|||0
Life|Des'ree|1998||5LGqFIVBf3ZUeFBpc87CFS|0
Millennium|Robbie Williams|1998|||0
Music Sounds Better with You|Stardust|1998|FQlAEiCb8m0|303ccTay2FiDTZ9fZ2AdBt|1
Praise You|Fatboy Slim|1998|ruAi4VBoBSM|33EWQl3SDMyCyloqA6A3B6|1
Pretty Fly (for a White Guy)|The Offspring|1998|QtTR-_Klcq8|3SFXsFpeGmBTtQvKiwYMDA|1
Pure Morning|Placebo|1998|DHQngnnHE_0||0
Ray of Light|Madonna|1998||0vVchT7htyhheP8anAnLMR|0
Right Here, Right Now|Fatboy Slim|1998|ub747pprmJ8||0
Sexy Boy|Air|1998||6INLpBxo9F5QMer04VXEnd|0
She's the One|Robbie Williams|1998|sVaRHJn_dgM|4lO57zZGFcj7vSY4QhfVDq|0
Strong Enough|Cher|1998|zLt8lUBEPnM|144JMbvbR5txNzoZ112wo4|0
Suavemente|Elvis Crespo|1998|WPiEbYSF9kE|1YwPNemawMgGe6sF4U0FTE|1
Teardrop|Massive Attack|1998|u7K72X4eo_s|67Hna13dNDkZvBpTXRIaOJ|0
The Kids Aren't Alright|The Offspring|1998|7iNbnineUCI|4EchqUKQ3qAQuRNKmeIpnf|1
The Rockafeller Skank|Fatboy Slim|1998||6QuBlKmaadzwQn21IUTPPX|0
Vamos a la playa|Loona|1998|||1
We Like to Party!|Vengaboys|1998|6Zbi0XmGtMw||0
When You're Gone|Bryan Adams et Melanie C|1998|_W2jONIjrM0|7p9dd71JR2ucoAuO1Sy0VZ|0
Why Don't You Get a Job?|The Offspring|1998|LH-i8IvYIcg||0
You Get What You Give|New Radicals|1998||1Cwsd5xI8CajJz795oy4XF|1
(You Drive Me) Crazy|Britney Spears|1999|||0
9 PM (Till I Come)|ATB|1999|ri6Efk1SPJc|1CgbwsrNDlFrRuk2ebQ7zr|0
All Star|Smash Mouth|1999|L_jWHffIx5E|3cfOd4CMv2snFaKAnMdnvK|1
All the Small Things|Blink-182|1999|9Ht5RZpzPqw|2m1hi0nfMR9vdGC8UcrnwU|1
Around the World (La La La La La)|ATC|1999|||0
Bailamos|Enrique Iglesias|1999||1ySwd43oWXbrytN2BD0Mhb|0
Beautiful Stranger|Madonna|1999|||0
Better Off Alone|Alice Deejay|1999||0pMUR7Uvp6vxlbG0qBFvgM|0
Big Pimpin'|Jay-Z|1999|||0
Bills, Bills, Bills|Destiny's Child|1999|NiF6-0UTqtc|1Oi2zpmL81Q0yScF1zxaC0|0
Break Stuff|Limp Bizkit|1999|ZpUYjpKg9KY|5cZqsjVs6MevCnAkasbEOX|1
Butterfly|Crazy Town|1999||4BggEwLhGfrbrl7JBhC8EC|0
Californication|Red Hot Chili Peppers|1999|YlUKcNNmywk|48UPSzbZjgc449aqz8bxox|1
Canned Heat|Jamiroquai|1999|vE4VlA_9OrI|0RWqE2ZaulvnN1i40qIhDh|0
Flat Beat|Mr. Oizo|1999||0LjTqBwFKfblqnuuDCH2Sw|0
Forgot About Dre|Dr. Dre et Eminem|1999|QFcv5Ma8u8k|7iXF2W9vKmDoGAhlHdpyIa|1
Freestyler|Bomfunk MC's|1999||2vlgOAH3M8Fmo19wOjeRyw|0
Genie in a Bottle|Christina Aguilera|1999|kIDWgqDBNXA|11mwFrKvLXCbcVGNxffGyP|1
Heartbreaker|Mariah Carey|1999|||0
Hey Boy Hey Girl|The Chemical Brothers|1999|||0
I Want It That Way|Backstreet Boys|1999|4fndeDfaWCg|6e40mgJiCid5HRAGrbpGA6|1
I'm Outta Love|Anastacia|1999||2CaseM6BKvQpi6blK8nbxC|1
If You Had My Love|Jennifer Lopez|1999||3x4yV0hW5Ve3TKhFkXSqFn|1
L'Amour toujours|Gigi D'Agostino|1999|w15oWDh02K4|4xGuK7FsXuZwHCCuNnPzbD|0
Larger Than Life|Backstreet Boys|1999|MEb2CecR11I||0
Learn to Fly|Foo Fighters|1999|1VQ_3sBZEm0|5OQsiBsky2k2kDKy2bX2eT|1
Let's Get Loud|Jennifer Lopez|1999|Q91hydQRGyM|6kQz6t5z1FK4uohPh8Kd73|1
Livin' la Vida Loca|Ricky Martin|1999|p47fEXGabaY|0Ph6L4l8dYUuXFmb71Ajnd|1
Mambo No. 5|Lou Bega|1999|EK_LN3XEcnw|6x4tKaOzfNJpEJHySoiJcs|1
Maria Maria|Santana|1999|nPLV7lGbmT4|3XKIUb7HzIF1Vu9usunMzc|0
My Name Is|Eminem|1999||75IN3CtuZwTHTnZvYM4qnJ|0
Natural Blues|Moby|1999|z3YMxM1_S48||0
No Scrubs|TLC|1999|FrLequ6dUdM|1KGi9sZVMeszgZOWivFpxs|1
Nookie|Limp Bizkit|1999|JTMVOzPPtiw||0
Otherside|Red Hot Chili Peppers|1999|rn_YodiJO6k|64BbK9SFKH2jk86U3dGj2P|1
Porcelain|Moby|1999|IJWlBfo5Oj0|1hEh8Hc9lBAFWUghHBsCel|1
Sandstorm|Darude|1999||6Sy9BUbgFse0n0LPA5lwy5|0
Say My Name|Destiny's Child|1999|sQgd6MccwZc|7H6ev70Weq6DdpZyyTmUXk|1
Scar Tissue|Red Hot Chili Peppers|1999|mzJj5-lubeM|1G391cbiT3v3Cywg8T7DM1|1
Sex Bomb|Tom Jones et Mousse T.|1999|WZ32gSLNHfA|7GHKA8GIMcND6c5nN1sFnD|1
Show Me the Meaning of Being Lonely|Backstreet Boys|1999|aBt8fN7mJNg||0
Smooth|Santana et Rob Thomas|1999|6Whgn_iE5uc|3kenIsD2tMzxb8XtJlxi5J|0
Sometimes|Britney Spears|1999||1UI0l2L66HJ9AtoEOlHzv4|0
Still D.R.E.|Dr. Dre et Snoop Dogg|1999|_CL6n0FJZpk|6ltPEsP4edATzvinHOzvk2|1
The Bad Touch|Bloodhound Gang|1999||5EYdTPdJD74r9EVZBztqGG|0
The Next Episode|Dr. Dre et Snoop Dogg|1999|QZXc39hT8t4|4LwU4Vp6od3Sb08CsP99GC|1
Waiting for Tonight|Jennifer Lopez|1999||5yaCquc7koPqtgj7v0lwHX|0
What's My Age Again?|Blink-182|1999|K7l5ZeVVoCA|4LJhJ6DQS7NwE7UKtvcM52|1
When You Say Nothing at All|Ronan Keating|1999|IobNcpiwpSc|0gcjc7Vt5xtcfmJgf6g2IO|0
Why Does My Heart Feel So Bad?|Moby|1999|qT6XCvDUUsU||0
Windowlicker|Aphex Twin|1999|||0
Zombie Nation|Zombie Nation|1999|||0
7 Days|Craig David|2000|P5lmb5-tnM0|0gPQTLaqHDgdupKEok7J2x|0
Beautiful Day|U2|2000|co6WMzDOh1o|0gzqZ9d1jIKo9psEIthwXe|1
Breathless|The Corrs|2000||5OQGeJ1ceykovrykZsGhqL|0
Bye Bye Bye|*NSYNC|2000|Eo-KmOd3i7s|62bOmKYxYg7dhrC6gH9vFn|1
Crawling|Linkin Park|2000|Gd9OhYroLN0||1
Crying at the Discoteque|Alcazar|2000|||0
Dancing in the Moonlight|Toploader|2000||3Fzlg5r1IjhLk2qRw667od|0
Don't Tell Me|Madonna|2000|||0
Elevation|U2|2000|||0
Everything in Its Right Place|Radiohead|2000|||0
Fill Me In|Craig David|2000|3imO7PFU5cI|0UzsDmdpw0Q14KU4hieQss|0
Gravel Pit|Wu-Tang Clan|2000|Of-lpfsBR8U||0
Groovejet (If This Ain't Love)|Spiller et Sophie Ellis-Bextor|2000|||0
I'm Like a Bird|Nelly Furtado|2000|roPQ_M3yJTA|2aGw77pZqli064JiPuXYRi|0
Idioteque|Radiohead|2000|||0
In the End|Linkin Park|2000|eVTXPUF4Oz4|60a0Rd6pjrkxjPbaKzXjfq|1
Independent Women|Destiny's Child|2000|||0
It Wasn't Me|Shaggy|2000|2g5Hz17C4is|4GFJRLgxy4chyfWqfPTJaI|1
It's Gonna Be Me|*NSYNC|2000|GQMlWwIXg3M|35zGjsxI020C2NPKp2fzS7|0
It's My Life|Bon Jovi|2000|vx2u5uUu3DE|0v1XpBHnsbkCn7iJ9Ucr1l|1
Kids|Robbie Williams et Kylie Minogue|2000|||0
Kryptonite|3 Doors Down|2000|xPU8OAjjS4k|6ZOBP3NvffbU4SZcrnt1k6|1
Lady (Hear Me Tonight)|Modjo|2000|||1
Last Resort|Papa Roach|2000|j0lSpNtjPM8|5W8YXBz9MTIDyrpYaCg2Ky|1
Lucky|Britney Spears|2000|||0
Ms. Jackson|OutKast|2000|MYxAiK6VnXw|0I3q5fE6wg7LIfHGngUTnV|1
Music|Madonna|2000|||0
My Way|Limp Bizkit|2000|Dn8vzTsnPps||0
One More Time|Daft Punk|2000|FGBhQbmPwH8|0ijhkvBpA7OBlY4clWSUZw|1
One Step Closer|Linkin Park|2000|4qlCC1GOwFw||1
Oops!... I Did It Again|Britney Spears|2000|CduA0TULnow|6naxalmIoLFWR0siv8dnQQ|1
Overload|Sugababes|2000|||0
Papercut|Linkin Park|2000|vjVkXlxsO8Q||0
Pure Shores|All Saints|2000||6ZLGthToczpvnL5Eoy6yrY|1
Rock DJ|Robbie Williams|2000||4pbyDPjFgfPqFTcIMC8xpK|1
Rollin'|Limp Bizkit|2000|RYnFIRc0k6E||1
Shackles|Mary Mary|2000||7JKEA8xYDoFp4q0QBW2PGg|0
Shape of My Heart|Backstreet Boys|2000|OT5msu-dap8||0
Sing|Travis|2000||6GGNvvTFhTjYmM72KWrz1E|0
Spinning Around|Kylie Minogue|2000|||0
Stan|Eminem|2000|gOMhN-hfMtY|3UmaczJpikHgJFyBTAJVoz|1
Stronger|Britney Spears|2000||5QhBKPqsnX1uY9fZNaAtZg|0
Supreme|Robbie Williams|2000|ULTtWUZhD9c||0
Teenage Dirtbag|Wheatus|2000||25FTMokYEbEWHEdss5JLZS|0
The Real Slim Shady|Eminem|2000|eJO5HU_7_1w|3yfqSUWxFvZELEM4PmlwIR|1
The Way I Am|Eminem|2000|||0
Trouble|Coldplay|2000|||0
Try Again|Aaliyah|2000|qTA0RuZoIxM||0
Walk On|U2|2000|||0
Who Let the Dogs Out|Baha Men|2000|||1
Yellow|Coldplay|2000|yKNxeF4KMsY|3AJwUDP919kvQ9QcozQPxg|1
Aerials|System of a Down|2001|L-iepu3EtyE||0
Baila (Sexy Thing)|Zucchero|2001|||1
Because I Got High|Afroman|2001|||0
Bootylicious|Destiny's Child|2001|IyYnnUcgeMc|09mkdGhqb5ySKVsnkx9hy2|0
Can't Get You Out of My Head|Kylie Minogue|2001|c18441Eh_WE|7MoKXLQeI0Bh2QodCjDO4K|1
Chop Suey!|System of a Down|2001|CSvFpBOe8eY|7kwiwQhWRBSP1PJv4ZFJUK|1
Clint Eastwood|Gorillaz|2001|1V_xRb0x9aw|1RKUoGiLEbcXN4GY4spQDx|1
Drops of Jupiter|Train|2001|7Xf-Lesrkuc||1
Eple|Röyksopp|2001||0Zw4llKeB35SIKASy1aLtV|0
Fallin'|Alicia Keys|2001|Urdlvw0SSEc|0KQx6HOpJueiSkztcS0r7D|1
Family Affair|Mary J. Blige|2001|znlFu_lemsU|3aw9iWUQ3VrPQltgwvN9Xu|1
Fat Lip|Sum 41|2001|CMX2lPum_pg|4KacUpvbA3Mfo05gttTjhN|0
Get Ur Freak On|Missy Elliott|2001|FPoKiGQzbSQ|6zsk6uF3MxfIeHPlubKBvR|0
Get the Party Started|P!nk|2001||02jcEwywffn3Tsb48fXmlW|0
Harder, Better, Faster, Stronger|Daft Punk|2001|gAjR4_CbPpQ|5W3cjX2J3tjhG8zb6u0qHn|0
Have a Nice Day|Stereophonics|2001|||1
Hero|Enrique Iglesias|2001|koJlIGDImiU|3Y8WRvVlQHMvtBwaV4TGlJ|0
How You Remind Me|Nickelback|2001|Aiay8I5IPB8|4nn3hxwbnchJQemcY3POzW|1
I'm a Slave 4 U|Britney Spears|2001||6ldwfK0yWgTAlmIfuQkTYN|0
In Too Deep|Sum 41|2001|emGri7i8Y2Y|1HNE2PX70ztbEl6MLxrpNL|1
Island in the Sun|Weezer|2001|erG5rgNYSdk|2MLHyLy5z5l5YRp7momlgw|1
Lady Marmalade|Christina Aguilera, Lil' Kim, Mýa et P!nk|2001|RQa7SvVCdZk|7GbqE3MlkKosIaCvf50JRK|0
Last Nite|The Strokes|2001|TOypSnKFHrE|3SUusuA9jH1v6PVwtYMbdv|1
Let Me Blow Ya Mind|Eve et Gwen Stefani|2001|Wt88GMJmVk0|3RmKpob8xzv1pzHEQrMJah|0
Me gustas tú|Manu Chao|2001||3f8nQXyHPiuL1ORX1PeU8p|0
Murder on the Dancefloor|Sophie Ellis-Bextor|2001||4tKGFmENO69tZR9ahgZu48|1
New Born|Muse|2001|||0
Poor Leno|Röyksopp|2001|||0
Schism|Tool|2001|MM62wjLrgmA||0
Smooth Criminal|Alien Ant Farm|2001||5z6xHjCZr7a7AIcy8sPBKy|0
Something About Us|Daft Punk|2001|sOS9aOIXPEk|1NeLwFETswx8Fzxl2AFl91|0
Starlight|The Supermen Lovers|2001||4UfupbARPxljVkBmuZlJnY|0
Survivor|Destiny's Child|2001|Wmc8bQoL-J0|2Mpj1Ul5OFPyyP4wB62Rvi|1
The Middle|Jimmy Eat World|2001|oKsxPW6i3pM|6GG73Jik4jUlQCkKg9JuGO|1
Toxicity|System of a Down|2001|iywaBOMvYLI||1
Underneath Your Clothes|Shakira|2001||6biR1gMwcN71SDt3Eh4eEu|0
Whenever, Wherever|Shakira|2001||2lnzGkdtDj5mtlcOW2yRtG|1
Where's Your Head At|Basement Jaxx|2001|||0
Wherever You Will Go|The Calling|2001||5QpaGzWp0hwB5faV8dkbAz|0
A New Day Has Come|Céline Dion|2002|||0
A Thousand Miles|Vanessa Carlton|2002||4w1lzcaoZ1IC2K5TwjalRP|1
All My Life|Foo Fighters|2002|xQ04WbgI9rg|6tsojOQ5wHaIjKqIryLZK6|0
Aïcha|Outlandish|2002|||1
Beautiful|Christina Aguilera|2002|eAfyFTzZDMM|3TCauNPqFiniaYHBvEVoHG|1
By the Way|Red Hot Chili Peppers|2002|JnfyjwChuNU|1f2V8U1BiWaC9aJWmpOARe|0
Can't Stop|Red Hot Chili Peppers|2002|8DyziWtkfBw|3ZOEytgrvLwQaqXreDs2Jx|1
Cleanin' Out My Closet|Eminem|2002|||0
Clocks|Coldplay|2002||0BCPKOYdS2jbQ8iyB56Zns|0
Come Away with Me|Norah Jones|2002|lbjZPFBD6JU|0Cvjlph1WGbwZY1PlMEtJY|0
Complicated|Avril Lavigne|2002|5NPBIwQyPWE|5xEM5hIgJ1jjgcEBfpkt2F|1
Cry Me a River|Justin Timberlake|2002|DksSPZTZES0|3RRFywqWaZYOj87A4fLQrq|1
Dilemma|Nelly et Kelly Rowland|2002|8WYHDfJDPDc|0ARK753YaiJbpLUk7z5yIM|1
Dirrty|Christina Aguilera|2002|4Rg3sAb8Id8|24M8VYT1SmWd7Z2Nq43xJX|0
Don't Know Why|Norah Jones|2002|tO4dxvguQDk|6ybViy2qrO9sIi41EgRJgx|1
Feel|Robbie Williams|2002|iy4mXZN1Zzk|2Ms33RTRCT6gArrpcrPxmo|1
Get Busy|Sean Paul|2002|oPQ3o14ksaM|76UVi3tz2rpTOPtvstIoK2|1
Hot in Herre|Nelly|2002|GeZZr_p6vB8|04KTF78FFg8sOHC1BADqbY|1
Hurt|Johnny Cash|2002|8AHCfZTRGiI||1
I'm Alive|Céline Dion|2002|NJsa6-y4sDs||0
I'm with You|Avril Lavigne|2002|dGR65RWwzg8|1jlG3KJ3gdYmhfuySFfpO1|0
In My Place|Coldplay|2002|||0
Jenny from the Block|Jennifer Lopez|2002|||0
Just a Little|Liberty X|2002|||0
Like a Prayer|Mad'House|2002|||1
Like a Stone|Audioslave|2002|7QU1nvuxaMA||1
Lose Yourself|Eminem|2002|_Yhyp-_hX2s|7w9bgPAmPTtrkt2v16QWvQ|1
Love Don't Let Me Go|David Guetta|2002||0mIAWTIXUP9Os5RBXKclO6|0
Move Your Feet|Junior Senior|2002||4jacsL77ZYnpInmTtUBaJW|0
No One Knows|Queens of the Stone Age|2002|s88r_q7oufE|6y20BV5L33R8YXM0YuI38N|0
Obsesión|Aventura|2002||65H6t1WQBim6q93yM8fEwn|1
One Day in Your Life|Anastacia|2002|||0
Rock Your Body|Justin Timberlake|2002|TSVHoHyErBQ|1AWQoqb9bSvzTjaLralEkT|1
Satisfaction|Benny Benassi|2002|a0fkNdPiIL4||0
She Will Be Loved|Maroon 5|2002|yfd_d0m46q0|5s5t0OFg9lIlBFaCI14K1i|1
Sing for the Moment|Eminem|2002|D4hAVemuQXY|3CpoeW0cZSDzIRv5z34F87|0
Sk8er Boi|Avril Lavigne|2002|TIy3n2b7V9k|00Mb3DuaIH1kjrwOku9CGU|1
Superman|Eminem|2002|8kYkciD9VjU||1
The Ketchup Song|Las Ketchup|2002|arZZw8NyPq8|6UEfyhyfhYQsyipxOd95Ie|1
The Scientist|Coldplay|2002|RB-RcX5DS5A|75JFxkI2RXiU7L9VXzMkle|1
The Tide Is High (Get the Feeling)|Atomic Kitten|2002||5WuVWOngcRkMOx9RRLCvui|0
The Zephyr Song|Red Hot Chili Peppers|2002|||0
This Love|Maroon 5|2002|XPpTgCho5ZA|6ECp64rv50XVz93WvxXMGF|1
Times Like These|Foo Fighters|2002|rhzmNRtIp8k||0
Without Me|Eminem|2002|YVkUvmDQ3HY|7lQ8MOhq6IN2w8EYcFNSUk|1
Work It|Missy Elliott|2002|cjIvu7e6Wq8|3jagJCUbdqhDSPuxP8cAqF|0
21 Questions|50 Cent|2003|cDMhlvbOFaM|41bIQPBE1lFN0mmw6Lmssz|1
American Life|Madonna|2003|||0
Are You Gonna Be My Girl|Jet|2003||305WCRhhS10XUcH6AEwZk6|0
Behind Blue Eyes|Limp Bizkit|2003||1MTQHCpraD4S8g5PAFKzoj|0
Bring Me to Life|Evanescence|2003|3YxaaGgTQYM|0COqiPhxzoWICwFCS4eZcp|1
Crazy in Love|Beyoncé|2003|ViwtNLUqkMY|5IVuqXILoxVWvWEPm82Jxr|1
Dragostea din tei|O-Zone|2003|YnopHCL1Jk8|6YkHLUPBUttfwepwFgNNGX|1
Everytime|Britney Spears|2003||0dRhSF9LV0HR8Jwd3MMMKJ|0
Faint|Linkin Park|2003|LYU-8IFcDPw||1
Going Under|Evanescence|2003|CdhqVtpR2ts|3UygY7qW2cvG9Llkay6i1i|0
Hey Ya!|OutKast|2003|PWgvGjAhvIw|5WQ1hIc5d2EVbRQ8qsj8Uh|1
Hysteria|Muse|2003|3dm_5qWWDV8||0
I Believe in a Thing Called Love|The Darkness|2003||756CJtQRFSxEx9jV4P9hpA|0
In da Club|50 Cent|2003|5qm8PH4xAss|4RY96Asd9IefaL3X4LOLZ8|1
In the Shadows|The Rasmus|2003||1fr92Vupmcs2vgLMFVQ7rd|1
Let's Get It Started|The Black Eyed Peas|2003||6Ct1AsE9oTWUg1rmvIWJKM|1
Milkshake|Kelis|2003|6AwXKJoKJz4|2s0ouHqJebHfiQ6C1GUFJd|0
Mr. Brightside|The Killers|2003|gGdGFtwCNBE|7oK9VyNzrYvRFo7nQEYkWN|1
My Immortal|Evanescence|2003|5anLPw0Efmo|4UzVcXufOhGUwF56HT7b8M|1
Never Leave You (Uh Oooh, Uh Oooh)|Lumidee|2003||1AjQE5MtP5jHQMyDepbvLI|1
Numb|Linkin Park|2003|kXYiU_JCYtU|2nLtzopw4rPReszdYBJU6h|1
P.I.M.P.|50 Cent|2003||2D1hlMwWWXpkc3CZJ5U351|1
Papi Chulo... Te traigo el mmmm|Lorna|2003|||0
Reptilia|The Strokes|2003|b8-tXG8KrWs||1
Seven Nation Army|The White Stripes|2003|0J2QdDbelmY|3m6KkYKdnbffMpGd9Pm9FP|1
Shut Up|The Black Eyed Peas|2003||0KxU9wjCedUxSGdjuFdBDu|0
Slow|Kylie Minogue|2003|||0
Somebody Told Me|The Killers|2003|Y5fBdpreJiU||1
Somewhere I Belong|Linkin Park|2003|||0
Stacy's Mom|Fountains of Wayne|2003|||0
Suga Suga|Baby Bash|2003||6Nq5lE0CeOAAAqN4qhkbZU|0
Superstar|Jamelia|2003||3oobWqIgYrSRg18uqRuPIF|0
Time Is Running Out|Muse|2003|O2IuJPh6h_A||0
Toxic|Britney Spears|2003|LOZuxwVk7TU|6I9VzXrHxO9rA9A5euc8Ak|1
Where Is the Love?|The Black Eyed Peas|2003|WpYeekQkAdc|0xmjwnQ3FNE6HuWCt2nHdZ|1
White Flag|Dido|2003|j-fWDrZSiZs|6si71supnBUhddjR2FJc2L|0
Accidentally in Love|Counting Crows|2004|||1
American Idiot|Green Day|2004|Ee_uujKuJMI|6nTiIhLmQ3FWhvrGafw2zj|1
Boulevard of Broken Dreams|Green Day|2004|Soa3gO7tL-c|5GorCbAP4aL0EJ16frG2hd|1
Burn|Usher|2004|t5XNWFw5HVw|7z3N2W7Xz1t2G2sAO8wFVH|0
Call on Me|Eric Prydz|2004|qetW6R9Jxs4|1xNcBAoUw8Hz6LqK2jt4Ff|1
Drop It Like It's Hot|Snoop Dogg et Pharrell Williams|2004|GtUVQei3nX4|2NBQmPrOEEjA8VbeWOQGxO|1
Duality|Slipknot|2004|6fVE8kSM43I||1
Everybody's Changing|Keane|2004|RSNmgE6L8AU|0yac0FPhLRH9i9lOng3f81|0
Float On|Modest Mouse|2004|CTAud5O7Qqk||0
From Paris to Berlin|Infernal|2004|||0
Gasolina|Daddy Yankee|2004|XtPY5kxjCWo|228BxWXUYQPJrJYHDLOHkj|1
Goodbye My Lover|James Blunt|2004|wVyggTKDcOE|6gxycjJNMgmAyfzUXBN80P|0
Holiday|Green Day|2004|A1OqtIqzScI||0
Hollaback Girl|Gwen Stefani|2004|Kgjkth6BRRY|0eqH0ALoDQevq59YcQ53KE|1
Jesus Walks|Kanye West|2004||5g1vtHqi9uV7xtYeCcFOBx|0
La camisa negra|Juanes|2004|kRt2sRyup6A|2EM9zpAc7PVeoAydmbfVIL|1
Laura|Scissor Sisters|2004|||0
Left Outside Alone|Anastacia|2004||2uNq2hKb4X1S30hBgoywOF|0
Let Me Love You|Mario|2004|H64QG4UsrGI|3ibKnFDaa3GhpPGlOUj7ff|1
Like Toy Soldiers|Eminem|2004|||0
Lonely|Akon|2004|6EEW-9NDM5k|4v7DCN09hgXkKazefkznDQ|1
Mockingbird|Eminem|2004|S9bCLPwzSC0||1
My Boo|Usher et Alicia Keys|2004|fPgf2meEX1w|68vgtRHr7iZHpzGpon6Jlo|1
My Happy Ending|Avril Lavigne|2004|0-zDFLbWK1Q|6sqNctd7MlJoKDOxPVCAvU|0
Sick and Tired|Anastacia|2004||54s027DgaSJlvp1q2sdzTa|0
Since U Been Gone|Kelly Clarkson|2004|R7UrFYvl5TE|3xrn9i8zhNZsTtcoWgQEAd|1
Somewhere Only We Know|Keane|2004|Oextk-If8HQ|0ll8uFnc0nANY35E0Lfxvg|1
Suddenly I See|KT Tunstall|2004|||0
Take Me Out|Franz Ferdinand|2004|GhCXAiNz9Jo|20I8RduZC2PWMWTDCZuuAN|1
Wake Me Up When September Ends|Green Day|2004|NU9JoFKlaZ0|3ZffCQKLFLUvYM59XKLbVm|1
Wake Up|Arcade Fire|2004|sJRPPUr1yic||0
Welcome to My Life|Simple Plan|2004|r0U0AlLVqpk||0
What You Waiting For?|Gwen Stefani|2004|f5qICl3Fr3w|0ny5zITdmyNwyTPVzRGscU|1
Yeah!|Usher|2004|GxBSyx85Kp8|5rb9QrpfcKFHM1EUbSIurX|1
You're Beautiful|James Blunt|2004|oofSnsGkops|0vg4WnUWvze6pBOJDTq99k|1
B.Y.O.B.|System of a Down|2005|zUzd9KyIDrM||1
Bad Day|Daniel Powter|2005||0mUyMawtxj1CJ76kn9gIZK|0
Bat Country|Avenged Sevenfold|2005|IHS3qJdxefY||0
Best of You|Foo Fighters|2005|h_L4Rixya64|5FZxsHWIvUsmSK1IAvm2pp|1
Beverly Hills|Weezer|2005|HL_WvOly7mY||0
Buttons|The Pussycat Dolls|2005|VCLxJd1d84s||0
Candy Shop|50 Cent|2005|SRcnnId15BA|5D2mYZuzcgjpchVY1pmTPh|1
DARE|Gorillaz|2005|uAOR6ib95kQ||0
Dance, Dance|Fall Out Boy|2005|C6MOKXm8x50|0a7BloCiNzLDD9qSQHh5m7|1
Dirty Harry|Gorillaz|2005|cLnkQAeMbIM||0
Don't Cha|The Pussycat Dolls|2005|YNSxNsr4wmA|2Kb2ZTTOwR3nGZ97LX5NVR|1
Everytime We Touch|Cascada|2005|4G6QDNC4jPs|5YJtMNWKe55yr49cyJgxva|0
Feel Good Inc.|Gorillaz|2005|HyHNuVaZJ-k|0d28khcov6AiegSCpG5TuT|1
Fix You|Coldplay|2005|k4V3Mo61fJM|7LVHVU3tWfcxj5aiPFEW4Q|1
Gold Digger|Kanye West et Jamie Foxx|2005|6vwNcNOTVzY|1PS1QMdUqOal0ai3Gt7sDQ|1
Hey There Delilah|Plain White T's|2005|h_m-BjrxmgI|4RCWB3V8V0dignt99LZ8vH|1
How to Save a Life|The Fray|2005|cjVQ36NhbMk|5fVZC9GiM4e8vu99W0Xf6J|1
Hung Up|Madonna|2005|EDwb9jOVRtU|70VjMtwhm3Q2HBQeJnPfmh|1
Hypnotize|System of a Down|2005|LoheCz4t2xc||0
I Bet You Look Good on the Dancefloor|Arctic Monkeys|2005|||0
I Write Sins Not Tragedies|Panic! at the Disco|2005|vc6vs-l5dkc|4bPQs0PHn4xbipzdPfn6du|1
Just a Lil Bit|50 Cent|2005|GllEDACUbNo||1
La tortura|Shakira et Alejandro Sanz|2005||5BSclXJTa9B0iURhUjZo50|0
Lips of an Angel|Hinder|2005|||0
Listen to Your Heart|D.H.T.|2005|||0
Lonely Day|System of a Down|2005|DnGdoEa1tPg||0
Lose Control|Missy Elliott et Ciara|2005|na7lIb09898|0UaMYEvWZi0ZqiDOoHU3YI|0
Love Generation|Bob Sinclar|2005|v0NSeysrDYw|7iee007QypdrTXbLVF5KuF|1
Photograph|Nickelback|2005|T3rXdeOvhNE||0
Pon de Replay|Rihanna|2005|oEauWw9ZGrA|4TsmezEQVSZNNPv5RJ65Ov|1
Pump It|The Black Eyed Peas|2005|ZaI2IlHwmgQ|2ygMBIctKIAfbEBcT9065L|1
Push the Button|Sugababes|2005||3EDS89HeAhHiZKlljciK0a|0
Ridin'|Chamillionaire|2005||3kZoay4ANo86ehb6s4RwS9|0
Rockstar|Nickelback|2005|DmeUuoxyt_E|3RlsVPIIs5KFhLFhxZ4iDF|1
Run It!|Chris Brown|2005||7xYnUQigPoIDAMPVK79NEq|0
So Sick|Ne-Yo|2005|IxszlJppRQI|6brl7bwOHmGFkNw3MBqssT|1
Speed of Sound|Coldplay|2005|||0
Sugar, We're Goin Down|Fall Out Boy|2005|uhG-vLZrb-g|2TfSHkHiFO4gRztVIkggkE|1
Talk|Coldplay|2005|||0
Temperature|Sean Paul|2005|dW2MmuA1nI4|0k2GOhqsrxDTAbFFSdNJjT|1
The Kill|Thirty Seconds to Mars|2005|8yvGCAvOAfM||1
Tripping|Robbie Williams|2005|||0
We Belong Together|Mariah Carey|2005|0habxsuXW4g|241U1Sp7Uzh7o8T0Vr5KFF|1
Welcome to Jamrock|Damian Marley|2005|_GZlJGERbvE||0
Ain't No Other Man|Christina Aguilera|2006||7huo2wvrCgRucUsjdSDLQV|0
All Good Things (Come to an End)|Nelly Furtado|2006|4pBo-GL9SRg||0
Back to Black|Amy Winehouse|2006|TJAfLE39ZZ8|3FAclTFfvUuQYnEsptbK8w|1
Big Girls Don't Cry|Fergie|2006|agrXgrAgQ0U|3Q4WeJmzxuDpzMu9QjQqbM|1
Boten Anna|Basshunter|2006|||0
Candyman|Christina Aguilera|2006|-ScjucUV8v0||0
Chasing Cars|Snow Patrol|2006|GemKqzILV4w|5hnyJvgoWiQUYZttV4wXy6|1
Crazy|Gnarls Barkley|2006|vBtvhPM2GHc|2N5zMZX7YeL1tico8oQxa9|1
Dani California|Red Hot Chili Peppers|2006|Sb5aq5HcS1A|10Nmj3JCNoMeBQ87uw5j8k|1
Don't Matter|Akon|2006|JWA5hJl4Dv0||0
Famous Last Words|My Chemical Romance|2006|8bbTtPL1jRs||0
Fergalicious|Fergie|2006|5T0utQ-XWGY|6Q44rxzH39y2tjic98Spo5|1
Hips Don't Lie|Shakira|2006|DUT5rEU6pqM|3ZFTkvIE7kyPt6Nu3PEa7V|1
I Don't Feel Like Dancin'|Scissor Sisters|2006||1qEHgdFqUxFebMPk8s2HLY|1
I Wanna Love You|Akon et Snoop Dogg|2006|GJzF7H2e3Tw|4xAk8Lw82G3YoVSOdVAsBx|0
Irreplaceable|Beyoncé|2006||6RX5iL93VZ5fKmyvNXvF1r|0
Knights of Cydonia|Muse|2006|G_sBOsh-vyI||0
Maneater|Nelly Furtado|2006|PLolag3YSYU|4wH4dJgrsxONID6KS2tDQM|1
My Love|Justin Timberlake et T.I.|2006||0gs72Zn1Nxin1kvKpo9ee5|0
Naïve|The Kooks|2006|jkaMiaRLgvY|7BHPGtpuuWWsvE7cCaMuEU|1
Patience|Take That|2006|273eSvOwpKk||0
Promiscuous|Nelly Furtado et Timbaland|2006|0J3vgcE5i2o|2gam98EZKrF9XuOkU13ApN|1
Put Your Hands Up for Detroit|Fedde Le Grand|2006|||0
Put Your Records On|Corinne Bailey Rae|2006||2nGFzvICaeEWjIrBrL2RAx|1
Read My Mind|The Killers|2006|zc8hbSM1zVo||0
Rehab|Amy Winehouse|2006|KUmZp8pR1uc|3N4DI1vuTSX1tz7fa2NQZw|1
Relax, Take It Easy|Mika|2006|RVmG_d3HKBA|0KM2y796j63t5RHhvRUxld|1
Rock This Party|Bob Sinclar|2006|||0
SOS|Rihanna|2006||30cSNer6TV8x2utjULVeQ5|0
Say It Right|Nelly Furtado|2006|6JnGBs88sL0|2aI21FnmY7TJVKeMaoQZ0t|0
SexyBack|Justin Timberlake|2006|3gOHvDP_vCs|0O45fw2L5vsWpdsOdXwNAR|1
She Moves in Her Own Way|The Kooks|2006|pquhYpGHrlw||0
Smack That|Akon et Eminem|2006|bKDdT_nyP54|2kQuhkFX7uSVepCD3h29g5|1
Snow (Hey Oh)|Red Hot Chili Peppers|2006|yuFI5KSPAt4|2aibwv5hGXSgw7Yru8IYTO|1
Standing in the Way of Control|Gossip|2006|||0
Starlight|Muse|2006|Pgum6OT_VH8|3skn2lauGk7Dx6bVIt5DVj|0
Steady, as She Goes|The Raconteurs|2006||19iqWNzp5LwEdvntpEK8MP|0
Supermassive Black Hole|Muse|2006|Xsp3_a-PMTw||1
Tears Dry on Their Own|Amy Winehouse|2006|ojdbDYahiCQ|6yLX8QnxlnEqZfs3YKCfjF|0
The Sweet Escape|Gwen Stefani et Akon|2006|O0lf_fE3HwA|66ZcOcouenzZEnzTJvoFmH|1
Unfaithful|Rihanna|2006||13xxBnXOuiBxVxJI458B0i|0
Welcome to the Black Parade|My Chemical Romance|2006|RRKJiM9Njr8|5wQnmLuC1W7ATsArWACrgW|1
What Goes Around... Comes Around|Justin Timberlake|2006|TOrnUquxtwA|3pD0f7hSJg2XdQ6udw5Tey|0
When You Were Young|The Killers|2006|ff0oWESdmH0|70wYA8oYHoMzhRRkARoMhU|1
When the Sun Goes Down|Arctic Monkeys|2006|EqkBRVukQmE|65hYDDFvFzyS3AIJ3qIKPx|0
Who Knew|P!nk|2006|NJWIbIe0N90|2hns6Dv29Yrg68AVTJiAyA|0
World, Hold On|Bob Sinclar|2006|XpdpW0z9xnQ||0
You Know I'm No Good|Amy Winehouse|2006|b-I2s5zRbHg|0DMRKqrpd0QO4RWiEdMib0|1
Young Folks|Peter Bjorn and John|2006|||0
1973|James Blunt|2007|uWeqeQkjLto||0
505|Arctic Monkeys|2007|||1
Apologize|Timbaland et OneRepublic|2007|ZSM3w1v-A_Y|6q3zC9dDD4lUNk8nfUztXy|1
Baby When the Light|David Guetta|2007|||0
Beautiful Girls|Sean Kingston|2007|MrTz5xjmso4|064NEtcV4JQqGxAtfqvRfI|1
Better in Time|Leona Lewis|2007|qSxyffSB7wA||0
Bleed It Out|Linkin Park|2007|OnuuYcqhzCE||1
Bleeding Love|Leona Lewis|2007|7_weSk0BonM|7wZUrN8oemZfsEd1CGkbXE|1
Can't Tell Me Nothing|Kanye West|2007|||0
Crank That (Soulja Boy)|Soulja Boy|2007|8UFIYGkROII|46qtEi9qJOXxmY0qel1wpN|1
D.A.N.C.E.|Justice|2007|sy1dYFGkPUE|33yAEqzKXexYM3WlOYtTfQ|1
Do You Know? (The Ping Pong Song)|Enrique Iglesias|2007|||1
Don't Stop the Music|Rihanna|2007|yd8jh9QYfEs|1Jo0Zg7XlrA6z0mFTZVdkn|1
Electric Feel|MGMT|2007|MmZexg8sxyk|3FtYbEfBqAlGO46NUDQSAt|1
Fluorescent Adolescent|Arctic Monkeys|2007|ma9I9VBKPiw||1
Gimme More|Britney Spears|2007|elueA2rofoo|6ic8OlLUNEATToEFU3xmaH|1
Girlfriend|Avril Lavigne|2007|Bg59q4puhmg|45hOioMDJktr86iKDHC8gr|0
Given Up|Linkin Park|2007|||0
Good Life|Kanye West et T-Pain|2007||14blxrgE0VWAgv5aF2wWmx|0
Grace Kelly|Mika|2007|0CGVgAYJyjk|2SDx0PooHZI1SQKR0y44bs|0
Happy Ending|Mika|2007|vzoYgasvKdo||0
Hate That I Love You|Rihanna et Ne-Yo|2007||7iu0WYLdo4yksKf3seaxzI|0
Kids|MGMT|2007|fe4EK4HSPkI|1jJci4qxiYcOHhQR247rEU|1
Love Today|Mika|2007|AWiccrTB4LM||0
Low|Flo Rida et T-Pain|2007|U2waT9TxPU0|0CAfXk7DXMnon4gLudAp7J|1
Misery Business|Paramore|2007|aCyGvGEtOwc||1
Mr. Rock & Roll|Amy Macdonald|2007|||0
No One|Alicia Keys|2007|rywUS-ohqeE|6IwKcFdiRQZOWeYNhUiWIv|1
Paper Planes|M.I.A.|2007|ewRjZoRtu0Y|1ixbwbeBi5ufN4noUKmW5a|1
Ruby|Kaiser Chiefs|2007||2rjOaGr1mcTYePllS8crRf|0
Shake It|Metro Station|2007||5619Ojc6t9evEEs3B7Drhe|0
Stronger|Kanye West|2007|PsO6ZnUZI0g|0j2T0R9dR9qdJYsB7ciXhf|1
That's Not My Name|The Ting Tings|2007||1i1OuCNhNf7JwrlWlFZFu1|1
The Pretender|Foo Fighters|2007|SBjQ9tuuTJQ|7x8dCjCr0x6x2lXKujYD34|1
The Way I Are|Timbaland|2007|U5rLz5AZBIA|2bLqfJjuC5syrsgDsZfGmn|1
This Is the Life|Amy Macdonald|2007||2T3jgoAMbBXiMMD8pSc6QL|1
Time to Pretend|MGMT|2007|B9dSYgd5Elk|4iG2gAwKXsOcijVaVXzRPW|0
Umbrella|Rihanna|2007|CvBfHwUxHIk|49FYlytm3dAAraYgpoJZux|1
Valerie|Mark Ronson et Amy Winehouse|2007|||0
What I've Done|Linkin Park|2007|8sgycukafqQ|18lR4BzEs7e3qzc0KVkTpU|1
When You're Gone|Avril Lavigne|2007|0G3_kG5FFfQ||0
4 Minutes|Madonna et Justin Timberlake|2008|aAQZPBwz2CI|1oHClQEgDmmbcEx12Kc5nZ|1
A Milli|Lil Wayne|2008|1Vf4mMCpNY0|3uqinR4FCjLv28bkrTdNX5|1
American Boy|Estelle et Kanye West|2008|Ic5vxw3eijY|6etwirSInfuJrSOlogS6Sh|1
Ayo Technology|Milow|2008||72IZ5jT2vMnXMYTzc4DgdC|1
Circus|Britney Spears|2008|lVhJ_A8XUgc|7jk7gqyEonmVVYahZN5zhW|0
Closer|Ne-Yo|2008|z_aC5xPQ2f4||0
Day 'n' Nite|Kid Cudi|2008||5FEXPoPnzueFJQCPRIrC3c|0
Disturbia|Rihanna|2008||2VOomzT6VavJOGBeySqaMc|0
Give It 2 Me|Madonna|2008|||0
Gives You Hell|The All-American Rejects|2008|uxUATkpMQ8A|5gb9UJkh8TfrNMRYOJNbew|1
Halo|Beyoncé|2008|bnVUHWCynig|4JehYebiI9JE8sR8MisGVb|1
Heartless|Kanye West|2008|Co0tTeuUVhU|4EWCNWgDS8707fNSZ1oaA5|1
Hot n Cold|Katy Perry|2008||1FHE4s2VBeOUL8hmZOj0Cn|1
Human|The Killers|2008|RIZdjT1472Y|1sTsuZTdANkiFd7T34H3nb|1
I Kissed a Girl|Katy Perry|2008||005lwxGU1tms6HGELIcUv9|1
I'm Yours|Jason Mraz|2008|EkHTsc9PU2A|3S0OXQeoh0w6AY8WQVckRW|1
If I Were a Boy|Beyoncé|2008||26NX1wPt1TRCH536yocd6i|0
Infinity 2008|Guru Josh Project|2008||7vseIfb8ooQmXzisuinchZ|0
Just Dance|Lady Gaga|2008|2Abk1jAONjw|2x7MyWybabEz6Y6wvHuwGE|1
Live Your Life|T.I. et Rihanna|2008|||1
Lollipop|Lil Wayne|2008|2IH8tNQAzSs|4P7VFiaZb3xrXoqGwZXC3J|1
Love Lockdown|Kanye West|2008|||0
Love Story|Taylor Swift|2008||3CeCwYWvdfXbZLXFhBrbnf|0
Make You Feel My Love|Adele|2008|0put0_a--Ng|0mqTcM8kuu2IYPotMt7AzS|1
Mercy|Duffy|2008||1zusIxNqJu8i4g6P6hJ2Qa|1
Miss Independent|Ne-Yo|2008|k6M5C-oKw9k|1yJ5fyqBusR7Verj8JGsKV|1
No Stress|Laurent Wolf|2008|||0
Paparazzi|Lady Gaga|2008||02XnQdf7sipaKBBHixz3Zp|0
Poker Face|Lady Gaga|2008|bESGLojNYSo|5R8dQOPq8haW94K7mgERlO|1
Psychosocial|Slipknot|2008|5abamRO41fE||1
Right Now (Na Na Na)|Akon|2008|vIaH35-MLsk|2VqAEP1yY5T523K7bZtL8a|0
Run|Leona Lewis|2008|jqpAgMxhx30||0
Sex on Fire|Kings of Leon|2008|RF0HhrwIwp0|0ntQJM78wzOLVeCUAW7Y45|1
Single Ladies|Beyoncé|2008|4z-bOdAdias|5R9a4t5t5O0IsznsrKPVro|1
Skinny Love|Bon Iver|2008|Dz5s5C6sAt0||1
So What|P!nk|2008|FJfFZqTlWrQ|0JiY190vktuhSGN6aqJdrt|1
Sweet About Me|Gabriella Cilmi|2008|||1
Take a Bow|Rihanna|2008||3goSVuTt3fDYDP6kRnFwuL|0
Use Somebody|Kings of Leon|2008|gnhXHvRoUd0|5VGlqQANWDKJFl0MBG3sg2|1
Viva la Vida|Coldplay|2008|dvgZkm1xWPE|1mea3bSkSGXuIRvnydlB5b|1
Whatever You Like|T.I.|2008|nQJACVmankY|1IAzD1muglOxOcPbUHs70R|1
Womanizer|Britney Spears|2008|rMqayQ-U74s|4fixebDZAVToLbUCuEloa2|1
You Belong with Me|Taylor Swift|2008||4kgTdThcDHfuDS2kKxB7Lc|0
You Found Me|The Fray|2008|jFg_8u87zT0|4IoYz8XqqdowINzfRrFnhi|1
21 Guns|Green Day|2009|r00ikilDxW4|64yrDBpcdwEdNY9loyEGbX|1
Alejandro|Lady Gaga|2009|||0
Bad Romance|Lady Gaga|2009|qrO4YZeyl0I|6MjiVEJy1YVuJNFu72OH61|1
Beautiful|Eminem|2009|||0
Best I Ever Had|Drake|2009|||0
Boom Boom Pow|The Black Eyed Peas|2009||7xRNsqOQOgWbHV1nbXnfXN|0
Break Your Heart|Taio Cruz|2009|KFG6AoEScVE|4Oqg0RD3ywUXEtt7seShF0|1
Celebration|Madonna|2009|||0
Dog Days Are Over|Florence + The Machine|2009|iWOyfLBYtuU|1YLJVmuzeM2YSUkCCaTNUB|1
Down|Jay Sean|2009|oUbpGmR1-QM|7LP4Es66zdY7CyjepqmvAg|1
Empire State of Mind|Jay-Z et Alicia Keys|2009|vk6014HuxcE|2igwFfvr1OAGX9SKDCPBwO|1
Evacuate the Dancefloor|Cascada|2009|A68j28KQaik||1
Fireflies|Owl City|2009|psuRGfAaju4|3DamFFqW32WihKkTVlwTYQ|1
Forever|Drake, Kanye West, Lil Wayne et Eminem|2009||5UsLjwBaTHBX4ektWIr4XX|0
Fuck You|Lily Allen|2009|yFE6qQ3ySXE||0
Haven't Met You Yet|Michael Bublé|2009|1AJmKkU5POA|4fIWvT19w9PR0VVBuPYpWA|1
Heavy Cross|Gossip|2009||428Dl0NOBojmUS98R2pDHr|0
Hey, Soul Sister|Train|2009|kVpv8-5XWOI|4HlFJV71xXKIGcU3kRyttv|1
Home|Edward Sharpe & the Magnetic Zeros|2009|||0
Hotel Room Service|Pitbull|2009|2up_Eq6r6Ko||1
I Gotta Feeling|The Black Eyed Peas|2009|uSD4vsh1zDA|70cTMpcgWMcR18t9MRJFjB|1
I Know You Want Me (Calle Ocho)|Pitbull|2009||5RzFJd6W40SDTyZkX6xx45|1
Intro|The xx|2009||0bXpmJyHHYPk6QBFj25bYF|0
Little Lion Man|Mumford & Sons|2009|||0
Meet Me Halfway|The Black Eyed Peas|2009|I7HahVwYpwo|3F9ByoUqu31xU0I3G5xfVg|0
Memories|David Guetta et Kid Cudi|2009|NUVCQXMUVnI|0Xh6R6XLoTDRBYriQRgkHj|1
New Divide|Linkin Park|2009|||0
Not Fair|Lily Allen|2009|fUYaosyR4bE||0
Party in the U.S.A.|Miley Cyrus|2009|M11SvDtPBhA|5Q0Nhxo0l2bP3pNjpGJwV1|1
Rain|Mika|2009|||0
Replay|Iyaz|2009||5vlEg2fT4cFWAqU5QptIpQ|1
Right Round|Flo Rida et Kesha|2009|CcCw1ggftuQ|3GpbwCm3YxiWDvy29Uo3vP|1
Rude Boy|Rihanna|2009||4TrL9On7tYmKQ4qJeGE3Dw|0
Run This Town|Jay-Z, Rihanna et Kanye West|2009|5TTQhIeFhBk|7LR85XLWw2yXqKBSI5brbG|0
Sexy Bitch|David Guetta et Akon|2009|N9hazmsUxrM|6xlgLRzZNTaeYmiwpB8HMi|1
She Wolf|Shakira|2009|||0
Stereo Love|Edward Maya et Vika Jigulina|2009||5tJIotzBga9qM6HIZ3Firt|0
Telephone|Lady Gaga et Beyoncé|2009||4TCL0qqKyqsMZml0G3M9IM|0
The Climb|Miley Cyrus|2009||5x5JM1BSB6vollcIzDocqT|0
This Is War|Thirty Seconds to Mars|2009|Zcps2fJKuAI||0
TiK ToK|Kesha|2009|iP6XpLQM2Cs|0HPD5WQqrq7wPWR7P7Dw1i|1
Two Weeks|Grizzly Bear|2009|||0
Uprising|Muse|2009|w8KQmps-Sog|4VqPOruhp5EdPBeR92t6lQ|1
We Are Golden|Mika|2009|||0
Whatcha Say|Jason Derulo|2009|pBI3lc18k8Q|2zJZwWF7BTGIIvrAlgzJEx|1
When Love Takes Over|David Guetta et Kelly Rowland|2009||619bJQ9uDi8dnXzLebFI7y|1
You've Got the Love|Florence + The Machine|2009|PQZhN65vq9E|244AvzGQ4Ksa5637JQu5Gy|1
Airplanes|B.o.B et Hayley Williams|2010|kn6-c223DUU|6lV2MSQmRIkycDScNtrBXO|1
All of the Lights|Kanye West|2010|||0
Baby|Justin Bieber|2010|kffacxfA7G4|6epn3r7S14KUqlReYr77hA|1
Barbra Streisand|Duck Sauce|2010||0XvjOhwCnXXFOSlBbV9jPN|1
Black and Yellow|Wiz Khalifa|2010|UePtoxDhJSw|6NdkIejC39Pcwg9Buw5f2B|1
California Gurls|Katy Perry|2010|F57P9C4SAW4|3f7gYMirBEKuc57218BjOY|1
Club Can't Handle Me|Flo Rida et David Guetta|2010|SgM3r8xKfGE||1
Coming Home|Diddy – Dirty Money|2010|||0
Commander|Kelly Rowland|2010|dwfKZ-1jyiw||0
DJ Got Us Fallin' in Love|Usher et Pitbull|2010|C-dvTjK_07c|4356Typ82hUiFAynbLYbPn|1
Danza Kuduro|Don Omar et Lucenzo|2010|71sqkgaUncI|6DakQggSMo6805HDvK4ZPq|1
Dynamite|Taio Cruz|2010|VUjdiDeJ0xg|4lYKuF88iTBrppJoq03ujE|1
Firework|Katy Perry|2010|QGJuMBdaqIw|4r6eNCsrZnQWJzzvFh4nlg|1
Fuck You|CeeLo Green|2010|YNDVipmJfz8|4ycLiPVzE5KamivXrAzGFG|0
Grenade|Bruno Mars|2010|SR6iYWJxHqs|4lLtanYk6tkMvooU0tWzG8|1
Hang with Me|Robyn|2010||6rW8q1p2GCjGMRAlnxBeo7|0
Hello|Martin Solveig et Dragonette|2010|kK42LZqO0wA|54fyVsVauzPwruLvGnBe3i|0
Howlin' for You|The Black Keys|2010|TLSpj7q6_mM||0
Just the Way You Are|Bruno Mars|2010|LjhCEhWiKXk|7BqBn9nzAq8spo5e7cZ0dJ|1
Last Friday Night (T.G.I.F.)|Katy Perry|2010|KlyXNRrsk4A|3oHNJECGN3bBoGXejlw2b1|1
Like a G6|Far East Movement|2010|w4s6H4ku6ZY||1
Loca|Shakira|2010|||0
Love the Way You Lie|Eminem et Rihanna|2010|uelHwf8o7_U|6UaRii9AH6Zss9xNMEQ2M9|1
Mr. Saxobeat|Alexandra Stan|2010||6lc1Rq31ILjpydczoURQPb|1
Neutron Star Collision|Muse|2010|||0
No Love|Eminem et Lil Wayne|2010|||0
Not Afraid|Eminem|2010|j5-yKhDd64s|7Ie9W94M7OjPoZVV216Xus|1
Nothin' on You|B.o.B et Bruno Mars|2010|8PTDv_szmL0|59dLtGBS26x7kc0rHbaPrq|1
OMG|Usher|2010|1RnPB76mjxI||0
On Melancholy Hill|Gorillaz|2010|04mfKJWDSzI||1
Only Girl (In the World)|Rihanna|2010|pa14VNsdSYM|0AH6WMe3OlAlUb5miXt2FQ|1
Power|Kanye West|2010|||1
Pumped Up Kicks|Foster the People|2010|SDTZ7iX4vTQ|52z0MmFwjQZAmXgIYL2hHj|1
Raise Your Glass|P!nk|2010|XjVNlG5cZyQ|1gv4xPanImH17bKZ9rOveR|1
Rolling in the Deep|Adele|2010|rYEDA3JcQqw|7h8Ud480Fm4ReUVxgFF9ZX|1
Runaway|Kanye West|2010|||0
S&M|Rihanna|2010||0C4ejWmOTMv8vuYj85mf8m|0
Sun Is Up|Inna|2010|M3m6QMyiEJE||0
Super Bass|Nicki Minaj|2010|4JipHEz53sU|3hlksXnvbKogFdPbpO9vel|1
Teenage Dream|Katy Perry|2010||235LXPXfi0SmOaS9TaCh3c|0
The Lazy Song|Bruno Mars|2010||386RUes7n1uM1yfzgeUuwp|1
The One That Got Away|Katy Perry|2010|Ahha3Cqe_fk|4uQY80TKE1u4ZQZQKHzVEi|1
The Suburbs|Arcade Fire|2010|5Euj9f3gdyM||0
The Time (Dirty Bit)|The Black Eyed Peas|2010||0iQHjEwLtwyGA9kL1H6SeN|0
Waka Waka|Shakira|2010|pRpeEdMmmQ0|6bNB5gxFX6Q87DbQWb8OWZ|1
We No Speak Americano|Yolanda Be Cool|2010|||1
We R Who We R|Kesha|2010|mXvmSaE0JXA||1
What's My Name?|Rihanna et Drake|2010|||0
Audio, Video, Disco|Justice|2011|||0
Balada|Gusttavo Lima|2011|||0
Best Thing I Never Had|Beyoncé|2011||1pelUc7p61q4HfnoVQKdL0|0
Born This Way|Lady Gaga|2011||6r2BECwMgEoRb5yLfp0Hca|0
Call Me Maybe|Carly Rae Jepsen|2011|fWNaR-rxAic|3TGRqZ0a2l1LRblBkJoaDx|1
Civilization|Justice|2011|||0
Domino|Jessie J|2011|UJtB55MaoD0|7C2fAp0Sh323XNHCcqYXaz|1
Every Teardrop Is a Waterfall|Coldplay|2011||3ViG53I02hn2DmNybJXZ1h|0
Everybody Talks|Neon Trees|2011|||1
Feel So Close|Calvin Harris|2011|dGghkjpNCQ8|1gihuPhrLraKYrJMAEONyc|1
Give Me Everything|Pitbull et Ne-Yo|2011|EPo5wWmKEaI|4QNpBfC0zvjKqPJcyqBy9W|1
Gold on the Ceiling|The Black Keys|2011|6yCIDkFI7ew||0
Good Feeling|Flo Rida|2011|3OnnDqH6Wj8|2LEF1A8DOZ9wRYikWgVlZ8|1
Hangover|Taio Cruz et Flo Rida|2011|dLhFDYQHDQY||1
Headlines|Drake|2011|||0
Judas|Lady Gaga|2011|wagn8Wrmzuc||0
Lego House|Ed Sheeran|2011||53Pgsvu3qSYO2aXt5J2vcL|0
Levels|Avicii|2011|_ovdm2yX4MA|5UqCQaDshqbIk3pkhy4Pjg|1
Little Talks|Of Monsters and Men|2011|||0
Loca People|Sak Noel|2011|||0
Lonely Boy|The Black Keys|2011|a_426RiwST8||1
Love On Top|Beyoncé|2011|Ob7vObnFUJc|34h7O0d0ToOB60zYSFkGKH|1
Ma chérie|DJ Antoine|2011|||0
Marvins Room|Drake|2011|||0
Midnight City|M83|2011|dX3k_QDnzHE|6uaBPdNeTvL4yH9CVJOg6K|1
Mistletoe|Justin Bieber|2011|LUjn3RpkcKY|54K9GOVJqIaDZNXLnnxiKc|1
Moves Like Jagger|Maroon 5 et Christina Aguilera|2011||7pYfyrMNPn3wtoCyqcTVoI|1
Niggas in Paris|Jay-Z et Kanye West|2011|||0
On the Floor|Jennifer Lopez et Pitbull|2011|t4H_Zoh7G5A|3C0nOe05EIt1390bVABLyN|1
Paradise|Coldplay|2011|1G4isv_Fylg|6nek1Nin9q48AVZcWs9e9D|1
Party Rock Anthem|LMFAO|2011|KQ6zr6kCPj8|4650WGL6InVqP7YN5POqIz|1
Price Tag|Jessie J|2011|qMxX-QOV9tI|2fTsFCKRFQ5M0igJgabnLA|1
Run the World (Girls)|Beyoncé|2011|VBmMU_iwe6U|4BookP9oLuvJu4onG0bDFM|1
Safe and Sound|Capital Cities|2011||1fzJyTCKeZuTSLByCsLRHl|1
Sail|Awolnation|2011||0ZR9NFol0hcgLSVJoQmREl|0
Save the World|Swedish House Mafia|2011|BXpdmKELE1k|65hRZOQkVjmBdusz1N7aOv|0
Set Fire to the Rain|Adele|2011|d9bB8csLSug|3CKCZ9pfwAfoMZlMncA1Nc|1
Sexy and I Know It|LMFAO|2011|wyx6JDQCslE|70Vdd1gx5tn84jkAU31ASv|1
Shake It Out|Florence + The Machine|2011|WbN0nX61rIs||0
Somebody That I Used to Know|Gotye|2011|8UVNT4wvIGY|4wCmqSrbyCgxEXROQE6vtV|1
Someone Like You|Adele|2011|hLQl3WQQoQ0|1zwMYTA5nlNjZxYrvBB2pV|1
Stereo Hearts|Gym Class Heroes et Adam Levine|2011|T3E9Wjbq44E|0qOnSQQF0yzuPWsXrQ9paz|1
Take Care|Drake et Rihanna|2011||124NFj84ppZ5pAxTuVQYCQ|0
The A Team|Ed Sheeran|2011||1VdZ0vKfR5jneCmWIUAMxK|0
The Edge of Glory|Lady Gaga|2011||57F80059mWaWFvWG3tBTbO|1
Titanium|David Guetta et Sia|2011|JRfuAukYTKg|0TDLuuLlV54CkRRUOahJb4|1
Tonight Tonight|Hot Chelle Rae|2011||2i0AUcEnsDm3dsqLrFWUCq|0
Video Games|Lana Del Rey|2011|mhr4YecSV_Y|0fBSs3fRoh1yJcne77fdu9|1
Walk|Foo Fighters|2011|4PkcfQtibmU||0
We Found Love|Rihanna|2011|tg00YEETFzg|6qn9YLKt13AGvpq9jfO8py|1
Welcome to St. Tropez|DJ Antoine|2011|||0
What Makes You Beautiful|One Direction|2011|QJO3ROT-A4E|4cluDES4hQEUhmXj6TXkSo|1
Where Them Girls At|David Guetta|2011||7xV6oF0LMnrXKEs6JrWQXf|0
Wild Ones|Flo Rida et Sia|2011|bpOR_HuHRNs|1NpW5kyvO4XrNJ3rnfcNy3|1
Without You|David Guetta et Usher|2011||3UN6cIn3VIyg0z1LCuFSum|0
22|Taylor Swift|2012|||0
Another Love|Tom Odell|2012|MwpMEbgC7DA|3JvKfv6T31zO0ini8iNItO|1
As Long as You Love Me|Justin Bieber|2012||0pwYLVXVknPSGUQb39cePC|0
Bad Girls|M.I.A.|2012|2uYs0gJD-LE||0
Beauty and a Beat|Justin Bieber et Nicki Minaj|2012||190jyVPHYjAqEaOGmMzdyk|0
Bom bom|Sam and the Womp|2012|||0
Boyfriend|Justin Bieber|2012||2L7rZWg9RLxIwnysmxm4xk|0
Breezeblocks|alt-J|2012|rVeMiVU77wo||1
Burn It Down|Linkin Park|2012|dxytyRy-O1k|5ZOhKoqC0mqXmpBERIvxP3|0
Can't Hold Us|Macklemore & Ryan Lewis|2012|||0
Clarity|Zedd et Foxes|2012|IxxstCcJlsc||1
Demons|Imagine Dragons|2012|||1
Diamonds|Rihanna|2012|lWA2pjMjpBs|6O20JhBJPePEkBdrB5sqRx|1
Die Young|Kesha|2012|NOubzHCUt48|6mnjcTmK8TewHfyOp3fC9C|1
Don't You Worry Child|Swedish House Mafia|2012|1y6smkh6c-0|2V65y3PX4DkRhy1djlxd9p|1
Drive By|Train|2012|oxqnFJ3lp5k|0KAiuUOrLTIkzkpfpn9jb9|1
Elephant|Tame Impala|2012|LnKUD_OztRE||0
Euphoria|Loreen|2012||7tY2meg4csUMUjPXgFBRKk|1
Feels Like We Only Go Backwards|Tame Impala|2012|wycjnCCgUes|5WOQUgcXl79q0KnYwECQsm|1
Gangnam Style|Psy|2012|9bZkp7q19f0|1R2SZUOGJqqBiLuvwKOT2Y|1
Girl on Fire|Alicia Keys|2012|J91ti_MpdHA|4esOae7i4rqTbAu9o5Pxco|1
Hall of Fame|The Script et will.i.am|2012|mk48xRzuNvA|7wMq5n8mYSKlQIGECKUgTX|1
Ho Hey|The Lumineers|2012|zvCBSSwgtg4|1jdNcAD8Ir58RlsdGjJJdx|1
I Could Be the One|Avicii et Nicky Romero|2012|bek1y2uiQGA|2bNrvWD9d5Zn9tS8XvcaMk|0
I Knew You Were Trouble|Taylor Swift|2012||21K6jcmZPktm7MftqfLfLg|1
I Love It|Icona Pop|2012||27ilMN1oiW9849fReEYgOj|1
I Need Your Love|Calvin Harris et Ellie Goulding|2012||05SBRd4fXgn8FX7bf8BCAE|0
I Will Wait|Mumford & Sons|2012|||0
It's Time|Imagine Dragons|2012||7MXlTgQeo3IVlMpLnZuhxc|0
Just Give Me a Reason|P!nk et Nate Ruess|2012|OpQFFLBMEPI|1qHaLcG3LOeh6ZB8vii5ZZ|1
Latch|Disclosure et Sam Smith|2012|93ASUImTedo|51ODNNDZm21HU7wI7cccRr|1
Let Her Go|Passenger|2012|RBumgq5yVrA|2jyjhRf6DVbMPU5zxagN2h|1
Little Things|One Direction|2012|||1
Live While We're Young|One Direction|2012|||0
Locked Out of Heaven|Bruno Mars|2012|e-fA-gBCkj0|3w3y8KPTfNeOKPiqUTakBh|1
Madness|Muse|2012|Ek0SgwWmF9w|0c4IEciLCDdXEhhKxj4ThA|0
Mercy|Kanye West|2012|||0
On Top of the World|Imagine Dragons|2012||4eLSCSELtKxZwXnFbNLXT5|0
One Day / Reckoning Song|Asaf Avidan|2012|||0
One More Night|Maroon 5|2012|fwK7ggA3-bU|6cpk00i5TxCqSeqNi2HuIe|1
Part of Me|Katy Perry|2012||1nZzRJbFvCEct3uzu04ZoL|0
Payphone|Maroon 5|2012|KRaWnd3LJfs|1XGmzt0PVuFgQYYnV2It7A|1
R U Mine?|Arctic Monkeys|2012|VQH8ZTgna3Q|2AT8iROs4FQueDv2c8q2KE|1
Radioactive|Imagine Dragons|2012|ktvTqknDobU|4G8gkOterJn0Ywt6uhqbhp|1
Run Boy Run|Woodkid|2012|||0
Scream & Shout|will.i.am et Britney Spears|2012|kYtGl1dX5qI|2iJuuzV8P9Yz0VSurttIV5|1
She Wolf (Falling to Pieces)|David Guetta et Sia|2012|||0
Skyfall|Adele|2012|DeumyOzKqgI|6VObnIkLVruX4UVyxWhlqm|0
Some Nights|Fun.|2012|qQkBeOisNM0|6t6oULCRS6hnI7rm0h5gwl|1
Starships|Nicki Minaj|2012|SeIJmciN8mo|1oHNvJVbFkexQc0BpQp7Y4|1
Stay|Rihanna|2012|JF8BRvqGCNs|0GNI8K3VATWBABQFAzBAYe|1
Stubborn Love|The Lumineers|2012|UJWk_KNbDHo||0
Summertime Sadness|Lana Del Rey|2012|TdrL3QxjyVw||1
Sweater Weather|The Neighbourhood|2012|GCdwKhTtNNw|2QjOHCTQ1Jl3zawyYOpxh6|1
Sweet Nothing|Calvin Harris et Florence Welch|2012||24LS4lQShWyixJ0ZrJXfJ5|0
Swimming Pools (Drank)|Kendrick Lamar|2012|||0
Thrift Shop|Macklemore & Ryan Lewis|2012|||0
Treasure|Bruno Mars|2012|nPvuNsRccVw|55h7vJchibLdUkxdlX3fK7|1
Try|P!nk|2012|yTCDVfMz15M|29aowaXQxpbHVFKNkgVnau|1
We Are Never Ever Getting Back Together|Taylor Swift|2012||6kISMRfweKSvgHR0urMQFG|0
We Are Young|Fun.|2012|Sv6dMFF_yts|5rgy6ghBq1eRApCkeUdJXf|1
When I Was Your Man|Bruno Mars|2012|ekzHIouo8Q4|0nJW01T7XtvILxQgC5J7Wh|1
Whistle|Flo Rida|2012|cSnkWzZ7ZAA|3bC1ahPIYt1btJzSSEyyrF|1
Wide Awake|Katy Perry|2012||5JLv62qFIS1DR3zGEcApRt|0
Addicted to You|Avicii|2013|Qc9c12q3mrc||0
All of Me|John Legend|2013|450p7goxZqg|70jqeiiCw2s12XtJBGGwi4|1
Animals|Martin Garrix|2013||7Jwe4iWB1G6c7TE7fRedrm|0
Applause|Lady Gaga|2013|pco91kroVgQ||1
Atlas|Coldplay|2013|||0
Berzerk|Eminem|2013|||0
Best Song Ever|One Direction|2013|o_v9MY_FMcw|5T7ZFtCcOgkpjxcuaeZbw0|1
Black Skinhead|Kanye West|2013||722tgOgdIbNe3BEyLnejw4|0
Blurred Lines|Robin Thicke et Pharrell Williams|2013|yyDUC1LUXSU|0Rz1KXsP4bhGxs0ffySSSn|1
Bound 2|Kanye West|2013|BBAtAM7vtgc||1
Budapest|George Ezra|2013|VHrLPs3_1Fs|7GJClzimvMSghjcrKxuf1M|1
Burn|Ellie Goulding|2013|CGyEd0aKWZE|0xMd5bcWTbyXS7wPrBtZA6|1
Counting Stars|OneRepublic|2013|hT_nvWreIhg|2tpWsVSb9UEmDRxAl1zhX1|1
Dark Horse|Katy Perry|2013|0KSOMA3QBU0|4jbmgIyjGoXjY01XxatOx6|1
Do I Wanna Know?|Arctic Monkeys|2013|bpOSxM0rNPM|5FVd6KXrgO9B3JPmC8OPst|1
Drunk in Love|Beyoncé et Jay-Z|2013|p1JPKLa-Ofc||1
Get Lucky|Daft Punk|2013|5NV6Rdv1a3I|69kOkLUCkxIZYexIgSG8rq|1
Hail to the King|Avenged Sevenfold|2013|DelhLppPSxY||1
Happy|Pharrell Williams|2013|C7dPqrmDWxs|60nZcImufyMA1MKQY3dcCH|1
Hey Brother|Avicii|2013|6Cp6mKbRTQY|3zKST4nk4QJE77oLjUZ0Ng|1
Hold On, We're Going Home|Drake|2013||6jdOi5U5LBzQrc4c1VT983|0
I Wanna Be Yours|Arctic Monkeys|2013|||1
Instant Crush|Daft Punk et Julian Casablancas|2013|a5uQMwRMHcs|0f8GgsD1lDtRBAS5GEDKgg|1
Jubel|Klingande|2013||0D2VYiRlBv43asKUgieZaM|1
La La La|Naughty Boy et Sam Smith|2013||52gvlDnre9craz9dKGObp8|0
Let It Go|Idina Menzel|2013|YVVTZgwYwVo|0qcr5FMsEO85NAQjrlDRKo|1
Lose Yourself to Dance|Daft Punk|2013|NF-kLy44Hls|5CMjjywI0eZMixPeqNd75R|0
Love Me Again|John Newman|2013|CfihYWRWRTQ|5VSCgNlSmTV2Yq5lB40Eaw|1
Mirrors|Justin Timberlake|2013|uuZE_IRwLNI|3V2xoX4Ap0ZX9WN8ckSlD4|1
Pompeii|Bastille|2013|F90Cw4l-8NY|3gbBpTdY8lnQwqxNCcf795|1
Rap God|Eminem|2013|||1
Ribs|Lorde|2013|rTC4JshmUog||1
Riptide|Vance Joy|2013|uJ_1HMAGb4k|3JvrhDOgAt6p7K8mDyZwRd|1
Roar|Katy Perry|2013|CevxZvSJLk8|27tNWlhdAryQY04Gb2ZhUI|1
Royals|Lorde|2013|nlcIKh6sBtc|2dLLR6qlu5UJ5gk0dKz0h3|1
Rude|Magic!|2013||6RtPijgfPKROxEzTHNRiDp|1
Snap Out of It|Arctic Monkeys|2013|H8tLS_NOWLs||1
Still into You|Paramore|2013|OblL026SvD4||1
Stolen Dance|Milky Chance|2013|iX-QaNzd-0Y|6vECYJHxYmm3Ydt3fF01pE|1
Story of My Life|One Direction|2013|W-TE_Ys4iwM|4nVBt6MZDDP6tRVdQTgxJg|1
Take Me to Church|Hozier|2013|PVjiKRfKpPI|3dYD57lRAUcMHufyqn9GcI|1
Talk Dirty|Jason Derulo|2013|||0
Team|Lorde|2013|f2JuxM-snGc|3G6hD9B2ZHOsgf4WfNu7X1|1
Tennis Court|Lorde|2013|||0
The Monster|Eminem et Rihanna|2013||48RrDBpOSSl1aLVCalGl5C|0
Timber|Pitbull et Kesha|2013|hHUbLv4ThOo|3cHyrEgdyYRjgJKSOiOtcS|1
Too Many Friends|Placebo|2013|||0
Trumpets|Jason Derulo|2013||6jizk5lOUnfpaZXYMdfeC6|0
Turn Down for What|DJ Snake et Lil Jon|2013|HMUDVMiITOU|67awxiNHNyjMXhVgsHuIrs|1
Unconditionally|Katy Perry|2013|XjwZAa2EjKA|2RPNCUaDL2ixoY9wGpoJoQ|1
Wake Me Up|Avicii|2013|IcrbM1l_BoI|6g1NlCpW7fgqDnWbCCDrHl|1
Watch Out for This (Bumaye)|Major Lazer|2013|6hGza1pWZ_E|2vTdEBKuXAFi6T0IbRuDff|0
Waves|Mr. Probz|2013||1HFfMOxCAT4GAwaPfCdmUs|1
We Can't Stop|Miley Cyrus|2013|LrUvu1mlWco|2y4lAQpi5VTNLu2ldeTdUH|1
Why'd You Only Call Me When You're High?|Arctic Monkeys|2013|6366dxFf-Os|086myS9r57YsLbJpU0TgK9|1
Work Bitch|Britney Spears|2013||3KliPMvk1EvFZu9cvkj8p1|0
Wrecking Ball|Miley Cyrus|2013|My2FRPA3Gf8|2vwlzO0Qp8kfEtzTsCXfyE|1
You Make Me|Avicii|2013||0aSXBXVQVh2b34jF3DYXAT|0
Young and Beautiful|Lana Del Rey|2013|o_1aF54DO60|2nMeu6UenVvwUktBCpLMK9|1
A Sky Full of Stars|Coldplay|2014|VPRjCeoBqrI|0FDzzruyVECATHXKHFs9eJ|1
All About That Bass|Meghan Trainor|2014|7PCkvCPvDXk|0ifSeVGUr7py5GggttDhXw|1
Animals|Maroon 5|2014|qpgTC9MDx1o|16pwlVsypm4aDKMhXdOuXg|1
Bailando|Enrique Iglesias|2014|NUsoVlDFqZg|32lm3769IRfcnrQV11LO4E|1
Bang Bang|Jessie J, Ariana Grande et Nicki Minaj|2014|0HDdjwpPM3Y|466s1BacUmiRdR3ISvNjyx|1
Blame|Calvin Harris et John Newman|2014||07nH4ifBxUB4lZcsf44Brn|0
Blank Space|Taylor Swift|2014|e-ORhEE9VVg|1p80LdxRV74UKvL8gnD7ky|1
Boom Clap|Charli XCX|2014||63bniwRWWFGoasyhX2eQHJ|0
Break Free|Ariana Grande et Zedd|2014||12KUFSHFgT0XCoiSlvdQi4|0
Centuries|Fall Out Boy|2014|LBr7kECsjcQ|04aAxqtGp5pv12UXAg4pkq|1
Chandelier|Sia|2014|2vjPBrBU-TM|5a8AFKfx0vuiepeyiHgH7O|1
Don't|Ed Sheeran|2014||5W2opDlEE4V6azri6kC4aT|0
Earned It|The Weeknd|2014||2PIvq1pGrUjY007X5y1UpM|1
Fancy|Iggy Azalea et Charli XCX|2014|O-zpOMYRi0w|3W3KtDwAIg3mAruSpnfG3Q|1
Geronimo|Sheppard|2014|||0
Ghost|Ella Henderson|2014|tA8AfQaUnXM|4XPWKmy05Rcff6TLHNoNF8|0
Hold Back the River|James Bay|2014|mqiH0ZSkM9I|7tmtOEDxPN7CWaQWBsG1DY|1
I'm Not the Only One|Sam Smith|2014|nCkpzqqog4k|5WLtenwEwifJHYTUw514RH|1
Immortals|Fall Out Boy|2014|l9PxOanFjxQ||1
Left Hand Free|alt-J|2014|NRWUoDpo2fo||0
Lips Are Movin|Meghan Trainor|2014|qDc_5zpBj7s|6o2FU43WxyMQabdi5hoSoW|1
Love Me Harder|Ariana Grande et The Weeknd|2014||5J4ZkQpzMUFojo1CtAZYpn|0
Magic|Coldplay|2014||23khhseCLQqVMCIT1WMAns|0
Maps|Maroon 5|2014|NmugSMBh_iI|4gbVRS8gloEluzf0GzDOFc|1
Often|The Weeknd|2014|||0
Outside|Calvin Harris et Ellie Goulding|2014|J9NQFACZYEU|7tKYrbZkFdDCJQ3a2I2r2A|1
Photograph|Ed Sheeran|2014|nSDgHBxUbVQ|1HNkqx9Ahdgi1Ixy2xkKkL|1
Prayer in C|Lilly Wood and the Prick et Robin Schulz|2014|||0
Problem|Ariana Grande et Iggy Azalea|2014||6xCNYRfzZtoQRo1xruPmNq|0
Rather Be|Clean Bandit et Jess Glynne|2014|m-M1AtrxztU|0TVV2gFROJaB3kIZyCUvIY|1
Runaway (U & I)|Galantis|2014|5XR7naZ_zZA|7jTTclESZDl303D4p7tN6M|1
Shake It Off|Taylor Swift|2014|nfWlot6h_JM|0cqRj7pUJDkTCEsJkx8snD|1
Shut Up and Dance|Walk the Moon|2014|6JCLY0Rlx6Q|79m3gsQ2Ab1bhADmew8N2L|1
Sing|Ed Sheeran|2014||6K8qKeWo5MsFED7wCR6Kop|0
Stay with Me|Sam Smith|2014|pB-5XG-DbAA|5Nm9ERjJZ5oyfXZTECKmRt|1
Steal My Girl|One Direction|2014|UpsKGvPjAgw|2Bs4jQEGMycglOfWPBqrVG|1
Summer|Calvin Harris|2014|ebXbLfLACGM|6YUTL4dYpB9xZO5qExPf05|1
Superheroes|The Script|2014|WIm1GgfRz6M|37sINbJZcFdHFAsVNsPq1i|1
The Days|Avicii|2014||5Iy2Jj87Ha0C0IBlNE1I4y|0
The Nights|Avicii|2014|0AxgZBZbMkQ|0ct6r3EGTcMLPtrXHDvVjc|1
Thinking Out Loud|Ed Sheeran|2014|lp-EO5I60KA|1Slwb6dOYkBlWal1PGtnNg|1
Trap Queen|Fetty Wap|2014|i_kF4zLNKio|5iNRPN7oYQvdB9AmeSW6d3|1
Uptown Funk|Mark Ronson et Bruno Mars|2014|OPf0YbXqDm0|57n3qOwXcoRMyGFjeqC1Rh|1
West Coast|Lana Del Rey|2014|oKxuiw3iMBE||0
Wildest Dreams|Taylor Swift|2014||3fVnlF4pGqWI9flVENcT28|0
679|Fetty Wap|2015|Pzz4Z-O7710|5NQbUaeTEOGdD6hHcre0dZ|0
7 Years|Lukas Graham|2015|LHCob76kigA|5kqIPrATaCc2LqxVWzQGbk|1
Adventure of a Lifetime|Coldplay|2015||69uxyAqqPIsUyTO8txoP2M|0
Ain't Nobody (Loves Me Better)|Felix Jaehn et Jasmine Thompson|2015|5j1RCys4R0g|5afHIkEcVhCF1Z1CTqMUXB|1
All in You|Synapson et Anna Kova|2015|||0
Alright|Kendrick Lamar|2015|Z-48u_uWMHY|3iVcZ5G6tvkXZkZKlMpIUs|1
Bitch Better Have My Money|Rihanna|2015||0NTMtAO2BV4tnGvw9EgBVq|0
Black Magic|Little Mix|2015|MkElfR_NPBI|5y6pj7OeBFF0CVgZKhRbOG|1
Cake by the Ocean|DNCE|2015||2Aa1wE8ofs2tu59TOQrZKW|1
Can't Feel My Face|The Weeknd|2015||22VdIZQfgXJea34mQxlt81|1
Cheap Thrills|Sia|2015|nYh-n7EOtMA|27SdWb2rFzO6GWiYDBTD9j|1
Drag Me Down|One Direction|2015|Jwgf3wmiA04|70OTIpw8x8UXUsuCHW9i1i|1
El perdón|Nicky Jam et Enrique Iglesias|2015|hXI8RQYC36Q|7qCAVkHWZkF44OzOUKf8Cr|1
Eventually|Tame Impala|2015|GHe8kKO8uds||0
Faded|Alan Walker|2015|60ItHLz5WEA|698ItKASDavgwZ3WjaWjtz|1
Fast Car|Jonas Blue|2015|5yXQJBU8A28|2mCF8L0brIs88eH6Kf2h9p|1
FourFiveSeconds|Rihanna, Kanye West et Paul McCartney|2015||78TTtXnFQPzwqlbtbwqN0y|1
Ginza|J Balvin|2015|||0
Hello|Adele|2015|Ei8UnOPJX7w|62PaSfnXSMyLshYJrlTuL3|1
Here|Alessia Cara|2015|UKp2CrfmVfw|3JIGmSPUizgiWcZ0uO1inR|1
High by the Beach|Lana Del Rey|2015|||0
History|One Direction|2015||0HMjXBAZmSYOTTi33WpMso|0
Hold My Hand|Jess Glynne|2015|cLyUcAUMmMY|66tp0via6Y611lKmaLGHG1|1
Hotline Bling|Drake|2015||6nmz4imkDcmtwMjocAzFSx|1
How Deep Is Your Love|Calvin Harris et Disciples|2015|EgqUJOudrcM|22mek4IiqubGD9ctzxc69s|1
Hymn for the Weekend|Coldplay|2015|YykjpeuMNEk|3RiPr603aXAoi4GHyXx0uy|1
I Really Like You|Carly Rae Jepsen|2015|qV5lzRHrGeg|7tRfXqwVVTVJ9okC2AxkLe|1
Jumpman|Drake|2015|||0
King|Years & Years|2015|||0
King Kunta|Kendrick Lamar|2015||0N3W5peJUQtI4eyR6GJT5O|0
Lean On|Major Lazer et DJ Snake|2015|YqeW9_5kURI|4WjH9Bzt3kx7z8kl0awxh4|1
Let It Happen|Tame Impala|2015|pFptt7Cargc||0
Love Me Like You Do|Ellie Goulding|2015|bgjUzhdmmF0|3zHq9ouUJQFQRf3cm1rRLu|1
Love Yourself|Justin Bieber|2015||3hB5DgAiMAQ4DzYbsMq1IT|1
Lush Life|Zara Larsson|2015|tD4HCZe-tew|1rIKgCH4H52lrvDcz50hS8|1
Marvin Gaye|Charlie Puth et Meghan Trainor|2015||6ukMqDxnOPOgoHdak7Kyp3|0
My House|Flo Rida|2015|uo35R9zQsAI||1
Never Forget You|Zara Larsson|2015|GTyN-DB_v5M|2I5Z2JIIQX9d5XCOLDk8wx|1
Panda|Desiigner|2015||5YEOzOojehCqxGQCcQiyR4|0
Psycho|Muse|2015|UqLRqzTp6Rk||0
Reality|Lost Frequencies|2015|YaH0jYYwHxs||1
Renegades|X Ambassadors|2015|1u-niluB8HI|0fYVliAYKHuPmECRs1pbRf|1
Ride|Twenty One Pilots|2015|Pw-0pbY9JeU|2Z8WuEywRWYTKe1NybPQEW|1
S.O.B.|Nathaniel Rateliff & the Night Sweats|2015|||0
Same Old Love|Selena Gomez|2015||6ZANrVuAMp2rpjhfbOuJly|0
Secret Love Song|Little Mix|2015|qgy7vEje5-w||1
See You Again|Wiz Khalifa et Charlie Puth|2015|RgKAFK5djSk|2JzZzZUQj3Qff7wapcbKjc|1
Send My Love (To Your New Lover)|Adele|2015||3KZcrZ36LW9RnChK1iIkth|0
Sorry|Justin Bieber|2015|fRh_vgS2dFE|2i3PvBd5mNQXAlgIWwQrmt|1
Stole the Show|Kygo|2015|BgfcToAjfdc|6CBjDa1cPUcvr5mFeLtnCY|1
Stressed Out|Twenty One Pilots|2015|pXRviuL6vMY|3CRDbSIZ4r5MsZ0YwxuEkn|1
Sugar|Robin Schulz et Francesco Yates|2015|bvC_0foemLY|5tf1VVWniHgryyumXyJM7w|1
Sun Is Shining|Axwell /\\ Ingrosso|2015|||0
Tear in My Heart|Twenty One Pilots|2015|nky4me4NP70||1
The Hills|The Weeknd|2015|yzTuBuRdAyA|7fBv7CLKzipRk6EC6TWHOB|1
The Less I Know the Better|Tame Impala|2015|2SUwOgmvzK4|6K4t31amVTZDgR3sKmwUJJ|1
The Sound of Silence|Disturbed|2015|u9Dg-g7t2l4||1
Unsteady|X Ambassadors|2015|V0lw3qylVfY|7lGKEWMXVWWTt3X71Bv44I|1
Up & Up|Coldplay|2015|||0
Waiting for Love|Avicii|2015|cHHLHGNpCSA|5eCgNATwXgRc4mZx9NymGJ|1
Want to Want Me|Jason Derulo|2015|rClUOdS5Zyw|7oGZAicScQt96OAW4AruYy|1
What Do You Mean?|Justin Bieber|2015|DK_0jXPuIr0|4B0JvthVoAAuygILe3n4Bs|1
When We Were Young|Adele|2015||7ilS0BPWS8ek2P2GaxH3cP|1
Where Are Ü Now|Skrillex, Diplo et Justin Bieber|2015|nntGTK2Fhb0|0n8ob8S72lvznoVfiwz4qL|1
Worth It|Fifth Harmony|2015|YBHQbu5rbdQ|6dp6PurIR3cXkhFQ69CEo3|1
Writing's on the Wall|Sam Smith|2015|||0
24K Magic|Bruno Mars|2016|UqyT8IEBkvY|6b8Be6ljOzmkOmFslEb23P|1
Ain't My Fault|Zara Larsson|2016|eC-F_VZ2T1c||1
All We Know|The Chainsmokers|2016|||0
Bad and Boujee|Migos et Lil Uzi Vert|2016|S-sJp1FfG7Q||1
Be Mine|Ofenbach|2016|oNWOC_Pvo4w||0
Black Beatles|Rae Sremmurd|2016|b8m9zhNAgKs|6fujklziTHa8uoM5OQSfIo|1
Call on Me|Starley|2016|||0
Can't Stop the Feeling!|Justin Timberlake|2016|ru0K8uYEZWw|0j12Gr44QXICpHG970RbR7|1
Capsize|Frenship|2016||3GBlLqIYgB8zWaeWDNJzdh|0
Chantaje|Shakira et Maluma|2016|6Mgqbai3fKo|6mICuAdrwEjh6Y6lroV2Kg|1
Closer|The Chainsmokers et Halsey|2016|0zGcUoRlhmw|7BKLCZ1jbUBVqRi2FVlTVw|1
Cold Water|Major Lazer, Justin Bieber et MØ|2016|nBtDsQ4fhXY|6nCZ5qSevoKw4hQY0jzshb|0
Dangerous Woman|Ariana Grande|2016||2h1IPjP471JJRSShTHRUhi|1
Dark Necessities|Red Hot Chili Peppers|2016|Q0oIoR9mLwc|2oaK4JLVnmRGIO9ytBE1bt|1
Don't Let Me Down|The Chainsmokers et Daya|2016|Io0fBr1XBUA|1i1fxkWeaMmKEB4T7zqbzK|1
Duele el corazón|Enrique Iglesias|2016|xFutjZEBTXs|6YZdkObH88npeKrrkb8Ggf|1
Famous|Kanye West|2016|||0
Father Stretch My Hands Pt. 1|Kanye West|2016|wuO4_P_8p-Q||1
Formation|Beyoncé|2016|||1
Freedom|Beyoncé et Kendrick Lamar|2016|||0
HandClap|Fitz and the Tantrums|2016|||0
Heathens|Twenty One Pilots|2016|UprcpdwuwCg|6i0V12jOa3mr6uu4WYhUBr|1
Hold Up|Beyoncé|2016|||0
Human|Rag'n'Bone Man|2016|L3wKzyIN1yk|3erAiWBiKsbVG39cqCrsI0|1
Hurts So Good|Astrid S|2016||60lwJa695S26FsYbhCVFVa|0
I Feel It Coming|The Weeknd et Daft Punk|2016||3dhjNA0jGA8vHBQ1VdD6vV|1
In the Name of Love|Martin Garrix et Bebe Rexha|2016|RnBT9uUYb1w|23L5CiUhw2jV1OIMwthR3S|1
Into You|Ariana Grande|2016||2meEiZKWkiN28gITzFwQo5|1
Ivy|Frank Ocean|2016|||1
La bicicleta|Shakira et Carlos Vives|2016||43it4kot08akLzFIEMhXNN|0
Let Me Love You|DJ Snake et Justin Bieber|2016|euCqAq6BRa4|0lYBSQXN6rCTvUZvg9S0lU|1
Love on the Brain|Rihanna|2016|0RyInjfgNc4|5oO3drDxtziYU2H1X23ZIp|1
Me rehúso|Danny Ocean|2016|LbKcHy9cav0|6ifUES3keWjwXgae8pXI3o|1
Mercy|Shawn Mendes|2016|KkGVmN68ByU|0AS63m1wHv9n4VVRizK6Hc|1
My Way|Calvin Harris|2016|b4Bj7Zb-YD4|1vvNmPOiUuyCbgWmtc6yfm|1
Needed Me|Rihanna|2016|wfN4PVaOU5Q|3kfxarilcBr81mb2hmZLeh|1
Never Be Like You|Flume et Kai|2016|-KPnyf8vwXI|476j7IDRIDRvv1Xu71EVc8|0
Nikes|Frank Ocean|2016|||0
No Roots|Alice Merton|2016|||0
One Dance|Drake|2016|ki0Ocze98U8|1zi7xx7UVEFkmKfv06H8x0|1
Ophelia|The Lumineers|2016|pTOC_q0NLTk|5NORWMFC27ywGSZxi8uquP|1
Perfect Strangers|Jonas Blue|2016|Ey_hgKCCYU4|1CUVN2kn7mW5FjkqXTR2W1|1
Pillowtalk|Zayn|2016|C_3d6GntKbk|0PDUDa38GO8lMxLCRc4lL1|1
Pink + White|Frank Ocean|2016|SXHpcYneDeM|3xKsf9qdS1CyvXSMEid6g8|1
Redbone|Childish Gambino|2016|Kp7eSUU9oy8|0WtDGnWL2KrMCk0mI1Gpwz|1
Rockabye|Clean Bandit|2016|papuvlVeZg8|5knuzwU65gJK7IF5yJsuaW|1
Safari|J Balvin|2016|||0
Say You Won't Let Go|James Arthur|2016|0yW7w8F2TVA|1Pw5C4N6Fn5E4mGCxmbbVa|1
Shout Out to My Ex|Little Mix|2016|bFDzhKdrN9M|1pwo8l3Ko7idwaz4LVUEC4|1
Side to Side|Ariana Grande et Nicki Minaj|2016||1pKeFVVUOPjFsOABub0OaV|1
Sofia|Alvaro Soler|2016|||0
Sorry|Beyoncé|2016||0lnIJmgcUpEpe4AZACjayW|0
Starboy|The Weeknd|2016|34Na4j8AVgA|7lQqaqZu0vjxzpdATOIsDt|1
That's What I Like|Bruno Mars|2016|PMivT7MJ41M|0KKkJNfGyhkQ5aFogxQAPU|1
The Greatest|Sia|2016||3XIIOCu6B8PuGq5j61asEM|0
This Girl|Kungs et Cookin' on 3 Burners|2016||1A8j067qyiNwQnZT0bzUpZ|1
This Is What You Came For|Calvin Harris et Rihanna|2016|kOkQ4T5WO9E|0azC730Exh71aQlOt9Zj3y|1
Too Good|Drake et Rihanna|2016||11KJSRSgaDxqydKYiD2Jew|0
Touch|Little Mix|2016|||0
Treat You Better|Shawn Mendes|2016|lY2yjAdbvdQ|3QGsuHI8jO1Rx4JWLUh9jd|1
Ultralight Beam|Kanye West|2016|||0
Unstoppable|Sia|2016||1yvMUkIOTeUNtNWlWRgANS|1
Versace on the Floor|Bruno Mars|2016||0kN8xEmgMW9mh7UmDYHlJP|0
We Don't Talk Anymore|Charlie Puth et Selena Gomez|2016|3AtDnEC4zak|06KyNuuMOX1ROXRhj787tj|1
Weak|AJR|2016|txCCYBMKdB0||1
Work|Rihanna et Drake|2016||14WWzenpaEgQZlqPq2nk4v|1
...Ready for It?|Taylor Swift|2017|||0
1-800-273-8255|Logic|2017|Kb24RrHIbFk||1
2U|David Guetta et Justin Bieber|2017||3A7qX2QjDlPnazUsRk5y0M|0
Attention|Charlie Puth|2017|nfs8NYg7yQM|5cF0dROlMOK5uNZtivgu50|1
Bad Liar|Selena Gomez|2017|||0
Believer|Imagine Dragons|2017|7wtfhZwyrcc|0pqnGHJpmpxLKifKRmU6WP|1
Bodak Yellow|Cardi B|2017|||0
Body|Loud Luxury et Brando|2017|IetIg7y5k3A||1
Castle on the Hill|Ed Sheeran|2017||6PCUP3dWmTjcTtXY02oFdT|1
Chained to the Rhythm|Katy Perry|2017|||0
Crying in the Club|Camila Cabello|2017|||0
DNA.|Kendrick Lamar|2017|||1
Delicate|Taylor Swift|2017|||1
Despacito|Luis Fonsi|2017|kJQP7kiw5Fk|6habFhsOp2NvshLv26DqMb|1
Feel It Still|Portugal. The Man|2017||6QgjcU0zLnzq5OrUoSZ3OK|1
Feels|Calvin Harris, Pharrell Williams et Katy Perry|2017|ozv4q2ov3Mk|5bcTCxgc7xVfSaMV3RuVke|1
Felices los 4|Maluma|2017|t_jHrUE5IOk||1
Galway Girl|Ed Sheeran|2017||0afhq8XCExXpqazXczTSve|1
Green Light|Lorde|2017|dMK_npDG12Q||1
HUMBLE.|Kendrick Lamar|2017|tvTRZJ-4EyI|7KXjTSCq5nL1LoYtL7XAwS|1
Havana|Camila Cabello|2017|BQ0mxQXmLsk|0ofbQMrRDsUaVKq2mGLEAb|1
How Long|Charlie Puth|2017|CwfoyVa980U|6wmAHw1szh5RCKSRjiXhPe|1
I'm the One|DJ Khaled|2017|weeI1G46q0o||1
IDGAF|Dua Lipa|2017|Mgfe5tIwOj0|76cy1WJvNGJTj78UqeA5zr|1
Issues|Julia Michaels|2017|9Ke4480MicU|6AeQlMyRzvSl1nkFztZyKl|1
It Ain't Me|Kygo et Selena Gomez|2017|u3VTKvdAuIY|3eR23VReFzcdmS7TYCrhCe|1
Katchi|Ofenbach et Nick Waterhouse|2017|||0
Kiwi|Harry Styles|2017|||0
Liability|Lorde|2017|BtvJaNeELic||0
Location|Khalid|2017|by3yRdlQvzs|152lZdxL1OR0ZMW6KquMif|1
Lonely Together|Avicii et Rita Ora|2017|vQ3XgMKAgxc||1
Look What You Made Me Do|Taylor Swift|2017||1P17dC1amhFzptugyAO7Il|0
Love|Lana Del Rey|2017|||0
Lust for Life|Lana Del Rey et The Weeknd|2017|||0
Mama|Jonas Blue et William Singe|2017|qPTfXwPf_HM|47OVNnZJzIkrsEiZ4n187p|1
Mask Off|Future|2017|xvZqHgFz51I|0VgkVdmE4gld66l8iyGjgx|1
Mi gente|J Balvin et Willy William|2017||6jNHpJIBFTJwl3bxWrGF6K|1
Mystery of Love|Sufjan Stevens|2017|KQT32vW61eI||0
Never Be the Same|Camila Cabello|2017|Ph54wQG8ynk||1
New Rules|Dua Lipa|2017|k2qgadSvNyU|2ekn2ttSfGqwhhate0LSR0|1
No Promises|Cheat Codes et Demi Lovato|2017|jn40gqhxoSY|1louJpMmzEicAn7lzDalPW|1
Paris|The Chainsmokers|2017|RhU9MZ98jxo|72jbDTw1piOOj770jWNeaG|1
Perfect|Ed Sheeran|2017|2Vv-BfVoq4g|0tgVpDi06FyKpA1z0VMD4v|1
Perfect Places|Lorde|2017|J0DjcsK_-HY||0
Praying|Kesha|2017|v-Dur3uXXCQ||1
Shape of You|Ed Sheeran|2017|JGwWNGJdvx8|7qiZfU4dY1lWllzX7mPBI3|1
Sign of the Times|Harry Styles|2017|qN4ooNx77u0|5Ohxk2dO5COHF1krpoPigN|1
Silence|Marshmello et Khalid|2017|Tx1sqYc3qas|7vGuf3Y35N4wmASOKLUVVU|1
Slide|Calvin Harris, Frank Ocean et Migos|2017||6gpcs5eMhJwax4mIfKDYQk|0
Slow Hands|Niall Horan|2017|nBmNcLBaPUE|2cOUlop2ZakjOKe4WinesN|1
Something Just Like This|The Chainsmokers et Coldplay|2017|FM7MFYoylVs|6RUKPb4LETWmmr3iAEQktW|1
Sorry Not Sorry|Demi Lovato|2017|-MsvER1dpjM|7gvd8xj4QgPqbQSsn5pV7d|1
Stargazing|Kygo|2017|||0
Subeme la radio|Enrique Iglesias|2017|9sg-A-eS6Ig|7nKBxz47S9SD79N086fuhn|1
Swish Swish|Katy Perry et Nicki Minaj|2017|||0
Symphony|Clean Bandit et Zara Larsson|2017|aatr_2MstrI|1x5sYLZiu9r5E43kMlt9f8|1
There's Nothing Holdin' Me Back|Shawn Mendes|2017|dT2owtxkU8k|79cuOz3SPQTuFrp8WgftAu|1
Thunder|Imagine Dragons|2017|fKopy74weus|1zB4vmk8tFRmM9UULNzbLB|1
Too Good at Goodbyes|Sam Smith|2017|J_ub7Etch2U|1mXVgsBdtIVeCLJnSnmtdV|1
Unforgettable|French Montana et Swae Lee|2017|CTFtOOh47oo|3B54sVLJ402zGa6Xm4YGNe|1
What About Us|P!nk|2017|ClU3fctbGls|0Qh38w01QRXK6KHIv0e3hb|1
Whatever It Takes|Imagine Dragons|2017|gOsM-DYAEhY|6Qn5zhYkTa37e91HC1D7lb|1
Wild Thoughts|DJ Khaled, Rihanna et Bryson Tiller|2017|fyaI4-5849w||1
Without You|Avicii et Sandro Cavazza|2017|fTYhYsG9e20|6WbADFqMvR8N5u0BvtsWQE|1
Wolves|Selena Gomez et Marshmello|2017|cH4E_t3m3xM|0tBbt8CrmxbjRP0pueQkyU|1
XO Tour Llif3|Lil Uzi Vert|2017|WrsFXgQk5UI|7GX5flRQZVHRAGd6B4TmDO|1
Young Dumb & Broke|Khalid|2017|IPfJnp1guPc|5Z3GHaZ6ec9bsiI5BenrbY|1
idontwannabeyouanymore|Billie Eilish|2017|-tn2S3kJlyU|41zXlQxzTi6cGAjpOXyLYH|1
rockstar|Post Malone et 21 Savage|2017|UceaB4D0jpo|7wGoVu4Dady5GV0Sv4UIsx|1
Échame la culpa|Luis Fonsi et Demi Lovato|2017|TyHvyGVs42U||1
2002|Anne-Marie|2018|Il-an3K9pjg|2BgEsaKNfHUdlh97KmvFyo|1
All Girls Are the Same|Juice WRLD|2018|h3EJICKwITw||1
All the Stars|Kendrick Lamar et SZA|2018|JQbjS0_ZfJ0|3GCdLUSnKSMJhs4Tj6CV3s|1
Always Remember Us This Way|Lady Gaga|2018|5vheNbQlsyU|74iZuPGwyL33VlTr6jTnab|1
Apeshit|The Carters|2018|||0
Back to You|Selena Gomez|2018|lxr07yicp60|514rhnksEwHUh6LxXsQ4Y9|1
Bad Liar|Imagine Dragons|2018|I-QfPUz1es8|2RSHsoi04658QL5xgQVov3|1
Be Alright|Dean Lewis|2018|I0czvJ_jikg|3EPXxR3ImUwfayaurPi3cm|1
Better|Khalid|2018|x3bfa3DZ8JM||1
Better Now|Post Malone|2018|UYwF-jdcVjY|7dt6x5M1jzdTEt8oCbisTK|1
Bloom|Troye Sivan|2018|||0
Breathin|Ariana Grande|2018|||1
Call Out My Name|The Weeknd|2018|M4ZoCHID9GI|09mEdoA6zrmBPgTEN5qXmN|1
Calma|Pedro Capó|2018|8EFalFXALEA||1
Changes|XXXTentacion|2018|kDSkddd7Y_0||1
Ddu-Du Ddu-Du|Blackpink|2018|IHNzOHi8sJs|7b8YOVV5quZcSKEijDgyWB|1
Eastside|Benny Blanco, Halsey et Khalid|2018|56WBK4ZK_cw|0d2iYfpKoM0QCKvcLCkBao|1
Electricity|Silk City et Dua Lipa|2018|||1
Fake Love|BTS|2018||3aW0ds4A4tSQDIp75FqWTo|0
Friends|Marshmello et Anne-Marie|2018|jzD_yyEcp0M|08bNPGLD8AhKpnnERrAc6G|1
Girls Like You|Maroon 5 et Cardi B|2018||7fa9MBXhVfQ8P8Df9OEbD8|1
God Is a Woman|Ariana Grande|2018|kHLHSlExFis|5OCJzvD7sykQEKHH7qAC3C|1
God's Plan|Drake|2018|xpVfcZ0ZcFM|6DCZcSspjsKoFjzjrWoCdn|1
Grace|Lewis Capaldi|2018|m8rM7Tox1HE||0
Happier|Marshmello et Bastille|2018|m7Bc3pLyij0|2dpaYNEQHiRxtZbfNsse99|1
Hey Look Ma, I Made It|Panic! at the Disco|2018|BzbxacRr5Gk||0
High Hopes|Panic! at the Disco|2018|IPXIgEAGe4U|1rqqCSm0Qe4I9rUvWncaom|1
I Like It|Cardi B, Bad Bunny et J Balvin|2018|xTlNMmZKwpA|58q2HKrzhC3ozto2nDdN4z|1
Idol|BTS|2018||03iCbZaM4OkRR4We6wIzvx|0
In My Blood|Shawn Mendes|2018|36tggrpRoTI|2QZ7WLBE8h2y1Y5Fb8RYbH|1
In My Feelings|Drake|2018||2G7V7zsVDxg1yRsu7Ew9RJ|1
In My Mind|Dynoro et Gigi D'Agostino|2018||0E9ZjEAyAwOXZ7wJC0PD33|1
Jackie Chan|Tiësto et Post Malone|2018|OWz3rQQaf_Q|4kWO6O1BUXcZmaxitpVUwp|1
Killshot|Eminem|2018|||0
La cintura|Alvaro Soler|2018|||1
Let You Love Me|Rita Ora|2018|XCQK6LmhYqc||1
Losing It|Fisher|2018||6ho0GyrWZN3mhi9zVRW7xi|1
Lost in Japan|Shawn Mendes|2018|||1
Lucid Dreams|Juice WRLD|2018|mzB1VGEGcSU|0s3nnoMeVWz3989MkNQiRf|1
Lucky You|Eminem et Joyner Lucas|2018|||1
MIA|Bad Bunny et Drake|2018|||1
Moonlight|XXXTentacion|2018|GX8Hg6kWQYI||1
Mooo!|Doja Cat|2018|||0
My My My!|Troye Sivan|2018|k5TqNsr6YuQ||0
Natural|Imagine Dragons|2018|0I647GU3Jsc|2FY7b99s15jUprqC0M5NCT|1
Nice for What|Drake|2018|||1
No Tears Left to Cry|Ariana Grande|2018||2qT1uLXPVPzGgFOx4jtEuo|1
Nothing Breaks Like a Heart|Mark Ronson et Miley Cyrus|2018|A9hcJgtnm6Q|27rdGxbavYJeBphck5MZAF|1
Old Town Road|Lil Nas X|2018|r7qovpFAGrQ||1
One Kiss|Calvin Harris et Dua Lipa|2018|DkeiKbqa02g|7ef4DlsgrMEH11cDZd32M6|1
Paradise|George Ezra|2018|XOwihbur34E||0
Polaroid|Jonas Blue et Liam Payne|2018|77RmU8QcM4k||1
Pray for Me|The Weeknd et Kendrick Lamar|2018|||0
Promises|Calvin Harris et Sam Smith|2018||5N5k9nd479b1xpDZ4usjrg|1
Psycho|Post Malone|2018||3swc6WTsr7rl9DqQKQA55C|1
Rise|Jonas Blue|2018|btrzs54s1Rc|3u1S1OmAUhx5DRlLrXqyp3|1
SAD!|XXXTentacion|2018|iAeYPfrXwk4|3ee8Jmje8o58CHK66QrVC2|1
SICKO MODE|Travis Scott|2018|6ONRf7h3Mdk|2xLMifQCjDGFmkHkpNLD9h|1
Say Something|Justin Timberlake et Chris Stapleton|2018|8MPbR6Cbwi4||1
Shallow|Lady Gaga et Bradley Cooper|2018|bo_efYhYU2A|6QfS2wq5sSC1xAJCQsTSlj|1
Shotgun|George Ezra|2018|aAiVsqfbn5g|4ofwffwvvnbSkrMSCKQDaC|1
Solo|Clean Bandit et Demi Lovato|2018|8JnfIa84TnU|6kPJZM97LwdG9QIsT7khp6|1
Someone You Loved|Lewis Capaldi|2018|zABLecsR5UE|7qEHsqek33rTcFNT9PFqLf|1
Sunflower|Post Malone et Swae Lee|2018|||0
Sweet but Psycho|Ava Max|2018|WXBHCQYxwr0|25sgk305KZfyuqVBQIahim|1
Taki Taki|DJ Snake|2018|ixkoVwKQaJg|4w8niZpiMy6qz1mntFA5uM|1
Te boté|Nio García, Casper Mágico et Darell|2018|||1
The Middle|Zedd, Maren Morris et Grey|2018|M3mJkSqZbX4|09IStsImFySgyp0pIQdqAc|1
These Days|Rudimental, Jess Glynne et Macklemore|2018|pjTj-_55WZ8|5CLGzJsGqhCEECcpnFQA8x|1
This Is America|Childish Gambino|2018|VYOjWnS4cMY|0b9oOr2ZgvyQu88wzixux9|1
Trampoline|SHAED|2018|||1
Venice Bitch|Lana Del Rey|2018|||0
Without Me|Halsey|2018|ZAfAud_M_mg|5p7ujcrUXASCNwRaWNHR1C|1
Wow.|Post Malone|2018|393C3pr2ioY|7xQAfvXzm3AkraOtGPWIZg|1
X (Equis)|Nicky Jam et J Balvin|2018|_I_D_8Z4sJE||1
Youngblood|5 Seconds of Summer|2018|-RJSbO8UZVY|2iUXsYOEPhVqEBwsqP70rE|1
Zero|Imagine Dragons|2018|||0
lovely|Billie Eilish et Khalid|2018|V1Pl8CzNzCw|0u2P5u6lvoDfwTYjAADbn4|1
thank u, next|Ariana Grande|2018|gl1aHhXnN1k|3e9HZxeyfWwjeyPAMmWSSQ|1
when the party's over|Billie Eilish|2018|pbMwTqkKSps|43zdsphuZLzwA9k4DJhU0I|1
you should see me in a crown|Billie Eilish|2018||3XF5xLJHOQQRbWya6hBp7d|1
7 rings|Ariana Grande|2019|QYh6mYIJG2Y|6ocbgoVGwYJhOv1GgI9NsF|1
Adore You|Harry Styles|2019|VF-r5TtlT9w|3jjujdWJ72nww5eGnfs2E7|1
Alone, Pt. II|Alan Walker et Ava Max|2019|HhjHYkPQ8F0||1
Arcade|Duncan Laurence|2019||1J14CdDAvBTE1AJYUOwl6C|0
Bad Guy|Billie Eilish|2019|DyDfgMOUjCI|3yNZ5r3LKfdmjoS3gkhUCT|1
Beautiful People|Ed Sheeran et Khalid|2019||4evmHXcjt3bTUHD1cvny97|1
Before You Go|Lewis Capaldi|2019|Jtauh8GcxBY|2gMXnyrvIjhVBUZwvLZDMP|1
Blinding Lights|The Weeknd|2019|4NRXx6U8ABQ|0VjIjW4GlUZAMYd2vXMi3b|1
Boy with Luv|BTS et Halsey|2019|XsX3ATc3FbA|4a9tbd947vo9K8Vti9JwcI|1
Boyfriend|Ariana Grande|2019|9SRxBTtspYM||1
Breaking Me|Topic et A7S|2019|jIoEaTN7GGo||1
Callaita|Bad Bunny|2019|||1
Circles|Post Malone|2019|wXhTHyIgQ_U|21jGcNKet2qwijlDFuPiPb|1
Con Altura|Rosalía et J Balvin|2019|p7bfOZek9t4|2qG5sZ7Si6sdK74qLxedYM|1
Con calma|Daddy Yankee et Snow|2019|DiItGE3eAyQ|5w9c2J52mkdntKOmRLeM2m|1
Cruel Summer|Taylor Swift|2019||1BxfuPKGuaTgP7aM0Bbdwr|0
Dance Monkey|Tones and I|2019|q0hyYWKXF0Q|5ZULALImTm80tzUbYQYM9d|1
Deutschland|Rammstein|2019|NeQM1c-XCDc||0
Don't Call Me Up|Mabel|2019|9TQKyDD9Yig|5WHTFyqSii0lmT9R21abT8|1
Don't Start Now|Dua Lipa|2019|oygrmJFKYZY|6WrI0LAC5M1Rw2MnX2ZvEg|1
Earfquake|Tyler, the Creator|2019|HmAsUQEFYGI||1
Falling|Harry Styles|2019|olGSAVOkkTI||1
Giant|Calvin Harris et Rag'n'Bone Man|2019|||1
Heartless|The Weeknd|2019|||1
Heaven|Avicii|2019|||1
Higher Love|Kygo et Whitney Houston|2019|JR49dyo-y0E|6oJ6le65B3SEqPwMRNXWjY|1
Highest in the Room|Travis Scott|2019|tfSS1e3kYeo|3eekarcy7kvN4yt5ZFzltW|1
I Don't Care|Ed Sheeran et Justin Bieber|2019||3HVWdVOQ0ZA45FuZGSfvns|1
Jerusalema|Master KG|2019|||0
Juice|Lizzo|2019|XaCrQL_8eMY||1
Kill This Love|Blackpink|2019|2S24-y0Ij3Y|0M98PvIvx7vZ8LDpzMw1hB|1
Lalala|Y2K et bbno$|2019|||1
Lights Up|Harry Styles|2019|||1
Loco contigo|DJ Snake, J Balvin et Tyga|2019|zNl00mOSnJI||1
Look at Her Now|Selena Gomez|2019|||1
Lose Control|Meduza, Becky Hill et Goodboys|2019|-3P2USPFDcE||1
Lose You to Love Me|Selena Gomez|2019|zlJDTxahav0||1
Love Nwantiti|CKay|2019||2Xr1dTzJee307rmrkt8c0g|1
Lover|Taylor Swift|2019|-BjZmE2gtdo|1dGr1c8CrMLDpV6mPbImSI|1
ME!|Taylor Swift et Brendon Urie|2019||2Rk4JlNc2TPmZe2af99d45|1
Mad Love|Mabel|2019|hY1tULEr4-4||1
Memories|Maroon 5|2019|SlPhMPnQ58k|2b8fOow8UzyDFAE27YhOZM|1
Mother's Daughter|Miley Cyrus|2019|||1
Never Really Over|Katy Perry|2019||5PYQUBXc7NYeI1obMKSJK0|1
Norman Fucking Rockwell|Lana Del Rey|2019|||0
Orphans|Coldplay|2019|||1
Panini|Lil Nas X|2019|bXcSLI58-h8||1
Piece of Your Heart|Meduza|2019|KE2SSftvFU4|1DFD5Fotzgn6yYXkYsKiGs|1
Post Malone|Sam Feldt et Rani|2019|TewoJFN61mI|0qc4QlcCxVTGyShurEv1UU|1
Ransom|Lil Tecca|2019|1XzY2ij_vL4|1lOe9qE0vR9zwWQAOk6CoO|1
Ride It|Regard|2019||2tnVG71enUj33Ic2nFN6kZ|1
Ritmo (Bad Boys for Life)|The Black Eyed Peas et J Balvin|2019|EzKkl64rRbM||1
Roxanne|Arizona Zervas|2019|16YnOUnbE6s||1
SOS|Avicii et Aloe Blacc|2019|u8tdT5pAE34|0n2nEtLP3OzDdi12ziIekx|1
Say So|Doja Cat|2019||3Dv1eDb0MEgF93GpLXlucZ|1
Señorita|Shawn Mendes et Camila Cabello|2019|Pkh8UtuejGw|6v3KW9xbzN5yKLt9YKDYA2|1
Slide Away|Miley Cyrus|2019||6QQtHdz4PNJWQX4nrAQGC9|1
South of the Border|Ed Sheeran|2019|||1
Sucker|Jonas Brothers|2019|CnAmeh0-E-U|22vgEDb5hykfaTwLuskFGD|1
Supalonely|Benee|2019||4nK5YrxbMGZstTLbvj6Gxw|1
The Box|Roddy Ricch|2019|UNZqm3dxd2w|0nbXyq5TXYPCO7pr3N8S4I|1
Turn Me On|Riton et Oliver Heldens|2019|Ifq4NQWwVpg||1
Tusa|Karol G et Nicki Minaj|2019|tbneQDc2H3I|0dKg2vGC1hFqcK5LGTaKzX|1
Watermelon Sugar|Harry Styles|2019|E07s5ZYygMg|6UelLqGlWMcVH1E5c4H7lY|1
You Need to Calm Down|Taylor Swift|2019||6RRNNciQGZEXnqk8SQ9yv5|1
break up with your girlfriend, i'm bored|Ariana Grande|2019|||1
bury a friend|Billie Eilish|2019||4SSnFejRGlZikf02HLewEF|1
everything i wanted|Billie Eilish|2019|EgBJmlPo8Xw|3ZCTVFBt2Brf31RLEnCkWJ|1
wish you were gay|Billie Eilish|2019||3Fj47GNK2kUF0uaEDgXLaD|1
34+35|Ariana Grande|2020|B6_iQvaIjXw|6Im9k8u9iIzKMrmV7BWtlF|1
Break My Heart|Dua Lipa|2020|Nj2U6rhnucI||1
Control|Zoe Wees|2020||50Td3qilgs8BLtv8mHyT1t|1
Death Bed (Coffee for Your Head)|Powfu et beabadoobee|2020||7eJMfftS33KTjuF7lTsMCx|1
Dynamite|BTS|2020|gdZLi9oWNZg|5QDLhrAOJJdNAmCTJ8xMyW|1
Dákiti|Bad Bunny et Jhay Cortez|2020||47EiUVwUp4C9fGccaPuUCS|0
For the Night|Pop Smoke|2020|Q9pjm4cNsfc|0PvFJmanyNQMseIFrU708S|1
Godzilla|Eminem et Juice WRLD|2020|r_0JjYUe5jo||1
Hallucinate|Dua Lipa|2020|||1
Hawái|Maluma|2020|pK060iUFWXg|4uoR6qeWeuL4Qeu2qJzkuG|1
Head & Heart|Joel Corry et MNEK|2020|CRuOOxF-ENQ|6cx06DFPPHchuUAcTxznu9|1
Heat Waves|Glass Animals|2020|mRD0-GxqHVo|6CDzDgIUqeDY5g8ujExx2f|1
Heather|Conan Gray|2020|24u3NoPvgMw|4xqrdfXkTW4T0RauPLv3WA|1
How You Like That|Blackpink|2020|ioNng23DkIM|4SFknyjLcyTLJFPKD2m96o|1
Hypnotized|Purple Disco Machine et Sophie and the Giants|2020|UbYQErtM9Zk|7HxWZggiHyGWT9ZSmWzcxu|0
In Your Eyes|Robin Schulz et Alida|2020|||1
In Your Eyes|The Weeknd|2020||3XnkZylcAZ86QAiGVnRVy8|1
Intentions|Justin Bieber et Quavo|2020||364dI1bYnvamSnBJ8JcNzN|1
Kings & Queens|Ava Max|2020|jH1RNk8954Q|7a53HqqArd4b9NF4XAmlbI|1
Levitating|Dua Lipa|2020|TUVcZfQe-Kw|5nujrmhLynf4yMoMtj8AQF|1
Life Is Good|Future et Drake|2020|||1
Midnight Sky|Miley Cyrus|2020|aS1no1myeTM||1
Mood|24kGoldn et iann dior|2020|GrAchTdepsU|4jPy3l0RUwlUI9T5XHBW2m|1
No Time to Die|Billie Eilish|2020||73SpzrcaHk0RQPFP73vqVR|1
Paradise|Meduza et Dermot Kennedy|2020|e7HBypw4lhY||1
Physical|Dua Lipa|2020|||1
Prisoner|Miley Cyrus et Dua Lipa|2020|0ir1qkPXPVM||1
ROCKSTAR|DaBaby et Roddy Ricch|2020|mxFstYSbBmc||1
Rain on Me|Lady Gaga et Ariana Grande|2020|||1
Relación|Sech|2020|||1
Safaera|Bad Bunny|2020|||1
Savage|Megan Thee Stallion|2020|EOxj2ROIxok|55CHeLEfn5iJ0IIkgaa4si|1
Savage Love|Jawsh 685 et Jason Derulo|2020|||0
Save Your Tears|The Weeknd|2020|XXYlFuWEuKI|5QO79kh1waicV47BqGRL3g|1
Shot in the Dark|AC/DC|2020|||0
Stupid Love|Lady Gaga|2020|||1
Take You Dancing|Jason Derulo|2020|s0-f5RncxcA||1
Tattoo|Rauw Alejandro|2020|||1
Telepatía|Kali Uchis|2020|bn_p95HbHoQ|6tDDoYIxWvMLTdKpjFkc1B|1
The Business|Tiësto|2020|nCg3ufihKyU|57uNXnf4ciHYP4HktbIbzC|1
Toosie Slide|Drake|2020||127QTOFJsJQp5LbJbu3A1y|1
WAP|Cardi B et Megan Thee Stallion|2020|hsm4poTWjMs|4Oun2ylbjFKMPTiaSbbCih|1
What You Know Bout Love|Pop Smoke|2020|uuodbSVO3z0|1tkg4EHVoqnhR6iFEXb60y|1
Yo perreo sola|Bad Bunny|2020||0SqqAgdovOE24BzxIClpjw|1
You Broke Me First|Tate McRae|2020|AG-erEMhumc|45bE4HXI0AwGZXfZtMp8JR|1
Yummy|Justin Bieber|2020|||1
cardigan|Taylor Swift|2020|K-a8s8OLBSE|4R2kfaDFhslZEMJqAFNpdd|1
positions|Ariana Grande|2020|tcYodQoapMg|35mvY5S1H3J2QZyna3TFe0|1
willow|Taylor Swift|2020|||0
Bad Habits|Ed Sheeran|2021|orJSJGHjBLI|3rmo8F54jFF8OgYsqTxm5d|1
Best Friend|Saweetie et Doja Cat|2021|_xJUCsyMQes|20BOju91NaEFK5Py4VJ2pp|1
Butter|BTS|2021|WMweEpGlu_U|3VqeTFIvhxu3DIe4eZVzGq|1
Calling My Phone|Lil Tjay et 6lack|2021|zzd4ydafGR0||1
Cold Heart|Elton John et Dua Lipa|2021|||1
Don't Go Yet|Camila Cabello|2021|0Kx3sobEBFE|1058fW9H3fZA6QjYCdOBad|1
Easy on Me|Adele|2021|U3ASj1L6_sY|46IZ0fSY2mpAiktS3KOqds|1
Enemy|Imagine Dragons et J.I.D|2021|D9G1VOjN_84|1HhNoOuqm1a5MXYEgAFl8o|1
Friday|Riton et Nightcrawlers|2021|U6n2NcJ7rLc|4cG7HUWYHBV6R6tHn1gxrl|1
Ghost|Justin Bieber|2021|Fp8msa5uYsc|6I3mqTwhRpn34SLVafSH7G|1
Good 4 U|Olivia Rodrigo|2021|gNi_6U5Pm_o|4ZtFanR9U6ndgddUvNcjcG|1
Higher Power|Coldplay|2021|||0
I Wanna Be Your Slave|Måneskin|2021|yOb9Xaug35M|4pt5fDVTg5GhEvEtlz9dKk|1
Industry Baby|Lil Nas X et Jack Harlow|2021|UTHLKHL_whs|5Z9KJZvQzH6PFmb8SNkxuk|1
Kiss Me More|Doja Cat et SZA|2021|0EVVKs6DQLo|3DarAbFujv6eYNliUTyqtz|1
La fama|Rosalía et The Weeknd|2021|e-CEd6xrRQc|6Y46tOTRhkBamosyuWa6YX|0
Leave the Door Open|Silk Sonic|2021|adLGHcj_fmA|02VBYrHfVwfEWXk5DXyf0T|1
Money|Lisa|2021||7hU3IHwjX150XLoTVmjD0q|0
Montero (Call Me by Your Name)|Lil Nas X|2021|6swmTBVI83k|1SC5rEoYDGUK4NfG82494W|1
Moth to a Flame|Swedish House Mafia et The Weeknd|2021|u9n7Cw-4_HQ|7kfOEMJBJwdCYqyJeEnNhr|1
My Universe|Coldplay et BTS|2021|3YqPKLZF_WU|3FeVmId7tL5YN8B7R3imoM|1
Need to Know|Doja Cat|2021|dI3xkL7qUAc|3Vi5XqYrmQgOYBajMWSvCi|1
Never Going Home|Kungs|2021||0xfMlIW8lS40qvpsUw1l0X|1
Oh My God|Adele|2021|niG3YMU6jFk|3Kkjo3cT83cw09VJyrLNwX|1
Peaches|Justin Bieber|2021|tQ0yjYUFKAE|4iJyoBOLtHqaGxP12qzhQI|1
Pepas|Farruko|2021|y8trd3gjJt0|5fwSHlTEWpluwOM0Sxnh5k|1
Permission to Dance|BTS|2021|CuklIb9d3fI||1
Rapstar|Polo G|2021|w2IhccXakkE||1
Shivers|Ed Sheeran|2021|Il0S8BoucSA|50nfwKoDiSYg8zOCREWAm5|1
Smokin Out the Window|Silk Sonic|2021|GG7fLOmlhYg|3xVZYkcuWalGudeKl861wb|0
Stay|The Kid LAROI et Justin Bieber|2021|kTJczUoc26U|5PjdY0CKGZdEuoNab3yDmX|1
Take My Breath|The Weeknd|2021||6M3PsepEj5gyJoIi7Xvr7u|0
Thats What I Want|Lil Nas X|2021|QDYDRA5JPLE|0e8nrvls4Qqv5Rfa2UhqmO|1
Todo de ti|Rauw Alejandro|2021|CFPLIaMpGrY|4fSIb4hdOQ151TILNsSEaF|1
Up|Cardi B|2021|rCiBgLOcuKU|1XXimziG1uhM0eDNCZCrUl|1
Wasted Love|Ofenbach|2021|XzLGcLw3cHc|2pPO9YecZimmuVQfIzfV6U|0
We Are the People|Martin Garrix, Bono et The Edge|2021|||0
Where Are You Now|Lost Frequencies et Calum Scott|2021|PoP2Sa7wYNQ|3uUuGVFu1V7jTQL60S1r8z|1
Woman|Doja Cat|2021|yxW5yuzVi8w|6Uj1ctrBOjOas8xZXGqKk4|1
Yonaguni|Bad Bunny|2021|doLMt10ytHY||1
Your Love (9PM)|ATB, Topic et A7S|2021|9hbu9toStfc|5YaskwnGDZFDRipaqzbwQx|1
Zitti e buoni|Måneskin|2021|QN1odfjtMoo|776AftMmFFAWUIEAb3lHhw|0
abcdefu|Gayle|2021||4fouWK6XVHhzl78KzQ1UjL|1
deja vu|Olivia Rodrigo|2021|cii6ruuycQA|6HU7h9RYOaPRFeh0R3UeAr|1
drivers license|Olivia Rodrigo|2021|ZmDBbnmKpqQ|5wANPM4fQCJwkGd4rN57mH|1
happier than ever|Billie Eilish|2021|5GJWxDKyk3A|4RVwu0g32PAqgUiJoXsdF8|1
traitor|Olivia Rodrigo|2021|CRrf3h9vhp8||1
2 Be Loved|Lizzo|2022|krdQLzzAeZU|13Irp51zj01BZu2XtDrnAg|0
About Damn Time|Lizzo|2022|IXXxciRUMzE|1PckUlxKqWQs3RlWXVBLw3|1
Anti-Hero|Taylor Swift|2022|gGwN25z7FrE|0V3wPSX9ygBnCm8psDIegu|1
Antifragile|Le Sserafim|2022|pyf8cbqyfPs|4fsQ0K37TOXa3hEQfjEic1|0
As It Was|Harry Styles|2022|H5v3kku4y6Q|4LRPiXqCikLlN15c3yImP7|1
B.O.T.A. (Baddest of Them All)|Eliza Rose et Interplanetary Criminal|2022||39JofJHEtg8I4fSyo7Imft|0
BREAK MY SOUL|Beyoncé|2022|XtG8qNyS1pc|5pyoxDZ1PX0KxBxiRVxA4U|0
Bad Habit|Steve Lacy|2022|VF-FGf_ZZiI|5CM4UuQ9Gnd6K2YyKGPMoK|1
Bam Bam|Camila Cabello et Ed Sheeran|2022|-8VfKZCOo_I|0QBzMgT7NIeoCYy3sJCof1|1
Black Summer|Red Hot Chili Peppers|2022|||0
Bones|Imagine Dragons|2022|TO-_3tck2tg|0HqZX76SFLDz2aW8aiqi7G|1
CUFF IT|Beyoncé|2022|SjqmSPZhF3s|1xzi1Jcr7mEi9K2RfzLOqS|0
Calm Down|Rema|2022|WcIcVapfqXw|0WtM2NBVQNNJLh6scP13H8|1
Creepin'|Metro Boomin, The Weeknd et 21 Savage|2022|61ymOWwOwuk|2dHHgzDwk4BJdRwy9uXhTO|0
Despechá|Rosalía|2022|5g2hT4GmAGU|53tfEupEzQRtVFOeZvk7xq|1
Die Hard|Kendrick Lamar|2022||6gI9b2VsoWhjhIuIeToDVs|0
Ditto|NewJeans|2022|pSUydWEqKwE|3r8RuvgbX9s7ammBn07D3W|0
Doja|Central Cee|2022|_VuJA-VQRcY|3LtpKP5abr2qqjunvjlX5i|0
Efecto|Bad Bunny|2022|Nk8C9FdCdJQ||1
Escapism.|Raye|2022|Dll6VJ2C7wo|5mHdCZtVyb4DcJw8799hZp|0
Evergreen|Omar Apollo|2022|ixTkLjTBQyk|2TktkzfozZifbQhXjT6I33|0
Ferrari|James Hype|2022||4zN21mbAuaD0WqtmaTZZeP|0
First Class|Jack Harlow|2022|yQBImEeXNZ4|0wHFktze2PHC5jDt3B17DC|1
Forget Me|Lewis Capaldi|2022|nBZlrbrBO1I|5uSFGgIfHMT3osrAd9n9ym|0
Glimpse of Us|Joji|2022|NgsWGfUlwJI|6xGruZOHLs39ZbVccQTuPZ|1
Hype Boy|NewJeans|2022|9wUKhEgnllc|0a4MMyCrzT0En247IhqZbD|0
I Ain't Worried|OneRepublic|2022|mNEUkkoUoIA|4h9wh7iOZ0GGn8QVp4RAOB|1
I'm Good (Blue)|David Guetta et Bebe Rexha|2022|90RLzVUuXe4|4uUG5RXrOk84mYEfFvj3cK|1
Jimmy Cooks|Drake et 21 Savage|2022|4nyld2SqleU||1
Karma|Taylor Swift|2022||7KokYm8cMIXCsGVmUvKtqf|0
Kill Bill|SZA|2022|MSRcC626prw|1Qrg8KqiBpW07V7PNxwwwL|0
Late Night Talking|Harry Styles|2022|4VaqA-5aQTM|1qEmFfgcLObUfQm0j1W2CK|1
Left and Right|Charlie Puth et Jungkook|2022|a7GITgqwDVg|5Odq8ohlgIbQKMZivbWkEo|1
Lift Me Up|Rihanna|2022|Mx_OexsUI2M|35ovElsgyAtQwYPYnZJECg|0
Made You Look|Meghan Trainor|2022|gPCCYMeXin0|0QHEIqNKsMoOY5urbzN48u|1
Me porto bonito|Bad Bunny et Chencho Corleone|2022|saGYMhApaH8|6Sq7ltF9Qa7SNFBsV5Cogx|1
Miss You|Oliver Tree et Robin Schulz|2022|BX0lKSa_PTk|73vIOb4Q7YN6HeJTbscRx5|0
Moscow Mule|Bad Bunny|2022|p38WgakuYDo||1
Music for a Sushi Restaurant|Harry Styles|2022|CiwMDFh_Rog|5LYMamLv12UPbemOaTPyeV|0
Ojitos lindos|Bad Bunny|2022|2FZii8iOhcA||1
Pink Venom|Blackpink|2022|gQlMMD8auMs|0skYUMpS0AcbpjcGsAbRGj|1
Provenza|Karol G|2022|ca48oMV59LU|3HqcNJdZ2seoGxhn0wVNDK|1
Quevedo: Bzrp Music Sessions, Vol. 52|Bizarrap et Quevedo|2022||2tTmW7RDtMQtBk7m2rYeSw|1
Rich Flex|Drake et 21 Savage|2022|gOvNACDVXzI|1bDbXMyjaUIooNwFE9wn0N|0
Saoko|Rosalía|2022|6o7bCAZSxsg|2FYGZDfsAnNsrm1gVbyKnG|0
Shut Down|Blackpink|2022|POe9SOEKotk|7gRFDGEzF9UkBV233yv2dc|0
Snap|Rosa Linn|2022|DIKIgjLGf98|76OGwb5RA9h4FxQPT33ekc|1
Stefania|Kalush Orchestra|2022|||0
Sunroof|Nicky Youre et dazy|2022|G5xSLbYMr-I|5YqEzk3C5c3UZ1D5fJUlXA|0
Super Freaky Girl|Nicki Minaj|2022|j5uAR9w7LBg|4C6Uex2ILwJi9sZXRdmqXp|0
Te felicito|Shakira et Rauw Alejandro|2022|4I25nV9hXGA|2rurDawMfoKP4uHyb2kJBt|1
Tití me preguntó|Bad Bunny|2022|Cr8K88UcO0s|1IHWl5LamUGEuP4ozKQSXZ|1
Unholy|Sam Smith et Kim Petras|2022|Uq9gPaIzbe8|3nqQXoyQOWXiESFLlDF1hG|1
Won't Stand Down|Muse|2022|||0
Zick zack|Rammstein|2022|||0
(It Goes Like) Nanana|Peggy Gou|2023||23RoR84KodL5HWvUTneQ1w|1
Angry|The Rolling Stones|2023|||0
Austin|Dasha|2023||2uqYupMHANxnwgeiXTZXzd|0
Baby Don't Hurt Me|David Guetta|2023||3BKD1PwArikchz2Zrlp1qi|0
Barbie World|Nicki Minaj et Ice Spice|2023||741UUVE2kuITl0c6zuqqbO|0
Cha Cha Cha|Käärijä|2023|||0
Cupid|Fifty Fifty|2023|||0
Dance the Night|Dua Lipa|2023||1vYXt7VSjH9JIM5oRRo7vA|0
Ella baila sola|Eslabon Armado et Peso Pluma|2023||3dnP0JxCgygwQH9Gm7q7nb|0
Eyes Closed|Ed Sheeran|2023||3p7XQpdt8Dr6oMXSvRZ9bg|0
FE!N|Travis Scott et Playboi Carti|2023||42VsgItocQwOQC3XWZ8JNA|0
Fast Car|Luke Combs|2023||1Lo0QY9cvc8sUB2vnIOxDT|0
First Person Shooter|Drake et J. Cole|2023||7aqfrAY2p9BUSiupwk3svU|0
Flowers|Miley Cyrus|2023|G7KNmW9a75Y|7DSAEUvxU8FajXtRloy8M0|1
Greedy|Tate McRae|2023||4kfSXPK13aXkLzuz02hCSC|1
Houdini|Dua Lipa|2023||4OMJGnvZfDvsePyCwRGO7X|0
I Know ?|Travis Scott|2023||6wsqVwoiVH2kde4k4KKAFU|0
I Remember Everything|Zach Bryan et Kacey Musgraves|2023||4KULAymBBJcPRpk1yO4dOG|0
Lil Boo Thang|Paul Russell|2023||0cVyQfDyRnMJ0V3rjjdlU3|0
Lovin on Me|Jack Harlow|2023||4xhsWYTOGcal8zt0J161CU|0
Miracle|Calvin Harris et Ellie Goulding|2023||5eTaQYBE1yrActixMAeLcZ|0
My Love Mine All Mine|Mitski|2023||3vkCueOmm7xQDoJ17W1Pm3|0
Now and Then|The Beatles|2023|||0
One of Your Girls|Troye Sivan|2023||5Eh1nj7IjV9lwpcKAkidyY|0
Padam Padam|Kylie Minogue|2023|||0
Paint the Town Red|Doja Cat|2023||56y1jOTK0XSvJzVv9vHQBK|0
People|Libianca|2023||26b3oVLrRUaaybJulow9kz|0
Popular|The Weeknd, Playboi Carti et Madonna|2023||6WzRpISELf3YglGAh7TXcG|0
Prada|Cassö, Raye et D-Block Europe|2023||59NraMJsLaMCVtwXTSia8i|0
Rush|Troye Sivan|2023||3xIMkM5LgbVDkpO74O3Np3|0
Seven|Jung Kook et Latto|2023||7x9aauaA9cu6tyfpHnqDLo|0
Shakira: Bzrp Music Sessions, Vol. 53|Bizarrap et Shakira|2023||4nrPB8O7Y7wsOCJdgXkthe|0
Sprinter|Dave et Central Cee|2023||08YvUaUsZktAG6zEMDwUqO|0
Standing Next to You|Jung Kook|2023||2KslE17cAJNHTsI2MI0jb2|0
Strangers|Kenya Grace|2023||5mjYQaktjmjcMKcUIcqz4s|0
Super Shy|NewJeans|2023||5sdQOyqq2IDhvmx2lHOpwd|0
TQG|Karol G et Shakira|2023||0DWdj2oZMBFSzRsi2Cvfzf|0
Tattoo|Loreen|2023||1DmW5Ep6ywYwxc2HMT5BG6|0
Water|Tyla|2023||0wYwXrgGrrU1idueX5A1wJ|0
What Was I Made For?|Billie Eilish|2023||6wf7Yu7cxBSPrRlWeSeK0Q|0
vampire|Olivia Rodrigo|2023||1kuGVB7EU95pJObxwvfwKS|0
A Bar Song (Tipsy)|Shaboozey|2024||2FQrifJ1N335Ljm3TjTVVf|0
APT.|Rosé et Bruno Mars|2024|ekr2nIex040|5vNRhkKd0yEAg8suGBpjeY|1
Apple|Charli XCX|2024||19RybK6XDbAVpcdxSbZL1o|0
Beautiful Things|Benson Boone|2024|Oa_RSwwpPaA|6tNQ70jh4OwmPGpYy6R2o9|1
Belong Together|Mark Ambor|2024||0rtDE9zfXbamTlRUSwY7zy|0
Birds of a Feather|Billie Eilish|2024|d5gf9dXbPi0|6dOtVTDdiauQNBQEDOtlAB|1
Die with a Smile|Lady Gaga et Bruno Mars|2024||2plbrEY59IikOBgBGLjaoe|0
Espresso|Sabrina Carpenter|2024|eVli-tstM5E|2qSkIjg1o9h3YT9RAgYN75|1
Fortnight|Taylor Swift et Post Malone|2024||2OzhQlSqBEmt7hmkYxfT6m|0
Gata Only|FloyyMenor et Cris MJ|2024||2esZG2XFtuoWWA9AfDvSxy|0
Good Luck, Babe!|Chappell Roan|2024||0WbMK4wrZ1wFSty9F7FCgu|1
Houdini|Eminem|2024||2HYFX63wP3otVIvopRS99Z|0
I Had Some Help|Post Malone et Morgan Wallen|2024||7221xIgOnuakPdLqT0F3nP|0
I Like the Way You Kiss Me|Artemas|2024||3JG1uFc40wfyrqaWC7iv0e|0
Illusion|Dua Lipa|2024||59xD5osEFsaNt5PXfIKUnX|0
Like That|Future, Metro Boomin et Kendrick Lamar|2024||2tudvzsrR56uom6smgOcSf|0
Lunch|Billie Eilish|2024||629DixmZGHc7ILtEntuiWE|0
Magnetic|Illit|2024||1aKvZDoLGkNMxoRYgkckZG|0
Messy|Lola Young|2024||3SKH53SPQbEnZR4cJPVaz2|0
Million Dollar Baby|Tommy Richman|2024||5AJ9hqTS2wcFQCELCFRO7A|0
Move|Adam Port et Stryv|2024||1BJJbSX6muJVF2AK7uH1x4|0
Neverender|Justice et Tame Impala|2024||0ccoGCaOFCxI6pHixrQpKj|0
Not Like Us|Kendrick Lamar|2024||6AI3ezQ4o3HUoP6Dhudph3|0
Pink Skies|Zach Bryan|2024||4ZJ4vzLQekI0WntDbanNC7|0
Please Please Please|Sabrina Carpenter|2024||5N3hjp1WNayUPZrA8kJmJP|1
Rim Tim Tagi Dim|Baby Lasagna|2024|||0
Sailor Song|Gigi Perez|2024||21IYMdzTrzSe191Cy5eMap|0
Si antes te hubiera conocido|Karol G|2024||6WatFBLVB0x077xWeoVc2k|0
Slow It Down|Benson Boone|2024||51eSHglvG1RJXtL3qI5trr|0
Stargazing|Myles Smith|2024||3Vr3zh0r7ALn8VLqCiRR10|0
Taste|Sabrina Carpenter|2024||5G2f63n7IPVPPjfNIGih7Q|0
Texas Hold 'Em|Beyoncé|2024||0Z7nGFVCLfixWctgePsRk9|0
That's So True|Gracie Abrams|2024||7ne4VBA60CxGM75vw0EYad|0
The Code|Nemo|2024|||0
The Emptiness Machine|Linkin Park|2024||1EDPVGbyPKJPeGqATwXZvN|1
Too Sweet|Hozier|2024||19XpFsce28aByvCC4g89tJ|0
Training Season|Dua Lipa|2024||5b5cPscqVEMChvDqscVw26|0
Von dutch|Charli XCX|2024||3Y1EvIgEVw51XtgNEgpz5c|0
Wildflower|Billie Eilish|2024||3QaPy1KgI7nu9FJEQUgn6h|0
luther|Kendrick Lamar et SZA|2024||2CGNAOSuO1MEFCbBRgUzjd|0
we can't be friends (wait for your love)|Ariana Grande|2024||46kspZSY3aKmwQe7O77fCC|0
yes, and?|Ariana Grande|2024||7gaA3wERFkFkgivjwbSvkG|0`;
