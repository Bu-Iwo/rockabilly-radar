/*
  ROCKABILLY RADAR – Englische Übersetzung der Event-Texte

  Wofür diese Datei da ist:
  - Die Oberfläche der App (Knöpfe, Überschriften) ist direkt in index.html übersetzt.
  - Diese Datei enthält die Übersetzungen der Texte aus den Terminen: Länder, Städte-Namen, Schlagworte, Hinweise.
  - Fehlt zu einem Text hier die Übersetzung, zeigt die App in der englischen Ansicht einfach den deutschen Text. Es geht nichts kaputt.
  - Namen von Events, Bands, Orten und Straßen werden nicht übersetzt.

  Neue Termine: Taucht bei einem neuen Termin ein neuer deutscher Hinweis auf, wird er unter "notes" ergänzt:
  "Deutscher Text": "English text",
*/
window.RR_EN = {
  countries: {
    'Deutschland': 'Germany',
    'Österreich': 'Austria',
    'Schweiz': 'Switzerland',
    'Finnland': 'Finland',
    'Niederlande': 'Netherlands',
    'Italien': 'Italy',
    'Spanien': 'Spain',
    'Norwegen': 'Norway',
    'Großbritannien': 'United Kingdom',
    'Frankreich': 'France',
    'Belgien': 'Belgium',
    'Dänemark': 'Denmark',
    'Schweden': 'Sweden',
    'Polen': 'Poland',
    'Tschechien': 'Czechia',
    'Portugal': 'Portugal',
    'Irland': 'Ireland',
    'USA': 'United States',
    'Australien': 'Australia',
    'Kanada': 'Canada',
    'Kroatien': 'Croatia',
    'Japan': 'Japan',
    'Chile': 'Chile',
    'Mexiko': 'Mexico',
    'Argentinien': 'Argentina',
    'Ungarn': 'Hungary'
  },

  /* Nur Städte mit gebräuchlichem englischem Namen. Zusammengesetzte Namen wie "München-Allach" werden automatisch mit übersetzt. */
  cities: {
    'München': 'Munich',
    'Köln': 'Cologne',
    'Hannover': 'Hanover',
    'Sevilla': 'Seville',
    'Valencia': 'Valencia',
    'Ciudad de México': 'Mexico City',
    'Montreal': 'Montréal',
    'Nürnberg': 'Nuremberg',
    'Wien': 'Vienna',
    'Triest': 'Trieste',
    'Zürich': 'Zurich',
    'Rom': 'Rome',
    'Mailand': 'Milan',
    'Prag': 'Prague',
    'Kopenhagen': 'Copenhagen',
    'Lissabon': 'Lisbon'
  },

  features: {
    '33. Ausgabe': '33rd edition',
    'Tanzkurse': 'Dance classes',
    'Kino': 'Cinema',
    '50s-Markt': '50s market',
    'Oldtimer-Treffen': 'Classic car meet',
    'US-Car-Treffen': 'US car meet',
    'Bikertreffen': 'Biker meet',
    'Turnier': 'Competition',
    'nur Vinyl': 'Vinyl only',
    'Orientalischer Tanz': 'Oriental dance',
    '1920er': '1920s',
    '50er bis 70er': '50s to 70s',
    '50er-Jahre-Musik': '1950s music',
    'Kreuzfahrt': 'Cruise',
    'Poolpartys': 'Pool parties',
    'Live-Musik täglich': 'Live music daily',
    'Steptanz': 'Tap dance',
    'Live-Musik': 'Live music',
    'Oldtimer': 'Vintage cars',
    'Tanzen': 'Dancing',
    'Vintage-Markt': 'Vintage market'
  },

  /* Orte, die eine Beschreibung statt eines Namens enthalten */
  venues: {
    'Vintage Club, Sonnenstr. 12b (Zugang über City-Kino-Passage, III Rgb.), 80331 München': 'Vintage Club, Sonnenstr. 12b (access via the City-Kino passage, rear building, 3rd floor), 80331 Munich',
    'Swingkurse und -parties (Orte beim Veranstalter)': 'Swing classes and parties (venues via the organiser)',
    'Auditorio Príncipe de Asturias und weitere Orte in Torremolinos': 'Auditorio Príncipe de Asturias and other venues in Torremolinos',
    'Davos (Ort nicht genannt)': 'Davos (venue not named)',
    '10 Years Luckymonkey (Ort nicht genannt)': '10 Years Luckymonkey (venue not named)',
    'Karl-May-Festtage (Bühne noch nicht bekannt)': 'Karl-May-Festtage (stage not yet known)',
    'Stadtfest (Bühne noch nicht bekannt)': 'Town festival (stage not yet known)',
    'Elbhangfest (Bühne noch nicht bekannt)': 'Elbhangfest (stage not yet known)',
    'Burgfestspiele (Spielort noch nicht bekannt)': 'Burgfestspiele (venue not yet known)'
  },

  hotel: {
    'Hotelpaket mit Ticket': 'Hotel package with ticket'
  },

  pending: {
    'Rockabilly Days': { place: 'Stuttgart area, Germany', last: '31 July 2026 (three days)' },
    'Rhythm Riot': { place: 'Great Yarmouth, United Kingdom', last: '8 to 12 October 2026' },
  },

  /* Hinweise zu Terminen (Feld "note"). Einfache Hinweise wie "Beginn 20:00 Uhr" übersetzt die App selbst. */
  notes: {
    "Freitag Einlass ab 17:00 Uhr, erste Band gegen 18:30 Uhr. Samstag und Sonntag Einlass 11:00 Uhr, erste Band ca. 12:00 Uhr. Festivalticket für 3 Tage 90 € bis 28.02.2027, danach 100 €, ab 18.08. 110 €. Auch Tageskarten und Stellplätze. The Firebirds spielen am Samstag um 20:00 Uhr (laut Band), weitere Bands stehen noch nicht fest.":
      "Friday doors from 5 pm, first band around 6:30 pm. Saturday and Sunday doors 11 am, first band around noon. 3-day festival ticket €90 until 28 Feb 2027, then €100, from 18 Aug €110. Day tickets and camping pitches also available. The Firebirds play on Saturday at 20:00 (according to the band); further bands have not been announced yet.",
    "Kartenreservierung: 03774 505851. Konzerttermin laut Homepage der Band.":
      "Ticket reservation: 03774 505851. Concert date per the band's website.",
    "Shotgun Jones spielt laut Homepage der Band. Die Seite nennt „US Car & Bike Evolution, F60“. Bitte den Ort beim Veranstalter prüfen.":
      "Shotgun Jones play, per the band's website. The page says “US Car & Bike Evolution, F60”. Please check the venue with the organiser.",
    "Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Starts 20:00. Concert date per the band's website.",
    "Beginn 11:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Starts 11:00. Concert date per the band's website.",
    "Einlass 18:30 Uhr, Beginn 19:00 Uhr. Mit den Boogie Banausen und DJ Boogiejunkie.":
      "Doors 18:30, starts 19:00. With the Boogie Banausen and DJ Boogiejunkie.",
    "26. Ausgabe. Party am Samstag, 4. September, im großen Lindensaal.":
      "26th edition. Party on Saturday, 4 September, in the large Lindensaal hall.",
    "20:00–24:00 Uhr, DJ Marcus, Eintritt 10 €. Um 19:30 Uhr kostenloser Crashkurs für Einsteiger. Boogie und Swing gemischt auf einer Tanzfläche.":
      "20:00–24:00, DJ Marcus, admission €10. Free crash course for beginners at 19:30. Boogie and swing mixed on one dance floor.",
    "Einlass 18:00 Uhr, Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Doors 18:00, starts 20:00. Concert date per the band's website.",
    "Ausverkauft. Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Sold out. Starts 20:00. Concert date per the band's website.",
    "Ausverkauft. Beginn 17:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Sold out. Starts 17:00. Concert date per the band's website.",
    "Gastauftritt bei „Frau Jahnke hat eingeladen“. Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Guest appearance at “Frau Jahnke hat eingeladen”. Starts 20:00. Concert date per the band's website.",
    "Beginn 18:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Starts 18:00. Concert date per the band's website.",
    "Beginn 21:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Starts 21:00. Concert date per the band's website.",
    "Ticketverkauf ab 05.01.2027. Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Tickets on sale from 5 January 2027. Starts 20:00. Concert date per the band's website.",
    "Ticketverkauf ab 23.02.2027. Konzerttermin laut Homepage der Band.":
      "Tickets on sale from 23 February 2027. Concert date per the band's website.",
    "Weihnachtskonzert. Beginn 19:30 Uhr. Konzerttermin laut Homepage der Band.":
      "Christmas concert. Starts 19:30. Concert date per the band's website.",
    "Weihnachtskonzert. Beginn 18:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Christmas concert. Starts 18:00. Concert date per the band's website.",
    "Weihnachtskonzert. Konzerttermin laut Homepage der Band.":
      "Christmas concert. Concert date per the band's website.",
    "Weihnachtskonzert. Beginn 16:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Christmas concert. Starts 16:00. Concert date per the band's website.",
    "Beginn 19:30 Uhr. Uhrzeit laut Eventim.":
      "Starts 19:30. Time according to Eventim.",
    "Einlass 18:30 Uhr, Beginn 20:00 Uhr. Vorher Lindy-Hop-Schnupperkurs von 19:30 bis 20:00 Uhr. Vorverkauf 30 € (Soli 25 €, Sponsor 35 €), Abendkasse 35 €. Karten montags ab 18:15 Uhr im Subbotnik.":
      "Doors 6:30 pm, start 8 pm. Lindy Hop taster class beforehand, 7:30 to 8 pm. Advance tickets €30 (solidarity €25, sponsor €35), €35 at the door. Tickets on Mondays from 6:15 pm at Subbotnik.",
    "Beginn 19:30 Uhr. Eintritt 25 €. Konzerttermin laut Homepage der Band.":
      "Starts 19:30. Admission €25. Concert date per the band's website.",
    "Beginn 12:00 Uhr. Konzerttermin laut Homepage der Band.":
      "Starts 12:00. Concert date per the band's website.",
    "Einlass 18:30 Uhr, Beginn 20:00 Uhr. Vorher Lindy-Hop-Schnupperkurs von 19:30 bis 20:00 Uhr. Vorverkauf 30 € (Soli 25 €, Sponsor 35 €), Abendkasse 35 €. Karten montags ab 18:15 Uhr im Subbotnik. (Stadtkoordinate)":
      "Doors 6:30 pm, start 8 pm. Lindy Hop taster class beforehand, 7:30 to 8 pm. Advance tickets €30 (solidarity €25, sponsor €35), €35 at the door. Tickets on Mondays from 6:15 pm at Subbotnik. (pin at city centre)",
    "Einlass 18:30 Uhr, Beginn 19:30 Uhr. Kostenloser Schnupperkurs Rockabilly-Jive von 17:30 bis 18:30 Uhr. Reservierung beim Veranstalter The Shaking Boogies.":
      "Doors 6:30 pm, start 7:30 pm. Free Rockabilly Jive taster class from 5:30 to 6:30 pm. Reservations via the organiser The Shaking Boogies.",
    'Beginn 12:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 12:00. Concert date per the band\'s website. (pin at city centre)',
    'Beginn 19:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 19:00. Concert date per the band\'s website. (pin at city centre)',
    'Beginn 19:30 Uhr. Eintritt 25 €. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 19:30. Admission €25. Concert date per the band\'s website. (pin at city centre)',
    'Beginn 20:00 Uhr. Veranstaltungsort laut Band noch offen. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 20:00. Venue still to be announced by the band. Concert date per the band\'s website. (pin at city centre)',
    'Beginn 2. April um 17:00 Uhr, Ende laut Seite am 4. April um 04:00 Uhr (Nacht nach dem 3.).':
      'Starts 2 April at 17:00, ends 4 April at 04:00 per the page (night after the 3rd).',
    'Beginn 20:00 Uhr. Lage nach der Adresse geschätzt (Nähe Stachus).':
      'Starts 20:00. Pin estimated from the address (near Stachus).',
    'Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 20:00. Concert date per the band\'s website. (pin at city centre)',
    'Beginn 11:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 11:00. Concert date per the band\'s website. (pin at city centre)',
    'Der Veranstalter nennt auf seiner Seite nur 2026 und fragt, ob es eine dritte Ausgabe gibt. Bitte beim Veranstalter prüfen.':
      'The organiser\'s page only mentions 2026 and asks whether there will be a third edition. Please check with the organiser.',
    "Der 26.03.2027 und der Ort stehen auf der Veranstalterseite. Das Enddatum 28.03. nennt nur der Kalender.":
      "The date 26 March 2027 and the venue are on the organiser's page. Only the calendar gives the end date, 28 March.",
    "Tanzshow um 21:50 Uhr im Rahmen des Polyballs.":
      "Dance show at 21:50 as part of the Polyball.",
    "Beginn 20:00 Uhr. Eintritt frei, Spenden erbeten.":
      "Starts 20:00. Free admission, donations welcome.",
    "Rock 'n' Roll Tanztee. (Stadtkoordinate)":
      "Rock 'n' roll tea dance. (pin at city centre)",
    "Rock'n'Roll- und Boogie-Woogie-Party. (Stadtkoordinate)":
      "Rock'n'roll and boogie woogie party. (pin at city centre)",
    "Einlass 19:30 Uhr (Stadtkoordinate)":
      "Doors 19:30 (pin at city centre)",
    "Beginn 18:00 Uhr: erst eine Stunde Weihnachtsmusik, dann Country-Konzert. (Stadtkoordinate)":
      "Starts 18:00: one hour of Christmas music, then a country concert. (pin at city centre)",
    "Einlass 11:00 Uhr, Beginn 12:00 Uhr, nur Vorverkauf. (Stadtkoordinate)":
      "Doors 11:00, starts 12:00, advance tickets only. (pin at city centre)",
    'Der 26.03.2027 steht bei einem Ticketportal und im Kalender der Jukebox Stompers. Das Enddatum 28.03. nennt nur der Kalender.':
      'The date 26 March 2027 is listed on a ticket portal and in the Jukebox Stompers calendar. Only the calendar gives the end date, 28 March.',
    'Die Seite nennt 2.–4. April, im Text aber nur zwei Tage (2. und 3.). Bitte beim Veranstalter prüfen.':
      'The page says 2–4 April, but the text only mentions two days (2 and 3 April). Please check with the organiser.',
    'Freitag 16.7. ab 19:00 Uhr, Samstag 17.7. 11:00–22:00 Uhr, Sonntag 18.7. 11:00–18:00 Uhr. Vorprogramm am Donnerstag 15.7. um 19:30 Uhr mit Elvis-Film in den Kronen Lichtspielen. Weitere Bands folgen. Pin ungefähr im Kurpark.':
      'Friday 16 July from 19:00, Saturday 17 July 11:00–22:00, Sunday 18 July 11:00–18:00. Warm-up on Thursday 15 July at 19:30 with an Elvis film at the Kronen Lichtspiele cinema. More bands to follow. Pin approximate, in the Kurpark.',
    'Das Ticket gibt es im Hotelpaket (ab 79,50 € pro Person und Nacht im Doppelzimmer). Weitere Bands folgen.':
      'The ticket comes as part of a hotel package (from €79.50 per person and night in a double room). More bands to follow.',
    'Kartenvorbestellung per E-Mail, einen Link gibt es nicht.':
      'Tickets can be reserved by e-mail; there is no link.',
    'Der Kalender nennt nur \'Rain\'. Die Lage des Ortes habe ich geschätzt (Rain bei Straubing). Bitte prüfen.':
      'The calendar only says "Rain". The location is estimated (Rain near Straubing). Please check.',
    'Das Festival war bisher in der Liste \'Termin offen\'. Der Kalender nennt jetzt den 4.–8. Februar 2027.':
      'The festival used to be on the "date open" list. The calendar now gives 4–8 February 2027.',
    'Der Kalender nennt \'12.–13.06.2026 (?)\' mitten unter den Terminen für 2027. Ich gehe von 2027 aus. Bitte prüfen.':
      'The calendar lists "12–13.06.2026 (?)" among the 2027 dates. I assume 2027. Please check.',
    'Der Kalender nennt \'06.–08.08.2026 (?)\' unter den Terminen für 2027. Ich gehe von 2027 aus. Bitte prüfen.':
      'The calendar lists "06–08.08.2026 (?)" among the 2027 dates. I assume 2027. Please check.',
    'Beginn 20:00 Uhr (Stadtkoordinate). Der Kalender nennt Straubing, die Adresse liegt in Leiblfing.':
      'Starts 20:00 (pin at city centre). The calendar says Straubing; the address is in Leiblfing.',
    'Beginn 19:30 Uhr. Abfahrt in Prien am Chiemsee.':
      'Starts 19:30. Departure in Prien am Chiemsee.',
    'Live: The Shirt Tail Stompers (Fr/Sa). Sonntag: Fächerswing. (Stadtkoordinate)':
      'Live: The Shirt Tail Stompers (Fri/Sat). Sunday: Fächerswing (fan swing). (pin at city centre)',
    'Einlass 19 Uhr (Uhrzeit laut Quelle mit Fragezeichen). (Stadtkoordinate)':
      'Doors 19:00 (time given with a question mark in the source). (pin at city centre)',
    'Rock\'n\'Roll-Tanzfahrt auf dem Rhein. Beginn 19:30 Uhr. (Stadtkoordinate)':
      'Rock\'n\'roll dance cruise on the Rhine. Starts 19:30. (pin at city centre)',
    'Brunch und Matinee, Beginn 11:00 Uhr. (Stadtkoordinate)':
      'Brunch and matinee, starts 11:00. (pin at city centre)',
    'Beginn 20:30 Uhr. Die Quelle nennt keinen Stil, die Eintragung stammt aus einem Rock\'n\'Roll-Kalender. (Stadtkoordinate)':
      'Starts 20:30. The source names no style; the entry comes from a rock\'n\'roll calendar. (pin at city centre)',
    'Beginn 20:00 Uhr, Kartenbestellung beim Veranstalter. (Stadtkoordinate)':
      'Starts 20:00, tickets via the organiser. (pin at city centre)',
    'Einlass 19 Uhr, Beginn 20:30 Uhr, Abendkasse 15 €. (Stadtkoordinate)':
      'Doors 19:00, starts 20:30, box office €15. (pin at city centre)',
    'Musik ab 17:00 Uhr in der Music Hall, Park ab 10:00 Uhr geöffnet.':
      'Music from 17:00 in the Music Hall, park open from 10:00.',
    'Eintritt 40 Euro inkl. Buffet. (Stadtkoordinate)':
      'Admission €40 incl. buffet. (pin at city centre)',
    'Beginn 19:00 Uhr, Eintritt 64,50 € inkl. Getränke und Häppchen. (Stadtkoordinate)':
      'Starts 19:00, admission €64.50 incl. drinks and canapés. (pin at city centre)',
    'Beginn 20:00 Uhr. Mit Christoph Steinbach, Albert Koch, Richie Loidl, Daniel Balázs, Lluís Coloma, Robert Shumy, Ben Holder, Walt Bender und Wolfgang Janischowski. (Stadtkoordinate)':
      'Starts 20:00. With Christoph Steinbach, Albert Koch, Richie Loidl, Daniel Balázs, Lluís Coloma, Robert Shumy, Ben Holder, Walt Bender and Wolfgang Janischowski. (pin at city centre)',
    'Weitere Termine dort: 11.12. und 12.12.2026. Konzerttermin laut Broken Silence. (Stadtkoordinate)':
      'More dates there: 11 and 12 December 2026. Concert date per Broken Silence. (pin at city centre)',
    'Mehrere Abende: 20., 21., 27., 28.11., 3., 4., 5., 10., 11., 12., 17., 18., 19., 20., 28. und 31.12.2026. Konzerttermin laut Broken Silence. (Stadtkoordinate)':
      'Several evenings: 20, 21, 27, 28 Nov and 3, 4, 5, 10, 11, 12, 17, 18, 19, 20, 28 and 31 Dec 2026. Concert date per Broken Silence. (pin at city centre)',
    'Der Ort ist nur als „Leubnitz“ angegeben, die Lage ist geschätzt. Konzerttermin laut Broken Silence. (Stadtkoordinate)':
      'The place is only given as “Leubnitz”, so the location is estimated. Concert date per Broken Silence. (pin at city centre)',
    'Programm laut Veranstalter u. a. Tribut „Streets of Bakersfield“, 70 Jahre Carl Perkins Dance Album und eine Show zum 50. Todestag von Elvis Presley. Einzelne Künstler stehen noch nicht auf der Seite.':
      'Programme per organiser includes the tribute “Streets of Bakersfield”, 70 years of the Carl Perkins Dance Album and a show for the 50th anniversary of Elvis Presley\'s death. Some artists are not yet on the website.',
    'Konzerttermin laut Homepage der Band.':
      'Concert date per the band\'s website.',
    'Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Concert date per the band\'s website. (pin at city centre)',
    'Konzerte am 28. und 29.05.2027 laut Homepage der Band. Den Veranstaltungsort nennt die Seite nicht. (Stadtkoordinate)':
      'Concerts on 28 and 29 May 2027 per the band\'s website. The page does not name the venue. (pin at city centre)',
    'Kartenreservierung über die Seite der Band. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Ticket reservation via the band\'s website. Concert date per the band\'s website. (pin at city centre)',
    'Kartenreservierung: 03774 505851. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Ticket reservation: 03774 505851. Concert date per the band\'s website. (pin at city centre)',
    'Shotgun Jones spielt laut Homepage der Band. Die Seite nennt „US Car & Bike Evolution, F60“. Bitte den Ort beim Veranstalter prüfen. (Stadtkoordinate)':
      'Shotgun Jones play, per the band\'s website. The page says “US Car & Bike Evolution, F60”. Please check the venue with the organiser. (pin at city centre)',
    'Shotgun Jones spielt laut Homepage der Band am 16.07. (Main Street) und am 17.07. (Hudson Bay Bühne). Das Festival-Programm steht noch nicht beim Veranstalter. Bitte dort prüfen.':
      'Shotgun Jones play, per the band\'s website, on 16 July (Main Street) and 17 July (Hudson Bay stage). The festival programme is not yet on the organiser\'s site. Please check there.',
    'Beginn 20:30 Uhr. Konzerttermin laut Homepage der Band.':
      'Starts 20:30. Concert date per the band\'s website.',
    'Beginn 20:30 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 20:30. Concert date per the band\'s website. (pin at city centre)',
    'Beginn 21:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 21:00. Concert date per the band\'s website. (pin at city centre)',
    'Die Seite der Band nennt nur „10 Years Luckymonkey“. Den genauen Ort bitte prüfen. (Stadtkoordinate)':
      'The band\'s page only says “10 Years Luckymonkey”. Please check the exact venue. (pin at city centre)',
    'Beginn 20:00 Uhr, Bar ab 18:00 Uhr. Eintritt 15 € an der Abendkasse, Reservierung per E-Mail an kontakt@kajuete-ratzdorf.com. (Stadtkoordinate)':
      'Starts 20:00, bar open from 18:00. Admission €15 at the box office, reservations by e-mail to kontakt@kajuete-ratzdorf.com. (pin at city centre)',
    'Bei Eventim steht „Silvestersause mit Boppin\'B und Celebration X“ am 31.12.2026, ohne Ortsangabe. Dreieich und Bürgerhaus stammen aus der Bandsuche. Bitte prüfen. (Stadtkoordinate)':
      'Eventim lists “Silvestersause mit Boppin\'B und Celebration X” on 31 Dec 2026 without a location. Dreieich and Bürgerhaus come from the band search. Please check. (pin at city centre)',
    'Beginn 20:00 Uhr. Karten ab 27 €.':
      'Starts 20:00. Tickets from €27.',
    'Karten ab 23,85 €. Uhrzeit nicht angegeben.':
      'Tickets from €23.85. Start time not given.',
    'Einlass 19:00 Uhr, Beginn 20:00 Uhr, Karten ab 25 €. Mit dem Heidelberger Boogie-Woogie-Pianisten Harald „Lee“ Krüger.':
      'Doors 19:00, starts 20:00, tickets from €25. With Heidelberg boogie-woogie pianist Harald “Lee” Krüger.',
    'Zwei Abende: 30. und 31.05.2027. Karten ab 46 €.':
      'Two evenings: 30 and 31 May 2027. Tickets from €46.',
    'Beginn 18:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)':
      'Starts 18:00. Concert date per the band\'s website. (pin at city centre)',
    'Beginn 19:00 Uhr. Konzerttermin laut Homepage der Band.':
      'Starts 19:00. Concert date per the band\'s website.',
    '11. Ausgabe, 20. bis 23.05.2027. Das Programm mit den Bands steht noch nicht auf der Seite.':
      '11th edition, 20 to 23 May 2027. The band line-up is not yet on the website.',
    "Einlass 18:30 Uhr, Beginn 19:00 Uhr. Mit den Boogie Banausen und DJ Boogiejunkie. (Stadtkoordinate)":
      "Doors 18:30, starts 19:00. With the Boogie Banausen and DJ Boogiejunkie. (pin at city centre)",
    "26. Ausgabe. Party am Samstag, 4. September, im großen Lindensaal. (Stadtkoordinate)":
      "26th edition. Party on Saturday, 4 September, in the large Lindensaal hall. (pin at city centre)",
    "Beginn 19:15 Uhr. Lage nach der Adresse geschätzt (Nähe Stachus).":
      "Starts 19:15. Map pin estimated from the address (near Stachus).",
    "Beginn 20:00 Uhr. Lage nach der Adresse geschätzt (Nähe Stachus).":
      "Starts 20:00. Map pin estimated from the address (near Stachus).",
    "Einlass 18:00 Uhr, Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Doors 18:00, starts 20:00. Concert date per the band's website. (pin at city centre)",
    "Weihnachtskonzert, ausverkauft. Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Christmas concert, sold out. Starts 20:00. Concert date per the band's website. (pin at city centre)",
    "Weihnachtskonzert. Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Christmas concert. Starts 20:00. Concert date per the band's website. (pin at city centre)",
    "Weihnachtskonzert. Beginn 18:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Christmas concert. Starts 18:00. Concert date per the band's website. (pin at city centre)",
    "Ausverkauft. Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Sold out. Starts 20:00. Concert date per the band's website. (pin at city centre)",
    "Ausverkauft. Beginn 17:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Sold out. Starts 17:00. Concert date per the band's website. (pin at city centre)",
    "Gastauftritt bei „Frau Jahnke hat eingeladen“. Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Guest appearance at “Frau Jahnke hat eingeladen”. Starts 20:00. Concert date per the band's website. (pin at city centre)",
    "Ticketverkauf ab 05.01.2027. Beginn 20:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Tickets on sale from 5 January 2027. Starts 20:00. Concert date per the band's website. (pin at city centre)",
    "Ticketverkauf ab 23.02.2027. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Tickets on sale from 23 February 2027. Concert date per the band's website. (pin at city centre)",
    "Weihnachtskonzert. Beginn 19:30 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Christmas concert. Starts 19:30. Concert date per the band's website. (pin at city centre)",
    "Weihnachtskonzert. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Christmas concert. Concert date per the band's website. (pin at city centre)",
    "Weihnachtskonzert. Beginn 16:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Christmas concert. Starts 16:00. Concert date per the band's website. (pin at city centre)",
    "Weihnachtskonzert. Beginn 19:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Christmas concert. Starts 19:00. Concert date per the band's website. (pin at city centre)",
    "Weihnachtskonzert. Beginn 17:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Christmas concert. Starts 17:00. Concert date per the band's website. (pin at city centre)",
    "Beginn 19:30 Uhr. Uhrzeit laut Eventim. (Stadtkoordinate)":
      "Starts 19:30. Time according to Eventim. (pin at city centre)",
    "20:00–24:00 Uhr, DJ Marcus, Eintritt 10 €. Um 19:30 Uhr kostenloser Crashkurs für Einsteiger. Boogie und Swing gemischt auf einer Tanzfläche. Lage nach der Adresse geschätzt (Nähe Stachus).":
      "20:00–24:00, DJ Marcus, admission €10. Free crash course for beginners at 19:30. Boogie and swing mixed on one dance floor. Pin estimated from the address (near Stachus).",
    "20:00–03:00 Uhr, Eintritt 22 € inkl. Mitternachts-Prosecco, Potluck-Buffet, Anmeldung nötig.":
      "20:00–03:00, admission €22 incl. midnight prosecco, potluck buffet, registration required.",
    "Quelle nennt 26.–27.3.; Konzert am 27.3. um 20:30 Uhr in der Music Hall":
      "Source says 26–27 March; concert on 27 March at 20:30 in the Music Hall",
    "Quelle nennt 23.–24.7.; Auftritte am 24.7. (12:00 Mainstreet, 22:00 Black Bison Saloon)":
      "Source says 23–24 July; performances on 24 July (12:00 Mainstreet, 22:00 Black Bison Saloon)",
    "Uhrzeit noch nicht bekannt.":
      "Start time not yet known.",
    "Beginn 20:00 Uhr. (Stadtkoordinate)":
      "Starts 20:00. (pin at city centre)",
    "Einlass 19:30 Uhr, Beginn 20:30 Uhr. Karten ab 39 €, ab 18 Jahren. Swing und Electroswing. (Stadtkoordinate)":
      "Doors 19:30, starts 20:30. Tickets from €39, ages 18 and over. Swing and electro swing. (pin at city centre)",
    "Einlass 19:00 Uhr, Beginn 20:00 Uhr. Tanz im großen Ballsaal, dazu Plattenbörse. Die genaue Straße ist noch nicht bekannt. (Stadtkoordinate)":
      "Doors 19:00, starts 20:00. Dancing in the large ballroom, plus a record fair. The exact street is not yet known. (pin at city centre)",
    "Beginn 20:00 Uhr. Vorverkauf ab 27,50 €, Abendkasse 31 €, Telefon 03501 506800. (Stadtkoordinate)":
      "Starts 20:00. Advance tickets from €27.50, box office €31, phone +49 3501 506800. (pin at city centre)",
    "Beginn 20:00 Uhr. Karten ab 35,95 €. (Stadtkoordinate)":
      "Starts 20:00. Tickets from €35.95. (pin at city centre)",
    "Beginn 19:30 Uhr. Karten über Eventim. (Stadtkoordinate)":
      "Starts 19:30. Tickets via Eventim. (pin at city centre)",
    "Beginn 19:30 Uhr. Karten ab 47,95 €. (Stadtkoordinate)":
      "Starts 19:30. Tickets from €47.95. (pin at city centre)",
    "Open Air. Uhrzeit noch nicht bekannt. (Stadtkoordinate)":
      "Open air. Time not yet known. (pin at city centre)",
    "Einlass 18:00 Uhr, Beginn 20:00 Uhr. (Stadtkoordinate)":
      "Doors 18:00, starts 20:00. (pin at city centre)",
    "Einlass 18:30 Uhr, Abfahrt 19:30 Uhr. Karten ab 1. Mai 2027 bei Treibholz, höchstens 6 pro Person. (Stadtkoordinate)":
      "Boarding 18:30, departure 19:30. Tickets from 1 May 2027 at Treibholz, no more than 6 per person. (pin at city centre)",
    "Beginn 16:00 Uhr. Eintritt 20 €. (Stadtkoordinate)":
      "Starts 16:00. Admission €20. (pin at city centre)",
    "Beginn 20:00 Uhr. Eintritt 29 €, begrenzte Kartenzahl. (Stadtkoordinate)":
      "Starts 20:00. Admission €29, limited tickets. (pin at city centre)",
    "Abfahrt 10:00 Uhr am Terrassenufer. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Departs 10:00 from Terrassenufer. Concert date per the band's website. (pin at city centre)",
    "Uhrzeiten noch nicht bekannt. Termin laut Homepage der Band. (Stadtkoordinate)":
      "Times not yet known. Date per the band's website. (pin at city centre)",
    "Uhrzeit noch nicht bekannt. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Start time not yet known. Concert date per the band's website. (pin at city centre)",
    "Beginn 20:00 Uhr. Karten ab 27,50 €. Rock'n'Roll und deutsche Schlager der 60er. (Stadtkoordinate)":
      "Starts 20:00. Tickets from €27.50. Rock'n'roll and German 1960s pop songs. (pin at city centre)",
    "Bikertreffen mit Livebands, Probefahrten und Customizing. Gelände, Uhrzeiten, Bands und Musikrichtung sind noch nicht bekannt. (Stadtkoordinate)":
      "Biker meet with live bands, test rides and customising. Site, times, bands and music style are not yet known. (pin at city centre)",
    "Die Band spielt an beiden Tagen, Uhrzeit folgt. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "The band plays on both days, times to follow. Concert date per the band's website. (pin at city centre)",
    "Die Band nennt für 2027 weder Ort noch Uhrzeit. Dresden ist angenommen, weil es beim Eintrag für 2026 steht. Bitte beim Veranstalter prüfen. (Stadtkoordinate)":
      "The band gives neither place nor time for 2027. Dresden is assumed because it is named in the 2026 entry. Please check with the organiser. (pin at city centre)",
    "Reines Swingtanz-Festival. The Swing Rascals spielen Freitag und Samstag, Los Djangolines am Sonntag. Tanzlehrer: Gurutz & Aiala, Jorge & Paloma. (Stadtkoordinate)":
      "A pure swing dance festival. The Swing Rascals play Friday and Saturday, Los Djangolines on Sunday. Teachers: Gurutz & Aiala, Jorge & Paloma. (pin at city centre)",
    "Tanzreise über sieben Nächte, Veranstalter Gerry Flynn Events. (Stadtkoordinate)":
      "Seven-night dance holiday, organised by Gerry Flynn Events. (pin at city centre)",
    "Wochenendpass 95 £, Vorparty am Freitag 15 £. Uhrzeiten noch nicht bekannt.":
      "Weekend pass £95, Friday pre-party £15. Times not yet known.",
    "Ab 12:00 Uhr, bei Straßburg. Wochenpass 25 €. Ray Collins' Hot Club spielt laut eigener Homepage am 8. Mai. Weitere Bands sind noch nicht bekannt. (Stadtkoordinate)":
      "From 12:00, near Strasbourg. Week pass €25. Ray Collins' Hot Club play on 8 May, per their own website. Other bands are not yet known. (pin at city centre)",
    "Eintritt an allen drei Tagen frei. Uhrzeiten noch nicht bekannt.":
      "Free admission on all three days. Times not yet known.",
    "Veranstaltet von DJ Topper. Uhrzeiten noch nicht bekannt.":
      "Organised by DJ Topper. Times not yet known.",
    "Uhrzeiten und Preise noch nicht bekannt.":
      "Times and prices not yet known.",
    "12:00–23:45 Uhr, Eintritt frei. Dazu Autoschau und Kinderspielplatz.":
      "12:00–23:45, free admission. Plus a car show and a children's playground.",
    "Das vollständige Programm war im Oktober 2026 noch nicht bekannt. Laut den Homepages der Bands: The Round Up Boys am 2. September, Cherry Casino and the Gamblers am 5. September.":
      "The full line-up was not yet known in October 2026. Per the bands' websites: The Round Up Boys on 2 September, Cherry Casino and the Gamblers on 5 September.",
    "Einlass Freitag und Samstag 9–22 Uhr, Sonntag 9–14 Uhr. Freitag: Shotgun Jones 20:30 Uhr, Lucy & Hangover 22:30 Uhr. Samstag: Caitlin Cracker & The Dynamite T. Orchestra 20:30 Uhr, The AC/DCs 22:30 Uhr. Camper können ab Donnerstag, 17.06., 16:00 Uhr anreisen, La Stibo spielt dann um 21:00 Uhr. Shotgun Jones nennt den Freitag auch auf der eigenen Homepage.":
      "Entry Friday and Saturday 9:00–22:00, Sunday 9:00–14:00. Friday: Shotgun Jones 20:30, Lucy & Hangover 22:30. Saturday: Caitlin Cracker & The Dynamite T. Orchestra 20:30, The AC/DCs 22:30. Campers can arrive from Thursday 17 June, 16:00; La Stibo play that evening at 21:00. Shotgun Jones also list the Friday on their own website.",
    "Einlass 21:00 Uhr. Elvis-Geburtstagsfeier des Louisiana Rhythm Club.":
      "Doors 21:00. Elvis birthday party of the Louisiana Rhythm Club.",
    "Beginn 21:00 Uhr. 22. Club-Jubiläum des Roadrunner's. Datum und Haus stehen auch auf der Homepage der Band.":
      "Starts 21:00. 22nd anniversary of the Roadrunner's club. Date and venue are also on the band's website.",
    "Nur ab 18 Jahren. Tanzkurs am Samstagnachmittag. Uhrzeiten noch nicht bekannt. (Stadtkoordinate)":
      "Ages 18 and over only. Dance class on Saturday afternoon. Times not yet known. (pin at city centre)",
    "Fast jeden Montag Live-Jazz im Foyer: Mainstream, Bebop, Fusion und Funkjazz. Bar ab 20:00 Uhr, Beginn 21:00 Uhr. Eintritt frei, Spenden willkommen. (Stadtkoordinate)":
      "Live jazz in the foyer almost every Monday: mainstream, bebop, fusion and funk jazz. Bar from 20:00, starts 21:00. Free admission, donations welcome. (pin at city centre)",
    "Großes Tanzorchester live. Beginn 14:30 Uhr. (Stadtkoordinate)":
      "Big dance orchestra live. Starts 14:30. (pin at city centre)",
    "Deutsche Swingklassiker und Schlager der 1950er und 60er. Tanzeinführung 14:30 Uhr, Tanztee 15:00 bis 18:00 Uhr. Eintritt frei, Spenden erwünscht. (Stadtkoordinate)":
      "German swing classics and hits of the 1950s and 60s. Dance introduction 14:30, tea dance 15:00 to 18:00. Free admission, donations welcome. (pin at city centre)",
    "6. Ausgabe, veranstaltet von den Dresden Hepcats. Häuser, Uhrzeiten und Preise sind noch nicht bekannt. (Stadtkoordinate)":
      "6th edition, organised by the Dresden Hepcats. Venues, times and prices are not yet known. (pin at city centre)",
    "Konzerttermin laut Homepage der Band. Uhrzeit und Bühne sind noch nicht bekannt. (Stadtkoordinate)":
      "Concert date per the band's website. Time and stage are not yet known. (pin at city centre)",
    "Haupttag ist Samstag, 7. August, ab 10:00 Uhr. Einzelne Kalender nennen auch Freitag und Sonntag. Show & Shine, dB-Contest, Camperbereich mit Frühstück. Bands laut Vorankündigung, weitere können folgen. (Stadtkoordinate)":
      "The main day is Saturday, 7 August, from 10:00. Some calendars also list Friday and Sunday. Show & shine, dB contest, camper area with breakfast. Bands as announced so far, more may follow. (pin at city centre)",
    "Uhrzeit und Preis sind noch nicht bekannt. Auskunft: 034322 695200. (Stadtkoordinate)":
      "Time and price are not yet known. Information: +49 34322 695200. (pin at city centre)",
    "Die Bands, Uhrzeiten und Preise sind noch nicht bekannt. (Stadtkoordinate)":
      "Bands, times and prices are not yet known. (pin at city centre)",
    "Samstag ab 20:00 Uhr im Saloon. Eintritt 16 €. Warme Speisen und Getränke. Telefon 035971 51381. (Stadtkoordinate)":
      "Saturday from 20:00 in the saloon. Admission €16. Hot food and drinks. Phone +49 35971 51381. (pin at city centre)",
    "Freitag ab 19:00 Uhr Disco mit DJ Hoss. Samstag ab 11:00 Uhr Rodeo, ab 20:00 Uhr Country-Konzert, die Band wird noch bekannt gegeben. Telefon 035971 51381. (Stadtkoordinate)":
      "Friday from 19:00 disco with DJ Hoss. Saturday from 11:00 rodeo, from 20:00 country concert, band to be announced. Phone +49 35971 51381. (pin at city centre)",
    "Achtung: Der Ferienpark ist nach einem Großbrand am 9. Dezember 2026 bis auf Weiteres geschlossen. Die Band Smokestack Lightnin' meldet das Festival als abgesagt, der Veranstalter hat sich auf seiner Seite noch nicht geäußert (Stand 01.01.2027). Bitte vor Buchung und Anreise nachfragen.":
      "Warning: after a major fire on 9 December 2026 the holiday park is closed until further notice. The band Smokestack Lightnin' lists the festival as cancelled; the organiser has not commented on its website yet (as of 1 January 2027). Please check before booking or travelling.",
    "Einlass 18:00 Uhr, Musik von 19:00 bis 23:00 Uhr. Eintritt 15 €. Reservierung: 0341 9117158. (Stadtkoordinate)":
      "Doors 18:00, music from 19:00 to 23:00. Admission €15. Reservations: +49 341 9117158. (pin at city centre)",
    "Oldies, Country, Rock und Pop. Einlass 18:30 Uhr, Beginn 20:00 Uhr. Eintritt 29 €. Reservierung: 0341 9117158. (Stadtkoordinate)":
      "Oldies, country, rock and pop. Doors 18:30, starts 20:00. Admission €29. Reservations: +49 341 9117158. (pin at city centre)",
    "Beginn 17:00 Uhr, im Wintergarten. Oldies und Rock. (Stadtkoordinate)":
      "Starts at 5 pm, in the winter garden. Oldies and rock. (pin at city centre)",
    "Oldies und Rock. Uhrzeit noch nicht bekannt. (Stadtkoordinate)":
      "Oldies and rock. Time not announced yet. (pin at city centre)",
    "Oldies und Rock bei der Personenschifffahrt. Uhrzeit und Karten bitte beim Veranstalter erfragen. (Stadtkoordinate)":
      "Oldies and rock with the passenger boat service. Please ask the organiser about time and tickets. (pin at city centre)",
    "Beginn 18:00 Uhr. Oldies und Rock. (Stadtkoordinate)":
      "Starts at 6 pm. Oldies and rock. (pin at city centre)",
    "Oldies und Rock. Ob das Fest für alle offen ist, bitte vorher erfragen. (Stadtkoordinate)":
      "Oldies and rock. Please ask beforehand whether the event is open to everyone. (pin at city centre)",
    "Oldies und Rock. Uhrzeit und Preis noch nicht bekannt. Reservierung: 0341 9117158. (Stadtkoordinate)":
      "Oldies and rock. Time and price not announced yet. Reservations: +49 341 9117158. (pin at city centre)",
    "Sieben Abende: 7., 8., 9., 14., 15., 16. und 17.01.2027, jeweils 19:30 Uhr. Dinnershow. (Stadtkoordinate)":
      "Seven evenings: 7, 8, 9, 14, 15, 16 and 17 January 2027, each at 19:30. Dinner show. (pin at city centre)",
    "Beginn 20:30 Uhr. Show für Tänzer und Partygäste. (Stadtkoordinate)":
      "Starts at 20:30. Show for dancers and party people. (pin at city centre)",
    "Beginn 20:00 Uhr. Show für Tänzer und Partygäste. (Stadtkoordinate)":
      "Starts at 20:00. Show for dancers and party people. (pin at city centre)",
    "Beginn 21:30 Uhr. Show für Tänzer und Partygäste. (Stadtkoordinate)":
      "Starts at 21:30. Show for dancers and party people. (pin at city centre)",
    "Beginn 20:15 Uhr. Show für Tänzer und Partygäste. (Stadtkoordinate)":
      "Starts at 20:15. Show for dancers and party people. (pin at city centre)",
    "Beginn 20:00 Uhr. Show für Tänzer und Partygäste, mit DJ Christian Bieselt. (Stadtkoordinate)":
      "Starts at 20:00. Show for dancers and party people, with DJ Christian Bieselt. (pin at city centre)",
    "Beginn 20:00 Uhr. Konzert mit Hits der 50er und 60er Jahre. (Stadtkoordinate)":
      "Starts at 20:00. Concert with hits of the 50s and 60s. (pin at city centre)",
    "Beginn 19:30 Uhr. Show mit Hits der 50er und 60er Jahre. (Stadtkoordinate)":
      "Starts at 19:30. Show with hits of the 50s and 60s. (pin at city centre)",
    "Beginn 16:00 Uhr. (Stadtkoordinate)":
      "Starts at 16:00. (pin at city centre)",
    "Zwei Abende: 13. und 14.09.2027, jeweils 20:00 Uhr. Jubiläumsshow: 35 Jahre Firebirds, 10 Jahre Boogie Banausen. (Stadtkoordinate)":
      "Two evenings: 13 and 14 September 2027, each at 20:00. Anniversary show: 35 years of the Firebirds, 10 years of the Boogie Banausen. (pin at city centre)",
    "Beginn 20:00 Uhr. Jubiläumsshow: 35 Jahre Firebirds, 10 Jahre Boogie Banausen. (Stadtkoordinate)":
      "Starts at 20:00. Anniversary show: 35 years of the Firebirds, 10 years of the Boogie Banausen. (pin at city centre)",
    "Beginn 20:15 Uhr. (Stadtkoordinate)":
      "Starts at 20:15. (pin at city centre)",
    "Vier Abende: 19., 20., 26. und 27.11.2027, jeweils 19:30 Uhr. Dinnershow. (Stadtkoordinate)":
      "Four evenings: 19, 20, 26 and 27 November 2027, each at 19:30. Dinner show. (pin at city centre)",
    "Beginn 20:00 Uhr laut Band, 19:30 Uhr laut Ticketportal. (Stadtkoordinate)":
      "Starts at 20:00 according to the band, 19:30 according to the ticket site. (pin at city centre)",
    "Beginn 20:00 Uhr. Die Band nennt das Carlowitz Congresscenter, das Ticketportal den Großen Saal der Stadthalle. (Stadtkoordinate)":
      "Starts at 20:00. The band names the Carlowitz Congresscenter, the ticket site the large hall of the Stadthalle. (pin at city centre)",
    "Zwei Abende: 30.05.2027 um 18:00 Uhr und 31.05.2027 um 19:30 Uhr. Karten ab 46 €.":
      "Two evenings: 30 May 2027 at 18:00 and 31 May 2027 at 19:30. Tickets from €46.",
    "Beginn 19:30 Uhr laut Band, laut Watzke ab 18:00 Uhr. Eintritt 39,50 €, online zuzüglich Gebühr. (Stadtkoordinate)":
      "Starts at 19:30 according to the band, from 18:00 according to Watzke. Admission €39.50, plus a fee online. (pin at city centre)",
    "Sieben Vorstellungen: Mi 17.2. um 19:30, Do 18.2. um 19:30, Fr 19.2. um 19:30, Sa 20.2. um 15:00 und 19:30, So 21.2. um 14:00 und 18:00 Uhr. Burlesque-Show von The Firebirds mit internationaler Besetzung.":
      "Seven shows: Wed 17 Feb at 19:30, Thu 18 Feb at 19:30, Fri 19 Feb at 19:30, Sat 20 Feb at 15:00 and 19:30, Sun 21 Feb at 14:00 and 18:00. Burlesque show by The Firebirds with an international cast.",
    "Beginn 20:00 Uhr. Burlesque-Show von The Firebirds mit internationaler Besetzung. (Stadtkoordinate)":
      "Starts at 20:00. Burlesque show by The Firebirds with an international cast. (pin at city centre)",
    "Drei Abende: 24., 25. und 26.02.2027, jeweils 19:30 Uhr. Burlesque-Show von The Firebirds mit internationaler Besetzung. (Stadtkoordinate)":
      "Three evenings: 24, 25 and 26 Feb 2027, each at 19:30. Burlesque show by The Firebirds with an international cast. (pin at city centre)",
    "Beginn 18:00 Uhr. Burlesque-Show von The Firebirds mit internationaler Besetzung. (Stadtkoordinate)":
      "Starts at 18:00. Burlesque show by The Firebirds with an international cast. (pin at city centre)",
    "Beginn 20:00 Uhr. Burlesque-Show von The Firebirds mit internationaler Besetzung.":
      "Starts at 20:00. Burlesque show by The Firebirds with an international cast.",
    "Beginn 19:00 Uhr. Burlesque-Show von The Firebirds mit internationaler Besetzung. (Stadtkoordinate)":
      "Starts at 19:00. Burlesque show by The Firebirds with an international cast. (pin at city centre)",
    "Beginn 19:30 Uhr. Burlesque-Show von The Firebirds mit internationaler Besetzung. (Stadtkoordinate)":
      "Starts at 19:30. Burlesque show by The Firebirds with an international cast. (pin at city centre)",
    "Zwei Abende: 15. und 16.03.2027, jeweils 20:00 Uhr. Burlesque-Show von The Firebirds mit internationaler Besetzung. (Stadtkoordinate)":
      "Two evenings: 15 and 16 Mar 2027, each at 20:00. Burlesque show by The Firebirds with an international cast. (pin at city centre)",
    "Oldies und Rock, von 10:00 bis etwa 18:00 Uhr, mit Bierwagen und Grill. Reservierung: 0341 9117158. (Stadtkoordinate)":
      "Oldies and rock, from 10:00 to about 18:00, with beer wagon and barbecue. Reservations: +49 341 9117158. (pin at city centre)",
    "Classic Rock, kein reiner Rock'n'Roll-Abend. Beginn 19:00 Uhr. Eintritt 25,90 €, online zuzüglich Gebühr. (Stadtkoordinate)":
      "Classic rock, not a pure rock'n'roll night. Starts 19:00. Admission €25.90, plus a fee when booked online. (pin at city centre)",
    "Beginn 18:00 Uhr. Eintritt 39,50 €, online zuzüglich Gebühr. (Stadtkoordinate)":
      "Starts 18:00. Admission €39.50, plus a fee when booked online. (pin at city centre)",
    "Beginn 12:00 Uhr. Eintritt frei. Die Bands sind noch nicht bekannt. (Stadtkoordinate)":
      "Starts 12:00. Free admission. The bands are not yet known. (pin at city centre)",
    "Beginn 19:00 Uhr. Eintritt 20 €, nur Stehplätze, danach Aftershow-Party. Karten an der Abendkasse oder mit Reservierung, die drei Tage vorher schließt. (Stadtkoordinate)":
      "Starts 19:00. Admission €20, standing room only, followed by an after-show party. Tickets at the door or by reservation, which closes three days before. (pin at city centre)",
    "Psychobilly. Uhrzeit noch nicht bekannt.":
      "Psychobilly. Start time not yet known.",
    "Einlass 18:00 Uhr, Beginn 19:00 Uhr. Karten ab 27,40 €, feste Sitzplätze. (Stadtkoordinate)":
      "Doors 18:00, starts 19:00. Tickets from €27.40, reserved seating. (pin at city centre)",
    "Einlass 18:00 Uhr, Beginn 20:00 Uhr. Der Termin steht auf der Homepage der Band, im Programm des Hauses war er am 01.01.2027 noch nicht zu finden. Bitte dort prüfen.":
      "Doors 18:00, starts 20:00. The date is on the band's website, but was not yet in the venue's programme on 1 Jan 2027. Please check with the venue.",
    "Einlass 20:00 Uhr. Der Vorverkauf startet noch. Konzerttermin laut Homepage der Band.":
      "Doors 20:00. Advance sales have not started yet. Concert date per the band's website.",
    "Einlass 18:00 Uhr, Beginn 19:00 Uhr. Eintritt 22 €, Karten gibt es noch nicht. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Doors 18:00, starts 19:00. Admission €22, tickets not yet on sale. Concert date per the band's website. (pin at city centre)",
    "Samstag und Sonntag 10:00–18:00 Uhr, dazu Live-Shows, Workshops und BBQ Masters. Karten im Vorverkauf ab 18,02 €. Bands und Musikrichtung sind noch nicht bekannt. (Stadtkoordinate)":
      "Saturday and Sunday 10:00–18:00, with live shows, workshops and BBQ Masters. Advance tickets from €18.02. Bands and music style are not yet known. (pin at city centre)",
    "Beginn 19:30 Uhr. Karten ab 49,90 €.":
      "Starts 19:30. Tickets from €49.90.",
    "Beginn 20:30 Uhr. (Stadtkoordinate)":
      "Starts 20:30. (pin at city centre)",
    "Einlass 20:00 Uhr. Konzerttermin laut Homepage der Band. (Stadtkoordinate)":
      "Doors 20:00. Concert date per the band's website. (pin at city centre)",
    "20:00 bis 23:00 Uhr. Auftritt laut Agentur der Band. (Stadtkoordinate)":
      "20:00 to 23:00. Show date per the band's agency. (pin at city centre)",
    "19:00 bis 22:00 Uhr. Auftritt laut Agentur der Band. (Stadtkoordinate)":
      "19:00 to 22:00. Show date per the band's agency. (pin at city centre)",
    "11:00 bis 17:00 Uhr. Auftritt laut Agentur der Band. (Stadtkoordinate)":
      "11:00 to 17:00. Show date per the band's agency. (pin at city centre)",
    "15:00 bis 17:00 Uhr. Auftritt laut Agentur der Band. (Stadtkoordinate)":
      "15:00 to 17:00. Show date per the band's agency. (pin at city centre)",
    "22:00 bis 24:00 Uhr. Auftritt laut Agentur der Band. (Stadtkoordinate)":
      "22:00 to 24:00. Show date per the band's agency. (pin at city centre)",
    "13:00 bis 15:00 Uhr. Auftritt laut Agentur der Band. (Stadtkoordinate)":
      "13:00 to 15:00. Show date per the band's agency. (pin at city centre)",
    "14:00 bis 17:00 Uhr. Auftritt laut Agentur der Band. (Stadtkoordinate)":
      "14:00 to 17:00. Show date per the band's agency. (pin at city centre)",
    "10:00 bis 14:00 Uhr. Auftritt laut Agentur der Band. (Stadtkoordinate)":
      "10:00 to 14:00. Show date per the band's agency. (pin at city centre)",
    "Beginn 19:30 Uhr. Eintritt und Karten sind auf der Bandseite nicht genannt. (Stadtkoordinate)":
      "Starts 19:30. Admission and tickets are not listed on the band's website. (pin at city centre)",
    "19:30 bis 22:00 Uhr, im Rahmen des 55. Internationalen Dixieland Festivals Dresden. (Stadtkoordinate)":
      "19:30 to 22:00, part of the 55th International Dixieland Festival Dresden. (pin at city centre)",
    "Die Bandseite nennt zwei Auftritte, ab 11:30 Uhr und ab 14:30 Uhr. Im Rahmen des 55. Internationalen Dixieland Festivals Dresden. (Stadtkoordinate)":
      "The band's website lists two sets, from 11:30 and from 14:30. Part of the 55th International Dixieland Festival Dresden. (pin at city centre)",
    "Tanzeinführung 14:00 Uhr mit dem Dresdner Jam-Circle, Beginn 15:00 Uhr. Eintritt auf der Bandseite nicht genannt. (Stadtkoordinate)":
      "Dance introduction at 14:00 with Dresden's Jam-Circle, starts 15:00. Admission is not listed on the band's website. (pin at city centre)",
    "Ab 18:00 Uhr. Karten bei Reblaus-Catering und in der Tourist-Information Wurzen. (Stadtkoordinate)":
      "From 18:00. Tickets from Reblaus-Catering and the Wurzen tourist information office. (pin at city centre)",
    "Rockabilly Mafia am Samstag, 5. Juni (Einlass 20:00 Uhr, von der Band noch als offen markiert). Boogie Hechte am Sonntag, 6. Juni, 15:00 bis 17:00 Uhr. Eingetragen sind nur die Auftrittstage der Bands. (Stadtkoordinate)":
      "Rockabilly Mafia on Saturday, 5 June (doors 20:00, still marked as open by the band). Boogie Hechte on Sunday, 6 June, 15:00 to 17:00. Only the days with bands are listed. (pin at city centre)",
    "Einlass 19:00 Uhr, Beginn 20:00 Uhr, Ende 02:00 Uhr. Karten 49 €, dazu eventuell Gebühren. Swing, Charleston und Electroswing. Einlass nur mit eigener Porzellantasse. Veranstalter ist das Internationale Dixieland Festival Dresden. (Stadtkoordinate)":
      "Doors 19:00, starts 20:00, ends 02:00. Tickets €49, fees may apply. Swing, Charleston and electro swing. Entry only with your own china cup. Organised by the International Dixieland Festival Dresden. (pin at city centre)",
    "Beginn 19:30 Uhr. (Stadtkoordinate)":
      "Starts 19:30. (pin at city centre)",
    "5. Treffen der US Car Drivers Gera, erstmals ein ganzes Wochenende. Live-Band am Freitag- und Samstagabend, Prämierung am Samstag, Brunch am Sonntag bis Mittag. Bands, Musikrichtung, Uhrzeiten und Preise sind noch nicht bekannt.":
      "5th meet of the US Car Drivers Gera, for the first time a whole weekend. Live band on Friday and Saturday evening, awards on Saturday, brunch on Sunday until noon. Bands, music style, times and prices are not yet known.",
    "The Round Up Boys spielen dort laut eigener Homepage am 29. Mai. Eingetragen ist nur dieser Tag, das Treffen kann länger dauern. Bitte beim Veranstalter prüfen. (Stadtkoordinate)":
      "The Round Up Boys play there on 29 May, per their own website. Only this day is listed; the meeting may last longer. Please check with the organiser. (pin at city centre)",
    "Konzerttermin laut Homepage der Band. Uhrzeit noch nicht bekannt. (Stadtkoordinate)":
      "Concert date per the band's website. Time not yet known. (pin at city centre)",
    "Freitag 18:00 Uhr bis Sonntag 12:00 Uhr. Sieben Bands und DJs sind angekündigt. The Round Up Boys spielen laut eigener Homepage am Samstag, 19. Juni, in Fulgenstadt. (Stadtkoordinate)":
      "Friday 18:00 to Sunday 12:00. Seven bands and DJs are announced. The Round Up Boys play in Fulgenstadt on Saturday, 19 June, per their own website. (pin at city centre)",
    "Samstag 11:00–22:00 Uhr, Sonntag 11:00–18:00 Uhr. US-Cars und Harleys. Bands und Musikrichtung sind noch nicht bekannt. (Stadtkoordinate)":
      "Saturday 11:00–22:00, Sunday 11:00–18:00. US cars and Harleys. Bands and music style are not yet known. (pin at city centre)",
    "Beginn 20:00 Uhr. Karten ab 39,66 €. (Stadtkoordinate)":
      "Starts 20:00. Tickets from €39.66. (pin at city centre)",
    "Beginn 19:00 Uhr. (Stadtkoordinate)":
      "Starts 19:00. (pin at city centre)",
    "14:00–21:00 Uhr, Eintritt 10 £ an der Tür. Plattenparty mit DJ Strop und drei Gast-DJanes, Livebands sind nicht genannt.":
      "14:00–21:00, admission £10 at the door. Record party with DJ Strop and three female guest DJs; no live bands are named.",
    "Tanzwochenende im Hotel, ab 312 £ für 3 Nächte mit Halbpension. Uhrzeiten noch nicht bekannt.":
      "Dance weekend at the hotel, from £312 for 3 nights with half board. Times not yet known.",
    "Abend des Plattenlabels Sleazy Records. Uhrzeit und Preis noch nicht bekannt.":
      "A night by the record label Sleazy Records. Time and price not yet known.",
    "Zwei einzelne Abende mit gleichem Programm, jeweils 19:30–23:00 Uhr. Karten für Freitag 27,50 £ inklusive Gebühr, ab 18 Jahren. The Firebirds sind hier die englische Band aus Bristol, nicht die deutsche.":
      "Two separate nights with the same line-up, 19:30–23:00 each. Friday tickets £27.50 including fee, ages 18 and over. The Firebirds here are the English band from Bristol, not the German one.",
    "Tanzwochenende im Hotel, ab 299 £ für 3 Nächte mit Halbpension. Tageskarte 30 £ (ab 10:30 Uhr, mit Tanzkursen), Abendkarte 25 £ (ab 20:00 Uhr).":
      "Dance weekend at the hotel, from £299 for 3 nights with half board. Day ticket £30 (from 10:30, including dance classes), evening ticket £25 (from 20:00).",
    "Bisher ist nur der Freitag veröffentlicht, weitere Festivaltage können noch dazukommen. Mike Sanchez spielt mit Gone Hepsville. Uhrzeit und Preis noch nicht bekannt.":
      "So far only the Friday has been published; more festival days may follow. Mike Sanchez plays with Gone Hepsville. Time and price not yet known.",
    "Laut den Homepages der Bands: Cherry Casino and the Gamblers am 25. Juni, The Round Up Boys am 26. Juni. Weitere Bands sind noch nicht bekannt.":
      "Per the bands' websites: Cherry Casino and the Gamblers on 25 June, The Round Up Boys on 26 June. Other bands are not yet known.",
    "Mittwoch: Roll'n'Rock (18:00 Uhr, Mainstreet). Donnerstag: Juke West & The Band (Mainstreet, Uhrzeit bitte prüfen), De Waltons (20:00 Uhr, Hudson Bay). Freitag: Black Snake (13:00 Uhr, Mainstreet), Juke West & The Band (20:00 Uhr, Hudson Bay), All Star Band (21:30 Uhr, Music Hall). Samstag: LenneBrothers Band (18:30 Uhr, Music Hall), Marc Miner & Last Heroes (20:00 Uhr, Hudson Bay). Einlass Mittwoch und Donnerstag ab 14:00 Uhr, Freitag und Samstag ab 9:00 Uhr.":
      "Wednesday: Roll'n'Rock (18:00, Mainstreet). Thursday: Juke West & The Band (Mainstreet, please check the time), De Waltons (20:00, Hudson Bay). Friday: Black Snake (13:00, Mainstreet), Juke West & The Band (20:00, Hudson Bay), All Star Band (21:30, Music Hall). Saturday: LenneBrothers Band (18:30, Music Hall), Marc Miner & Last Heroes (20:00, Hudson Bay). Doors Wednesday and Thursday from 14:00, Friday and Saturday from 9:00."
  }
};
