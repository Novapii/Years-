// titre|titre original|année de la première saison|1 si grande série|affiche TMDB|bandes-annonces VF|bandes-annonces VO
// une bande-annonce = identifiant YouTube:durée en secondes (0 si inconnue), séparées par des virgules
const F=`Lucky Luke||1984|1|3UtiRPf8K4Y2SC36qjhKLz9qCUB||9-pf-w95iPo:0
Napoléon|Napoleon|2002|0|7Mw5fkDwm1Pg4JLeUgP3SgoOsTJ||ETKnNfvgyus:0
Engrenages|Spiral|2005|0|t4i4wJCRUDkblYaqp3ln4vENQdC||_4VvsbjleE0:0
Kaamelott||2005|1|d6P4O0LzE4WFp4GnSkzauUTmC2P||W4RnjLTrv5c:0
Le Petit Prince|The Little Prince|2010|0|3VAfR3qjRM5S88YZbFlkaZrrAz5||IFwb0bo0faw:0
Les Revenants|The Returned|2012|1|x6B2UTMMU06GNzRgbDfaObuWFT6||5bv_5IBPVuo:0
Candice Renoir||2013|1|rRMnzom4uxM2MOzO84LODaUrNUg||CKFnp_d8yxo:0
P'tit Quinquin|Li'l Quinquin|2014|0|vt4seWy3jl4KbI0Um490jUSsMs2||uY6RU13X7E8:0
Dix pour cent|Call My Agent!|2015|1|3whFzxzeKuTIgPzm2c0pm5xAhEL||GzSSZRgnZdg:0
Le Bureau des légendes|The Bureau|2015|1|pWd0ajqIsd92tcQEgYBC7nMpOrk||DceoS_1QfuM:0
Miraculous, les aventures de Ladybug et Chat Noir|Miraculous: Tales of Ladybug & Cat Noir|2015|1|acrtAy8gmxcsEvrDP09MpMSCeDZ||04mqq9T6y_c:0
Lastman||2016|1|wr7ew7w2zg3g2xWuSexaKzGXzo3||fJ6CPq0H8IU:0
Glacé|The Frozen Dead|2017|0|kUzTRUCfu3RuNqmb6KEVqNFuIfv||HVBKIkiS3G4:0
La Mante||2017|1|qyZtFzKozN6oiIhCwctdrJwO50b||bYU7jp27L14:0
Missions||2017|0|ifz0pf34Y9n5vTBhVyncDo3fOKN||n6FdCk1ugwM:0
Balthazar||2018|0|98ZGgws85ybGSZ52NWx0iwbmXfL||Cy5h8BsQZOQ:0
Les Rivières pourpres|The Crimson Rivers|2018|0|ahVy85IlUQagmFkQrJxiJE8ZMC4||OZoEKBWWGEw:0
Family Business||2019|0|xj8rrY53f5RtrhoI2Zliz3DPU31||axYAgIVfox4:0
Il était une seconde fois|Twice Upon a Time|2019|0|rACSv2uaTHT9Szr3Ci5nLbTpp9t||085miFBDjfE:0
Marianne||2019|1|hpeaMzflHMEepUGiCjXld7lrnC2||q99hib0zS2M:0
Osmosis||2019|0|6Icp1ZemXeyzvqNe7xP3f8HVhzw||XKgKa7mlEqE:0
Into the Night||2020|1|na6fk6WculNrUPCPPQSPNjNyjvX||ZGosoC7q_po:0
La Révolution||2020|1|cSj4x6ZTTc8evF9NwE5pBjXclW4||IsxWB4IDTrs:0,_iGDpEKhFyY:0
No Man's Land||2020|0|fF03NhbT9fXEvN2kY2vXDwzxRLc||4oF92lXFpTM:0
Épidémie|Outbreak|2020|0|dwfYZrGs898pSfMU3IxR4fim3Nu||SZ1jdoSQFZU:0
Braqueurs : La série|Ganglands|2021|1|3E6IPkHH541ii41NKpU5loI4fcr||0VZ2Nbx8gHI:0
Caïd|Dealer|2021|0|dQstisZnYgpZc8FhpnpxH3Xs1KZ||uvgsDH_mjLQ:0
Disparu à jamais|Gone for Good|2021|0|cm44czNqZfPdKLfzr7k2Zf0K29w||-DUc1otr9XE:0,2_Ec4WlZva8:0
Les Schtroumpfs|The Smurfs|2021|1|uiOT3X9p9eB1V5QQeSP0yAIP5gV||dGdH8_P6e2c:0
Lupin||2021|1|h6Z2oogE4mJk2uffdtIlLhb0EHx||ga0iTWXCGa0:0,Y3tVDKuORi8:0
Mixte|Voltaire High|2021|0|tFHRyhFJ6hfeogSISSms3DotMj9||rKNuPDzF48U:0
Les Combattantes|Women at War|2022|0|avHGyKkWln2KiDDh6zyWJgq8xmu||g7g1QVJrK2A:0
Marie-Antoinette|Marie Antoinette|2022|0|hHx98HeZOPNCJjXXLr7WRoE4NeY||bK4D5qC_EW8:0,L3mWtb3MR0w:0
Parallèles|Parallels|2022|1|o259EJfN0tQl7smNXs7Rpz4t8H0||ksy3ZbTzMBA:0
Les Gouttes de Dieu|Drops of God|2023|0|t3OGrj5z0RSv7GaPxtcNneu2JCr||3_y2j72Cfe4:0
Liaison||2023|0|jwxlxMJxHW0TElgK6xnIOIwe9rb||KJXBdH1GfIc:0
Tapie|Class Act|2023|0|mOYqoV3mxrm1dr4FZ5liCtVQecM||zgpqvTsMhBU:0
Fiasco||2024|0|mxzF3PMICswCoPxHmkQVYV7XRkU||Og6DyU1r17k:0
Furies||2024|0|8sHKc6kNKjdhvHBP2c5zoSS16v5||b9K-nKECgxw:0
Paris Has Fallen||2024|0|ei1jnjJ154XN1E4q9JKEpuEImup||6HZ_mInIfk4:0
Astérix & Obélix : Le Combat des chefs|Asterix & Obelix: The Big Fight|2025|1|yiBvCHwN3zFBTENZrkhMqy3BClO||pPNrWvatXiU:0,bJnDJcoeqZs:0
Néro|Néro the Assassin|2025|0|cgzHLXOEILDwvj19tggt3ZLsfTF||B5Na9Ehd0QU:0`,I=`Les Pierrafeu|The Flintstones|1960|1|30P6ifagQ3fguTsI33KMmDLTAx6||EtYUAonE4Ks:0
Ma sorcière bien-aimée|Bewitched|1964|1|7UZVO1SclbgVWM2ELrwWGaS7i94||0oT208N0Xd4:0
Max la Menace|Get Smart|1965|1|AqhPucVAvnocglq5WYXbh6t9wuE||oBPYdiVAkyA:0
Le Prisonnier|The Prisoner|1967|1|1FtqAlj6jsBk25PKwL2NrgzdFSo||EhveNJZnfx4:0,xuzIOQIE9lg:0
Monty Python's Flying Circus||1969|1|hZtMtL8Pqv9FAMljN9911U4qBhI||YULeGnKPdbM:0
Columbo||1971|1|2JCD8vab3fircOU8cM2HJCxfv4I||8ZOHmz3bfAI:0
M*A*S*H||1972|1|6rhuM3oMoEWKxAdrm7IyM8oq8cC||QGHFJVJTjkI:0
La Petite Maison dans la prairie|Little House on the Prairie|1974|1|eVpvlqKZfEVsBOttNFTUyfPoA6K||3SFkrgW2i8U:0
Starsky et Hutch|Starsky & Hutch|1975|1|aBj5oTi1uibVcXDoCJeKseJNY2d||8WHQ2UWB2ko:0
Drôles de dames|Charlie's Angels|1976|1|jxyI5V4LZ5rHDrXv7NpPh4EBCAo||YbvNUH25JI4:0
Jesus of Nazareth||1977|1|dlGmVpZ2rpGRDZsSa64nzyu90xk||B5yg22Xqzx8:0
Dallas||1978|1|A1dupjBm7rXqBw2Dbz9WUsHoyxo||vuvmYYrfkIo:0
Salem's Lot||1979|1|yaztNZUErjSmrVsuXEZiuIVyVj2||3Xf1h5lPzM0:0
Shérif, fais-moi peur|The Dukes of Hazzard|1979|1|r9eXJUxP6zgrpCMEOJzaEXzXLsp||J4fjnmBlFWc:0
Magnum|Magnum, P.I.|1980|1|ht0dsKCZxbPawKdTPLeNtnnbxim||m9aGICK8TZ0:0
K 2000|Knight Rider|1982|1|t57NXzTrwp5rnPXiaX4BThrDxt1||jQfU1WIaukg:0
Arabesque|Murder, She Wrote|1984|1|3UxBFG4fiuZ0P9n2sCrjXh64Avy||xq9D_wlTcuw:0
Deux flics à Miami|Miami Vice|1984|1|b5kLqC6eDiA17nq3jr1Vi340Kns||gWQX0avgnlM:0
Clair de lune|Moonlighting|1985|1|yOetTNRQLPmlfO0k5377yhHZyC3||lDuCOPG4xqM:0,Bt1kFOONK6Y:0
La Fête à la maison|Full House|1987|1|7g0EyKsIaYjYw3gCIBKMHHE0Kcu||SDP7__2F1YE:0
Red Dwarf||1988|1|cU9RFlyvJXbzyCzCGRqRmZrTDZU||2bugSGlLDDs:0
Alerte à Malibu|Baywatch|1989|1|34t8WxHn1OcIVpcTxmjYmjX9tE4||V3YE977cSuU:0
Code Quantum|Quantum Leap|1989|1|ujIGP3e3V6kDQHRhjNYtUE3fHJi||aq-dzTREY4M:0
Hercule Poirot|Agatha Christie's Poirot|1989|1|6f4IVfbn8knb7RjdZlGLuW5guDc||_4ypEmJlfn8:0
Les Simpson|The Simpsons|1989|1|uWpG7GqfKGQqX4YMAo3nv5OrglV||_jgYEYERYFQ:0
Sauvés par le gong|Saved by the Bell|1989|1|9YC576fs6XQR2pfPDJn4kcmG8T5||b3RFPNzF32I:0
Seinfeld||1989|1|aCw8ONfyz3AhngVQa1E2Ss4KSUQ||hQXKyIG_NS4:0,SOsbYJ4CfTA:0,u_bArdgpin0:0
Tic et Tac, les rangers du risque|Chip 'n' Dale Rescue Rangers|1989|1|44VE1LaaZq4bZhMDo6Yi29NO4H||tLWp1NkuFTg:0
Le Prince de Bel-Air|The Fresh Prince of Bel-Air|1990|1|fJXzwxCVr2TEkhhKRKcih9o5DYK||_u6vYpbfCmQ:0
New York, police judiciaire|Law & Order|1990|1|haJ9eHytVO3H3JooMJG1DiWwDNm||RzN8cPlcMTU:0
Twin Peaks||1990|1|lA9CNSdo50iQPZ8A2fyVpMvJZAf||rFuKtJjhBCQ:0
Ça|It|1990|1|4ybQ6gopB3H3cu0seVZLznDnIKo||m5JO8wtNnzQ:0,iMspVKv56vQ:0,A4vPcP_tPQE:0
Papa bricole|Home Improvement|1991|1|sa3J2ZXeg7TiziuXGyfz99HdYDS||lgjgJnJCeYE:0
X-Men||1992|1|2OFwsFhAobczgJWnVdwd9oZAF2N||gh0KJImjkqc:0
Docteur Quinn, femme médecin|Dr. Quinn, Medicine Woman|1993|1|rF32uo83bzezkEUQ8VGarbCJi32||lNXvsza9new:0
Frasier||1993|1|gYAb6GCVEFsU9hzMCG5rxaxoIv3||d6rIzxICCio:0
Loïs et Clark|Lois & Clark: The New Adventures of Superman|1993|1|1LbPs6i1h4BKjVUwK5S9GjPCydi||Uxiu29masIo:0
Power Rangers : Mighty Morphin|Power Rangers|1993|1|qx3SJlAp2RK656TusqKx1qEqVMW||igDQns34c3s:0
Friends||1994|1|2koX1xLkpTQM4IZebYvKysFW1Nh||7BLgQ-vRcjs:0
The Stand||1994|1|o4Gb63aXRh5mMqGifYACixnxGkQ||qsMp2pZK-Cw:0,0HwSiCPs8wQ:0
Urgences|ER|1994|1|fuS63AoFTkprf8PFeL1f8z68zJr||q6Qgrb8lP4k:0
Neon Genesis Evangelion||1995|1|y2ah9t0navXyIvoHg1uIbIHO3tt||13nSISwxrY4:0,2o_9GjAs-sc:0
Sliders : Les Mondes parallèles|Sliders|1995|1|9cBXIPl83fE2yQusoEt6vMpSjIJ||7PfEmwy7wAQ:0
Star Trek : Voyager||1995|1|gNS5tRSG3UlXodCxznKKOKweqxh||b1PX9E2RsgU:0
Timon et Pumbaa|Timon and Pumbaa|1995|1|sn9PTOwI6ktLHZcysCrP8cqOw1b||5kxz2ScUQOc:0
Xena, la guerrière|Xena: Warrior Princess|1995|1|qjUn6GVZVDifLHB7bvVrgZsOfzE||VvwtBohkgto:0
Dragon Ball GT||1996|1|rLHhDpv6rrhuzBjNzaMRNv2fng||QilU-rhKjug:0,54EuQquTWgc:0
Le Caméléon|The Pretender|1996|1|76q5tPOPQkQYIuZu2SG6viZcp2b||70qpAt9fAiM:0
Sabrina, l'apprentie sorcière|Sabrina, the Teenage Witch|1996|1|nNhj3coHNVVJPVM7fm5PEYVTCMO||LwwSOH6dWUw:0
Troisième planète après le Soleil|3rd Rock from the Sun|1996|1|sUB4lZghNnwQywKqgjIfJsyBqI2||EsEKp5ba0Dg:0
Ally McBeal||1997|1|weS8htxS2j0EQ6jorK3WOR1dZpH||1zQaGWiaHds:0
Buffy contre les vampires|Buffy the Vampire Slayer|1997|1|y7fVZkyheCEQHDUEHwNmYENGfT2||-1v_q6TWAL4:0
Inspecteur Barnaby|Midsomer Murders|1997|1|pz7tsWxe0TTdfJnWPjZAEnrSl5M||ym8b4UJDqcw:0
Oz||1997|1|oTQ9PUnCgf9CimYeWuDGp8iaT07||fxGJyYb9_po:0
Stargate SG-1||1997|1|dQjmI7XxI47v8IM2MUysHG0LuU2||wSRS7c_UqaM:0
The Shining||1997|1|YTH851DpQxoWFRu9gAYwPM56Yy||tDBAVrXQzH4:0
Cowboy Bebop||1998|1|xDiXDfZwC6XYC6fxHI1jl3A3Ill||RI08P5SaJNU:0,QCaEJZqLeTU:0
Dawson|Dawson's Creek|1998|1|arT93dBemanftfWTcf9I0JRIlxU||ntxG68WJzuA:0
Sex and the City||1998|1|jfLp8gTfdi9d8onEFJ60kp1Bl1e||b58gZlXm2yI:0
That '70s Show||1998|1|laEZvTqM80UaplUaDSCCbWhlyEV||b1za7d3KvHw:0
Will & Grace||1998|1|aEaYdyHcpHN3fIXHhXHtXOs8Rtk||PbmZ39kEwGM:0
Angel||1999|1|7dRU3wdMJba3PedicxEYSks0oJx||rwgxne3tzZw:0
Farscape||1999|1|fCJx7cCXKOEkmCVIIyP8qk0Pb7Y||IvGmRULJ4R8:0
Freaks and Geeks||1999|1|tPqV63zcW6ZV0Hd48DMGb5UzQIG||E0oJ-uYWakw:0
Futurama||1999|1|6ZS8SOno6kTmWz4eQ8lX8EBXOMv||dUHzt5md1x0:0
Happy Tree Friends||1999|1|2rYqJg1OzaDlc5kiBK4IdgrELMf||-vZoY-6jaL4:0
Les Griffin|Family Guy|1999|1|3PFsEuAiyLkWsP4GG6dIV37Q6gu||J32iwo65RMc:0
Les Soprano|The Sopranos|1999|1|rTc7ZXdroqjkKivFPvCPX0Ru7uw||Q8cBFvpqmH0:0
One Piece||1999|1|uiIB9ctqZFbfRXXimtpmZb5dusi||1KMcoJBMWE4:0
Roswell||1999|1|47CaTpah62bxbAkWANDzZdJxkxw||kxuJJA4HQRk:0
Spaced||1999|1|igZWEYUohDxlLodq8RkeJa7jBna||IXx0pxPD8mY:0
Black Books||2000|0|uqSCTPmYHa8I8SiK0k6qgmK93Rj||3gy3C7cMNeg:0
Curb Your Enthusiasm||2000|0|mZqWmSq1M61Jlre3furVDSXvdrN||ltY335eAbOA:0
Dark Angel||2000|0|tAn7OUmhofgTnjEjesilFhIovVY||P8kkHMJyOYI:0
Frank Herbert's Dune||2000|0|iIf5XeuuBKPtG6H7MfWLirbJGrQ||7B1nfv65xQY:0,xYWJn2GolrI:0
Gilmore Girls||2000|1|gwtzCwU2wdLLf8oejQu2TINiWfQ||Ac47mma8XRA:0
InuYasha||2000|0|jgvW9n0EwKtq9nbztWhyTvvoqjS||UCFBsLagBPk:0
Malcolm|Malcolm in the Middle|2000|1|uftxEWbn3OSykTy4DX4BrdVeiuv||o6gPg-P5FPg:0
Queer As Folk||2000|0|mmhL30PonbrrpEOQH5OdyUguyMg||RIavR_pk__E:0
24 heures chrono|24|2001|1|iq6yrZ5LEDXf1ArCOYLq8PIUBpV||kyWafhzs6zw:0
According to Jim||2001|0|iNegoiByXFILSmBccfISNpVmTAK||Z380ZYOtoZU:0
Alias||2001|0|Dl3KIxWlSEvnXogNHxdXA4pbAk||aDxl2OIivSI:0
Band of Brothers : Frères d'armes|Band of Brothers|2001|1|pGzV187ogXzgJrvPRy2YPi29ofH||zDBUooZQzgA:0,aH06LWZs-Ys:0,KKRBAFlN5ww:0
Billy et Mandy, aventuriers de l'au-delà|The Grim Adventures of Billy and Mandy|2001|0|kbFIKt6NGppNr7OOn288A8gBObs||xismimhiYNM:0
Six Feet Under||2001|0|sCgzLaVlFy8KxtxRPvt1V5MNTDb||E3gYi-KvKug:0
Smallville||2001|1|mHZSq8LA5Dt48JjaOZ5tcPXQRVN||70Y32si4yb8:0
The Office||2001|0|oX2JKE1RzAONMbYlujHx0hRAJo1||piHDWVCRqu0:0
Firefly||2002|1|vZcKsy4sGAvWMVqLluwYuoi11Kj||oBZrZij2-g8:0
Monk||2002|0|3axGMbUecXXOPSeG47v2i9wK5y5||HQFrNB4LcrE:0
Mr Bean, la série animée|Mr. Bean: The Animated Series|2002|0|1V2PSez4pNZ9a4Bbomm7KZiQJ44||RYBfHE5xfvU:0,BhB11HSWsBE:0
Naruto||2002|1|Asv6ornwVeMxKUdA5ySLMrgENwy||j2hiC9BmJlQ:0,-G9BqkgZXRA:0
Rose Red||2002|0|5GvAUv97OhCLKkoK8ksEeWLhsMc||7vZlrlTbudw:0
Sur écoute|The Wire|2002|1|4lbclFySvugI51fwsyxBTOm4DqK||uDcQbk78CSw:0
Taken||2002|0|dFMBPZvgbvhnpCW8YfYakNB2xrT||ury6T7Ajuho:0
The Shield||2002|0|AfdZXqqlFsPUEfi6kWWWthxw7Nz||klSVH4dJrGU:0,8YiqPv3Ha68:0
Carnivàle||2003|0|5pKvfZ3qLuKJd8PQfKcPxN9jTO9||Io3qEXfuc2s:0
Dead Like Me||2003|0|92pJimSg6exk0Dt5u5XB1O5DZtz||cNHDFf1YLlc:0
Mon oncle Charlie|Two and a Half Men|2003|1|xgfjxyV3g1S68opzuvG6G87muDp||E7ap_eCWxYI:0
NCIS : Enquêtes spéciales|NCIS|2003|1|mBcu8d6x6zB1el3MPNl7cZQEQ31||BhtDgn31XZo:0
Newport Beach|The O.C.|2003|0|xDc6BMGDaeyalpSZ9KKk7RCBCz5||83luogMA61c:0
Nip/Tuck||2003|0|v5uEYpNbjGmJC59xqvmPW58aSTl||v6JdfGMQK98:0,J5j7aSh0UUQ:0
Star Wars : Clone Wars||2003|0|jKfAVTGkf9qpGPZ4E1pNKdW6vra||UK4IRLysIKo:0
Battlestar Galactica||2004|1|99PJSbcO2LeM10uOGWeFihNp77j||q2x14ZhEc9k:0
Boston Legal||2004|0|b0bXUCfpcsgQ6EVVmucU2G76ixT||WMKf88i6maQ:0
Deadwood||2004|0|fWwxYAuqY4Na7fKI3Qq2nFWCwG8||mFIojradr4Y:0
Desperate Housewives||2004|1|4qeI51jDzH81PpUUNaJCBrfm7f6||TRQ-Oor0pOE:0
Dr House|House|2004|1|3Cz7ySOQJmqiuTdrc6CY0r65yDI||MczMB8nU1sY:0
Drake & Josh||2004|1|udCvGctktHvvf8w51XyTPfcmzDa||NEKpuyOj4kI:0
Entourage||2004|0|kLKP8zrArBtBboGz3qJOuMGC7rL||XZ5wtKr3LWE:0
Joey||2004|0|bU5yBQsmt0CnIpi9z8zB3iL7ZHP||1IVku9VbHqc:0
Justice League Unlimited||2004|0|vRRvCUREeqqnp3hHdqep83eQjdP||17j-_SEuiXM:0
Lost : Les Disparus|Lost|2004|1|og6S0aTZU6YUJAbqxeKjCa3kY1E||KTu8iDynwNc:0,72kQIIDBIUU:0
Peppa Pig||2004|0|iwKVo3HlsyVNXCzFEkd0xHz3kGi||1dLn60P4ncI:0
Stargate Atlantis||2004|0|l0JYr2iqwId6VOmCV8dHzlIM6Wd||j7ZXaSMffjo:0
The 4400||2004|0|nWpatnVtPVxjsn7mMiRZNAalEMf||8Wey_sso-fk:0
Veronica Mars||2004|0|vOdJETEueGgUqJR4UvwTdUoJhvO||5KvBAa2PuVo:0,gwtVHhjQDhE:0
American Dad!||2005|1|eb9sH2am9IUSQ8GhXTNAVoujk8W||apr31MFjg08:0
Avatar : The Last Airbender||2005|1|9RQhVb3r3mCMqYVhLoCu4EvuipP||IyZ0xetSb9s:0
Doctor Who||2005|1|w8enSKCf6Zm0topeQ2XPccDqsqp||RYIu7Qlqh4M:0,MLn1IuAyKaI:0
Earl|My Name Is Earl|2005|0|57shLTTkHvhLUhyP1t0lNZPoAxD||LyAKsyDN_04:0
Esprits criminels|Criminal Minds|2005|1|gigxjNnACiXAfrwoMox5WJFgc0I||NTYxiJBbEZk:0
Extras||2005|0|oxiA2O4wRBCOzvfxYjNKZQuitQc||i8otiYmGJ_Y:0
Ghost Whisperer||2005|1|9ZtGupUFaHhws7mOcwhNTtRpRHC||OlWZ3epMaCk:0
Grey's Anatomy||2005|1|hjJkrLXhWvGHpLeLBDFznpBTY1S||qbkEtYz9acA:0
How I Met Your Mother||2005|1|b34jPzmB0wZy7EjUZoleXOl2RRI||cjJLEYMzpjc:0
It's Always Sunny in Philadelphia||2005|1|o0tMMK33JqmtpcWw0H41cEr9xQB||blLAdGYPhiQ:0
Prison Break||2005|1|wnmNPaLvhnMeOqnWlhNkYCZxtda||AL9zLctDJaU:0
Rome||2005|1|xLy4fhXUPocgMyFNPFac3tY4jwY||rtUQqiIa0oI:0
Supernatural||2005|1|u40gJarLPlIkwouKlzGdobQOV9k||yy96yJjkvjo:0
The Office||2005|1|7DJKHzAi83BmQrWLrYYOqcoKfhR||-C2z-nshFts:0
Weeds||2005|0|gKUsBTa5b0GY7U4iWBseeBalfjO||qZDIH2gbJMM:0
Death Note||2006|1|tCZFfYTIwrR7n94J6G14Y4hAFU6||NlJZ-YgAt-c:0
Dexter||2006|1|q8dWfc4JwQuv3HayIZeO84jAXED||YQeUmSD1c3g:0,1UJz0O2NjOo:0
H2O|H2O: Just Add Water|2006|0|kHWkoxEarJjIXUenEnJFr0i2Drp||wqHED34TcwU:0
Heroes||2006|1|lf0TcOkheYUZKpeh7c8lqJHNk5O||9AX6aXFdTkc:0
Jericho||2006|0|a57H9UsS388Av2LSLKO9inNmY7j||sJ1JDxD2ZY4:0
Mickey Mouse Clubhouse||2006|0|gHtEhlAZHxMawOiPq7JoKwkmETQ||FNV_evY3yGI:0
The IT Crowd||2006|1|qZXkBoOUYzvKI4UCMzDQ5kqWHjh||MwwTfkXk7U0:0
The Lost Room||2006|0|ixfo1ysvboBxYehdDDC9D0T3Q33||aweBDN7l4eU:0,DfWrECLnFYU:0
Torchwood||2006|0|bv7C5r7QyXGsaMxvU40FVY7SvrD||HehXywNUp6E:0
Burn Notice||2007|1|o2fnD3SNiQjGVgA2C3ezaeh2HK||oFtYEe39RUI:0
Californication||2007|0|jPqOY8cq9KXQN4bD7zJGHCNvcb4||gQ7yaQhXJAI:0
Chuck||2007|1|vEZvGVVMjk1TRs59nfypTI5lAXj||gSaua8MSDzg:0
Gossip Girl||2007|1|mRvSUuU1VQQkZZ578jKJpcUCuL8||m3Y7JEYrAtg:0
Mad Men||2007|1|7v8iCNzKFpdlrCMcqCoJyn74Nsa||m7NChV93LBw:0,B8b0B2-hvhc:0
Naruto Shippūden||2007|1|71mASgFgSiPl9QUexVH8BubU0lD||22R0j8UKRzY:0
Phinéas et Ferb|Phineas and Ferb|2007|0|g6TidT7be954rrzPPBTIXkSmfXj||th9hxCGH_ms:0
Skins||2007|1|1fC7UYY12Cy0TzNEjzV2K7gxPgi||7FKPoVNtmK0:0
The Tudors||2007|0|7wmyiVEhmJ7OUvwBIsvOFqMa0q9||qTiL8pgNqhs:0,WXNf9dxnQrM:0
Breaking Bad||2008|1|ztkUQFLlC19CCMYHW9o1zWhJRNq||XZ8daibM3AE:0
Dr. Horrible's Sing-Along Blog||2008|0|wPXpC4AJHlwnVk5AtlBgsd0497c||mXI3obHfwgU:0
Fringe||2008|1|sY9hg5dLJ93RJOyKEiu1nAtBRND||bkxJ0DojPJ4:0
Merlin||2008|0|8eR5Jg7CxsuCOEBU5wW0opObxpi||iPxq3myiQF0:0
Sons of Anarchy||2008|1|kiy8BHtIHAslh81rvFcZ4wbNGdY||Gr9_lvMuYrE:0,paBZJJXUEtg:0
Terminator : The Sarah Connor Chronicles||2008|0|vkMRWrVrNeX42ruRV5Q15mlBACG||GVhElUwt4Tw:0,i0fXTDI1egY:0
True Blood||2008|1|ktEp6fzL4xzCWsSVtrcH8JaQNQy||3Wk3HSiX-vQ:0
Castle||2009|1|diXBeMzvfJb2iJg3G0kCUaMCzEc||xjrObBtzGYg:0
Community||2009|1|3KUjDt8XY7w2Ku70UE0SECmv1zP||C4W4L9TLJa8:0
FlashForward||2009|0|7iu2HJ8ZSNbBgFLi42JNcuPjBax||YVbtHAZsSYs:0
Fullmetal Alchemist : Brotherhood||2009|1|5ZFUEOULaVml7pQuXxhpR2SmVUw||RNwNA1M8A94:0
Glee||2009|1|62T2vsZYTje3KhdCsiLR1K1RFJW||KGSRXwnp0aE:0,Z5O28G7TgOw:0
Lie to Me||2009|1|2xpQxwsGYtdGDrmLvCosTZ0I54R||jXytQOkNaq4:0
Misfits||2009|1|1yjmRIp8A92FlAw5JpouQ50ATUA||VsBYXLYNZlE:0
Modern Family||2009|1|k5Qg5rgPoKdh3yTJJrLtyoyYGwC||rbpTUPisA78:0
Parks and Recreation||2009|1|5IOj62y2Eb2ngyYmEn1IJ7bFhzH||5IZWeAwdJ-s:0
Stargate Universe||2009|0|dHOaOZGUhnoRXeK9mhYeSRPh59H||z6HvUGXjNnc:0,0HyD3aKFTkA:0,Vw5bawnzc-w:0
The Vampire Diaries||2009|1|b3vl6wV1W8PBezFfntKTrhrehCY||RO3Qp_XdR0w:0
V||2009|0|b2w3vq0uvfmahS6dB41WeWByhVy||eFCaTbj4_2c:0
Band of Brothers : L'Enfer du Pacifique|The Pacific|2010|1|x9Y1IMFdY8Ma222KcQadFEau0EB||e99B80crU3E:0,yneubg7c_D0:0,smoNSbMs9Yo:0
Ben 10 : Ultimate Alien||2010|0|n4KwrlUKO9S4GvOdZzmnz4zOxx7||Xq3kj0gOct0:0
Boardwalk Empire||2010|1|kL6SqlVPpfAof2nQbh1VxkUuXBQ||SPlBxJs3npQ:0
Caprica||2010|0|wGCdHYsx0aY5Z5236XTC6JQMpNn||rVbqyBgH_n8:0
Downton Abbey||2010|0|7HgDYRYjym4BwbhKaqTQq771SKb||EOM3y4P8TEM:0
Haven||2010|0|aceumwROgphFLSyOXFfijaoSZJE||YB4v6fRVjf0:0,r8W4IshO8uw:0,SU0tNeu6zXY:0
Hawaii Five-0||2010|1|sIdCKlmM2nU4akIvFQaAIiU8YES||xy30TGdaEAE:0
Louie||2010|0|ubWj0BLRV1UDP8ELnTr2is2Wl0Y||ax9ewlkKXt8:0
Nikita||2010|0|762vNuJRCKv4Dw27cSza77YTvJz||ySr1u6jguHQ:0
Rizzoli & Isles||2010|1|kuCNyr4XVQ4MZWiNjVS6DypE988||XAFH3cs88ew:0
Sherlock||2010|1|7WTsnHkbA0FaG6R9twfFde0I9hl||gGqWqGOSTGQ:0
Spartacus||2010|1|c2GKN4VHCj1dnjFMANRpGkCVBae||yHxn8mTpAJU:0,4WXDJPaHuR4:0
Ugly Americans||2010|0|lGwH9KWYhU16ZYyNX7mz30M0J1U||-BBVrKLV1F4:0
Victorious||2010|1|5YJT7qzswtdYhOGfLulXtBhUcl1||XwoSe9OfM9Y:0
American Horror Story||2011|1|x2c3AvZeTyNehRZXabTojAxfDuR||nLJR2twdK00:0
Black Mirror||2011|1|seN6rRfN0I6n8iDXjlSMk1QjNcq||di6emt8_ie8:0
Bob's Burgers||2011|0|iIHsQe3Qjs3NH62HdamyQEPeqTR||GDcOfvVVyzE:0
Falling Skies||2011|0|uP6p0aWcIpYwA0HjY4bYR4naz5g||SjroVVhe8G0:0
Game of Thrones||2011|1|1XS1oqL89opfnbLl8WnZY1O1uJx||BpJYNVhGf1s:0
Grimm||2011|1|iOptnt1QHi6bIHmOq6adnZTV0bU||2rVy3RBJmNo:0
Homeland||2011|1|6GAvS2e6VIRsms9FpVt33PsCoEW||KyFmS3wRPCQ:0
Hunter x Hunter||2011|1|i2EEr2uBvRlAwJ8d8zTG2Y19mIa||d6kBeJjTGnY:0,D-51-3Dpio0:0
My Babysitter's a Vampire||2011|0|bBH0zyyMblIecCWgc4zDGT5KaNA||Niu08EyiLL4:0
Once Upon a Time||2011|1|u95scYysMZvBoekSLmMNJjeqXcY||Rga4rp4j5TY:0
Person of Interest||2011|1|f8aIvYk5h7Z8EP3dinCmVgQFYow||WYDWSNMTauQ:0
Revenge||2011|1|qx7XytRgg1F03NN5BoK8jx3Cyft||R1C8ygebkng:0
Shameless||2011|1|ifo31fMWLmyOVpdak9K0kY4jldQ||9tvkYS5cA58:0
Suits||2011|1|vQiryp6LioFxQThywxbC6TuoDjy||85z53bAebsI:0,cUnkjEIW2-o:0
Teen Wolf||2011|1|f8vfN4ziStFVcTp8n6WYLftad5c||BmHM5eUp9w4:0
The Borgias||2011|0|y6CHDkNDhswuaqwQEC0wgC7MMox||ItLou92CsEM:0
The Killing||2011|0|3yiwAUNGn1rsPSVmFgVwPVJFtYf||OkbfvPeH3G0:0
The Secret Circle||2011|0|3MwvNMhD9xpf1exlSfWgVm4sOF5||TpDO8JR-s58:0
Unforgettable||2011|0|6NsNh4qDhYiGp7SiHyk0Ec3Dns6||uBx5UKGiaQg:0
Wilfred||2011|0|2cUYCkmHEWsxaNiVTQnFqxyq5Ij||GBmf43IacZY:0
Beauty and the Beast||2012|0|6rZ2I1xRemLORb65spepVmsvnf7||57SLGErGaFg:0
Ben 10 : Omniverse||2012|0|Re9I5tauOspaJxYCIqRqavKT4F||rg_rjuS2_SU:0
Chicago Fire||2012|1|r915sk2JpthZSjHEgZKifWxgo6L||IIeSDILTE5M:0
Continuum||2012|0|s2rTk8cNuaeyaLhrd3PIKCFyYZ9||lk_UElPrW6A:0
DreamWorks Dragons||2012|0|gFhBIF8oXjpdVk1NbI4kP4l8LAe||KZdyn2ofCXA:0
Girls||2012|0|ikyT3hnELofnYRsPIqVGgUhDbOT||k4tY-2PTFPg:0
Hatfields & McCoys||2012|0|ts6NhSkyn1GS3ZXYE7Z2jRUHRnT||8Hg9mvE1FA4:0
La Légende de Korra|The Legend of Korra|2012|1|dZgYvSfuh1YHDrJuILlVQ5oA2hF||E7pZvihpgyA:0
Ninjago : Masters of Spinjitzu||2012|0|beKgqwruOGmVAvRwRvfuOcXwl2Z||tIuGSfSKZPE:0,NF5fQWgvb0E:0,6Qz4Z_54UbE:0
Revolution||2012|0|pNyg4V6kuDstSSxk6Q9GgaBn4B8||c3cMGHC-4ZY:0
Scandal||2012|0|4XmF8PMSqtHCGNoL15oHbjr5ZuO||PhOR6DIS_Ho:0
Slugterra||2012|0|hbAHSGKr0aJStev8w5ebWWZboh1||snaYm8GAXjk:0
Souvenirs de Gravity Falls|Gravity Falls|2012|1|pnoGOBtkffH64hhI5GPdsQ218d1||yfUDIPUETUg:0
Sword Art Online||2012|0|9m8bFIXPg26taNrFSXGwEORVACD||C8Jl_-b7ju0:0
Teenage Mutant Ninja Turtles||2012|0|n0DN6kJf0kGeuNFUYLT6eZe5ERR||neexNjauRZA:0,XK8EOD9buLc:0
The Newsroom||2012|0|pOC3DmU47X98Sv5vaPnmgjG30eY||wC8ovJYAU3U:0,lB944ODCK24:0
Veep||2012|0|cdd78fGdaA3EbK2ToZRWcaaB1fx||--Mo61W9e-8:0
Agents of S.H.I.E.L.D.|Marvel's Agents of S.H.I.E.L.D.|2013|1|gHUCCMy1vvj58tzE3dZqeC9SXus||T3T-evQZiQo:0
Banshee||2013|1|5nXFiz8Rn8eezVjSTZBd7HmnF1G||VI7haj7HTCA:0
Bates Motel||2013|1|xXKcfZE7ulYxgjjYv51s0zDG69s||oYMtWUbmOW0:0
Brooklyn Nine-Nine||2013|1|A3SymGlOHefSKbz1bCOz56moupS||icTOP9F17pU:0
Da Vinci's Demons||2013|0|sR8m3EUxmRJi4S9u5sfBDRLce1Z||vgg9nnALFGA:0
Defiance||2013|0|4Xo2D2MX8v4FoHi70Y9jEghJGUI||wxD4uQZLCDI:0
Dracula||2013|0|oQUU8LKVl10ejpxJC0qfsSuPZeF||fpQjrTwAHWw:0
Hannibal||2013|1|pbV2eLnKSIm1epSZt473UYfqaeZ||RuiklpUQ-p4:0
Hemlock Grove||2013|0|sjGOYM7GTG03aWUZIFOUiFDTeoL||rlZUsPcChgI:0
House of Cards||2013|1|hKWxWjFwnMvkWQawbhvC0Y7ygQ8||x1E8PSGcyqI:0
L'Attaque des Titans|Attack on Titan|2013|1|hTP1DtLGFamjfu8WqjnuQdP1n4i||luYOt2-c2TI:0
Liv and Maddie||2013|0|j5iGTENbOfCHjZJ6cCrhBVdxER5||TuWfzr93h0o:0
Mako : Island of Secrets||2013|0|pyo0V8p2RrBCUx7bAVroOssTRR9||6wAYI2du2Gs:0
Marvel's Avengers||2013|0|aVYPq7FSvsdNQOXVIFnndXJPCXn||30Gy8Q8wQMo:0
Masters of Sex||2013|0|bC42ksckQpjfck2BZ5McaEDN4pk||VS1fn1LWGfk:0
Mom||2013|0|kIi3T7X0kmiV9vGDme146P2d979||tSKzFgS07dI:0
Orange Is the New Black||2013|1|ekaa7YjGPTkFLcPhwWXTnARuCEU||vY0qzXi5oJg:0
Orphan Black||2013|1|tjFYkWMafg71sihs1aa7IDx17aS||OcnIQeWY6MA:0
Peaky Blinders||2013|1|vUUqzWa2LnHIVqkaKVlVGkVcZIW||EM12mcTEI88:0
Ray Donovan||2013|0|cwJ6nLNvX62By0yoLYWFhRelPkF||7fN5uBZXpLw:0
Rick and Morty||2013|1|WGRQ8FpjkDTzivQJ43t94bOuY0||WNhH00OIPP0:0
Sam & Cat||2013|0|8zL3NVH0owqVDxKvlnG3Df5aWuT||d7cZLsJrRAM:0
Sleepy Hollow||2013|0|2RHj62XneYMCRPAyQrEIrKVij12||RmX8-OLJsM4:0
The Americans||2013|0|w1UBlxEXhbKe8sp0fxFZh7MqTce||7bWt5H2bdlA:0,Cji8AUsEBMc:0
The Bible||2013|0|cqGupIDrTHosdGTm5N0V4qMrZyf||FGrnFM6ZaWc:0
The Blacklist||2013|1|4HTfd1PhgFUenJxVuBDNdLmdr0c||JGBIimq1I3A:0
The Fall||2013|0|fm7nN3nUADA7JGgnFNlOWpXn1tf||tP5Tl04gv3g:0
The Originals||2013|1|keJOhJXGiLL54EW6QocbyvQGquA||GXrDYboUnnw:0
The Tomorrow People||2013|0|3EavFY6TuhDm4ERbDGrZ1oEqB57||vUfHbwdbPzw:0,zDppJEzqg3Y:0
The White Queen||2013|0|8dB8lh4OeQZz0A3gDu5aKwm25kU||_N98ojUqInk:0
Top of the Lake||2013|0|AdJGimYaqSXINsa6pfx1L7yBsvr||TujPm45jhLw:0
Under the Dome||2013|1|fwH0ePhd7m3swtCuFeubtR49ZTd||f_Y5YeYrqUk:0
Vikings||2013|1|bQLrHIRNEkE3PdIWQrZHynQZazu||7rcozIVtujw:0
Ascension||2014|0|lBfc0PXqQkRYTmIyN2fmbhy365e||AJqQ4OdPcAo:0,GI8LacrdS3A:0
Black Sails||2014|1|mZcSwrDdw6cdOVgXm496DgwrQcQ||rT2Y5jjBNpQ:0
BoJack Horseman||2014|1|6JFWzlChcGgLiIUo2COgNlWGFKy||i1eJMig5Ik4:0,QxIXxrUQKYw:0
Constantine||2014|1|gQ3bA1DBKyZwkDCHJFEAT0MkKpu||vtbinTXw9-s:0
Extant||2014|0|nFwqHXoP1FxFbd8G8dY13y9bfAX||hzMnAJ2y1kU:0
Fargo||2014|1|6U9CPeD8obHzweikFhiLhpc7YBT||FXIeYKlMA_0:0
From Dusk Till Dawn : The Series||2014|0|pAfTOb7lHvRlTa86jw99nM8iU3K||PHgfbUwKQNY:0
Gotham||2014|1|zLpSNnVoL2bjQdc1PcaHUPUzttP||0d1zpt6k5OI:0
Haikyu!!||2014|0|rBXEmHQaYoIAyOWRpu8v3cBGKcT||KhZG9Uw7PxM:0,JOGp2c7-cKc:0
Halt and Catch Fire||2014|0|AtKo2gANo2QBgZN9ebTAa8hXnvv||pWrioRji60A:0
Happy Valley||2014|0|xZK5iQSrn2mouZEk2PwyLPCwa4u||TXdBMaocR_E:0,GeSSqcgzWss:0
Helix||2014|0|7goT0IcsXjRo9fdMlWKr6ZRmaNP||q53RBBImXMk:0
Henry Danger||2014|0|f3TEP5SROTpL6e520ohhSNbUv1E||fn-06vvRebo:0
Jane the Virgin||2014|0|DRRHgvsNEfBloMgIP8bBw4zi4E||3JPNVHRNCrY:0
Marco Polo||2014|0|syYTHCBvFlobr8eJjQMKAjrn9yV||X47BB82s5AI:0
Murder|How to Get Away with Murder|2014|1|bJs8Y6T88NcgksxA8UaVl4YX8p8||VHKRO7rSbOs:0
Outlander||2014|1|bxBmfyzK0ARF9hqf2pbFWsddH14||YnaqypyJDHs:0,KAS01FFj1fQ:0,9hKRRq1aPO0:0
Over the Garden Wall||2014|1|m3lU8n7WxzMecxKZcqhq5y5ESy||oAQZB98wewY:0
Penny Dreadful||2014|1|hQSdrXBYTbLGHYDIseHkBOPXTgL||GpuvMyY4J9Y:0,rOM0rziqEY4:0
Salem||2014|0|sS9pnQSjH2COeBvhRalfyZlN4TJ||xyBp01IVem4:0
Scorpion||2014|1|hzeirSF6bRjssDh5JFrm5WRwFLd||l4QFpheS_JQ:0
Seven Deadly Sins|The Seven Deadly Sins|2014|1|gxTojpKEOtue85EEFlozwRbDXwJ||wxcvbL6o55M:0
Silicon Valley||2014|1|4ptpmWBVD9HY9hMh8Cbs6SMiy7p||Vm4tx1O9GAc:0,69V__a49xtw:0
Sonic Boom||2014|0|d8m6CBrCjcLsIH8iGV3sKdLkoAg||cNaZ01Ys308:0
Star Wars Rebels||2014|0|eLrScs6Bs26JMcS8hiZhf7YRROr||xg5YN3LAGw4:0
The 100||2014|1|wcaDIAG1QdXQLRaj4vC1EFdBT2||aDrsItJ_HU4:0
The Affair||2014|0|8scKJeu6GoxMqpt7UO5aMeU0TOn||bPTtrScW3-E:0
The Flash||2014|1|yZevl2vHQgmosfwUdVNzviIfaWS||IgVyroQjZbE:0
The Knick||2014|0|oeEqDSIVOi6q0GcZj8L9Q6G7fGC||Z880Wxny860:0
The Last Ship||2014|0|xH529hDtPxhslAEeCrN7gD64ZMX||Re5TAK_qC18:0,4gZ6bpIjeLs:0
The Leftovers||2014|0|NKJdryIFHr245Umq6gXsf7oULW||rKtgMEKMoiU:0,FLT3YUALJno:0
The Librarians||2014|0|jnEzRcKFqaSXLAP87gVKTXawwGg||dmZ8oDL63mY:0,8zh87m7vP00:0
Tokyo Ghoul||2014|1|1m4RlC9BTCbyY549TOdVQ5NRPcR||vGuQeQsoRgU:0,I0-yFnbPdj0:0,iSgFFY87Rg0:0
True Detective||2014|1|zYqVTiHK5ZajYcNzAW7qWte5NWS||fVQUcaO4AvE:0
Your Lie in April||2014|0|rRjfH3ckTYz8z8aSkJshFL4VyK9||PcMRAe-6zds:0,3aL0gDZtFbE:0
Z Nation||2014|0|gXfeDMkEcHoYBvtkbU11g3F81b||iqbHm6RTHHM:0
12 Monkeys||2015|0|w5u1PqBYfDyfrlkxADTA38jYG3I||wZNcVYqnCFw:0
And Then There Were None||2015|0|xbcGTnlxszacXztaOdY2hu5TI7K||JyPeQM4OgyU:0
Ash vs Evil Dead||2015|1|9tNtSk46s3f1ePr59p0JG6uacc8||-Yq3jeOmxSk:0
Assassination Classroom||2015|0|qf0l0nQ2t06Es3cSXflqx6l6vsJ||kgNkGohA20k:0
Ballers||2015|0|WyIazPyjmcFMC42nWEpI0jr56x||OQOJwcMCAqI:0
Better Call Saul||2015|1|zjg4jpK1Wp2kiRvtt5ND0kznako||l1xIGfVFb-U:0,NWbrE9HxucA:0,HN4oydykJFc:0
Bloodline||2015|0|uEaqgEjAShqrziUia4XBzvXXGXP||7f-FpB_GoGE:0,de50trNEvf8:0
Bosch||2015|0|lQPwNJ6DRpmRfTrKy8A94c7IvU3||vuVAP_4TQEY:0
Chicago Med||2015|0|9eym662FRJJb9wdgCiDKPDciZzf||U2NZ7G02e40:0
Daredevil|Marvel's Daredevil|2015|1|QWbPaDxiB6LW2LjASknzYBvjMj||jAy6NJ_D5vU:0,VK1mrTQd8D0:0
Dark Matter||2015|0|oWYOFBvIMkW64n51uD4mdje6k2u||h6nwpNgPejA:0
Dragon Ball Super||2015|1|qEUrbXJ2qt4Rg84Btlx4STOhgte||ycaU9xEEdi8:0
Dragons : Race to the Edge||2015|0|y5sNfaTvWR3ObILyf9uV6deAcKT||N7Xor_F2A0M:0
Fear the Walking Dead||2015|1|l7N9aS6VyYvjelKoCB2eZge0Qky||WDxew5SguVw:0
Glitch||2015|0|po8xF3i0A3YbkXRDM64JdgFI8vd||pYub7xwhWYg:0,swBhgvAAOnA:0
Grace and Frankie||2015|0|3aD3PaSeF8eHJFLliLlWYw4EcPt||CDv6PRi1SgQ:0
Halo : The Fall of Reach||2015|0|4etEBLWOyO7Z6pkPhNAxJTRWeXU||L-74vtGi4bE:0
Heroes Reborn||2015|0|bHSkrlwjJgHq8Aa6AdDJvWuSI2X||sNHB90si0es:0
Humans||2015|0|iBjjSGgnjAQBSQGO9pYIh7Gp2PO||BV8qFeZxZPE:0,8sm23e0a5_w:0
Into the Badlands||2015|0|jtceMKMxHSriLFUGAUfqHsW7uCo||5KyHy4KRvIc:0
Jessica Jones|Marvel's Jessica Jones|2015|1|paf9wL3mOW9LT3ZjRxXqJcjeMEv||nWHUjuJ8zxE:0
Killjoys||2015|0|xnQ7WVAxlk9UAVWDLDeYGTKRaOf||FoLJK2Gng_o:0
Le Maître du Haut Château|The Man in the High Castle|2015|1|xhoDZbMNeyCA0BGPZQsdIiO43Dp||hzz_6dmv03I:0
Limitless||2015|0|l5BERaKn3ozRTLhoylIiNwMDvax||QqMe6pwSfIE:0
Master of None||2015|0|AcJM86PhgHAfbrF4dMKBaqO3cHV||JwnEXjrsIKc:0
Mr. Robot||2015|1|kv1nRqgebSsREnd7vdC2pSGjpLo||U94litUpZuc:0,xIBiJ_SzJTA:0,N6HGuJC--rk:0
Narcos||2015|1|rTmal9fDbwh5F0waol2hq35U4ah||RNWAKZzgbp4:0
One-Punch Man||2015|1|dT10AxJIXVvRwFAew4tt2RhzJrD||Poo5lqoWSGw:0,2JAElThbKrI:0
Schitt's Creek||2015|0|iRfSzrPS5VYWQv7KVSEg2BZZL6C||W0uWS6CnC2o:0
Scream : The TV Series||2015|0|cTRUcUnAydqboYfis0IhhY1edDt||qqzgSjZQlLo:0
Scream Queens||2015|1|yeayXZYSU8xdmC8i5g5jTdxeggp||wufDF80AgBg:0,i6_LwI-hUms:0
Sense8||2015|1|kmyvlQ9QKzgdZY31rXaUlgCnzrB||iKpKAlbJ7BQ:0
Sneaky Pete||2015|0|nNpcea9lLHI4iv8QpOIvHveVnT9||KCM-I4j-Rv4:0
Supergirl||2015|1|cFO65xb0xiXKqk5BmgHawCXB1i0||G3feO7J7U9E:0
Superstore||2015|0|2tpY5qIYwH85njvjI5BnH4VNA6p||NgZXnTZbF3g:0
The Expanse||2015|1|8djpxDeWpINnGhjpFXQjnBe6zbx||ydKmedH336Q:0,M0QwBp_da28:0,8X5gXIQmY-E:0
The Last Kingdom||2015|1|8eJf0hxgIhE6QSxbtuNCekTddy1||WxPApTGWwas:0
The Magicians||2015|1|A66dZN98BPEYeFQAhNdNCIXa57d||2CPCoqF1F0U:0,3-OJQF9XszY:0
Unbreakable Kimmy Schmidt||2015|0|eMFHl0HyLg7k04OVeE4xPvT6XhY||Hl4bOuGNMwo:0
Versailles||2015|1|fMqCRNpc2FadD0n7vJLRmlS0aEt||cKitLlBgE0k:0
Vis a vis|Locked Up|2015|1|1kH9u5DkoDUuIlhFFWjz9VSlKhC||ceNKwOvSVm8:0
Wayward Pines||2015|0|mK9MowBCPEn7RbsDXqN0MxyPc4||RsQ9Fl0VCkk:0
We Bare Bears||2015|1|3xWzlLZ0kAD6SkVZTekFM9lxZyP||Pc7_-y4g2Lc:0
iZombie||2015|1|q4nqNwAhzVR7JuYctrWJvUWz3xR||UQhzQDW4L84:0
11.22.63||2016|1|1fH41ccMKvgDTbbcCxWWH6fznah||2QIShmtBdto:0
American Crime Story||2016|0|dtIS3Qk8ny1FWQLiuJ77MTDX5bZ||ZT0m9MBCMDo:0
Animal Kingdom||2016|0|rzvdKrnSRKPFI0pgqMQknDPpRC9||eJdywN-g-YM:0
Billions||2016|0|edwYPQdZE998d748AdwWLsfy0rl||_raEUMLL-ZI:0
Bull||2016|0|r6bM2rNjSk5b9gWBOOKCVgKbjc0||zKcPXkh4ftA:0
Dirk Gently's Holistic Detective Agency||2016|0|q8oMpXPEAUJJ0KztsRs5K51T2lo||xwQxEH4s1wQ:0
ERASED||2016|0|EljUwZJhpuYfVuSfqY8Pt1xxpH||g8tTxuO1oIY:0,TZzMOC-4k6M:0
Fleabag||2016|1|27vEYsRKa3eAniwmoccOoluEXQ1||I5Uv6cb9YRs:0
Frontier||2016|0|mhIeCeYgG4WJHNzaw2EyRpvmGX8||2J5wTsYAh94:0
Fuller House||2016|0|gp9u9KgxQmk5zKBcup5J8cslikd||_n3MhMY7EgQ:0,N9y61eSRPM8:0
Goliath||2016|0|b7ygC3GRaq4xc0nkWdGnydtMfvD||qpXDykYC6Qo:0,3rhynm3kk18:0
Legends of Tomorrow|DC's Legends of Tomorrow|2016|1|AcEFDh272YVTR6B6zrrusk8BjJG||fdoi9uyEFPM:0,_j_mEixBPMw:0
Lethal Weapon||2016|0|grGOtTZ0OfNQoWnNtdJOiY1LB8e||cXZdEmvcFdU:0,axMqvtJ7Rks:0
Lucifer||2016|1|ekZobS8isE6mA53RAiGDG93hBxL||X4bF_quwNtw:0
Mars||2016|0|xlT7aBrVqrRVnlaHQLCW12q3NK9||4tIXHLC24aY:0
Mob Psycho 100||2016|0|vR7hwaGQ0ySRoq1WobiNRaPs4WO||nTze7vAdRpM:0
My Hero Academia||2016|1|phuYuzqWW9ru8EA3HVjE9W2Rr3M||wIb3nnOeves:0,EPVkcwyLQQ8:0
Preacher||2016|0|ey1WQajA25E5sFGHSApcqSWUSEc||UNgI2sRzr8I:0
Queen of the South||2016|0|rzdC5EHkkKJE6OPVdh6gT1pR1c9||txqu2WoiqT8:0
Shadowhunters||2016|0|66YHvvVduC21xcMXPpBBF0ywyVZ||nA6nGwUwLt4:0,eECpvsVgW3s:0
Shooter||2016|0|oMmqtafm6Rdlka1ejJeC9BDWzyO||X2x6IR3FhbQ:0
Slasher||2016|0|A4j6zNyypLbsn0vJfrajlgNazc5||ePqLWOnwoUs:0
Stranger Things||2016|1|uOOtwVbSr4QDjAGIifLDwpb2Pdl||mnd7sFt5c3A:0
The Crown||2016|1|1M876KPjulVwppEpldhdc8V4o68||JWtnJjn6ng0:0
The Exorcist||2016|0|gcXOCWdv0ulNxEqV6jvZcUdZZRa||5NH3ffAp9aA:0,9wj62u817FA:0
The Good Place||2016|1|qIhsuhoIYR5yTnDta0IL4senbeN||9QxRbzFk3zk:0
The Night Manager||2016|0|1MccRnw41qQjREuZkovqP2UX1i3||g-ZcaKdvML8:0,ZoJ3lu03jug:0
The Night Of||2016|0|q13XJHdnsmxQL9rXRcnNDrZGHjO||Z5uv7_ysu9M:0,556N5vojtp0:0,ozyG4UCXmgw:0
The OA||2016|1|rueY4slMeKtTGitm0raFUJvgaa5||DvHJtez2IlY:0
The Shannara Chronicles||2016|0|yzoaoBSMww5D22Kfrd2LEJumIzl||rCr3z_sTSNU:0
This Is Us||2016|1|huxmY6Dmzwpv5Q2hnNft0UMK7vf||ViBgNO0FpmE:0
Timeless||2016|0|wFaS9kROwztTWNxIKBbOLwIgApV||zSYZJGAGvww:0
Travelers||2016|0|aUVeyeyTrQrSFuUkqLCT8FtV7pp||99LZwZmSoNo:0
Trollhunters : Tales of Arcadia||2016|0|gF03zm8x9B10QyPZyzc8Vgc8lqx||J2oNgZlbSKI:0
Van Helsing||2016|0|r8ODGmfNbZQlNhiJl2xQENE2jsk||xmb06mAD0pE:0,wLtMUUUQhIg:0
Westworld||2016|1|8MfgyFHf7XEboZJPZXCIDqqiz6e||kEkZdgWu7mM:0,IuS5huqOND4:0,eX3u0IlBBO4:0
Wynonna Earp||2016|0|qnIaDelA81dmFaXrhpz6M6dpGSD||sELkEMNgv6E:0
You Me Her||2016|0|kVl9dbJ2KWJ17Red01EWDC7fw11||zc9pCi_f28g:0
Absentia||2017|0|t3yVaAlmCLBwbqTrKGcWHwuCmkh||Fftes25GYrI:0,rmUiKuFmaI8:0
Alias Grace||2017|0|m6ChYjCPMpzAPzR7jm0omLbu9hS||A-fofQ9VpPQ:0,3ImCEOk3f7s:0,M_ubH90kigo:0
American Vandal||2017|0|hMbVY6f4zfUcX0xf2jo3xZFdrMp||m3tkFOtM6go:0
Atypical||2017|0|kNif3eZAjQ7qU3Ol9E7zo0kjPMo||ieHh4U-QYwU:0
Big Little Lies||2017|1|b4HNJOc2N6SGyEhf2RagdpAKBK6||8XgMvMpvCFI:0
Big Mouth||2017|0|1Zio9w1tAd3r5Gu4d9AzTSx2hnT||hk_BoK0OwZs:0,rcfKg23Xf_4:0
Black Clover||2017|0|kaMisKeOoTBPxPkbC3OW7Wgt6ON||QwNWY6z93O4:0,uaDeobqouGQ:0,UObxDQOyhhE:0
Castlevania||2017|1|ubDtIBwdS9b29sBofAkqWz3PqkT||m3jNb7IdJHQ:0,iIMrFnl5NiA:0
Dark||2017|1|7CFCzWIZZcnxHke3yAQiGPWXHwF||ESEUoa-mz2c:0
Future Man||2017|0|49mOgAEa4eKpPsoBH8UvvXwEMDT||7wgNIKrlYh0:0
GLOW||2017|0|aqQlgRgUwVTfbdxe33vfDEMiCa2||wnKEoXbBTEw:0
Godless||2017|0|ePOD0ofGWFDTbZR84QhM7kpYMPX||QxY86L9Y2bs:0,4u98XY52Rbk:0
HAPPY!||2017|0|t17TmixmWhJeIC4ytLfis6frLYf||H4gFlDn6c0c:0,6KoL3R1Hcro:0
Iron Fist|Marvel's Iron Fist|2017|1|4l6KD9HhtD6nCDEfg10Lp6C6zah||f9OKL5no-S0:0,0sEJeWB3RA8:0
Knightfall||2017|0|5T3VJOF4ti3ep6JXqSgyzSGdv0h||IWJMrwu_nh0:0,F9dtepkeR0I:0
Legion||2017|1|xhJtYVTsdXQCIlB5hAXkMCPUG9y||4SZ3rMMYBLY:0,31I8Y_ET9xI:0
Les Désastreuses Aventures des orphelins Baudelaire|A Series of Unfortunate Events|2017|0|qg7WXAatXyQq6zO3SnWnRJEayeZ||Tup-5yOcJuM:0,DHyxlzHudoU:0,IMlkSMbYiAw:0
Lore||2017|0|xNixoyzlSfJVy3Lp7AB1Vwrg2Va||TPnuT2TLvLQ:0
Marvel's Inhumans||2017|0|zKfGip55oJ9tdzhyd9ayGyFFhuo||xU9Z6cKsbY0:0,1sYF1SXcWqQ:0
Marvel's Runaways||2017|0|zceMrfO17AQkeWJZNra4O90s1vE||jwgUGF_pqMk:0
Marvel's Spider-Man||2017|0|dKdcyyHUR5WTMnrbPdYN5y9xPVp||dpQFQgZPKfs:0
Mindhunter|MINDHUNTER|2017|1|fbKE87mojpIETWepSbD5Qt741fp||evdxH50J3rs:0,LR3G1lWbnUU:0,CYl14aLjkg0:0
Mme Maisel, femme fabuleuse|The Marvelous Mrs. Maisel|2017|0|aslKQXXydNQxSBvP7zzsbaNTIlF||fOmwkTrW4OQ:0
Ozark||2017|1|pCGyPVrI9Fzw6rE1Pvi4BIXF6ET||5hAXVqrljbs:0
Philip K. Dick's Electric Dreams||2017|0|tyaNrGepu4HbkjLFkK6vgua1vgn||470TG3AdA1A:0
Riverdale||2017|1|d8mmn9thQ5dBk2qbv6BCqGUXWK3||HxtLlByaYTc:0
S.W.A.T.||2017|1|ttzrYMdsKWR8PTRLw7uo4noqaOJ||Zopy34r5lTY:0
Snowfall||2017|0|y7ntzl7msiaS6o7dvDbNG7XFYcR||0yCoLNmhJWM:0
Star Trek : Discovery||2017|1|xwpOHgym48Ftz7fbJq5te5xoiwu||oWnYtyNKPsA:0,hC7IMj7WFyE:0,O2cSP25ye6g:0
Taboo||2017|1|om1wVOuEtwH3krHutIWO9sJzkS5||r9QvSry2-CM:0,W1fiijqrKuc:0
The Defenders|Marvel's The Defenders|2017|1|49XzINhH4LFsgz7cx6TOPcHUJUL||jYvHxEEgrPA:0,MAbjq7ydKDI:0
The Deuce||2017|0|tKFUwmue5g45rthZOyYWd7l931y||LwH7hhltwH0:0
The End of the F***ing World||2017|1|f1OV9xEJCZVYcYSDRr5xOD8NJw3||SqILm2JuHx4:0
The Gifted||2017|1|nshCqszjTNuqhrB53vrSqWO18sE||3pDdXYf3nfc:0,4I_htkGJAZ4:0
The Good Doctor||2017|1|luhKkdD80qe62fwop6sdrXK9jUT||lnY9FWUTY84:0
The Handmaid's Tale : La Servante écarlate|The Handmaid's Tale|2017|1|eGUT7j3n3rn5yGihlCgwUnD70HV||81PyH5TH-NQ:0
The Mist||2017|0|iwDmsffJ5qYBxiGTPdwgIKTscKu||kya_uqiSQOY:0,YKe3znDCEMY:0,QlXoDnWYWZw:0
The Orville||2017|1|78xnHh9H5wYcUeZoB0bt1UgInAW||cYRL93Ayp_g:0
The Punisher|Marvel's The Punisher|2017|1|tM6xqRKXoloH9UchaJEyyRE9O1w||s4QV6OZdmWY:0
Young Sheldon||2017|1|kidkbZRBGbsEIrX7pODRSKi9ipl||FStMMcj-RiA:0
9-1-1||2018|1|6njUqsd3By2mJsdZm1P0moPLzs3||_8MHJfUMqPA:0
A Discovery of Witches||2018|0|l7MUpFAE8UEWYnO2Uv7SFtdZ2OJ||i3OF4u8NOGw:0
Altered Carbon||2018|1|66rKwpSexUZ3yTv5lBS1bjU4Ykk||sm_SlyHGYfE:0,M8PsZki6NGU:0
BAKI||2018|0|j4bL0G8h8k49MuXKYfZqhXqk2rI||1fSp8NJEw34:0
Barry||2018|0|j1XpwD11f0BAEI7pX6UdMhUVX2F||BKaL8jiAGuI:0
Bluey||2018|0|b9mY0X5T20ZM073hoa5n0dgmbfN||2ZtG5Ba6iT0:0
Bodyguard||2018|0|5DUJTrHTRLHLCKWriPhdusQogAv||tLfLU6-9lxY:0,jZj4M_Qz-mI:0,BPL0oegknJw:0
Castle Rock||2018|0|6dnUpv9ghx84pgxlMOb4uuJrWDs||Qnevxf_Lop0:0
Charmed||2018|0|doXHjfOtEmX8kEq1tsMnNqq9YLZ||wswvNZveNHc:0
Cobra Kai||2018|1|6POBWybSBDBKjSs1VAQcnQC1qyt||xCwwxNbtK6Y:0,xLtYmhj-0Kg:0,iIaVdlcDRA0:0
Derry Girls||2018|0|btIm8LOtm2qgHIA2IHmQJvD1Mju||UFmFuXH0IRY:0
Disenchantment||2018|0|1WynayCqKRzrl4cFZR8NOfiDwd6||pz4qyXjTbr0:0
Elite||2018|1|3NTAbAiao4JLzFQw6YxP1YZppM8||QNwhAdrdwp0:0,FxPI5fOP3tA:0
Final Space||2018|0|cf4chvwB40cEpsagSrRaEIqBFoG||KTXIIOzyyE8:0,F9I03XXepiU:0,4EHbt_kSkG8:0
Good Girls||2018|0|wpgg6G3UHXepH2Zgpt4W60d6gxR||EXJdwEtqaSs:0
Homecoming||2018|0|6GTzd7ZeivgBOrIn45720nsq0TU||9WJSdpE-sJQ:0
Kidding||2018|0|oYqvxrvN5PVd4Kvp46LnXVl42nW||M-gLriq818Q:0
Krypton||2018|0|kMMWb4zIZKBnO3lOpVBXCL1BeNI||JvSZKB2WNKg:0
Kung Fu Panda : The Paws of Destiny||2018|0|x4yvmIVuXxYKfTlgRtSJnGC1Izs||WD0WmYwlcDI:0
Legacies||2018|1|qTZIgXrBKURBK1KrsT7fe3qwtl9||xHHM5VTATJo:0
Les Nouvelles Aventures de Sabrina|Chilling Adventures of Sabrina|2018|1|yxMpoHO0CXP5o9gB7IfsciilQS4||R2gbPxeNk2E:0,Ab_rXrgk5R4:0
Maniac||2018|0|kCNl4QPstAqChFD0NnLpbDFG8ul||L6cDDmk-O5A:0,dQZPp5ED1VI:0
Manifest||2018|1|eTemCphrglLKrXOsNRhYezHA7H9||I1hNAIzkQWY:0
Marvel's Cloak & Dagger||2018|0|pYnRJuBPEqZO1o4fcxBTgmKNHfy||rg8PPGBu3gA:0,hjCTXdo8zTQ:0,-DFyIbP5yvE:0
Narcos : Mexico||2018|1|aXwMx8OvRFMfI1RmkbJm6Bq1jVg||BoDrQ8JktVg:0
New Amsterdam||2018|0|jsH4AeGZn5Q6h314A3OTUHKxHhR||4pmG-c-P824:0
On My Block||2018|0|w6oviv65UEducvjAdH3sYYaxdu2||us_AXwJKjjY:0
Paradise PD||2018|0|desSj4kx0y9p61vm9QBE3Wm8GxK||EWSIOBbzuSE:0
Perdus dans l'espace|Lost in Space|2018|1|y8NJnTXzb4rio9uvVYFVrXEMofU||fzmM0AB60QQ:0
Safe||2018|0|lrA2SSoWp3zzb0MBdjWKCVN0qEF||KxywNVLAf5o:0
Sharp Objects||2018|0|1SGovj2qDdkJexvhFiXllj9EYfu||-SGkL_Z3DbI:0,_v8Fm3O8cp0:0
She-Ra and the Princesses of Power||2018|0|y6YLtlnV5FGh3Mhs5SUc80IQSV5||GsGMkAWB6lY:0
Station 19||2018|1|3gs9wBsvv1GJ3EzLheh5yGuTQis||T8rZHWgYpyA:0
Succession||2018|1|z0XiwdrCQ9yVIr4O0pxzaAYRxdW||OzYxJV_rmE8:0,75Bz8gYuSYU:0,6h9u5FCfAzk:0
The Alienist||2018|0|zUd4RPbfHuB1zIG2iNI5bdZcQo3||YtzgFRBvRy8:0,8oyf8Ecwo-Y:0
The Dragon Prince||2018|0|d7PIRa6ez7ZEl9D4JUrnSsmcnVD||PWEtCsi3Eo8:0,7HWcff0YEPM:0
The Haunting of Hill House||2018|1|38PkhBGRQtmVx2drvPik3F42qHO||E9RP7j6ltHM:0
The Kominsky Method||2018|0|vnK8b6bNl1koSthTGbzgMPnh7Ky||x1Xe8NRwSiY:0
The Purge||2018|1|9CaS2XFd0Db42grzzVBnWcSkrbg||jEnUda9Dt_A:0,tSrBTW-4_0o:0,7qQuitbH19Y:0
The Rain||2018|0|bBBpi5pgOEZlCOgx2q116oPdJnx||st6r-8mLW_o:0,P2gI1Cp3na4:0
The Resident||2018|0|2IkYQJlT26yXef2iot7dhRtavSC||zfexbFwCBnE:0,WoXUrkwRrwc:0
The Rookie : Le Flic de Los Angeles|The Rookie|2018|1|70kTz0OmjjZe7zHvIDrq2iKW7PJ||8BPlx6eK1vc:0
The Terror||2018|0|bKkOcso0YuCBK7dixkn3VSd0dUr||OPos66MpHe8:0,g7CmXNUcxTo:0
Titans||2018|1|8e6QiSexmYKaiHGPvbhaFMmQEhc||9xIZoih_DaE:0
Tom Clancy's Jack Ryan||2018|1|cO4py3L3q5GNPrA0qr1wVDrosK1||1KsyZF590NM:0,Kwd4wYyyHYo:0
Yellowstone||2018|1|vOYfRZ0NpUK5hG2CB2dJFnYJlGe||suobrMPBLlo:0
You||2018|1|oANi0vEE92nuijiZQgPZ88FSxqQ||ga1m0wjzscU:0,7ZtRnIwv_FY:0
After Life||2019|0|6eJf4h9XcvqK64vbx27EFlLVURm||eIGGKSHMQOM:0
Another Life||2019|0|htazQ0cPoloL5SJ2bqOCKh9UTcc||qAtBbgtMnZ8:0
BEASTARS||2019|0|sh9iNWkleOjEHRHj8WPHhmMi8HL||qU46kgtDExo:0
Batwoman||2019|1|pBpxKiitMuYXvtsXNSzya8DKKzV||mPMjcNKsHTE:0
Black Summer||2019|0|d27fZpY8jSZDOs1k0JCL0RY0b94||tQA1omPJN24:0
Carnival Row||2019|1|jyhxT10e2z9IDsKoIQDKhyxSQJt||369LHB9N-Ro:0,KOzl_gpelmU:0,GWl39o7RSg4:0
Chernobyl||2019|1|hlLXt2tOPT6RRnjiUmoxyG1LTFi||s9APLXM9Ei8:0,PMlwjCID3Io:0
Dans leur regard|When They See Us|2019|0|oPv3nNtkuc6EPEql5lgdOuQNHuG||lN9iHSaFJm4:0,YyoSErErnCE:0
Daybreak||2019|0|AbnOGmAe7harXNwRAz7XywpHr8F||6DdZc7uTYu8:0
Dead to Me||2019|0|mAj18PHeACxqcrEus4pD8pksRmB||BwYBw1raC2o:0
Demon Slayer|Demon Slayer: Kimetsu no Yaiba|2019|1|xUfRZu2mi8jH6SzQEJGP6tjBuYj||gxM1j64w4fk:0,VQGCKyvzIM4:0,6vMuWuWlW4I:0
Dickinson||2019|0|dDdcAfHBZ6Aalv53iR6o35CSLWA||iBMeB6xG4rE:0,_GtV9V0dBgw:0,6DiO48qkKmg:0
Doom Patrol||2019|1|nVN7Dt0Xr78gnJepRsRLaLYklbY||6tTM9nbRk5A:0
Euphoria||2019|1|zvVt4xPUDR6SglHvUa8ECg8uREV||UR4Pxgnm-GA:0
Evil||2019|0|auRAAVxlyT6YACql96UdtnpFHy3||6ytxpqFTkS4:0
For All Mankind||2019|0|JP3DItWMbrrLiKR5AYUfpsNf2b||HZS9M52Bd_w:0
Godfather of Harlem||2019|0|avhyzJycLNi3nXov2lREhDkP3ik||rnWpzJX1lEU:0
Good Omens||2019|1|omgCpyBV5sUT8AkeIcEwdPPgKZC||On0RbFjh8tI:0
Harley Quinn||2019|0|9Dm1SEh8Wxt8LNNg02exHQ595zg||mT7A5-oxR3o:0
High School Musical : The Musical : The Series||2019|0|2KmbFkZD42I8Q7IZy4WxmZm9W6O||ZUiuOk7zSBQ:0
His Dark Materials : À la croisée des mondes|His Dark Materials|2019|1|g6tIKGc3f1H5QMz1dcgCwADKpZ7||APduGe1eLVI:0,1yuIE1OYnVI:0,eudsYr0iER0:0
Kingdom||2019|0|AsICtiVtz4icMQQRwDvOzfaTzjK||Bmhqw0F3q-g:0,4l-yByZpaaM:0,wdDKLeKiFaU:0
La Quatrième Dimension|The Twilight Zone|2019|0|aEuzZqJTEH9E4JwQyv8JtuCu22B||29_gA_GDGvE:0
Living with Yourself||2019|0|fLo2TqZ4UHHZU0UJbhi3lraCJNu||gm1pIZT09ek:0
Looking for Alaska||2019|0|9Sf2xUDLU0gyJfwDvmXhIqIzgrj||qo6Psg-RzNw:0
Love, Death & Robots||2019|1|vL5BQvXH96cJzmNK5n7QliQxy90||wUFwunMKa4E:0,ghJkKclfpjY:0,HA16mcJylmI:0
Modern Love||2019|0|cP9CJ9nvPT3cnnBSlGFgwq7odIR||650Mt63HIBU:0,KJKshx401_w:0
NOS4A2||2019|0|gnosVTTRTCqooJuipwU6C0bgOGf||Raa_3mohaTs:0,2qFQgH0Im1U:0
Pennyworth : The Origin of Batman's Butler||2019|0|mEHMfWe7pCWMelEkdrtRvVULopT||cIvOHGIzCd0:0,aThLUgsI9-E:0,H2y4qdiT4vo:0
Primal||2019|1|mf12pRakr3eYdJtv6klQtoznnbU||V4UN616BFDA:0,0KFyVu514DY:0
Prodigal Son||2019|0|sp5BL7O4SnnTnXf9ECNrXbJQyqt||OoZ_te1Xa74:0
Raising Dion||2019|0|nydKXBiLn4vpL1d5o1utbPKYdii||Z6koPaImHzY:0
Russian Doll||2019|0|1ju4vQ1EwlIkQxEgWiYmxOs3iBG||qPELCYFK-Wg:0,YHcKoAMGGvY:0
SAINT SEIYA : Knights of the Zodiac||2019|0|yzfjuIkWzO0ImMEgg9fMHDzR3JP||qoS_gveqRqc:0,RNA4E3AuGIk:0
See||2019|1|lKDIhc9FQibDiBQ57n3ELfZCyZg||7Rg0y7NT1gU:0,03RAKJipMeM:0
Servant||2019|0|plsSSobmPSSz4hm8vYMXeIVkJJP||N1cOR0sRRIw:0,lnYIcec-Ofk:0
Sex Education||2019|1|bc3bmTdnoKcRuO9xdQKgAbB7Y9Z||Hd2ldTR-WpI:0
Steven Universe Future||2019|0|WtYiQk6432J0jCi61UQzLFtCCX||ceN2b3isjFI:0
Swamp Thing||2019|0|dD3HcMczLC9wNvfNzx4pZVyl6q8||xVnHZ5SF1Jg:0,mhtqTUZKzfM:0
The Act||2019|1|vb1sQLC2MqfCPOFqHd8SyVsyDVB||Y_5fqDZCjQo:0,eoXVu1ddDns:0
The Boys||2019|1|in1R2dDc421JxsoRWaIIAqVI2KE||CD46c08MsHg:0,NilteC-7jeM:0,FG1EByNnHUU:0
The Chosen||2019|0|dqVUFuNrMFWt7uGNWlpo91VKYOI||cZQn-LHGQSc:0,X-AJdKty74M:0,K1-FoFj8Jbo:0
The Dark Crystal : Age of Resistance||2019|0|xnMJ7mBC8Jx4emaj7TE4TU0Qm92||a3_owZfYVR8:0,zSV42j8lccg:0,OGzVYyV_Jsg:0
The Mandalorian||2019|1|sWgBv7LV2PRoQgkxwlibdGXKz1S||aOC8E8z_ifw:0,XmI7WKrAtqs:0
The Morning Show||2019|0|y9x2R87yt2U616736NJrP0d56dt||iJjp5p51Cow:0,BeXtt2X6nDk:0
The Order||2019|0|yMPjmuSd5Fac8YMNOwofGALQWjR||iD-cFgDDuqM:0
The Passage||2019|0|np1jcUOCjTGpoIzKwCnV35zxu5B||6rJ64J-gSbY:0
The Promised Neverland||2019|0|oBgRCpAbtMpk1v8wfdsIph7lPQE||eBwApg_nAvY:0,JIcjo7XVlOY:0,CV0p9X8878k:0
The Spanish Princess||2019|0|eRa9wsrvRiutt1xocfX2Wzf47sN||xQp27JgzJpg:0,-tQeJvoYx1Y:0
The Umbrella Academy||2019|1|qhcwrnnCnN8NE1N6XXKHFmveJR9||0DAmWHxeoKw:0
The Witcher||2019|1|AoGsDM02UVt0npBA8OvpDcZbaMi||ndl1W4ltcmg:0,cSqi-8kAMmM:0
Unbelievable||2019|0|jHOrNJNM03Lsjdw7nsw7TlqBOhd||QTIkUzkbzQk:0
Undone||2019|0|s1TZYhSTk6Bv7qqGc0233P3KQrA||6uWCNHQgfnc:0,QgyYtPq-4hw:0
V Wars||2019|0|njOxOfBp0d7DgdrMnOH1VugC9yZ||M1kuAdVKvuE:0
Virgin River||2019|0|oHEqfmSWR4Ex4V4AJyUn8HGHHnt||DMNjH5MlQXc:0
War of the Worlds||2019|0|yThmbQkxSzW4HHdAaoj8RYHFH3i||oEFfIc5GzM4:0
Watchmen||2019|1|m8rWq3j73ZGhDuSCZWMMoE9ePH1||7RhBjI9dPe4:0
Wayne||2019|0|z8E1ZKTDhz477wjkT9ttIRmiVOc||sP0AXfYlg8E:0,PFOtvHtyW8s:0,1VGn5qpP8NI:0
What We Do in the Shadows||2019|0|wa3ZQE9kLnqwN3vQ0NNjg1NPsCa||EGQChk9zGyQ:0,u1QPvEgp6Js:0,okxXf9OcBRI:0
Why Women Kill||2019|0|fI3E1G5N8oimMeyYn5UzWRT2cST||rFYNqmKdaoI:0
Years and Years||2019|0|u1FBsyMH9Tx7K5yzMnJsYRvNEKQ||lSOo4_7Pccg:0,SY41jhIP_xI:0
9-1-1 : Lone Star||2020|0|BOTITv548LYGB4xRD3rHfbwkqm||bn6E3EW0NuM:0,5BQkQtSR0tA:0
Adventure Time : Distant Lands||2020|0|tw673pIwR0fou0fpfjymm52YIKV||7J9V7JxxA-k:0
Alex Rider||2020|0|7VkzkvA0XckUClWrlkt4fnmTrkL||wFYq8eqpQw4:0,KA2P1hw56Kg:0
Alice in Borderland||2020|1|Ac8ruycRXzgcsndTZFK6ouGA0FA||EEJ7nUvXUYA:0,49_44FFKZ1M:0,rQePKoNiPxw:0
Amazing Stories||2020|0|3R5V6R3t1ZVtU2ZpTQT21GNgceb||8sa8EDeb3eQ:0
Animaniacs||2020|0|wmPZzLov9OhiknK4jW4qE6mgvHf||fNCDu4nmt8M:0
Avenue 5||2020|0|inSe4HBqnwIoeqoChGlagVs0avG||w8Zr3f-_Ft8:0,qD66KWwFBNA:0
Away||2020|0|lkT776mSvQ9wZ8wkYsnpQuogp10||3f_REapPwio:0,52y_1eC0UgQ:0
Blood of Zeus||2020|0|zXRR5tgGLtKrRmuN4ko9SLAdCiZ||9JAQh544RHE:0
Close Enough||2020|0|8aNYMcMyhv1m0MKibgCVmJrAeLs||3sfQehgUUFQ:0
Cursed||2020|0|wrLC5kx0nEq9U0MyJD7dnOT6m5F||6XelS6fQbuo:0
Dash & Lily||2020|0|eqBW1sqUxtOf1arBUAWNPJP5msD||244pC49kX3Q:0
Defending Jacob||2020|1|JTmkzwSDRiS9nvSPwpDB9fmZj2||XQfeoRLvfqU:0
Devs||2020|0|uv63iNWOh69bSJYJQZjiX6n8B3m||Fp9LMsI6uJ8:0
Dracula||2020|0|5SqUNnExnN7Cr8rzyTXJTWmEMHn||fokdvaYR220:0,IC9TjMNqPEo:0
Emily in Paris||2020|1|c0bkO416OU7YGdOFktk45H8REgL||lptctjAT-Mk:0,p4Okq1Wdpg0:0
FBI : Most Wanted||2020|0|uwTNBqFrEur3EtK8ofWbtGXMQOP||_h3NFrBsJAM:0
Gangs of London||2020|0|fVgwa6wGw9ddGM5O7mqrrwB6gHK||VoJ_yZqhmAg:0,SZRVEFtHaHc:0
Hollywood||2020|0|8AvVBcuCpESqdQicuX7s4WOGo1V||Q3EASLgzOcM:0
Home Before Dark||2020|0|mt4P2epJrSaqrlkMP9fTUKLP9OE||jsONbsXCuSg:0
Hunters||2020|0|mjsz10d1abJXZwT9b8CTgniRJh9||HBGkjmfIzAw:0
I Am Not Okay with This||2020|1|kf3yX0ILNlLJ42X3lX2iYJ3QRp6||BmXxfsZPeu0:0
It's Okay to Not Be Okay||2020|0|8XSJfLeImX8NszDUFnK1lbseCi8||89i-Fn2CqQg:0,50ek4HQo0Bc:0,auR8z0SML0M:0
Jujutsu Kaisen|JUJUTSU KAISEN|2020|1|fHpKWq9ayzSk8nSwqRuaAUemRKh||pkKu9hLT-t8:0,VpO6APNqY1c:0
Julie and the Phantoms||2020|0|m6uNY62Rx6gpUkC7urCOrOTlaj2||H14cBj0qO6Y:0
Jurassic World Camp Cretaceous||2020|1|nkCbCmlwjwT6QL44DqG7qE9ch8H||CRTIrK3Kku8:0,TKJwbsx1BSc:0
La Chronique des Bridgerton|Bridgerton|2020|1|uXTg565ahu9RwonCX1V2Hex1NU6||gpv7ayf_tyE:0,sIsKen3y-mU:0
Le Jeu de la dame|The Queen's Gambit|2020|1|zU0htwkhNvBQdVSIKB9s6hgVeFK||oZn3qSgmLqI:0
Little Fires Everywhere||2020|0|7EQQMl0mp8L0hMxAUZNfoCh1Tkb||Go8iGMDSaoI:0,hmooazhNyOY:0
Locke & Key||2020|1|zuxGfRKziGHPogipnEXXykdDmyT||_EonRi0yQOE:0
Lovecraft Country||2020|0|fz7bdjxPColvEWCGr5Kiclzc86d||eEvK1Zwi9XY:0
Luz à Osville|The Owl House|2020|1|rhzwpJBhi2WkfihXndS1xUdQlzB||1W1FFiT51lg:0,nPdz1F7U4eE:0
Messiah||2020|0|qXWSlaizMJ1czYUiVxhgUixVdgJ||mjLWuzGVyew:0
Motherland : Fort Salem||2020|0|s2dBDw3ns9rss51ikDtcINehMQM||QASwXRDVBVY:0
Mythic Quest||2020|0|7QxQlpqEjx3vRpEtuh6Y0R6eY9O||50Yz1apB7iw:0
Never Have I Ever||2020|1|hd5fnBixab6IzfUwjC5wfdbX3eM||HyOCCCbxwMQ:0
Normal People||2020|0|c4mk4EQVIM11yd3W43DDdqDazDU||x1JQuWxt3cE:0,UmjBAjsLMms:0
Outer Banks||2020|0|ovDgO2LPfwdVRfvScAqo9aMiIW||pfY3j-3uQhk:0
Penny Dreadful : City of Angels||2020|0|w8lrENZZBMHTUpXNUlxt81Ks7G2||_WqFMwMiF3I:0,oi2h1Zfr7fs:0
Perry Mason||2020|0|5QcaEyfSbJEmiaxf7ch8nBl0GO4||xnN7JFOjyoQ:0
Power Book II : Ghost||2020|0|8rbxvwGpPd9MWjdhAoSBj016cns||XkTP1QTRWDA:0
Ragnarok||2020|0|37p95Lpe7mfVX86ZcVr7TisAHPn||7H9AaiBLHCo:0,Sg5kqygFpJg:0
Raised by Wolves||2020|1|mTvSVKMn2Npf6zvYNbGMJnYLtvp||mRMVtm2voVA:0
Ratched||2020|0|mDakjPhBYXIKSgeDiWl7hBzvsrD||ZU9ZtlkSnnE:0
Self Made : Inspired by the Life of Madam C.J. Walker||2020|0|2TMkFGAbsTfN3DHJu5AemEpdcEE||yYDJvnDfB2w:0
Smiling Friends||2020|0|q3CSxl3G06MBc73TpHWwBYYTPxL||mQuaAHB2W9Q:0
Snowpiercer||2020|1|exKzfiKzMdQBHrdd7zNmKauJkbg||TugLb10GtXI:0,7lFMpmwn_hQ:0
Solar Opposites||2020|0|nuBD4dlO7gfg4RhW0sS0pTeiYRc||tLjo8IQLa9o:0
Space Force||2020|0|zgu3p4NvisS8CI68cUfBKbvAvu8||xcXKD5PrWwI:0,bdpYpulGCKc:0
Star Trek : Lower Decks||2020|0|i7Em3r7KCyNfkOwMkyqN8UMvK8S||V3RkBKedKWw:0
Star Trek : Picard||2020|1|nIlAKIrLKxOeoEnc0Urb65yNCp||eA-GJNebJj0:0,RZ9lvNHQzLQ:0,KbXy0f0aCN0:0
Stargirl|DC's Stargirl|2020|0|JJxVsQPPiuLcArALotMHsCubeo||9MyzBTmEQDo:0
Sweet Home||2020|0|ovLdkMclsr9NjkfRPgMaGDTHyGk||7rI56NmD33Y:0
Tales from the Loop||2020|0|56D0QFyLhrRp1ZTBz8Gw10qtZas||1htuNZp82Ck:0
Ted Lasso||2020|1|5fhZdwP1DVJ0FyVH6vrFdHwpXIn||3u7EIiohs6U:0
Teenage Bounty Hunters||2020|0|gFtJaWcLAJJsSzfuWcLSeAS8aVl||S5cjOh1BjaE:0
The Baby-Sitters Club||2020|0|afyG6cPl0jeV3SwNwyZxRG0Q9wd||vivBx21jYC0:0,6G9BoFUqMrs:0
The Great||2020|0|tpz9UQ3hUwYufNcKWVW00FCjWyc||EZ0miUsNFx8:0
The Healing Powers of Dude||2020|0|oM3TaNKBnq8O8cDcuhrDUtY6pDk||eW5gYTuHjd4:0
The Midnight Gospel||2020|0|me3kxfiFRkdto6SmDQv0nczjfmP||0kQWAqjFJS0:0,kQJQ3i9HafY:0
The Outsider||2020|1|aMiPwPQjQI1EZN3xP2V0sSU37dc||eNDKWr3Xmjk:0,I03MAkQ_OyM:0
The Stand||2020|0|w6XiuRK5QQaLNmIqDRCWOpEcHwi||l--4gu4CQBM:0
The Stranger||2020|0|qKtjZ6f8ip6M7pYiDcVs0QXUAly||fwUWlxAQj-o:0
The Undoing||2020|0|3tDbJxobPN3EI2bBebL6zmusmw5||BqeQVi1nPqs:0,-3_Dqu7jZkQ:0
The Walking Dead : World Beyond||2020|0|6HanIV2hTLE2w7A5bI1KJb3bTL7||zyvLj7vJex0:0,SGik9W_SOPc:0,OzZXBZI0FYo:0
The Wilds||2020|0|gHBtyMdHbWoM3tpM8VZymer8HfF||8E5YrIFoKEs:0,tUQ2vMSQf4M:0
Upload||2020|1|6TPGDrU9MyWbn2TpggJphVAVXiq||0ZfZj2bn_xg:0
Utopia||2020|0|oMY53BtS9vOTAhKgWr2gNYyLBOw||dFSKBllxRIw:0,nfMBkiPFh-k:0
We Are Who We Are||2020|0|33btSKKmjmc24hK9Vj1sRWQGfyh||7DSZaNHckv8:0,0OsxIi1U8U0:0,zslamAqw3BQ:0
Your Honor||2020|1|1rWWgTEDFdV330aLgCoaq7I56lk||fAdsRujDOlc:0
1883||2021|0|waLbm384SQDwLTCn6ttPqQS5kfV||rN0wIC1hVzg:0,fk_t3nZQeGw:0
Acapulco||2021|0|gzBkO4zFr75A13GKnjvTeg25pze||e8YKi_05emo:0
American Horror Stories||2021|0|8b9FGJ9WhpkeGFOHYgKjPT5AXS6||nLJR2twdK00:0
Arcane||2021|1|fqldf2t8ztc9aiwn3k6mlX3tvRT||fXmAurh012s:0
Big Shot||2021|0|yBFqTVoQsFg53ein34BKbn7SU8Z||Z6ET4N6Sfhs:0
Chucky||2021|1|sdCJbGkvnIsIKLxaFQrviriODVq||oBNH-PY730k:0,nye6Tc8JahE:0,Q3qHQDs75r4:0
Clickbait||2021|0|q42t4S113jebD1khigJt8z3m1mD||JZJo0BFZDQ8:0
Cowboy Bebop||2021|0|lSsCxZ1dnjcB4cmXSgMJt5qunOu||ULCIHP5dc44:0,_JDWm1f6-M0:0
Cruel Summer||2021|0|x7CMVS7kjWJFdt1wdtj5rdvTwss||Uzi-dYZdmhk:0,Q0gZnM_XU_Y:0,0DoTNeWDgCQ:0
DOTA : Dragon's Blood||2021|0|6Qwwam0TQEMQmFMagjtLmcQHJYs||F0evM-hBlcI:0,wWoW9-HBIwI:0
Dan Brown's The Lost Symbol||2021|0|rc99fLHeOH4QBROUzAyPeKCvt6T||wkDqc6mifJ4:0,YK0iwaHz7Ks:0
Dexter : New Blood||2021|1|9EBKgrFIsCFSV1RZKWhYUdbtGiv||g6Vn00i4Qys:0,A9HLoxCe0Pk:0,mzUx1hyL-yk:0
Dopesick||2021|0|qW8Gpddy29faTcD7VuyKjwLXbKU||EzrLrUG2QVk:0,JYU1kzGn4rk:0
Dug Days||2021|0|e5kT33XH2gX7xBFIK1uUJAvU5dj||JeuoUHn9Cfg:0
Falcon et le Soldat de l'hiver|The Falcon and the Winter Soldier|2021|1|6kbAMLteGO8yyewYau6bJ683sw7||IWBsDaFWyTE:0
Fate : The Winx Saga||2021|1|oHj6guMrLfQcBzo3uxwBJc8Y736||dfXRud1AIiw:0,oBMLbvA-MXg:0
Foundation||2021|1|tg9I5pOY4M9CKj8U0cxVBTsm5eh||X4QYV5GTz7c:0,xgbPSA94Rqg:0,wvOAA1U0li8:0
Ghosts||2021|0|8yBQYa6AdvMY5H9CiAv0HkvF3UE||03--3HM4YKc:0
Ginny & Georgia||2021|1|vOwunzW4dx3n0J5mH40n9jTRSwY||T-tsnIjKV58:0
Hawkeye||2021|1|ct5pNE5dDHryHLDnxyZPYcqO1sz||5VYb3B1ETlk:0
Horimiya||2021|0|iSOKGl5KIeOCAtigUDCfFZe2cOi||tryurXgGqkI:0,W3dimUB-Rbo:0
Inside Job||2021|0|qwJUDMJ4i3KBYjeUFK9Js87iJEa||-aZBIpZY_Fw:0
Invasion||2021|0|1PdNB3rYTcf8VXc8rcmZ0SeYxSq||DlaHxL3mHAU:0,bl-UkWWnb2g:0
Invincible||2021|1|4tblBrslcKSifMVZ3TmtT2ukMor||JuMiq7eg91M:0,-bfAVpuko5o:0
Jupiter's Legacy||2021|0|9yxep7oJdkj3Pla9TD9gKflRApY||QeULGagSa-A:0,ESogX9uGN6Y:0
Kamp Koral : SpongeBob's Under Years||2021|0|peZYB3aFOBoZbpFhOZogrTHVlqX||_i8AYsf1iKo:0
La Brea||2021|1|wEo5pzSZ3MF4EzNvY2R1OZNX266||UioFjPmKT5Y:0
La Roue du temps|The Wheel of Time|2021|1|ihBi24EIr5kwAeY2PqmsgAcCj4n||mPAYuCt7Eco:0,3Fus4Xb_TLg:0,11ZozKfRqvA:0
Loki||2021|1|kEl2t3OhXc3Zb9FBh1AuYzRTgZp||nW948Va-l10:0
Maid||2021|0|4brWcSXdH31BZUTtRTHj2BYFe6M||5gFL-FdxPmg:0,cLd0dN25i5g:0
Mare of Easttown||2021|1|78aK4Msbr22A5PGa6PZV0pAvdwf||a-RkBkz45gs:0,42d1aF1QkEY:0,zr8k2xcZylA:0
Masters of the Universe : Revelation||2021|0|vIhyANmvTiBjlmX0Uy48Z9AD24j||iXdEeRBh9Zk:0,81wyj65SJIo:0
Mayor of Kingstown||2021|0|6rWIip9MZELAA0SKii5WqsBDCYW||wfzPVcaBvow:0
Midnight Mass||2021|0|iYoMZYVD775MtBYJfv6OGY1FsnL||89UV8vmWXlY:0
Monsters at Work||2021|1|2gxgwhcuSmI5xtexb0t9zGj43FS||ijsh5RVYnoY:0,s3yQNHfrKpU:0
Nine Perfect Strangers||2021|0|oPcqsZIFHrv7HoGgFQnsGDiPulD||6UcwbRcsBF8:0,dSBpHjUpuXI:0,n-SExOBZ1uI:0
Only Murders in the Building||2021|1|1yjFVQZuW8aofZ5Cgol8iImsVFp||JRgyBaTulbs:0
Pacific Rim : The Black||2021|0|wz2tUYzlUnfQWpBpoerFDbEZdzz||umtOGzti-XQ:0,7ntlaDS9OIA:0
Record of Ragnarok||2021|0|t6GEKms3JgLhC6pXjFHhDvPP65y||_9HxsIYORyE:0,XImWUxxUiCo:0,VWOQzCLzYOA:0
Resident Alien||2021|0|5van3ktOTqWr5lcixh5aR8NlqqW||p4SnjgAfNRU:0,S24017GbcSA:0,T4J7QjGNTs4:0
Scenes from a Marriage||2021|0|wlsivaJuU6HScCFKcgv1cgtdmQt||H_b-y2KD070:0
Shadow and Bone||2021|1|mS9O9mjPlwpLTne4JgQlDkgREWA||UHJYYd_RnJc:0,Hf91m13vIWo:0
Squid Game||2021|1|1QdXdRYfktUSONkl1oD5gc6Be0s||oqxAJKy0ii4:0,5oFn2eodVD0:0
Star Wars : Visions||2021|0|lG9ltUP4FwvsQBcwOJYceDbP48E||lle0NNmvIyU:0,jtAsl-0o3O0:0
Station Eleven||2021|0|xWlhMOzRxUpu4uzkWcDQOaESCE||LPm52rq8CZA:0
Superman & Lois||2021|1|vlv1gn98GqMnKHLSh0dNciqGfBl||SJPJPUpNvDw:0
Sweet Tooth||2021|1|rgMfhcrVZjuy5b7Pn0KzCRCEnMX||GrBw0pbF11s:0,9zG9RuJb3QU:0
The Bad Batch|Star Wars: The Bad Batch|2021|0|5mHus672nuinyaE0FtqvD0AddcY||BsOmYpP4UDU:0
The Book of Boba Fett||2021|1|gNbdjDi1HamTCrfvM9JeA94bNi2||rOJ1cw6mohw:0
The Croods : Family Tree||2021|0|c0x8dGn1eurgf2TxvLHsPBrJKks||hDJYrz590XM:0
The Irregulars||2021|0|qN6HCKR3ZRqbpGBWFctVlSTKR2k||lTE5MAGpflw:0,1APF6a4m74k:0
The Nevers||2021|0|v6Xmj8Fy7ZruVTz3y2Po7O0TQh4||cw3TswqpD_0:0,WuRUiEGcCLI:0
The Serpent||2021|0|mZve7vS8S7nyYMIJ5rJrjzOGwAZ||TgB7rMuxY-s:0,Q55QbwZN9Ac:0
The Sex Lives of College Girls||2021|0|wThMl6AhneaNw78XHC7fupBxNle||X6ItI1mekLk:0,2UBmlBYpdlo:0
The White Lotus||2021|1|gbSaK9v1CbcYH1ISgbM7XObD2dW||TGLq7_MonZ4:0
Them||2021|0|bJw1VZ4ACt5TnAvJbHcprzgYc1E||YULbffrh9aM:0
Tokyo Revengers||2021|0|arB3L9pZZBSzUPSC8BEv8c3X0bF||idlLFNNpZiI:0
Walker||2021|0|9uW1W9q0zKPzPdRwIcL3eCDJsfw||ow21xRU9e3s:0
WandaVision||2021|1|frobUz2X5Pc8OiVZU8Oo5K3NKMM||sj9J2ecsSpo:0,UBhlqe2OTt4:0
What If...?||2021|1|lztz5XBMG1x6Y5ubz7CxfPFsAcW||x9D0uUKJ5KI:0
Yellowjackets||2021|0|xRnGrn7Z7SC0KIBodocoU1QgDZF||mX22D65TqAs:0
Young Royals||2021|0|AuA5iFDdNTBrEqmnW2cWTHUr8sI||rHmw87EpGIM:0
iCarly||2021|0|tM4P2RNIIFzFJi7UngNVB80sRCp||7NKVThOGLXc:0
1899||2022|0|gZleGu1MQVBArH2dlpZ9CGi0hhy||ulOOON_KYHs:0,soj6bA35ABk:0
1923||2022|0|zgZRJZvZn5cpsWAB0zMUdad3iZd||v88e9Dwnqo0:0,7SIXEy4cwiw:0,i_tU2b5B8fE:0
All of Us Are Dead||2022|1|pTEFqAjLd5YTsMD6NSUxV6Dq7A6||IN5TD4VRcSM:0
Andor||2022|1|khZqmwHQicTYoS7Flreb9EddFZC||cKOegEuCcfw:0,PboKpnin_Wg:0,j5UX1Adanis:0
Archive 81||2022|0|l1jeSEm6a88GFcLzlHQr60D0dOi||ibxKEqxARkE:0
Black Bird||2022|0|qu312pwM61NPTr7nexvovCClDNP||aH1FOkJys3Y:0
Chainsaw Man||2022|0|yVtx7Xn9UxNJqvG2BkvhCcmed9S||l96zmDlWCBk:0,j9sSzNmB5po:0,Sv_utkSJhkY:0
Cyberpunk : Edgerunners||2022|0|lqcDVZ8pyk08AVftMBildDR3QUK||ax5YUmkWf_Y:0,JtqIas3bYhg:0,x4ztgjvfU60:0
FROM||2022|1|cjXLrg4R7FRPFafvuQ3SSznQOd9||4Qkf5xSpu88:0,pDHqAj4eJcM:0
First Kill||2022|0|hwSy1vVaRzV70ZvAEsl6FGOHNlH||D4wJK4C_nZY:0
Guillermo del Toro's Cabinet of Curiosities||2022|0|a91e9hpWwfCqxJI4xM9Q2RhuxgI||E3E1URhCR60:0,YMUm_Upaqdw:0
Halo||2022|1|4UmNhZCEu8Vt3byMvNxNEPyf8EY||b4doITNi2RE:0,WZ2v5eMlcrY:0,5KZ3MKraNKY:0
Heartstopper||2022|1|wJJt1HG62h3WoGnLcRIbO2nNNkg||FrK4xPy4ahg:0,gHALOizCpf0:0
House of the Dragon||2022|1|7QMsOTMUswlwxJP0rTTZfmz2tX2||Wg86eQkdudI:0,DotnJ7tTA34:0,fNwwt25mheo:0
I Am Groot||2022|0|lYwFSsP4KsoRhOLhJvBFp3GEGEm||D7eFpRf4tac:0
Inside Man||2022|0|7tZONSnzKylgzHJvtoOGjRmYlgU||Cj_qFctViCc:0
Interview with the Vampire||2022|0|Afv4pPhqVMg2wOmhuDLiGUw4r4O||BecdVouR7mY:0,oxo_SygM6lQ:0,PToIoat6hNc:0
Inventing Anna||2022|0|aZraQSnS9Dbvipv4WLJQ5xrhG3g||65xa8TG2G8o:0,F4x8G9LDhMk:0
L'été où je suis devenue jolie|The Summer I Turned Pretty|2022|0|xBIz53wYWsKfFpN0TaizVAjKJ0z||3sVWSRKB7Vo:0
Le Seigneur des anneaux : Les Anneaux de pouvoir|The Lord of the Rings: The Rings of Power|2022|1|kf5Hz70tjNAHg4swGDzOr9BfoZ1||x8UAUAuKNcU:0,uYnQDsaxHZU:0,v7v1hIkYH24:0
Man vs Bee||2022|0|c80mxgOPvSWJBcgWoI5bf3et5Ws||YQ1vN_91KO0:0
Mercredi|Wednesday|2022|1|36xXlhEpQqVVPuiZhfoQuaY4OlA||Di310WS8zLk:0
Moon Knight||2022|1|YksR65as1ppF2N48TJAh2PLamX||x7Krla_UxRg:0
Ms. Marvel||2022|1|3HWWh92kZbD7odwJX7nKmXNZsYo||m9EX0f6V11Y:0
Obi-Wan Kenobi||2022|1|4Lok3HBSfbQxibQZBygoVCwKKrZ||TWTfhyvzTx0:0,3Yh_6_zItPU:0
Our Flag Means Death||2022|0|k6CAdKXyR9RMWXZrWAETlSk7b7v||2e7r_e_bitc:0
Outer Range||2022|0|9leGmIDamsWJELYz0pZkr2EXUFf||SFj5K7WmwqI:0
Peacemaker||2022|1|eYzbGcYnOUlvj2fa76pTgIXogd7||WHXq62VCaCM:0,O9DAiLI7Cn8:0,OODneEUWUQY:0
Reacher||2022|1|31GlRQMiDunO8cl3NxTz34U64rf||GSycMV-_Csw:0
Resident Evil||2022|0|rmLvn4w4HMdxobPkjmIqrhJiXDO||Tx6onHvOqwA:0
Severance||2022|1|pPHpeI2X1qEd1CS1SeyrdhZ4qnT||xEQP4VVuyrY:0,dTqlZkvbNVg:0
She-Hulk : Avocate|She-Hulk: Attorney at Law|2022|1|5xz2orV8f0usyrfGNshcoXHmiaV||u7JsKhI2An0:0,gim2kprjL50:0,b73hlR3d3Lw:0
Slow Horses||2022|0|dnpatlJrEPiDSn5fzgzvxtiSnMo||O9ZJChzPn0U:0
Sonic Prime||2022|0|mlDVnjgx89bmGvtXnKYDbowpadV||2rShZls4Ffw:0,r0VfIPGgnoo:0,0zvvaR8Glfo:0
Spy x Family|SPY x FAMILY|2022|1|7NAvPYPAu7MeHwP8E9sn81PqsRh||ofXigq9aIpo:0,Oqd2C3oZkBU:0,JP6vBnazpWI:0
Star Trek : Strange New Worlds||2022|0|w6KapI2JvrCkOPmQhkwYPJNjqeo||nxuyzk5DUFc:0,XL4iCAB6MFo:0,2KJz0JRcNE8:0
Star Wars : Tales of the Jedi||2022|0|k3nWQb0E8mLSR8acSkJP78VRVMv||-uRRKqQbmw4:0
The Bear||2022|1|eKfVzzEazSIjJMrw9ADa2x8ksLz||WBlIUsFEnsw:0,OeynEqKx5og:0,0epknMyBj1I:0
The Boys : Diabolical|The Boys Presents: Diabolical|2022|0|kZKfZWwFOAicgoKS2IO7oM1GuHZ||LO8mSkbppE4:0,oYzeTzPDBgU:0
The Cuphead Show!||2022|0|l6nGUyxKCi7ODvyfc8qQShliVEd||Sel3fjl6uyo:0,VLyfaB2QAyM:0
The Lincoln Lawyer||2022|0|4jSaIqEU8CPBBNn4iVCK6wzPjSx||u-sLh8-ohzc:0
The Midnight Club||2022|0|2Y4F9BHkacKIMnDBZI3GGKpG1If||lBhyUxRzANY:0
The Old Man||2022|0|8Ec9zCZl2Go8WhDN1JWjjgQRlEi||-ZgyQgOc72w:0,Si2vBfSDxzQ:0,EeCUPWiGgFI:0
The Peripheral||2022|0|2e5NNQu9B1fXBNllRj8fzysCguP||bRdkRQzcrrc:0,RSaWHbCSmRI:0
The Sandman||2022|1|q54qEgagGOYCq5D1903eBVMNkbo||ZJXamnPUm0I:0
The Terminal List||2022|0|jbyaKYNexl1poKZnEmB6Qobn60s||x9FvvsC0B5Q:0,U6TkRPiHyQg:0
The Watcher||2022|0|6RrseODZo2e66XOzC1XMzMuecnf||UFJvNxfsntA:0
The Witcher : Blood Origin||2022|0|vpfJK9F0UJNcAIIeC42oJyKMnZQ||py3i-BGUDGw:0,wPKy8ihybuE:0,mawzQRu1Kc4:0
The Woman in the House Across the Street from the Girl in the Window||2022|0|riSoMsWYkwqed4ul5PgHOnbIVFp||fuUZCoyoHo4:0,vik0kdPIxF8:0
Tokyo Vice||2022|0|za5QWRfCLwgRLLVXUkx3NUSAm6G||l3oWrNQo_Ng:0
Tulsa King||2022|1|rOYLWCdAifpUtPlTf1WHxyaxeMt||aaQSScwZPbA:0,PXd3tO5ITyw:0,U8aTTyYfVOE:0
Under the Banner of Heaven||2022|0|gKyXUkyKRg9LdZzZWRzk0eKD5HJ||CYcfxntNrNk:0,MzdryYJgwtg:0
Vikings : Valhalla||2022|0|rDFy1fUU6OC3Mm0CLFB7u0fGwVN||Yi4YnwFT7Gk:0,IM_4-XFeRyA:0
Willow||2022|0|lw4n5CBlLR62nogy46FyJaIFziH||tbbveDpUZv4:0,da7BYWyvwO8:0
Acharnés|BEEF|2023|0|4b4v7RnPhNyPEaVGFarEuo74r8W||Gq7zgg0AQSA:0
Ahsoka||2023|0|eiJeWeCAEZAmRppnXHiTWDcCd3Q||qkv_yfnuqks:0,J_1EXWNETiI:0,HnzNZ0Mdx4I:0
BLUE EYE SAMURAI||2023|0|fXm3JT4WLQVnwukdvghtAblc1wc||3ciOn_4XFfE:0,2rrRToCVm4I:0
Bodies||2023|0|qWX71nLvoLsBNPEjddZMC75lq6I||RyZjIPB8paw:0,QrJUDWRDTos:0
Citadel||2023|0|AcrDB32TqpAGwvQFbICALGxSzn3||V4urrj-jT-k:0,Ux9qnxnyl6g:0,MBOhKd6cIak:0
FUBAR||2023|0|6fM34tcGFp3A0csyxJJomknZB4b||FsEYsHlH1Rs:0
Gen V||2023|1|tEv842Nd5uMSavURG4aQO1pNtst||mmkLMXN_lpI:0
Hijack||2023|0|2C51clnxQdiqPDeqQlXcUx70hse||WxwKzsklvJo:0
Kaleidoscope||2023|0|2nXJoSB5Y6R9ne7pjqL7Cs3zqY1||YbArSoOP8XQ:0
La Chute de la maison Usher|The Fall of the House of Usher|2023|0|2rl04pRCaGfz91lwfWdDQmOiGJp||yvuAWVzP6wI:0
Lessons in Chemistry||2023|0|tCPIf5f6jUIr8KDMWsfaXwXW0kl||-1PuK8mxASE:0
Lioness||2023|0|ajaXSmdAlYYhnvx1EIsvpfN949y||uEjcXhW7CXo:0,3axWgmlwnl4:0
Love & Death||2023|0|8WchbT0UPQeo3PZ6G01fhccYaQB||FlbNJJwc4jA:0
Monarch : Legacy of Monsters||2023|0|7LBbaEaLSbqdviBYaSS1rRPMnrs||JLHsM4bpfxY:0,ec27RCzb6qI:0
My Life with the Walter Boys||2023|0|jg3YdxDNlxay0NWTxgAPif647Hj||pHIXtOrHF80:0
One Piece|ONE PIECE|2023|1|blWCPEqDGLBuLB9u89CxP9ORQP4||lNMSqxQtO0w:0,Ades3pQbeh8:0
Percy Jackson et les Olympiens|Percy Jackson and the Olympians|2023|0|40eFcTzZier3DWLqldsP5VHxeoD||YbBAb0FxDbU:0,bzHMAXqFFvc:0,Y3gF6Duh_z0:0
Poker Face||2023|0|8Xm5dyMQC9whMJKnGdFugUAW73C||4x2NzusLAqk:0,UH5uGZ9SW7A:0
Queen Charlotte : A Bridgerton Story||2023|0|eR7btjpvOugivUYSoEsD2iAOYsJ||oLtnNw0KT78:0,-DUXYyTkerU:0
Scavengers Reign||2023|0|bFlVZV8TQbs8hcIY7PVYonYFMgK||NWQH8cMpWTU:0,JOsZVmVPn4E:0,CADHf3kPnjA:0
Scott Pilgrim Takes Off||2023|0|nHROk2C6bv8LqtvyYd0tCMURbxC||i_hYGPnB5O0:0,ompoD7V42DM:0
Secret Invasion||2023|1|f5ZMzzCvt2IzVDxr54gHPv9jlC9||qZVTkn2NjS0:0,Tp_YZNqNBhw:0
Shrinking||2023|0|zEFKMNPBKq6JG7uuDkzTQ9WwErn||YjHfjQDWl1A:0,vLiH06blNME:0
Silo||2023|1|2QOuYPE6ZCqgVfhClNotQR06uVj||8ZYhuvIv1pA:0,bBMajXwi6Cs:0
The Continental : From the World of John Wick||2023|0|2urdwqEL9FRkGMKAkhfvWTALG00||y3FzXBkCUAg:0,Z3KmgnQbor8:0,CJCEpfHjn1o:0
The Crowded Room||2023|0|vRmopCFp0j1eJGbILLsYsYzxmL8||4w1xZA7pX2c:0
The Diplomat||2023|0|cOKXV0FalCYixNmZYCfHXgyQ0VX||lV6sJlBbhPs:0
The Last of Us||2023|1|dmo6TYuuJgaYinXBPjrgG9mB5od||uLtkt8BonwM:0,EVyDWbsucRA:0
The Night Agent||2023|0|4c5yUNcaff4W4aPrkXE6zr7papX||YDbnY9Obsfs:0,rgULl9Qi2WM:0
The Walking Dead : Daryl Dixon||2023|0|sP5QdW9FN18XWcA4ROz3MPAQBTx||iTOaFootkSk:0,PFGr3jhAntA:0,Kfk4p8OZMO4:0
The Walking Dead : Dead City||2023|0|wq3vuQzQgbS83zX3malAFWMsSwX||s1xjv2iCQUc:0,Zu2z-SY3hCk:0
Twisted Metal||2023|0|zMwMClR9y7RBeVWMEmNn8LwUJHz||pSOje4YBV3c:0,5QNZ44zKzjo:0,1915V8KfAgI:0
Velma||2023|0|zxkNhuPSHeDv3yA7sFu2RuEOGgR||KfaGnvgBHXE:0,q8BJZ6xP4tc:0
XO, Kitty||2023|0|hxvTdKAwv27PUfpXOQp6AwWr6V||vP9C33H6G3E:0,mw-HaoCQe9U:0
Agatha All Along||2024|0|mGsxKwXUjojitRv2E9qMTbxbBRd||R9pXbNz6Vbw:0,ARulRbzM7Jw:0,SDEDW-qcvTE:0
Avatar, le dernier maître de l'air|Avatar the Last Airbender|2024|0|lzZpWEaqzP0qVA5nkCc5ASbNcSy||ByAn8DF8Ykk:0,waJKJW_XU90:0
Black Doves||2024|0|uoXtkm2P4HPPL8T3IBJ02G3hCC4||shzJzjVscno:0,1R0d2jW7a-I:0
Constellation||2024|0|21ICs3fxlxGslbzS4moCHk9HNo6||4dAaLbsQSzI:0
Dark Matter||2024|0|c6MRUtPk0nEPQ9FBD9RdRKt2rIm||j6ucGt_Xp14:0
Dexter : Original Sin||2024|0|j5bP7spdfS0NpDLKDlqJYyJPi1j||Bw8ZdQpVtdU:0,f_Q936R8Hwk:0
Dune : Prophecy||2024|0|oWVohNsxkxA3u92EzRo8fTuXIS0||CzVHWNosS2o:0,HbWFaJgXe3I:0,EEoQAoEGLhw:0
Echo||2024|0|vFyJH630cF68LohVYjQW49074Sy||AFUKnherhuw:0
Fallout||2024|1|c15BtJxCXMrISLVmysdsnZUPQft||0kQ8i2FpRDk:0,7h8zJHywjAw:0
Fool Me Once||2024|0|Ertv4WLEyHgi8zN4ldOKgPcGAZ||nhC8AG8cwcc:0
Griselda||2024|0|nhEtK1lJKb3kqBtDBDXynGr3hJL||wcF0A-Gy-Ng:0,BAH_pVHJTCs:0
Hazbin Hotel||2024|1|aVYHMW8pdzJ9qG1OGRMKyGy9xor||OLSWVCwy88g:0
High Potential||2024|0|xCtaUDBUP1iKqtoqpHfeH1T2pWF||B5Hn1higb_8:0,W6zbdYNg9Rs:0
KAOS||2024|0|dDBTUSl3tRsOeKC1jZugBSFHy9I||-max0wOTcuI:0,dHch7yki1q4:0
Knuckles||2024|0|sK6Nr6KNUA4WlAHyNBTioz9FK87||1kETt59yn6A:0
Landman||2024|0|hYthRgS1nvQkGILn9YmqsF8kSk6||wXzhEhCOlnM:0,7zxh49-bsIk:0
Le Problème à 3 corps|3 Body Problem|2024|1|ykZ7hlShkdRQaL2aiieXdEMmrLb||5lj99Uz1d50:0
Masters of the Air||2024|0|rSAmgcoA74371rplbqM27yVsd3y||lA-1JCRguZ0:0,2RWohylGm3c:0
Mon petit renne|Baby Reindeer|2024|0|tN9OcbkAOPwHSr1sgMornZtQZBx||eafm1gB6SCM:0
Mr. & Mrs. Smith||2024|0|kvJvGxsDLi3MmHzc9nregyJtOWY||AsaMWxppznk:0,dPhhRFkrNts:0
Ninja Kamui||2024|0|A7mYSloFonDcQtHTqyLqEg9rIkh||phzYW8uo6JM:0,Sjs6MkX9ASU:0
Presumed Innocent||2024|0|7MXg0BxuSRWz2yKc03M40du2mrc||ZNSY3lMioHs:0,Ee-eE_mIXRo:0
RIPLEY||2024|0|rpSo8z9alultGVTqQ3dkLEyU8xx||0ri2biYLeaI:0,UE0byWSKp0E:0
Secret Level||2024|0|856MRq23grNxpeVl1PdFgmmLiT0||gLihxsmI_OU:0,SvY9Uq7I30Y:0
Shōgun||2024|1|7O4iVfOMQmdCSxhOg1WnzG1AgYT||yAN5uspO_hk:0,HIs9x49DK7I:0,ppWopKb1HwQ:0
Solo Leveling||2024|0|geCRueV3ElhRTr0xtJuEWJt6dJ1||n24l9gvM3XM:0,NtssbUbxDDM:0,LrNvF8gcJPM:0
Star Wars : Skeleton Crew||2024|0|srQbJhLRKoAwRrNN5ga7webPHbC||f19gfOMZTtg:0,a6voXgBlmpk:0
The Acolyte||2024|0|yuCKJsbzzadXh6tMUsIwZ2zaKXy||BtytYWhg2mc:0,6tzur6JrUEA:0
The Day of the Jackal||2024|0|tYLecM3WSEjlkKhkGiH5G68Dprm||qXJ2HKqFbE0:0,EUb_04MdnMI:0
The Gentlemen||2024|0|tw3tzfXaSpmUZIB8ZNqNEGzMBCy||wyEOwHrpZH4:0
The Penguin||2024|0|vOWcqC4oDQws1doDWLO7d3dh5qc||sfJG6IiA_s8:0,zAPifwlWBP0:0,DQghiGQi6Lo:0
The Walking Dead : The Ones Who Live||2024|0|ywbacot78IuNhGW4uVZPxxxVTkm||o_kTUnzp5ng:0,xdLpVIzD1PA:0,WjXQ7nnwmNc:0
X-Men '97||2024|0|9Ycz7yYRf9V4jk3YXwcZhFtbNcF||pv3Ss8o9gGQ:0
ted||2024|0|cPn71YFDENH0JkWUezlsLyWmLfN||aq2Vt7OvQG0:0,Ny38m68hI-8:0
Adolescence||2025|1|20i4nShZZg1g1VFHSB8xpaYM4r7||Wk5OxqtpBR4:0
Alien : Earth||2025|0|yueXS3q8BtoWekcHOATFHicLl3e||ZbsiKjVAV28:0,sgTBZmqrAIA:0,Wx7zFkING94:0
American Primeval||2025|0|ff0s9OHGNSZL6cVteIb7LNvTnJD||U8WMvCrywYg:0,MbKeytYuJRA:0,nSyLYlTuktc:0
Daredevil : Born Again||2025|0|xDUoAsU8lQHOOoRkFiBuarmACDN||7xALolZzhSM:0
Dept. Q||2025|0|8WdxigrmISyE84bxViHDX2hTI4T||72hK6FUmm8o:0
Dexter : Resurrection||2025|0|kEHZfSZhZKDot4wqurgIzMUNq1W||84o1Q6fB20k:0,raQz-4a4tyo:0
Heated Rivalry||2025|0|3YCKbtAkYWCMDLHvkUjGhG7eWoS||ADi1iextoUM:0
IT : Welcome to Derry||2025|1|nyy3BITeIjviv6PFIXtqvc8i6xi||oKa6u7LT0qE:0,HtorEDAgjPM:0,6HG-wsRsg8s:0
Ironheart||2025|0|dOh6MJpdlQhYpLBhzhNQeYGKTZ5||r6j-wSIqJJ0:0,WpW36ldAqnM:0,dFf-NsyXKzg:0
MobLand||2025|0|abeH7n5pcuQcwYcTxG6DTZvXLP1||qKGgw7Ob5f4:0
Murderbot||2025|0|mIKfKo2uDk3itzAPYIcSeYr4KtF||vEioDeOiqEs:0
Paradise||2025|0|l8RqfhqEk04W5sSOjQ9zeWU1DyM||tCObCpYScdE:0,QsjSIwQr7yw:0
Pluribus||2025|0|z7Nga7Q9IGFWs5OEduY2gGFxnX3||a6lzvWby9UE:0,gpnizY19kEM:0
The Pitt||2025|0|kvFSpESyBZMjaeOJDx7RS3P1jey||ufR_08V38sQ:0,_n0cHDflMcE:0
UNTAMED||2025|0|tclYY8RGieQwkJXDxZGf505Zybr||eRwV1k-abZo:0,lzrAMo7UEls:0
Zero Day||2025|0|odIyR46aAX59dvQ1ON4P53ow1aE||FOfBiiPdQPI:0,x8fKs0boVb0:0
A Knight of the Seven Kingdoms||2026|0|k8yARbD9iYn2nRX2HvsopfKDN2r||UPFRItMOgPo:0
HIS & HERS||2026|0|cDSXLVQLkCSBIpBx3UW04TsfZ5c||8_szlvBLll0:0`;
