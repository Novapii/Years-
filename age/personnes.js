// nom|date de naissance|indice 1|indice 2|indice 3|autre nom accepté (facultatif)
// l'âge est calculé le jour même ; uniquement des personnalités majeures
const F=`Omar Sy|1978-01-20|Acteur français né à Trappes|Il a formé un duo comique avec Fred Testot|Il a joué dans Intouchables et la série Lupin|Omar
Jean Dujardin|1972-06-19|Acteur français|Il a commencé avec une série de sketchs sur un couple|Il a eu l'Oscar pour The Artist et joue OSS 117|
Marion Cotillard|1975-09-30|Actrice française|On l'a vue dans la série de films Taxi|Elle a eu l'Oscar en jouant Édith Piaf|
Léa Seydoux|1985-07-01|Actrice française|Elle a eu la Palme d'or avec La Vie d'Adèle|Elle est l'amoureuse de James Bond dans Spectre|
Vincent Cassel|1966-11-23|Acteur français|Il a joué Jacques Mesrine|On l'a découvert dans La Haine|
Gad Elmaleh|1971-04-19|Humoriste et acteur né à Casablanca|Il a incarné une vedette de la nuit prénommée Chouchou|Il a créé le sketch « Où est Brian ? »|
Jamel Debbouze|1975-06-18|Humoriste et acteur français|Il a créé un festival de rire à Marrakech|Il joue Numérobis dans Astérix : Mission Cléopâtre|
Florence Foresti|1973-11-08|Humoriste française née à Vénissieux|Elle a fait la chronique chez Laurent Ruquier|Elle a créé le spectacle Mother Fucker|
Dany Boon|1966-06-26|Humoriste et réalisateur français|Il vient du Nord|Il a réalisé Bienvenue chez les Ch'tis|
Kad Merad|1964-03-27|Acteur français né en Algérie|Il a longtemps joué en duo avec Olivier|Il joue le facteur muté dans le Nord dans Bienvenue chez les Ch'tis|
Olivier Baroux|1964-01-05|Acteur et réalisateur français|Il a formé un duo comique avec Kad|Il a réalisé Les Tuche|
Jean-Paul Rouve|1967-01-26|Acteur et réalisateur né à Dunkerque|Il vient de la troupe des Robins des Bois|Il joue le père des Tuche|
Élie Semoun|1963-10-16|Humoriste français|Il est connu pour ses petites annonces|Il joue dans Les Trois Frères ou Ducobu|
Alain Chabat|1958-11-24|Acteur et réalisateur né en Algérie|Il est l'un des Nuls|Il a réalisé Astérix : Mission Cléopâtre|
Gérard Darmon|1948-02-29|Acteur français né un jour rare|Il joue dans 37°2 le matin et La Cité de la peur|Il est Amonbofis dans Astérix : Mission Cléopâtre|
Christian Clavier|1952-05-06|Acteur français|Il fait partie de la troupe du Splendid|Il joue Jacquouille la Fripouille|
Didier Bourdon|1959-01-23|Acteur français né à Alger|Il est l'un des Inconnus|Il a réalisé Les Trois Frères|
Bernard Campan|1958-04-04|Acteur français né à Agen|Il a formé un trio comique très connu|Il est l'un des Inconnus|
Virginie Efira|1977-05-05|Actrice née à Bruxelles|Elle a présenté Nouvelle Star|Elle joue dans 20 ans d'écart et Benedetta|
Audrey Tautou|1976-08-09|Actrice française née en Auvergne|Elle a joué Coco Chanel|Elle est Amélie Poulain|
Mathieu Kassovitz|1967-08-03|Acteur et réalisateur français|Il joue dans la série Le Bureau des légendes|Il a réalisé La Haine|
Mélanie Laurent|1983-02-21|Actrice et réalisatrice française|Elle a eu un César pour Je vais bien, ne t'en fais pas|Elle joue Shosanna dans Inglourious Basterds|
Eva Green|1980-07-06|Actrice française née à Paris|Elle a joué pour Tim Burton|Elle est la James Bond girl de Casino Royale|
Sophie Marceau|1966-11-17|Actrice française|Elle a joué dans Braveheart|On l'a découverte dans La Boum|
Juliette Binoche|1964-03-09|Actrice française|Elle a joué dans Trois couleurs : Bleu|Elle a eu l'Oscar pour Le Patient anglais|
Isabelle Adjani|1955-06-27|Actrice française|Elle a chanté Pull marine|Elle a eu cinq César de la meilleure actrice|
Isabelle Huppert|1953-03-16|Actrice française|Elle a joué dans La Pianiste|Elle a été nommée à l'Oscar pour Elle|
Emmanuelle Béart|1963-08-14|Actrice française|Elle joue dans Manon des sources|Elle a joué avec Tom Cruise dans Mission : Impossible|
Vanessa Paradis|1972-12-22|Chanteuse et actrice française|Elle a été connue à 14 ans|Elle a chanté Joe le taxi|
Charlotte Gainsbourg|1971-07-21|Actrice et chanteuse née à Londres|Elle a joué dans L'Effrontée|Ses parents sont Serge et Jane|
Romain Duris|1974-05-28|Acteur français|Il a joué Arsène Lupin au cinéma|Il est Xavier dans L'Auberge espagnole|
Guillaume Canet|1973-04-10|Acteur et réalisateur français|Il a joué dans La Plage avec Leonardo DiCaprio|Il a réalisé Les Petits Mouchoirs|
Gilles Lellouche|1972-07-05|Acteur et réalisateur français|Il joue Obélix dans L'Empire du Milieu|Il a réalisé Le Grand Bain et L'Amour ouf|
Benoît Magimel|1974-05-11|Acteur français découvert enfant|Il a eu deux César de suite|Il a débuté dans La vie est un long fleuve tranquille|
Pierre Niney|1989-03-13|Acteur français passé par la Comédie-Française|Il a joué Yves Saint Laurent|Il est le Comte de Monte-Cristo|
François Civil|1990-01-29|Acteur français|Il joue dans BAC Nord|Il est D'Artagnan au cinéma|
Adèle Exarchopoulos|1993-11-22|Actrice française|Elle a eu la Palme d'or très jeune|Elle a joué dans La Vie d'Adèle et BAC Nord|
Camille Cottin|1978-12-01|Actrice française|Elle joue dans House of Gucci|Elle est Andréa dans Dix pour cent|
Clovis Cornillac|1968-08-16|Acteur français né à Lyon|Il a joué dans Brice de Nice|Il est Astérix aux Jeux olympiques|
Franck Dubosc|1963-11-07|Humoriste et acteur né en Normandie|Il joue un séducteur menteur dans Tout le monde debout|Il est Patrick Chirac dans Camping|
Michaël Youn|1973-11-02|Humoriste français|Il a animé le Morning Live|Il a chanté Fous ta cagoule|Fatal Bazooka
Philippe Lacheau|1980-06-25|Acteur et réalisateur français|Il vient de la Bande à Fifi|Il a réalisé Babysitting et Alibi.com|
Tarek Boudali|1979-11-05|Acteur et réalisateur français|Il fait partie de la Bande à Fifi|Il a réalisé Épouse-moi mon pote|
Cyprien Iov|1989-05-12|Vidéaste français né à Nice|Il est l'un des premiers grands noms de YouTube en France|Sa chaîne porte son prénom|Cyprien
Squeezie|1996-01-27|Vidéaste français|Il a commencé avec les jeux vidéo|Il a créé le GP Explorer|Lucas Hauchard
Léna Mahfouf|1997-11-19|Créatrice de contenu française|Elle a écrit Toujours plus|On la connaît sous le nom de Léna Situations|Léna Situations
Inoxtag|2002-02-03|Vidéaste français|Il a débuté avec Minecraft|Il a gravi l'Everest dans le film Kaizen|
Michou|2001-10-16|Vidéaste français du Nord|Il a participé à Danse avec les stars|Il fait souvent équipe avec Inoxtag|
Nagui|1961-11-14|Animateur né en Égypte|Il a présenté Taratata|Il anime N'oubliez pas les paroles|
Arthur|1966-03-10|Animateur et producteur né à Casablanca|Il a animé Les Enfants de la télé|Il présente Vendredi tout est permis|
Denis Brogniart|1967-07-13|Journaliste et animateur né à Dijon|Il a longtemps commenté le sport|Il dit « Ah ! » et présente Koh-Lanta|
Karine Le Marchand|1968-06-06|Animatrice née à Nancy|Elle présente Une ambition intime|Elle présente L'amour est dans le pré|
Faustine Bollaert|1979-03-20|Animatrice et romancière française|Elle a présenté Le Meilleur Pâtissier|Elle présente Ça commence aujourd'hui|
Philippe Etchebest|1966-12-02|Chef cuisinier français|Il a joué au rugby et fait de la boxe|Il présente Cauchemar en cuisine|
Cyril Lignac|1977-11-05|Chef cuisinier né à Rodez|Il aime dire « gourmand, croquant »|Il a présenté Tous en cuisine|
Hélène Darroze|1967-02-23|Cheffe cuisinière née dans les Landes|Elle a inspiré un personnage de Ratatouille|Elle est jurée de Top Chef|
Teddy Riner|1989-04-07|Sportif né en Guadeloupe|Il mesure plus de 2 mètres|C'est le judoka le plus titré au monde|
Zinédine Zidane|1972-06-23|Sportif né à Marseille|Il a entraîné le Real Madrid|Il a marqué deux buts en finale du Mondial 98|Zizou
Didier Deschamps|1968-10-15|Ancien footballeur né à Bayonne|Il était capitaine en 1998|Il a entraîné les Bleus champions du monde en 2018|
Kylian Mbappé|1998-12-20|Sportif né à Paris et grandi à Bondy|Il a été champion du monde à 19 ans|Il est passé du PSG au Real Madrid|
Antoine Griezmann|1991-03-21|Footballeur né à Mâcon|Il a longtemps joué à l'Atlético de Madrid|Il est champion du monde 2018 et surnommé Grizou|Grizou
Karim Benzema|1987-12-19|Footballeur né à Lyon|Il a gagné cinq Ligues des champions|Il a eu le Ballon d'or 2022|
Thierry Henry|1977-08-17|Ancien footballeur né aux Ulis|Il est une légende d'Arsenal|Il a marqué 51 buts pour les Bleus|
Olivier Giroud|1986-09-30|Footballeur né à Chambéry|Il a joué à Montpellier, Arsenal et Milan|Il est le meilleur buteur de l'histoire des Bleus|
Antoine Dupont|1996-11-15|Sportif né à Lannemezan|Il a gagné l'or olympique à sept|C'est le demi de mêlée du Stade toulousain|
Sébastien Chabal|1977-12-08|Ancien sportif né à Valence|On l'appelle l'Homme des cavernes|Ce rugbyman est connu pour sa barbe et ses longs cheveux|
Tony Parker|1982-05-17|Ancien sportif né à Bruges, en Belgique|Il a gagné quatre titres NBA|Il était meneur des San Antonio Spurs|
Victor Wembanyama|2004-01-04|Sportif né au Chesnay|Il mesure plus de 2,20 mètres|Il joue aux San Antonio Spurs|Wemby
Léon Marchand|2002-05-17|Sportif né à Toulouse|Il s'est entraîné aux États-Unis avec Bob Bowman|Il a gagné quatre médailles d'or en natation à Paris 2024|
Laure Manaudou|1986-10-09|Ancienne sportive née à Villeurbanne|Son frère est aussi champion olympique|Elle a gagné l'or du 400 mètres nage libre à Athènes|
Tony Estanguet|1978-05-06|Ancien sportif né à Pau|Il a gagné trois titres olympiques en canoë|Il a dirigé l'organisation de Paris 2024|
Martin Fourcade|1988-09-14|Ancien sportif né à Céret|Il a gagné plusieurs gros globes de cristal|C'est le biathlète français le plus titré|
Sébastien Loeb|1974-02-26|Sportif né en Alsace|Il faisait de la gymnastique avant|Il a été neuf fois champion du monde des rallyes|
Yannick Noah|1960-05-18|Ancien sportif né à Sedan|Il est devenu chanteur|Il a gagné Roland-Garros en 1983|
Amélie Mauresmo|1979-07-05|Ancienne sportive née à Saint-Germain-en-Laye|Elle dirige un grand tournoi|Elle a gagné Wimbledon en 2006|
Gaël Monfils|1986-09-01|Sportif né à Paris|Il est connu pour ses coups spectaculaires|Ce joueur de tennis est marié à Elina Svitolina|
Mylène Farmer|1961-09-12|Chanteuse née à Montréal|Elle est très discrète|Elle a chanté Désenchantée et Libertine|
Jean-Jacques Goldman|1951-10-11|Chanteur et auteur français|Il a beaucoup écrit pour les autres|Il a chanté Je te donne et Quand la musique est bonne|
Francis Cabrel|1953-11-23|Chanteur français né à Agen|Il vit à Astaffort|Il a chanté Petite Marie et Je l'aime à mourir|
Patricia Kaas|1966-12-05|Chanteuse née à Forbach|Elle a représenté la France à l'Eurovision 2009|Elle a chanté Mademoiselle chante le blues|
Matt Pokora|1985-09-26|Chanteur né à Strasbourg|Il a joué Robin des Bois sur scène|Il a gagné Danse avec les stars|M. Pokora
Jenifer|1982-11-15|Chanteuse née à Nice|Elle a été coach dans The Voice|Elle a gagné la première Star Academy|Jenifer Bartoli
Nolwenn Leroy|1982-09-28|Chanteuse née en Bretagne|Son album Bretonne a eu un énorme succès|Elle a gagné la Star Academy et chanté Cassé|
Louane|1996-11-26|Chanteuse et actrice née à Hénin-Beaumont|Elle a participé à The Voice|Elle joue dans La Famille Bélier|Louane Emera
Zaz|1980-05-01|Chanteuse née à Tours|Elle a chanté dans les rues de Montmartre|Elle a chanté Je veux|
Vianney|1991-02-13|Chanteur né à Pau|Il a été coach dans The Voice|Il a chanté Pas là|
Julien Doré|1982-07-07|Chanteur né à Alès|Il a gagné Nouvelle Star|Il a chanté Paris-Seychelles|
Clara Luciani|1992-07-10|Chanteuse née à Martigues|Elle a chanté avec La Femme|Elle a chanté La Grenade|
Juliette Armanet|1984-03-04|Chanteuse née à Lille|Elle était journaliste avant|Elle a chanté Le Dernier Jour du disco|
Stromae|1985-03-12|Chanteur né à Bruxelles|Son nom est un mot à l'envers|Il a chanté Papaoutai et Alors on danse|Paul Van Haver
Angèle|1995-12-03|Chanteuse belge|Son frère est rappeur|Elle a chanté Balance ton quoi|Angèle Van Laeken
Aya Nakamura|1995-05-10|Chanteuse née à Bamako|Elle a chanté à la cérémonie de Paris 2024|Elle a chanté Djadja|
Soprano|1979-01-14|Rappeur né à Marseille|Il vient des Psy 4 de la Rime|Il a chanté À la vie, à l'amour et Clown|
Booba|1976-12-09|Rappeur né à Sèvres|Il a formé le duo Lunatic|Il est surnommé le Duc de Boulogne|Élie Yaffa
Orelsan|1982-08-01|Rappeur né à Alençon|Il a formé les Casseurs Flowters|Il a chanté Basique et La Terre est ronde|Aurélien Cotentin
Gims|1986-05-06|Chanteur né à Kinshasa|Il porte toujours des lunettes noires|Il vient de la Sexion d'Assaut et a chanté Bella|Maître Gims
Dadju|1991-05-02|Chanteur français|Il a fait partie du duo The Shin Sekaï|Il a chanté Reine, et Gims est son frère|
Jul|1990-01-14|Rappeur marseillais|Il fait un signe avec les mains|Il a créé Bande organisée|
Ninho|1996-04-02|Rappeur né à Longjumeau|Il a grandi dans l'Essonne|Il a sorti l'album Jefe|
Nekfeu|1990-04-03|Rappeur né près de Nice|Il a joué dans Tout nous sépare avec Catherine Deneuve|Il vient de 1995 et a chanté On verra|
Bigflo|1993-02-21|Rappeur toulousain|Il fait de la musique avec son frère|Il a chanté Dommage avec Oli|Florian Ordonez
David Guetta|1967-11-07|Musicien né à Paris|Il a débuté dans les boîtes de nuit parisiennes|Ce DJ a créé Titanium et When Love Takes Over|
DJ Snake|1986-06-13|Musicien français|Il a rempli le Stade de France|Il a créé Lean On et Taki Taki|
Bob Sinclar|1969-05-10|Musicien français|Il a pris le nom d'un héros joué par Belmondo|Ce DJ a créé Love Generation|
Emmanuel Macron|1977-12-21|Homme politique né à Amiens|Il a été ministre de l'Économie|Il a été élu président de la République en 2017|
Rachida Dati|1965-11-27|Femme politique née en Saône-et-Loire|Elle a été ministre de la Justice|Elle a aussi été ministre de la Culture|
Thomas Pesquet|1978-02-27|Ingénieur né à Rouen|Il a été pilote de ligne|Cet astronaute a vécu dans la Station spatiale|
Leïla Slimani|1981-10-03|Écrivaine née à Rabat|Elle a eu le prix Goncourt|Elle a écrit Chanson douce|
Guillaume Musso|1974-06-06|Écrivain né à Antibes|Il était professeur d'économie|Il a écrit Et après... et La Fille de Brooklyn|
Joël Dicker|1985-06-16|Écrivain né à Genève|Ses romans policiers sont très épais|Il a écrit La Vérité sur l'affaire Harry Quebert|
Amélie Nothomb|1966-07-09|Écrivaine belge|Elle porte de grands chapeaux|Elle a écrit Stupeur et tremblements|
Luc Besson|1959-03-18|Réalisateur né à Paris|Il voulait devenir plongeur|Il a réalisé Léon et Le Cinquième Élément|
Michel Hazanavicius|1967-03-29|Réalisateur français|Il a eu l'Oscar du meilleur réalisateur|Il a réalisé The Artist et deux OSS 117|
Jean-Pierre Jeunet|1953-09-03|Réalisateur né à Roanne|Il a tourné un Alien|Il a réalisé Amélie Poulain|`,
I=`Leonardo DiCaprio|1974-11-11|Acteur américain né à Los Angeles|Il défend l'environnement|Il joue dans Titanic et Inception|
Brad Pitt|1963-12-18|Acteur américain né dans l'Oklahoma|Il a joué Achille|Il joue dans Fight Club et Seven|
Angelina Jolie|1975-06-04|Actrice et réalisatrice américaine|Elle a été ambassadrice pour les réfugiés|Elle a joué Lara Croft et Maléfique|
Tom Cruise|1962-07-03|Acteur américain|Il fait ses cascades lui-même|Il joue dans Top Gun et Mission : Impossible|
Tom Hanks|1956-07-09|Acteur américain né en Californie|Il a eu deux Oscars de suite|Il est Forrest Gump|
Johnny Depp|1963-06-09|Acteur américain né dans le Kentucky|Il joue de la guitare|Il est Jack Sparrow|
Will Smith|1968-09-25|Acteur et rappeur né à Philadelphie|Il est le Prince de Bel-Air|Il joue dans Men in Black|
Julia Roberts|1967-10-28|Actrice américaine|Elle a eu l'Oscar pour Erin Brockovich|Elle joue dans Pretty Woman|
George Clooney|1961-05-06|Acteur américain né dans le Kentucky|Il a joué un médecin dans Urgences|Il est Danny Ocean, et fan de café|
Matt Damon|1970-10-08|Acteur américain|Il a eu l'Oscar du scénario avec un ami d'enfance|Il est Jason Bourne|
Ben Affleck|1972-08-15|Acteur et réalisateur américain|Il a réalisé Argo|Il a joué Batman|
Scarlett Johansson|1984-11-22|Actrice née à New York|Elle joue dans Lost in Translation|Elle est la Veuve noire chez Marvel|
Natalie Portman|1981-06-09|Actrice née à Jérusalem|Elle joue la reine Amidala|Elle a débuté dans Léon et a eu l'Oscar pour Black Swan|
Jennifer Lawrence|1990-08-15|Actrice née dans le Kentucky|Elle a eu l'Oscar à 22 ans|Elle est Katniss dans Hunger Games|
Emma Watson|1990-04-15|Actrice britannique née à Paris|Elle a joué Belle dans La Belle et la Bête|Elle est Hermione Granger|
Daniel Radcliffe|1989-07-23|Acteur né à Londres|Il a joué dans La Dame en noir|Il est Harry Potter|
Rupert Grint|1988-08-24|Acteur britannique|Il a conduit une camionnette de glaces|Il est Ron Weasley|
Robert Pattinson|1986-05-13|Acteur né à Londres|Il a joué Cedric Diggory|Il est le vampire de Twilight, puis Batman|
Kristen Stewart|1990-04-09|Actrice née à Los Angeles|Elle a joué Lady Diana|Elle est Bella dans Twilight|
Keira Knightley|1985-03-26|Actrice britannique|Elle joue dans Orgueil et Préjugés|Elle est Elizabeth Swann dans Pirates des Caraïbes|
Kate Winslet|1975-10-05|Actrice britannique|Elle a eu l'Oscar pour The Reader|Elle est Rose dans Titanic|
Robert Downey Jr.|1965-04-04|Acteur né à New York|Il a joué Sherlock Holmes|Il est Iron Man|Robert Downey
Chris Hemsworth|1983-08-11|Acteur né à Melbourne|Ses frères sont aussi acteurs|Il est Thor|
Chris Evans|1981-06-13|Acteur né à Boston|Il a joué la Torche humaine|Il est Captain America|
Ryan Reynolds|1976-10-23|Acteur né à Vancouver|Il est copropriétaire d'un club de foot gallois|Il est Deadpool|
Ryan Gosling|1980-11-12|Acteur canadien|Il a débuté au Mickey Mouse Club|Il joue dans La La Land et il est Ken|
Emma Stone|1988-11-06|Actrice née en Arizona|Elle a joué Gwen Stacy|Elle a eu l'Oscar pour La La Land et Pauvres Créatures|
Margot Robbie|1990-07-02|Actrice australienne|Elle a débuté dans le feuilleton Les Voisins|Elle est Harley Quinn et Barbie|
Hugh Jackman|1968-10-12|Acteur né à Sydney|Il joue dans The Greatest Showman|Il est Wolverine|
Keanu Reeves|1964-09-02|Acteur né à Beyrouth|Il fait beaucoup de moto|Il est Neo et John Wick|
Nicole Kidman|1967-06-20|Actrice australienne née à Hawaï|Elle a eu l'Oscar en jouant Virginia Woolf|Elle joue dans Moulin Rouge|
Hugh Grant|1960-09-09|Acteur né à Londres|Il a joué dans Paddington 2|Il joue dans Quatre mariages et un enterrement|
Daniel Craig|1968-03-02|Acteur britannique|Il joue le détective Benoit Blanc|Il a été James Bond de 2006 à 2021|
Jim Carrey|1962-01-17|Acteur canadien|Il est connu pour ses grimaces|Il est The Mask et Ace Ventura|
Eddie Murphy|1961-04-03|Acteur né à New York|Il a débuté au Saturday Night Live|Il est le Flic de Beverly Hills|
Adam Sandler|1966-09-09|Acteur né à Brooklyn|Il fait beaucoup de films pour Netflix|Il joue dans Click et Copains pour toujours|
Ben Stiller|1965-11-30|Acteur et réalisateur né à New York|Il a réalisé des épisodes de Severance|Il joue dans La Nuit au musée|
Jack Black|1969-08-28|Acteur et musicien américain|Il chante dans Tenacious D|Il est le prof de Rock Academy|
Dwayne Johnson|1972-05-02|Acteur né en Californie|Il était catcheur|Il joue dans Jumanji et on l'appelle The Rock|The Rock
Vin Diesel|1967-07-18|Acteur américain|Il prête sa voix à Groot|Il est Dominic Toretto dans Fast and Furious|
Jason Statham|1967-07-26|Acteur britannique|Il a fait du plongeon de compétition|Il est le Transporteur|
Arnold Schwarzenegger|1947-07-30|Acteur né en Autriche|Il a été gouverneur de Californie|Il est Terminator|
Sylvester Stallone|1946-07-06|Acteur né à New York|Il a écrit le film qui l'a rendu célèbre|Il est Rocky et Rambo|
Bruce Willis|1955-03-19|Acteur né en Allemagne|Il a joué dans Sixième Sens|Il est John McClane dans Piège de cristal|
Samuel L. Jackson|1948-12-21|Acteur américain|Il a joué un maître Jedi|Il est Nick Fury et joue dans Pulp Fiction|
Denzel Washington|1954-12-28|Acteur américain|Il a eu l'Oscar pour Training Day|Il joue dans Equalizer|
Meryl Streep|1949-06-22|Actrice américaine|Elle a battu le record de nominations aux Oscars|Elle est Miranda dans Le Diable s'habille en Prada|
Jennifer Aniston|1969-02-11|Actrice américaine|Elle a joué dans The Morning Show|Elle est Rachel dans Friends|
Courteney Cox|1964-06-15|Actrice américaine|Elle joue une journaliste dans Scream|Elle est Monica dans Friends|
Lisa Kudrow|1963-07-30|Actrice américaine|Elle a étudié la biologie|Elle est Phoebe dans Friends|
David Schwimmer|1966-11-02|Acteur né à New York|Il prête sa voix à Melman dans Madagascar|Il est Ross dans Friends|
Matt LeBlanc|1967-07-25|Acteur américain|Il a présenté Top Gear|Il est Joey dans Friends|
Sarah Jessica Parker|1965-03-25|Actrice américaine|Elle joue une sorcière dans Hocus Pocus|Elle est Carrie dans Sex and the City|
Bryan Cranston|1956-03-07|Acteur américain|Il joue le père dans Malcolm|Il est Walter White dans Breaking Bad|
Emilia Clarke|1986-10-23|Actrice née à Londres|Elle joue dans Avant toi|Elle est Daenerys dans Game of Thrones|
Kit Harington|1986-12-26|Acteur né à Londres|Il joue dans Les Éternels|Il est Jon Snow|
Peter Dinklage|1969-06-11|Acteur américain|Il a gagné quatre Emmy Awards pour le même rôle|Il est Tyrion Lannister|
Pedro Pascal|1975-04-02|Acteur né à Santiago du Chili|Il a joué dans Game of Thrones|Il est le Mandalorien et Joel dans The Last of Us|
Millie Bobby Brown|2004-02-19|Actrice britannique née en Espagne|Elle joue Enola Holmes|Elle est Onze dans Stranger Things|
Jenna Ortega|2002-09-27|Actrice américaine|Elle joue dans les derniers Scream|Elle est Mercredi Addams|
Zendaya|1996-09-01|Actrice née à Oakland|Elle a débuté chez Disney Channel|Elle joue dans Euphoria et Dune|
Tom Holland|1996-06-01|Acteur né à Londres|Il a joué Billy Elliot sur scène|Il est Spider-Man|
Timothée Chalamet|1995-12-27|Acteur franco-américain|Il a joué Bob Dylan|Il est Paul Atréides dans Dune, et Wonka|
Florence Pugh|1996-01-03|Actrice née à Oxford|Elle joue dans Midsommar|Elle est Yelena chez Marvel|
Cillian Murphy|1976-05-25|Acteur né en Irlande|Il est Tommy Shelby dans Peaky Blinders|Il a eu l'Oscar pour Oppenheimer|
Penélope Cruz|1974-04-28|Actrice née près de Madrid|Elle a beaucoup tourné avec Almodóvar|Elle a eu l'Oscar pour Vicky Cristina Barcelona|
Antonio Banderas|1960-08-10|Acteur né à Malaga|Il prête sa voix au Chat Potté|Il est Zorro|
Monica Bellucci|1964-09-30|Actrice italienne|Elle joue dans Matrix Reloaded|Elle est Cléopâtre dans Astérix|
Jackie Chan|1954-04-07|Acteur né à Hong Kong|Il fait toutes ses cascades|Il joue dans Rush Hour et Karate Kid|
Salma Hayek|1966-09-02|Actrice née au Mexique|Elle joue dans Une nuit en enfer|Elle a joué Frida Kahlo|
Steven Spielberg|1946-12-18|Réalisateur américain|Il a cofondé DreamWorks|Il a réalisé E.T. et Jurassic Park|
Quentin Tarantino|1963-03-27|Réalisateur américain|Il a travaillé dans un vidéoclub|Il a réalisé Pulp Fiction et Kill Bill|
Christopher Nolan|1970-07-30|Réalisateur né à Londres|Il aime jouer avec le temps|Il a réalisé Inception et Interstellar|
Tim Burton|1958-08-25|Réalisateur américain|Il a travaillé chez Disney|Il a réalisé Edward aux mains d'argent et Beetlejuice|
James Cameron|1954-08-16|Réalisateur canadien|Il est descendu au fond de l'océan|Il a réalisé Titanic et Avatar|
Madonna|1958-08-16|Chanteuse née dans le Michigan|On l'appelle la reine de la pop|Elle a chanté Like a Virgin et Vogue|
Beyoncé|1981-09-04|Chanteuse née à Houston|Elle a débuté dans Destiny's Child|Elle a chanté Halo et Crazy in Love|
Rihanna|1988-02-20|Chanteuse née à la Barbade|Elle a créé une marque de maquillage|Elle a chanté Umbrella et Diamonds|
Lady Gaga|1986-03-28|Chanteuse née à New York|Elle joue dans A Star Is Born|Elle a chanté Poker Face et Bad Romance|
Taylor Swift|1989-12-13|Chanteuse née en Pennsylvanie|Elle a débuté dans la country|Elle a fait l'Eras Tour et chanté Shake It Off|
Britney Spears|1981-12-02|Chanteuse américaine|Elle a débuté au Mickey Mouse Club|Elle a chanté ...Baby One More Time|
Christina Aguilera|1980-12-18|Chanteuse née à New York|Elle joue dans Burlesque|Elle a chanté Dirrty et Beautiful|
Shakira|1977-02-02|Chanteuse née à Barranquilla|Elle est connue pour ses déhanchés|Elle a chanté Waka Waka et Hips Don't Lie|
Jennifer Lopez|1969-07-24|Chanteuse et actrice née dans le Bronx|Elle a joué dans Anaconda|Elle a chanté On the Floor et Jenny from the Block|J.Lo
Adele|1988-05-05|Chanteuse née à Londres|Ses albums portent son âge|Elle a chanté Hello et Someone Like You|
Katy Perry|1984-10-25|Chanteuse née en Californie|Elle a été jurée d'American Idol|Elle a chanté Firework et Roar|
Miley Cyrus|1992-11-23|Chanteuse née dans le Tennessee|Elle est Hannah Montana|Elle a chanté Wrecking Ball et Flowers|
Selena Gomez|1992-07-22|Chanteuse et actrice née au Texas|Elle joue dans Only Murders in the Building|Elle est une des Sorciers de Waverly Place|
Ariana Grande|1993-06-26|Chanteuse née en Floride|Elle joue Glinda dans Wicked|Elle a chanté 7 Rings et Thank U, Next|
Billie Eilish|2001-12-18|Chanteuse née à Los Angeles|Elle compose avec son frère|Elle a chanté Bad Guy|
Dua Lipa|1995-08-22|Chanteuse née à Londres|Sa famille vient du Kosovo|Elle a chanté New Rules et Levitating|
Olivia Rodrigo|2003-02-20|Chanteuse née en Californie|Elle a débuté chez Disney|Elle a chanté Drivers License|
Sabrina Carpenter|1999-05-11|Chanteuse née en Pennsylvanie|Elle a débuté dans une série Disney|Elle a chanté Espresso|
Pink|1979-09-08|Chanteuse née en Pennsylvanie|Elle fait des acrobaties sur scène|Elle a chanté Just Give Me a Reason et So What|
Avril Lavigne|1984-09-27|Chanteuse canadienne|Elle portait une cravate à ses débuts|Elle a chanté Complicated et Sk8er Boi|
Alicia Keys|1981-01-25|Chanteuse née à New York|Elle joue du piano|Elle a chanté No One et Fallin'|
Gwen Stefani|1969-10-03|Chanteuse née en Californie|Elle vient du groupe No Doubt|Elle a chanté Hollaback Girl|
Céline Dion|1968-03-30|Chanteuse née au Québec|Elle a gagné l'Eurovision pour la Suisse|Elle a chanté My Heart Will Go On|
Justin Bieber|1994-03-01|Chanteur canadien|Il a été repéré sur YouTube|Il a chanté Baby et Sorry|
Justin Timberlake|1981-01-31|Chanteur né à Memphis|Il vient du groupe NSYNC|Il a chanté Cry Me a River et SexyBack|
Bruno Mars|1985-10-08|Chanteur né à Hawaï|Il imitait Elvis enfant|Il a chanté Just the Way You Are et Grenade|
Ed Sheeran|1991-02-17|Chanteur britannique|Il est roux et joue souvent seul en scène|Il a chanté Shape of You et Perfect|
Harry Styles|1994-02-01|Chanteur britannique|Il vient de One Direction|Il a chanté As It Was et Watermelon Sugar|
The Weeknd|1990-02-16|Chanteur né à Toronto|Il a retiré une lettre de son nom de scène|Il a chanté Blinding Lights|Abel Tesfaye
Robbie Williams|1974-02-13|Chanteur britannique|Il vient de Take That|Il a chanté Angels et Feel|
Eminem|1972-10-17|Rappeur américain|Il a grandi à Detroit|Il a chanté Lose Yourself et Stan|Marshall Mathers
Snoop Dogg|1971-10-20|Rappeur né en Californie|Il a été vu partout aux JO de Paris|Il a chanté Drop It Like It's Hot|
Drake|1986-10-24|Rappeur né à Toronto|Il jouait dans la série Degrassi|Il a chanté Hotline Bling et God's Plan|
50 Cent|1975-07-06|Rappeur né à New York|Il produit la série Power|Il a chanté In da Club|Fifty Cent
Pharrell Williams|1973-04-05|Musicien né en Virginie|Il crée pour Louis Vuitton|Il a chanté Happy|
Jay-Z|1969-12-04|Rappeur né à Brooklyn|Il est marié à une chanteuse très célèbre|Il a chanté Empire State of Mind|
Bono|1960-05-10|Chanteur né à Dublin|Il porte des lunettes teintées|Il est la voix de U2|
Chris Martin|1977-03-02|Chanteur britannique|Il joue du piano et de la guitare|Il est la voix de Coldplay|
Sting|1951-10-02|Chanteur britannique|Il était instituteur|Il vient de The Police et a chanté Englishman in New York|
Elton John|1947-03-25|Chanteur britannique|Il est connu pour ses lunettes|Il a chanté Your Song et I'm Still Standing|
Psy|1977-12-31|Chanteur né à Séoul|Sa danse a fait le tour du monde|Il a chanté Gangnam Style|
Cristiano Ronaldo|1985-02-05|Sportif né à Madère|Il a gagné cinq Ballons d'or|Il célèbre ses buts en criant « Siuuu »|CR7
Lionel Messi|1987-06-24|Sportif né à Rosario|Il a gagné huit Ballons d'or|Il a été champion du monde avec l'Argentine en 2022|Leo Messi
Neymar|1992-02-05|Sportif brésilien|Il a rejoint le PSG pour un montant record|Il a débuté à Santos|Neymar Jr
David Beckham|1975-05-02|Ancien sportif né à Londres|Il est marié à une Spice Girl|Il portait le 7 de Manchester United|
Victoria Beckham|1974-04-17|Créatrice de mode britannique|Elle a chanté dans un groupe de filles|Elle est la Spice Girl « Posh »|
Ronaldinho|1980-03-21|Ancien sportif brésilien|Il a joué au PSG|Ce joueur du Barça souriait toujours|
Zlatan Ibrahimović|1981-10-03|Ancien sportif né à Malmö|Il parle de lui à la troisième personne|Il a joué au PSG et à Milan|Zlatan
Roger Federer|1981-08-08|Ancien sportif né à Bâle|Il a gagné huit fois Wimbledon|Ce joueur de tennis suisse a 20 titres du Grand Chelem|
Rafael Nadal|1986-06-03|Ancien sportif né à Majorque|Il est gaucher|Il a gagné 14 fois Roland-Garros|
Novak Djokovic|1987-05-22|Sportif né à Belgrade|Il a gagné l'or olympique à Paris|Ce joueur de tennis a plus de 20 titres du Grand Chelem|
Serena Williams|1981-09-26|Ancienne sportive américaine|Sa sœur est aussi une championne|Elle a gagné 23 titres du Grand Chelem|
Usain Bolt|1986-08-21|Ancien sportif né en Jamaïque|Il fait un geste d'éclair|Il a couru le 100 mètres en 9 s 58|
Michael Phelps|1985-06-30|Ancien sportif né à Baltimore|Il a 28 médailles olympiques|C'est le nageur le plus titré de l'histoire|
Simone Biles|1997-03-14|Sportive américaine|Des figures portent son nom|C'est la gymnaste la plus titrée|
LeBron James|1984-12-30|Sportif né dans l'Ohio|Il joue dans Space Jam 2|Il est passé par Cleveland, Miami et les Lakers|
Michael Jordan|1963-02-17|Ancien sportif né à Brooklyn|Des baskets portent son nom|Il jouait aux Chicago Bulls|
Shaquille O'Neal|1972-03-06|Ancien sportif américain|Il mesure 2,16 mètres|Ce pivot jouait aux Lakers|Shaq
Mike Tyson|1966-06-30|Ancien sportif né à Brooklyn|Il apparaît dans Very Bad Trip|C'est un champion du monde de boxe des poids lourds|
Lewis Hamilton|1985-01-07|Sportif britannique|Il a rejoint Ferrari en 2025|Il a été sept fois champion du monde de F1|
Max Verstappen|1997-09-30|Sportif néerlandais|Son père était aussi pilote|Il a été champion du monde de F1 avec Red Bull|
Fernando Alonso|1981-07-29|Sportif né à Oviedo|Il a gagné les 24 Heures du Mans|Il a été champion du monde de F1 avec Renault|
Barack Obama|1961-08-04|Homme politique né à Hawaï|Il a été sénateur de l'Illinois|Il a été président des États-Unis de 2009 à 2017|
Bill Gates|1955-10-28|Homme d'affaires né à Seattle|Il a créé une grande fondation|Il a cofondé Microsoft|
Elon Musk|1971-06-28|Homme d'affaires né en Afrique du Sud|Il a créé une entreprise de fusées|Il dirige Tesla et SpaceX|
Mark Zuckerberg|1984-05-14|Homme d'affaires américain|Il a étudié à Harvard|Il a créé Facebook|
Jeff Bezos|1964-01-12|Homme d'affaires américain|Il est allé dans l'espace|Il a créé Amazon|
Oprah Winfrey|1954-01-29|Animatrice américaine|Elle a joué dans La Couleur pourpre|Son talk-show a duré 25 ans|
J. K. Rowling|1965-07-31|Écrivaine britannique|Elle écrivait dans les cafés d'Édimbourg|Elle a créé Harry Potter|Joanne Rowling
Stephen King|1947-09-21|Écrivain américain né dans le Maine|Il écrit des histoires effrayantes|Il a écrit Ça et Shining|
Prince William|1982-06-21|Personnalité britannique|Il a été pilote d'hélicoptère|Il est l'aîné de Charles III|William
Kate Middleton|1982-01-09|Personnalité britannique|Elle a étudié à St Andrews|Elle est l'épouse du prince William|Catherine
Kim Kardashian|1980-10-21|Personnalité de la télévision américaine|Elle a créé la marque Skims|Une téléréalité suit toute sa famille|
Paris Hilton|1981-02-17|Personnalité née à New York|Elle est aussi DJ|Elle porte le nom d'une chaîne d'hôtels|
Heidi Klum|1973-06-01|Mannequin née en Allemagne|Ses costumes d'Halloween sont célèbres|Elle est jurée d'America's Got Talent|
Kate Moss|1974-01-16|Mannequin née à Londres|Elle a été découverte à 14 ans dans un aéroport|C'est une icône des années 90|
Gordon Ramsay|1966-11-08|Chef cuisinier né en Écosse|Il voulait devenir footballeur|Il s'énerve dans Hell's Kitchen|`;
