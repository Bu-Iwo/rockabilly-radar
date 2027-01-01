/*
  ROCKABILLY RADAR – Künstlerliste (Stand 2027-01-01)

  Wofür diese Datei da ist:
  - Sie sammelt die Bands und Acts, die in unseren Terminen vorkommen, mit ihrer eigenen Homepage.
  - Die Pflege-Aufgabe soll später reihum die Terminseiten dieser Bands lesen: Termine bestätigen und neue Termine als Kandidaten melden.
  - Die App (index.html) lädt diese Datei NICHT. Sie wird nur von der Pflege-Aufgabe gelesen.
  - Es stehen nur öffentliche Angaben von Bands und Acts darin (Name und offizielle Seite).

  Felder je Eintrag:
  - name / alias: Name der Band und andere Schreibweisen
  - homepage: eigene Homepage, leer wenn noch nicht gefunden
  - lesbar: "offen" (noch nicht geprüft), "ja", "nein", "nur-facebook" (Facebook/Instagram sind nicht lesbar)
  - geprueft: Datum der letzten Prüfung (JJJJ-MM-TT), leer wenn noch nie
  - naechste: Datum, ab dem die Band wieder geprüft werden soll
  - termine: Anzahl Termine in unseren Daten (je höher, desto wichtiger)
  - terminseite: Adresse der Terminseite, falls getrennt von der Homepage
  - von: "nutzer" = Adresse stammt vom Nutzer (sicher), sonst aus Termin-Links (ungeprüft)
  - hinweis: Bemerkung zum Stand
  - ignorieren: Liste von Terminen (JJJJ-MM-TT), die der Nutzer abgelehnt hat. Die Pflege-Aufgabe meldet sie nicht wieder als Kandidaten.
*/
window.RR_KUENSTLER = {
 "stand": "2027-01-01",
 "eintraege": [
  {
   "name": "The Cashbags",
   "alias": [],
   "homepage": "https://atributetojohnnycash.com",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 18,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland",
    "Österreich"
   ],
   "hinweis": "Terminseite lesbar, alle Termine schon bei uns.",
   "terminseite": "https://www.atributetojohnnycash.com/termine",
   "von": "nutzer"
  },
  {
   "name": "Boppin' B",
   "alias": [],
   "homepage": "https://www.boppinb.de",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Rockabilly",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Live-Seite nennt nur Ticketportale (Eventim, Reservix, ADticket). Termine über Portale (Songkick, Eventim) suchen. Offen: Münster 30.04.2027 nicht bestätigt.",
   "terminseite": "https://www.boppinb.de/live",
   "von": "nutzer"
  },
  {
   "name": "Spunyboys",
   "alias": [],
   "homepage": "https://www.bandsintown.com/a/6046190-spunyboys",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Bandsintown bekannt, noch nicht getestet (Nutzungsbedingungen prüfen).",
   "von": "nutzer"
  },
  {
   "name": "The Firebirds",
   "alias": [],
   "homepage": "https://www.the-firebirds.de",
   "lesbar": "nein",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 65,
   "stil": [
    "Rock'n'Roll",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite sperrt automatisches Lesen (robots.txt), nicht abrufen. Der Nutzer hat die Terminliste 2027 am 01.01.2027 als Text geschickt. thefirebirds.com ist die ENGLISCHE Band, nicht verwechseln.",
   "von": "nutzer"
  },
  {
   "name": "Alan Power & the Aftershocks",
   "alias": [],
   "homepage": "https://alanpowerandtheaftershocks.com",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Termine im Bereich TOUR der Startseite (Irland).",
   "terminseite": "https://alanpowerandtheaftershocks.com/home#tour",
   "von": "nutzer"
  },
  {
   "name": "Booze Bombs",
   "alias": [],
   "homepage": "http://www.boozebombs.de",
   "lesbar": "nein",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Seite sperrt automatisches Lesen (robots.txt).",
   "von": "nutzer"
  },
  {
   "name": "Cat Lee King & His Cocks",
   "alias": [],
   "homepage": "https://www.facebook.com/catleekingandhiscocks/",
   "lesbar": "nur-facebook",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Nur Facebook (nicht lesbar).",
   "von": "nutzer"
  },
  {
   "name": "Die Boogie Banausen",
   "alias": [],
   "homepage": "https://www.boogiebanausen.de",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Seite zuletzt Januar 2026 aktualisiert, letzter Termin 26.09.2026.",
   "von": "nutzer"
  },
  {
   "name": "Doc Horn & the Hornbabes",
   "alias": [],
   "homepage": "https://dochornberlin.de",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Termine stehen auf der Startseite. Zu prüfen: Auftritt beim BCB Part 7 in Hohenleipisch am 07.08.2027 (laut Nutzer, noch nicht bestätigt).",
   "von": "nutzer"
  },
  {
   "name": "Dusty Dave & The Heart Attacks",
   "alias": [],
   "homepage": "https://dustydave.mystrikingly.com",
   "lesbar": "nein",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Auf der Seite stehen keine Termine.",
   "von": "nutzer"
  },
  {
   "name": "Georgina Peach & The Savoys",
   "alias": [],
   "homepage": "https://www.facebook.com/georginapeachandthesavoys/",
   "lesbar": "nur-facebook",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Nur Facebook (nicht lesbar).",
   "von": "nutzer"
  },
  {
   "name": "Imelda May",
   "alias": [],
   "homepage": "https://www.imeldamay.co.uk",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Seitenabruf lieferte einen Fehler. Große Tour, meist UK/Irland.",
   "von": "nutzer"
  },
  {
   "name": "Jason Starday",
   "alias": [],
   "homepage": "https://www.facebook.com/jasonstarday/",
   "lesbar": "nur-facebook",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Nur Facebook (nicht lesbar).",
   "von": "nutzer"
  },
  {
   "name": "Jumpin'up",
   "alias": [],
   "homepage": "https://www.jumpinup.it",
   "lesbar": "nein",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Verweist nur auf Bandsintown, keine Termine auf der Seite.",
   "von": "nutzer"
  },
  {
   "name": "Ray Allen and Band",
   "alias": [],
   "homepage": "https://c-a-t-enterprises.de",
   "lesbar": "nein",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Seite sperrt automatisches Lesen (robots.txt).",
   "von": "nutzer"
  },
  {
   "name": "Ray Black & The Flying Carpets",
   "alias": [],
   "homepage": "https://www.facebook.com/RayBlackAndTheFlyingCarpets/",
   "lesbar": "nur-facebook",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Nur Facebook (nicht lesbar).",
   "von": "nutzer"
  },
  {
   "name": "Ray Collins' Hot Club",
   "alias": [],
   "homepage": "https://www.the-hot-club.com",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Terminseite lesbar, 6 Termine bis Mai 2027.",
   "terminseite": "https://www.the-hot-club.com/tour_dates/",
   "von": "nutzer"
  },
  {
   "name": "Shotgun Jones",
   "alias": [],
   "homepage": "https://www.shotgunjones.de",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Termine auf den Seiten konzerte-2026 und konzerte-2027. Abgelehnt: 05.12.2026 Thalheim. Am 01.01.2027 vom Nutzer wieder gewünscht: 05.06.2027 Marienberg (Bergmannstag).",
   "terminseite": "https://www.shotgunjones.de/konzerte-2027",
   "von": "nutzer",
   "ignorieren": [
    "2026-12-05"
   ]
  },
  {
   "name": "Si Cranstoun",
   "alias": [],
   "homepage": "https://www.sicranstoun.com",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Terminliste liegt extern (Kurzlink bnds.us), noch nicht gelesen. Britischer Künstler.",
   "von": "nutzer"
  },
  {
   "name": "Suffy Sand RoCats",
   "alias": [],
   "homepage": "https://rocats.de",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Terminseite lesbar, teils ohne Stadt oder Jahr.",
   "terminseite": "https://rocats.de/events/",
   "von": "nutzer"
  },
  {
   "name": "The B-Shakers",
   "alias": [],
   "homepage": "https://www.b-shakers.ch",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Terminseite lesbar (Schweizer Band, viele Termine im Ausland).",
   "terminseite": "https://www.b-shakers.ch/index.php/gigs",
   "von": "nutzer"
  },
  {
   "name": "The Backyard Casanovas",
   "alias": [],
   "homepage": "https://www.facebook.com/thebackyardcasanovas/",
   "lesbar": "nur-facebook",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Nur Facebook (nicht lesbar).",
   "von": "nutzer"
  },
  {
   "name": "The Rhythm Torpedoes",
   "alias": [],
   "homepage": "https://www.rhythm-torpedoes.com",
   "lesbar": "nein",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Auf der Shows-Seite keine lesbaren Termine.",
   "von": "nutzer"
  },
  {
   "name": "The Tin Cans",
   "alias": [],
   "homepage": "https://www.facebook.com/p/The-Tin-Cans-100032892716623/",
   "lesbar": "nur-facebook",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Nur Facebook (nicht lesbar).",
   "von": "nutzer"
  },
  {
   "name": "The Wyattchristmasfive",
   "alias": [],
   "homepage": "https://wyattchristmasfive.de",
   "lesbar": "ja",
   "geprueft": "2026-11-05",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Terminseite lesbar, Termine bis Dezember 2027.",
   "terminseite": "https://wyattchristmasfive.de/termine/",
   "von": "nutzer"
  },
  {
   "name": "Die Cowboys",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 16,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Rick Allen",
   "alias": [
    "Texas Roots",
    "Rick Allen & Chris S.",
    "Rick & Chris S.",
    "Rick Allen & DJ Olli",
    "Rick Allen Band"
   ],
   "homepage": "https://www.rick-allen-country.com",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 16,
   "stil": [
    "Country",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Purling Brooks",
   "alias": [],
   "homepage": "https://purlingbrooks.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 12,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Why Not Band",
   "alias": [],
   "homepage": "https://simon-saz.de/wnb/v3/?page_id=2",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 12,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Catch Trio",
   "alias": [
    "Catch XL",
    "Catch Trio feat. Beth",
    "Catch Trio feat. Kim Bennet"
   ],
   "homepage": "https://www.catch-country.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 11,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Reach",
   "alias": [],
   "homepage": "http://www.reach-country.de",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 8,
   "stil": [
    "Country",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "High Risk",
   "alias": [],
   "homepage": "https://high-risk-web.de",
   "lesbar": "nein",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 7,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Tourdaten 2026/27 stehen nur als Bild auf high-risk-web.de/tour/, nicht lesbar."
  },
  {
   "name": "Tom Rascal & The Lakeland Cowboys",
   "alias": [],
   "homepage": "https://lakelandcowboys.com",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 7,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Heartland Harmony",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 6,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Yvonne",
   "alias": [
    "Jost & Doris Anklamm",
    "Thomas",
    "The Mountaineers",
    "Mike Strauss & Nashville Friends"
   ],
   "homepage": "http://www.western-saloon.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 6,
   "stil": [
    "Country",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse gehört evtl. einem Lokal oder Veranstalter, nicht der Band. Bitte prüfen."
  },
  {
   "name": "Chris Angels & Miriam",
   "alias": [],
   "homepage": "https://chrisangelscountry.wixsite.com/my-site-1",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 5,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Country Friends",
   "alias": [],
   "homepage": "https://countryfriends-zirndorf.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 5,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite lesbar (3 Termine)."
  },
  {
   "name": "CountryBell",
   "alias": [],
   "homepage": "https://www.countrybell.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 5,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite lesbar; die Auftritte-Seite meldete beim Abruf einen Fehler (client_error)."
  },
  {
   "name": "Four Roses",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 5,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Lennebrothers Band",
   "alias": [
    "LenneBrothers Band"
   ],
   "homepage": "https://www.lennebrothersband.de",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 5,
   "stil": [
    "Country",
    "Rockabilly",
    "Rock'n'Roll",
    "Boogie"
   ],
   "land": [
    "Deutschland",
    "Großbritannien"
   ],
   "hinweis": "Termine als Text lesbar.",
   "terminseite": "https://www.lennebrothersband.de/index.php?option=com_content&view=article&id=2&Itemid=102"
  },
  {
   "name": "Nashville",
   "alias": [],
   "homepage": "https://www.nashville-band.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 5,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Rock'n Rodeo",
   "alias": [],
   "homepage": "https://www.rocknrodeo.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 5,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "The Forgotten Sons Of Ben Cartwright",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 5,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Frank Martini & The Roaring Twenties",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 4,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Paul & Eric Stowe",
   "alias": [],
   "homepage": "https://paulstowe.com",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 4,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Rattlesnake Torpedos",
   "alias": [],
   "homepage": "https://rattlesnake-saloon.com/rattlesnake-torpedos",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 4,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "B-Country-Boy",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Copperhead Jack & Co",
   "alias": [],
   "homepage": "https://copperheadjack.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite lesbar, 2026-11-15: keine Termine ab 15.11.2026 aufgefuehrt (Liste endet 11.10.2026)."
  },
  {
   "name": "Country Company",
   "alias": [],
   "homepage": "https://www.country-company.eu",
   "lesbar": "nein",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Abruf am 15.11.2026 meldete client_error, Seite nicht lesbar."
  },
  {
   "name": "Hee Haw Pickin' Band",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Huckleberry Five",
   "alias": [],
   "homepage": "https://www.ruediger-helbig.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Mountain Four",
   "alias": [],
   "homepage": "https://www.mountain-four.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Shakin' Cats",
   "alias": [],
   "homepage": "http://www.shakin-cats.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Silver Highway",
   "alias": [],
   "homepage": "https://silver-highway.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "The Jitterbug Bites",
   "alias": [],
   "homepage": "http://www.jitterbug-bites.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Boogie"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "The Scotty Bullock Trio",
   "alias": [],
   "homepage": "https://scottybullocktrio.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country",
    "Rock'n'Roll",
    "Boogie",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Waylon Wyatt",
   "alias": [],
   "homepage": "https://www.waylonwyatt.com",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 3,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "BANDANA",
   "alias": [],
   "homepage": "https://www.bandana-music.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen. Termine stehen auf der Unterseite.",
   "terminseite": "https://www.bandana-music.de/gigs"
  },
  {
   "name": "Becky Jay & Band",
   "alias": [],
   "homepage": "https://becky-jay.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen. Termine stehen auf der Unterseite.",
   "terminseite": "https://becky-jay.de/termine/"
  },
  {
   "name": "Big S. Fullband",
   "alias": [],
   "homepage": "https://www.bigsmusic.com",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Bloodsucking Zombies from Outer Space",
   "alias": [
    "BZFOS"
   ],
   "homepage": "https://www.zombies.at",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Rockabilly"
   ],
   "land": [
    "Österreich"
   ],
   "hinweis": "Termine stehen auf der Startseite. Kürzel BZFOS."
  },
  {
   "name": "Bonny Tones",
   "alias": [],
   "homepage": "https://bonnytones.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen. Termine stehen auf der Unterseite.",
   "terminseite": "https://bonnytones.de/termine/"
  },
  {
   "name": "Bud'n'Cellar",
   "alias": [],
   "homepage": "https://budncellar.live",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Cagey Strings",
   "alias": [],
   "homepage": "https://cageystrings.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Daniel T. Coates Trio & Saints & Sinners",
   "alias": [
    "Daniel T. Coates Band"
   ],
   "homepage": "https://danieltcoates.jimdofree.com",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite lesbar: https://danieltcoates.jimdofree.com/schedule-termine-2026-2027/"
  },
  {
   "name": "Dasha",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "De Waltons",
   "alias": [],
   "homepage": "https://dewaltons.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite lesbar."
  },
  {
   "name": "Emily Ann Roberts",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Honky Tonk Five",
   "alias": [],
   "homepage": "https://honkytonkfive.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country",
    "Rockabilly",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Jelly Roll",
   "alias": [],
   "homepage": "https://jellyroll615.com",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "USA"
   ],
   "hinweis": "Seite noch nicht geprüft."
  },
  {
   "name": "Juke West & The Band",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Little Roadhouse",
   "alias": [],
   "homepage": "https://littleroadhouse.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Loose Moose Band",
   "alias": [],
   "homepage": "https://loose-moose-band.online",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine stehen auf einer eigenen Seite.",
   "terminseite": "https://loose-moose-band.online/html/termine.html"
  },
  {
   "name": "Matt Lang",
   "alias": [],
   "homepage": "https://mattlangmusic.com",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Nicolle Rochelle",
   "alias": [],
   "homepage": "https://nicollerochelle.com",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Termine auf der Startseite stehen ohne Jahreszahl, Datum immer gegenprüfen."
  },
  {
   "name": "Pick Up Ramblers",
   "alias": [],
   "homepage": "http://pick-up-ramblers.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Reindeers",
   "alias": [],
   "homepage": "http://www.reindeers.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Rock'n'Roll",
    "Boogie"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Rita Wilson",
   "alias": [],
   "homepage": "https://www.eventim.de/artist/rita-wilson",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Simone & Ihr Flotter Dreier",
   "alias": [
    "Real Treat & Simone & Ihr Flotter Dreier"
   ],
   "homepage": "https://www.der-flotte-dreier.com",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Solitary Man",
   "alias": [],
   "homepage": "https://westernsaloon-okee-dokee.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Southern Hills",
   "alias": [],
   "homepage": "https://www.southernhillsband.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "The Big Five",
   "alias": [],
   "homepage": "https://www.thebigfiveswing.com",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Band aus Berlin. Seite noch nicht geprüft."
  },
  {
   "name": "The Ridin' Dudes",
   "alias": [],
   "homepage": "https://www.theridindudes.com",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Österreich"
   ],
   "hinweis": "Termine stehen auf der Startseite."
  },
  {
   "name": "The Washboard Union",
   "alias": [],
   "homepage": "https://www.thewashboardunion.com",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Truck Stop",
   "alias": [],
   "homepage": "https://www.truck-stop.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Two Faces",
   "alias": [],
   "homepage": "https://www.twofaces.net",
   "lesbar": "nein",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Akustik-Coverband. Seite zeigt keine Termine."
  },
  {
   "name": "Wild Country & Udo G.",
   "alias": [],
   "homepage": "https://wild-country-band.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 2,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "'Hofgenuss' Country Music",
   "alias": [],
   "homepage": "https://weingut-hillabrand.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "2U & Mi",
   "alias": [],
   "homepage": "https://www.2u-and-mi.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "4 Cash",
   "alias": [],
   "homepage": "https://www.4cash-band.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen. Termine stehen auf der Unterseite.",
   "terminseite": "https://www.4cash-band.de/termine.php"
  },
  {
   "name": "Alex Klein Band",
   "alias": [],
   "homepage": "https://www.alexklein.ch",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "All in Tune",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Andy Lee & His Rockin' Country Men",
   "alias": [],
   "homepage": "https://www.andylee.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Andy Nickel & Tom Rascal",
   "alias": [],
   "homepage": "https://linedancebang.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Angie & Hillbilly Deluxe",
   "alias": [],
   "homepage": "https://www.hillbillydeluxe.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Aron King & His Ferriday Rockers",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Arron Walker & Chris Aron And The Croakers",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Ashley McBride",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "B-Country-Boy & DJ André",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Belmondos Tanzkappelle",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Balboa"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Big S",
   "alias": [
    "Big S. Fullband"
   ],
   "homepage": "https://www.bigsmusic.com",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine stehen auf der Startseite."
  },
  {
   "name": "Big S. Trio",
   "alias": [],
   "homepage": "https://www.bigsmusic.com",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Gleiche Seite wie Big S."
  },
  {
   "name": "Big T. & Friends",
   "alias": [],
   "homepage": "https://thorsten-schmitz.de",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine als Text lesbar.",
   "terminseite": "https://thorsten-schmitz.de/Termine-Tourdates/"
  },
  {
   "name": "Bill Conlon & Juke West & The Band",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Österreich"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Black Raven",
   "alias": [],
   "homepage": "https://blackraven.de",
   "lesbar": "nein",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Tourbereich vorhanden, Termine nicht als Text lesbar."
  },
  {
   "name": "Bourbon Street Stompers",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Brand New Dusty Boots",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Buddy Dee & The Ghostriders",
   "alias": [],
   "homepage": "https://www.buddydee.ch",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen."
  },
  {
   "name": "Buffalo Drive",
   "alias": [],
   "homepage": "https://www.buffalodrive.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen. Termine stehen auf der Unterseite.",
   "terminseite": "https://www.buffalodrive.de/termine"
  },
  {
   "name": "Carter Faith",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Catch",
   "alias": [],
   "homepage": "https://www.catch-country.de",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine als Text lesbar.",
   "terminseite": "https://www.catch-country.de/terminplan/catch/countryband"
  },
  {
   "name": "CCR Tribute Band",
   "alias": [],
   "homepage": "https://www.ccr-tribute.de",
   "lesbar": "ja",
   "geprueft": "2026-11-09",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite am 09.11.2026 gelesen. Termine stehen auf der Unterseite.",
   "terminseite": "https://www.ccr-tribute.de/termine/"
  },
  {
   "name": "Chicago Swing Collective",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Balboa",
    "Charleston",
    "Shag"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Christoph Wiatre & Ralph Schlunk",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Coniglio Connection",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Cooper Alan",
   "alias": [],
   "homepage": "https://cooperalanmusic.com/",
   "lesbar": "nein",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "USA"
   ],
   "hinweis": "Nur ein Eingangsbild lesbar."
  },
  {
   "name": "Country Friends Duo",
   "alias": [],
   "homepage": "https://countryfriends-zirndorf.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Gleiche Seite wie Country Friends.",
   "terminseite": "https://countryfriends-zirndorf.de/konzerte"
  },
  {
   "name": "Country Music Award",
   "alias": [],
   "homepage": "https://www.pullmancity.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "pullmancity.de lesbar (Rockabilly Night 27.12.2026 gefunden)."
  },
  {
   "name": "Country Wochenende der NZ Bäbenger Wildsaue",
   "alias": [],
   "homepage": "https://www.mountainmusicband.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "mountainmusicband.de lesbar (Tourdaten 2027)."
  },
  {
   "name": "Countryholics",
   "alias": [],
   "homepage": "https://countryholics.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite lesbar, 12 Termine 2027."
  },
  {
   "name": "Dakota Train (Daisy Town)",
   "alias": [],
   "homepage": "https://www.daisytown-band.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine-Seite lesbar, 2026-11-15: keine Termine ab 15.11.2026, 2027 nur in Planung."
  },
  {
   "name": "Daniel Duspiwa Quartet",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Balboa",
    "Shag"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Daniel T. Coates Band",
   "alias": [],
   "homepage": "https://danieltcoates.jimdofree.com/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite trägt die Jahreszahl im Namen; ändert sie sich, über die Startseite gehen.",
   "terminseite": "https://danieltcoates.jimdofree.com/schedule-termine-2026-2027/"
  },
  {
   "name": "Daniel T. Coates Duo",
   "alias": [],
   "homepage": "https://danieltcoates.jimdofree.com/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite trägt die Jahreszahl im Namen; ändert sie sich, über die Startseite gehen.",
   "terminseite": "https://danieltcoates.jimdofree.com/schedule-termine-2026-2027/"
  },
  {
   "name": "Dee Dee & The Bel Airs",
   "alias": [],
   "homepage": "https://www.deedeeandthebelairs.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Startseite braucht JavaScript, die Seite bevorstehende-auftritte.html ist lesbar."
  },
  {
   "name": "Doc Adams",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Dr. Wisebrod's Swingboppers",
   "alias": [],
   "homepage": "https://shop.kinoweinheim.de/products/8-november-2026-11-uhr-matinee-mit-dr-wisebrod-s-swingboppers",
   "lesbar": "nein",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Abruf der Kino-Weinheim-Seite am 15.11.2026 meldete client_error."
  },
  {
   "name": "Drew Baldridge",
   "alias": [],
   "homepage": "https://drewbaldridgemusic.com/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "USA"
   ],
   "hinweis": "Seite noch nicht geprüft."
  },
  {
   "name": "Dynamite Dudes",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rockabilly",
    "Rock'n'Roll",
    "Boogie"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Fairschärft",
   "alias": [],
   "homepage": "https://www.fairschaerft.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite https://www.fairschaerft.de/termine/ lesbar."
  },
  {
   "name": "Federolfs Syncopators",
   "alias": [],
   "homepage": "https://www.immofederolf.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite von Immo Federolf. Die Termine nennen jeweils die Besetzung.",
   "terminseite": "https://www.immofederolf.de/termine"
  },
  {
   "name": "Flaggstaff",
   "alias": [],
   "homepage": "https://flaggstaff.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite lesbar."
  },
  {
   "name": "George Hug Band & Martina Meier",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Gudrun Lange & Kactus",
   "alias": [],
   "homepage": "https://www.gudrunlange-kactus.de",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite https://www.gudrunlange-kactus.de/on-tour/ lesbar."
  },
  {
   "name": "Hagen Horn and his Little Big Band",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Balboa",
    "Blues"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Hard Travelin'",
   "alias": [],
   "homepage": "https://www.hardtravelin.com",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite https://www.hardtravelin.com/live/ lesbar."
  },
  {
   "name": "Head Over Heels",
   "alias": [],
   "homepage": "https://head-over-heels.ch",
   "lesbar": "ja",
   "geprueft": "2026-11-15",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Terminseite https://head-over-heels.ch/konzerte/ lesbar (viele Rock'n'Roll-Tanzparties in der Schweiz)."
  },
  {
   "name": "Hee Haw Pickin' Band mit Bill Conlon",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Heiligensetzer Boogie Trio",
   "alias": [],
   "homepage": "https://mh-piano.de/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Boogie"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite ließ sich am 01.01.2027 nicht abrufen."
  },
  {
   "name": "IKS Bigband",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Balboa",
    "Blues"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Jack Baymoore",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Jake Calypso Trio",
   "alias": [
    "Jake Calypso"
   ],
   "homepage": "https://www.jakecalypso.com",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll",
    "Rockabilly"
   ],
   "land": [
    "Frankreich"
   ],
   "hinweis": "Seite noch nicht geprüft."
  },
  {
   "name": "Jeepers Creepers",
   "alias": [],
   "homepage": "https://www.jeeperscreepers.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Johnny Bee & Casey",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Johnny Ray",
   "alias": [],
   "homepage": "https://johnnyray-country.wixsite.com/countrymusic",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Jolina Carl & Der Wuppertiger",
   "alias": [],
   "homepage": "https://jolinacarl.com",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "JugendJazzOrchester Saar",
   "alias": [],
   "homepage": "https://www.lmr-saar.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite des Landesmusikrats, im Aufbau. Termine stehen auf der Startseite."
  },
  {
   "name": "Kämmerling Jazz Quartett",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Balboa",
    "Charleston",
    "Blues",
    "Shag",
    "Boogie"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Kapelle Federolf",
   "alias": [],
   "homepage": "https://www.immofederolf.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Charleston"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite von Immo Federolf. Die Termine nennen jeweils die Besetzung.",
   "terminseite": "https://www.immofederolf.de/termine"
  },
  {
   "name": "Keep Calm",
   "alias": [],
   "homepage": "https://keepcalm-band.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Kraichgau Buffalos",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "La Nuit Boheme",
   "alias": [],
   "homepage": "https://www.mein-event.shop/produkt/la-nuit-boheme-lavant-garde-19122026",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "LenneRockets",
   "alias": [],
   "homepage": "https://www.lennerockets.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Let's Misbehave",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Limelight",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Lonnie Dale",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Lottmann & Masters",
   "alias": [],
   "homepage": "https://www.robertlottmann.com",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Louisiana & Kings Cotton",
   "alias": [],
   "homepage": "https://www.louisiana-ontour.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Ludwig Seuss & Band mit Henry Heggen",
   "alias": [],
   "homepage": "http://www.ludwig-seuss.de",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Maverick",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Mountain Music Band",
   "alias": [],
   "homepage": "https://www.mountainmusicband.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine stehen auf der Startseite."
  },
  {
   "name": "New Hot Club of Zurich",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Balboa"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Pepi's Crew",
   "alias": [],
   "homepage": "https://www.pepihug.ch/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Termine als Text lesbar.",
   "terminseite": "https://www.pepihug.ch/TOUR/"
  },
  {
   "name": "Ramblin' Boots",
   "alias": [],
   "homepage": "https://www.ramblinboots.nl",
   "lesbar": "ja",
   "geprueft": "2026-11-23",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Raphael Jost Quintet",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Balboa"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Rascal & Dodger",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Ray Allen",
   "alias": [],
   "homepage": "https://c-a-t-enterprises.de",
   "lesbar": "nein",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll",
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Gleicher Künstler wie Ray Allen and Band. Seite sperrt automatisches Lesen, nicht abrufen."
  },
  {
   "name": "Red River Band",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Reverent Juke",
   "alias": [],
   "homepage": "https://reverentjuke.be/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Belgien"
   ],
   "hinweis": "Band aus Belgien. Seite lesbar, am 01.01.2027 ohne Termine."
  },
  {
   "name": "Revolutionaires",
   "alias": [
    "The Revolutionaires"
   ],
   "homepage": "https://revolutionaires.co.uk",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll",
    "Rockabilly"
   ],
   "land": [
    "Großbritannien"
   ],
   "hinweis": "Adresse laut Ents24, Seite noch nicht geprüft."
  },
  {
   "name": "Riffmen'n'Groove",
   "alias": [],
   "homepage": "https://www.riffmengroove.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine als Text lesbar.",
   "terminseite": "https://www.riffmengroove.de/termine/"
  },
  {
   "name": "Ronny Nash",
   "alias": [],
   "homepage": "https://www.ronnynash.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "ROY",
   "alias": [],
   "homepage": "http://www.band-roy.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Ryan Eden",
   "alias": [],
   "homepage": "https://ryaneden.wixsite.com/ryaneden",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Zuordnung unsicher: Hardrock-Coverband aus Niederbayern, keine Termine eingetragen."
  },
  {
   "name": "Saddle n' Boots",
   "alias": [],
   "homepage": "https://www.saddleandboots.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Sixpack Corner",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Skyline Riders",
   "alias": [],
   "homepage": "https://www.skylineriders.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine als Text lesbar.",
   "terminseite": "https://www.skylineriders.de/tour.htm"
  },
  {
   "name": "Solitary Man & Pascal Goldt",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Steve Morgen Band",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Swingin' Charlie 2026",
   "alias": [],
   "homepage": "https://www.swingincharlie.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Syncopation Society Orchestra",
   "alias": [],
   "homepage": "https://syncopation.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Charleston"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite des Berliner Kollektivs, am 01.01.2027 ohne Termine."
  },
  {
   "name": "T-Bone-Country",
   "alias": [],
   "homepage": "https://www.t-bone-country.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Texas 45",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "The Alligators",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "The Big Five feat. Nicolle Rochelle",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Balboa",
    "Shag"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "The Blazing Cowboys",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "The Boosters",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "The County Boys",
   "alias": [],
   "homepage": "https://thecountyboys.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine als Text lesbar.",
   "terminseite": "https://thecountyboys.de/tour/"
  },
  {
   "name": "The Crown Jewels",
   "alias": [],
   "homepage": "https://www.thecrownjewels.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine stehen auf der Startseite."
  },
  {
   "name": "The Groovy Four",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Balboa",
    "Blues"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "The Highwayman",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "The Moonshiners",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "The Open Range",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "The Rockin' Rudolphs",
   "alias": [],
   "homepage": "https://rogerleuenberger.ch/rudolphs.html",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Schweiz"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "The Satelliters",
   "alias": [],
   "homepage": "https://www.thesatelliters.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Rockabilly",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "60er-Garage. Termine stehen auf der Startseite."
  },
  {
   "name": "The Spikes",
   "alias": [],
   "homepage": "https://www.the-spikes.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rockabilly",
    "Rock'n'Roll",
    "Boogie"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine als Text lesbar.",
   "terminseite": "https://www.the-spikes.de/veranstaltungen"
  },
  {
   "name": "The Spirit of the Twenties",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Lindy Hop",
    "Balboa",
    "Charleston",
    "Blues",
    "Boogie"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "The Stardust Sycopators",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Swing",
    "Balboa"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Three Chords & The Truth",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Tom Mac",
   "alias": [],
   "homepage": "https://www.kaisers-mackenbach.com",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Tommy Romero",
   "alias": [],
   "homepage": "https://www.tommyromero.com",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Western Helden",
   "alias": [],
   "homepage": "https://www.western-helden.de",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Adresse stammt aus dem Termin-Link, noch nicht geprüft."
  },
  {
   "name": "Western Trail",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Eigene Homepage suchen."
  },
  {
   "name": "Woodstones",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 1,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen."
  },
  {
   "name": "Elbonautics",
   "alias": [],
   "homepage": "https://www.elbonautics.de/",
   "terminseite": "https://www.elbonautics.de/termine/",
   "von": "nutzer",
   "lesbar": "ja",
   "geprueft": "2026-11-25",
   "naechste": "2026-11-27",
   "termine": 1,
   "stil": [
    "Rockabilly",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Vom Nutzer am 25.11.2026 übergeben. Konzerte meist im Raum Dresden. Termine auf /termine/."
  },
  {
   "name": "Die Boogie Hechte",
   "alias": [
    "BoogieHechte"
   ],
   "homepage": "https://www.bookingkanzlei.de/boogiehechte/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Boogie",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite der Agentur, Termine mit Uhrzeit und Adresse als Text.",
   "von": "nutzer"
  },
  {
   "name": "Ants (Halle)",
   "alias": [],
   "homepage": "https://www.theantsrocks.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Am 01.01.2027 stand dort nur die Tour 2026. Zu prüfen: 12.11.2027 Hasseröder Burghotel Wernigerode (noch nicht belegt).",
   "terminseite": "https://www.theantsrocks.de/tour.html",
   "von": "nutzer"
  },
  {
   "name": "Die Eis Boys",
   "alias": [],
   "homepage": "https://dieeisboys.wordpress.com/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine stehen auf der Startseite.",
   "von": "nutzer"
  },
  {
   "name": "Lesly's Dynamite",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Vom Nutzer am 25.11.2026 genannt. Noch keine Adresse. Homepage suchen; Stil noch nicht bestätigt."
  },
  {
   "name": "Barney's Rockets",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Nur Facebook bekannt (nicht lesbar).",
   "von": "nutzer"
  },
  {
   "name": "Blue Velvets",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Vom Nutzer am 25.11.2026 genannt. Noch keine Adresse. Homepage suchen; Stil noch nicht bestätigt."
  },
  {
   "name": "Aron Black - Elvis Tribute",
   "alias": [],
   "homepage": "http://www.aron-black-elvis-tribute.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Barnyard Boogie Boys",
   "alias": [],
   "homepage": "https://www.facebook.com/BarnyardBoogieBoys",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Boogie",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Betty Sue's Roadhouse",
   "alias": [],
   "homepage": "https://www.facebook.com/BettySueBand",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Big Wave & The Bandits",
   "alias": [],
   "homepage": "https://www.bigwave-bandits.de/veranstaltungen",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Billy & the Fenderman",
   "alias": [],
   "homepage": "http://www.goldenoldies.de/portfolio-live-bands/billy-the-fendermen/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Boogie Connection",
   "alias": [],
   "homepage": "http://www.boogie-connection.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Boogie",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Bun-Jon & The Big Jive",
   "alias": [],
   "homepage": "https://bjatbj.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Cardamon",
   "alias": [],
   "homepage": "https://cardamon-band.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Cherry Casino",
   "alias": [],
   "homepage": "http://www.cherry-casino.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Danny & the Chicks",
   "alias": [],
   "homepage": "https://www.facebook.com/DannyAndTheChicksDTC",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Die Falschen Fuffziger",
   "alias": [],
   "homepage": "http://www.falschefuffziger.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Die Katzen",
   "alias": [],
   "homepage": "https://www.diekatzen-music.de/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Doo & The Wops",
   "alias": [],
   "homepage": "https://www.backstagepro.de/dooandthewops",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Dozy Doters",
   "alias": [],
   "homepage": "https://www.backstagepro.de/dozy-doters",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Duck Walker & the Filthy Feathers",
   "alias": [],
   "homepage": "https://duckwalker.jimdofree.com/termine/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Eric Prinzinger & BC0 Band",
   "alias": [],
   "homepage": "http://www.prinzinger.de/index2.html",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Fat Cat",
   "alias": [],
   "homepage": "https://www.fatcat2012.de/events",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Frl. J & die Tournedos",
   "alias": [],
   "homepage": "https://www.frl-j.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Good Times",
   "alias": [],
   "homepage": "https://www.goodtimesonline.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Gramophoniacs",
   "alias": [],
   "homepage": "https://www.gramophoniacs.com/band.html",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Hello Miss",
   "alias": [],
   "homepage": "https://hellomiss.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Herrenkombo",
   "alias": [],
   "homepage": "https://www.mobilepartymusik.de/herrenkombo/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Jerry Ree Lewis Band",
   "alias": [],
   "homepage": "http://www.jerryreelewis.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Jubilee Jumpers",
   "alias": [],
   "homepage": "https://www.jubileejumpers.de/live-dates/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Just for Fun",
   "alias": [],
   "homepage": "http://www.justforfun-mannheim.de/start.htm",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Krüger",
   "alias": [
    "Krüger rockt!"
   ],
   "homepage": "http://www.harald-krueger.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Laney & the Snappy Rhythm Gang",
   "alias": [],
   "homepage": "https://www.laneys-gang.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Lenox Avenue",
   "alias": [],
   "homepage": "https://www.facebook.com/lenoxavenueswing/about",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Les Chambords",
   "alias": [],
   "homepage": "https://www.facebook.com/LesChambords",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "MaBaker Swingdicate",
   "alias": [],
   "homepage": "https://www.swingdicate.de/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Nils Strassburg & the Roll Agents",
   "alias": [],
   "homepage": "http://www.roll-agents.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Nobby & The Bobcats",
   "alias": [],
   "homepage": "http://www.bobcats.de/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Old Beer Devilz",
   "alias": [],
   "homepage": "https://www.facebook.com/oldbeerdevilz",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Papa's Finest Boogie Band",
   "alias": [],
   "homepage": "http://www.papasfinest.de/home.html",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Boogie",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "PaperMoon SwingCombo",
   "alias": [],
   "homepage": "https://papermoon.mesox.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Primebeats",
   "alias": [],
   "homepage": "http://primebeats.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Pumping Special",
   "alias": [],
   "homepage": "https://www.pumpingspecial.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "ReBopHot",
   "alias": [],
   "homepage": "https://www.rebophot.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Red Hot",
   "alias": [],
   "homepage": "http://www.redhot-music.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Rockabilly Hellraisers",
   "alias": [],
   "homepage": "https://www.facebook.com/RockabillyHellraisers",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Rock 'n' Roll & Petticoats",
   "alias": [],
   "homepage": "https://www.rocknroll-petticoats.de/termine/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Safe Sane & Single",
   "alias": [],
   "homepage": "https://safesane.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Sarah und die Swing Herr'n",
   "alias": [],
   "homepage": "https://www.sarahunddieswingherrn.de/termine/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Shakin' Daddes Band",
   "alias": [],
   "homepage": "http://www.shakin-daddes-band.de/index.html",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Suitcase of Grace",
   "alias": [],
   "homepage": "https://suitcase-of-grace.jimdosite.com/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Swing Aces",
   "alias": [
    "Katie & the Swing Aces"
   ],
   "homepage": "https://www.swingaces.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Swing Cat Club",
   "alias": [],
   "homepage": "http://www.swingcatclub.de/index.php",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Swinging Angels",
   "alias": [],
   "homepage": "http://www.swingingangels.de/termine/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Teddy & the Lollipops",
   "alias": [],
   "homepage": "http://www.teddyunddielollipops.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Ballroom Shakers",
   "alias": [],
   "homepage": "http://www.ballroomshakers.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Bang Bags",
   "alias": [],
   "homepage": "http://www.thebangbags.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Bautzy's",
   "alias": [],
   "homepage": "https://www.bautzys.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Beat Brothers",
   "alias": [],
   "homepage": "https://beat-brothers.de/tourdaten/jahr-2019/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Gambles",
   "alias": [],
   "homepage": "http://www.thegambles.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Honkytones",
   "alias": [],
   "homepage": "https://honkytones.jimdo.com/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Huggee Swing Band",
   "alias": [],
   "homepage": "http://huggee-swing-band.com/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Hot Rolls",
   "alias": [],
   "homepage": "http://thehotrolls.com/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Jailhouse Gang",
   "alias": [],
   "homepage": "https://jailhouse-gang.jimdoweb.com/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Mad Facts",
   "alias": [],
   "homepage": "https://www.facebook.com/TheMadFacts",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Nannys",
   "alias": [],
   "homepage": "http://www.thenannys.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Primas",
   "alias": [],
   "homepage": "https://www.facebook.com/ThePrimasBand/",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Red Jackets",
   "alias": [],
   "homepage": "http://www.redjackets.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Retrolettas",
   "alias": [],
   "homepage": "https://www.the-retrolettas.de/Termine.html",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Rhythm Kings",
   "alias": [],
   "homepage": "http://www.the-rhythm-kings.de/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Riwwels",
   "alias": [],
   "homepage": "https://www.facebook.com/Riwwels/",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Rock 'n' Roll Flamingos",
   "alias": [],
   "homepage": "https://rocknroll-flamingos.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Roll Abouts",
   "alias": [],
   "homepage": "https://www.facebook.com/RollAbouts/",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Rosevalley Sisters",
   "alias": [],
   "homepage": "https://www.facebook.com/TheRosevalleySisters",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Rubinettes",
   "alias": [],
   "homepage": "https://www.therubinettes.de/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Silverballs",
   "alias": [],
   "homepage": "http://www.thesilverballs.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Silverettes",
   "alias": [],
   "homepage": "https://www.thesilverettes.de/tourdaten/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Sugar Sisters",
   "alias": [],
   "homepage": "http://www.thesugarsisters.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Time Bandits",
   "alias": [],
   "homepage": "http://www.timebandits-online.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Wild Bobbin Baboons",
   "alias": [],
   "homepage": "http://www.bobbin-baboons.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Wonderfrolleins",
   "alias": [],
   "homepage": "http://www.thewonderfrolleins.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Tom Jet & the Starlighters",
   "alias": [],
   "homepage": "http://www.goldenoldies.de/portfolio-live-bands/starlighters/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Vittelo Tonnato & the Roaring Zucchinis",
   "alias": [],
   "homepage": "http://www.zucchinis.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Whiskydenker",
   "alias": [],
   "homepage": "http://www.whiskydenker.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Zucchini Sistaz",
   "alias": [],
   "homepage": "https://zucchinisistaz.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Zydeco Annie & Swamp Cats",
   "alias": [],
   "homepage": "https://www.zydecoannie.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Aus der Bandliste von rock-and-roll-termine.de (25.11.2026). Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Barrelhouse Jazzband",
   "alias": [],
   "homepage": "https://www.barrelhouse-jazzband.com/shows",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Jazzband aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "New Winestreet Jazzband",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Jazzband aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Original Blütenweg Jazzer",
   "alias": [],
   "homepage": "https://bluetenweg-jazzer.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Jazzband aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Palatina Washboard Jassband",
   "alias": [],
   "homepage": "http://www.palatina-washboard-jassband.de/index.html",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Jazzband aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Unnerhaus Jazzband",
   "alias": [],
   "homepage": "https://www.swing-music-events.de/ujb.html",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Jazzband aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Jazz Apple",
   "alias": [],
   "homepage": "https://jazzapple.de/termine/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Jazzband aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Allstar Big Band",
   "alias": [],
   "homepage": "https://www.allstarbigband.de/band/biografie",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "AZ Big Band",
   "alias": [],
   "homepage": "https://www.az-big-band.de/aktuelles",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Big Band im Quadrat",
   "alias": [],
   "homepage": "https://www.bigband2.de/auftritte/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Blue Bird Bigband",
   "alias": [],
   "homepage": "https://www.bluebirdbigband.de/auftritte",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Blue Light Big Band",
   "alias": [],
   "homepage": "https://bluelightbigband.de/pages/einsatztermine.php",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Blue Note Big Band",
   "alias": [],
   "homepage": "https://www.bluenotebigband.de/konzerte.html",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Brass Connection",
   "alias": [],
   "homepage": "https://www.stadtkapelle-landau.de/orchester/big-band/auftritte_bc",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Galapagos Bigband",
   "alias": [],
   "homepage": "https://www.galapagosbigband.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "L.A. Reed Big Band Lampertheim",
   "alias": [],
   "homepage": "http://lareedbigband.eu/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "MBR Bigband",
   "alias": [],
   "homepage": "https://www.mbr-bigband.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "NeW Brass Big Band",
   "alias": [],
   "homepage": "http://www.newbrass.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "TC Big Band Haßloch",
   "alias": [],
   "homepage": "https://www.tc-bigband.de/Termine/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Uni BigBand Kaiserslautern",
   "alias": [],
   "homepage": "https://www.uni-kl.de/bigband/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "Up to Date Bigband",
   "alias": [],
   "homepage": "https://uptodate-bigband.de/",
   "lesbar": "ja",
   "geprueft": "2026-12-06",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus der Bandliste von rock-and-roll-termine.de (25.11.2026), vom Nutzer gewünscht. Stil und Land noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Marvellous Magpies",
   "alias": [],
   "homepage": "",
   "lesbar": "nur-facebook",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Nur Facebook bekannt (nicht lesbar). Laut Nutzer beim BCB Part 7 in Hohenleipisch am 07.08.2027, noch nicht bestätigt.",
   "von": "nutzer"
  },
  {
   "name": "The Round Up Boys",
   "alias": [
    "The Roundup Boys",
    "Round Up Boys"
   ],
   "homepage": "http://www.theroundupboys.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine stehen auf der Startseite. Der GitHub-Abruf kann die Seite lesen, WebFetch nicht.",
   "von": "nutzer"
  },
  {
   "name": "The Lazy Boys",
   "alias": [],
   "homepage": "https://www.bandsintown.com/a/568588-the-lazy-boys",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rockabilly",
    "Country",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Dresden. Nur Bandsintown bekannt, noch nicht getestet (Nutzungsbedingungen prüfen). Nicht mit der neuseeländischen Band verwechseln.",
   "von": "nutzer"
  },
  {
   "name": "The Perky Pollyvocs",
   "alias": [
    "The Perky Polyvocs"
   ],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Smokestack Lightnin'",
   "alias": [
    "Smokestack Lightning"
   ],
   "homepage": "https://www.smokestacklightnin.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Country",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Band aus Nürnberg. Die Terminseite enthält trotz 2026 im Namen auch 2027; ändert sich die Adresse, über die Startseite gehen.",
   "von": "nutzer",
   "terminseite": "https://www.smokestacklightnin.de/tourdates_2026/"
  },
  {
   "name": "The Swingin' Bluebirds",
   "alias": [
    "Swinging Bluebirds"
   ],
   "homepage": "https://swingin-bluebirds.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing",
    "Charleston"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Termine stehen auf der Startseite im Bereich Shows.",
   "von": "nutzer"
  },
  {
   "name": "New Town Swing Orchestra",
   "alias": [
    "NTSO",
    "Newtown Swing Orchestra"
   ],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Big Band aus Dresden. Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Reni & the Rhythm Boys",
   "alias": [],
   "homepage": "https://reni-rhythmboys.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Termine stehen auf der Startseite im Bereich Shows.",
   "von": "nutzer"
  },
  {
   "name": "The Mischiefs",
   "alias": [
    "Mischief!"
   ],
   "homepage": "https://mischief.nl/Home/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Adresse vom Nutzer. Rockabilly-Trio Mischief! aus den Niederlanden, am 01.01.2027 standen auf der Seite keine Termine.",
   "von": "nutzer",
   "terminseite": "https://mischief.nl/Events/"
  },
  {
   "name": "The Novikents",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Greyhound Five",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Königsteiner Kasematten Krawallos",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "The Traveling Sons",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Fair Ends",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [],
   "land": [],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Swing Tanz Trio",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing"
   ],
   "land": [],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Maik & Friends",
   "alias": [
    "Mike and Friends"
   ],
   "homepage": "http://www.maikundfriends.de/maikandfriends.htm",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Oldies und Rock, Raum Leipzig. Termine stehen unter News.",
   "von": "nutzer",
   "terminseite": "http://www.maikundfriends.de/txt_news.htm"
  },
  {
   "name": "Die Wirtschaftswunder-Band",
   "alias": [
    "WiWu"
   ],
   "homepage": "https://wirtschaftswunderband.de/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll",
    "Swing"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Dresden. Termine stehen auf der Startseite.",
   "von": "nutzer"
  },
  {
   "name": "Rik Dyan",
   "alias": [],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Tommy Spillner",
   "alias": [
    "Thomas Spillner"
   ],
   "homepage": "",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Noch keine Adresse. Homepage suchen.",
   "von": "nutzer"
  },
  {
   "name": "Jazzfanatics",
   "alias": [],
   "homepage": "https://zentralwerk.de/aktuelle-veranstaltungen/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Jazz"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Montags im Zentralwerk Dresden. Termine stehen auf der Seite des Hauses.",
   "von": "nutzer"
  },
  {
   "name": "Marc Hartmann & sein Tanzorchester",
   "alias": [],
   "homepage": "https://zentralwerk.de/aktuelle-veranstaltungen/",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Swing",
    "Jazz"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Tanztee im Zentralwerk Dresden. Termine stehen auf der Seite des Hauses.",
   "von": "nutzer"
  },
  {
   "name": "Rockabilly Mafia",
   "alias": [],
   "homepage": "https://rockabillymafia.de",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rockabilly"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite lesbar.",
   "terminseite": "https://rockabillymafia.de/termine/"
  },
  {
   "name": "4CASH",
   "alias": [],
   "homepage": "https://www.4cash-band.de",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Country"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Terminseite nennt auch Auftritte der Band Petticoat.",
   "terminseite": "https://www.4cash-band.de/termine.php"
  },
  {
   "name": "Petticoat (Berlin)",
   "alias": [],
   "homepage": "http://www.petticoat-berlin.de/",
   "lesbar": "offen",
   "geprueft": "",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite noch nicht geprüft. Termine auch auf der Seite von 4CASH."
  },
  {
   "name": "The Meteors",
   "alias": [],
   "homepage": "https://www.psychobillyearthquake.de/the-fkn-meteors---no-surrender-2027",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rockabilly"
   ],
   "land": [
    "Großbritannien"
   ],
   "hinweis": "Psychobilly. Seite des Tourveranstalters für 2027."
  },
  {
   "name": "Dick Brave",
   "alias": [],
   "homepage": "https://semmel.de/tour/tour-alias/dick-brave-comin-home-for-christmas-tour-2027-tour-winter-2027.html",
   "lesbar": "ja",
   "geprueft": "2027-01-01",
   "naechste": "",
   "termine": 0,
   "stil": [
    "Rockabilly",
    "Rock'n'Roll"
   ],
   "land": [
    "Deutschland"
   ],
   "hinweis": "Seite des Tourveranstalters für die Weihnachtstour 2027."
  }
 ]
};
