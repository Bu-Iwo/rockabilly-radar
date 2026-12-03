/*
  ROCKABILLY RADAR – Prüfdaten
  Diese Datei sagt der App, wann ein Termin zuletzt geprüft wurde und wie.
  Die Termine selbst stehen weiter in events.js und events-country-1.js bis -3.js.

  stand     Tag der letzten Gesamt-Recherche. Gilt für alle Termine, die unten keine eigene Angabe haben.
            Diese Termine erscheinen als "Szene-Kalender".
  quellen   Wann eine Quelle zuletzt gelesen wurde (überschreibt "stand" für Termine dieser Quelle).
            Beispiel: "jukeboxstompers.de": "2026-11-29"
  termine   Termine, die beim Veranstalter geprüft wurden. Der Schlüssel ist die id des Termins.
            art "veranstalter" = erscheint als "Termin bestätigt" und "beim Veranstalter geprüft".
            Beispiel: "rockin-race-2027": { datum: "2026-11-29", art: "veranstalter" }

  fehlt     Termine, die bei der letzten Prüfung in ihrer Quelle nicht mehr gefunden wurden. Die App zeigt sie weiter an, aber mit der
            Warnung "Bitte beim Veranstalter prüfen". Wird der Termin bei der nächsten Prüfung wieder gefunden, fliegt der Eintrag raus.
            Fehlt er erneut, wird der Termin aus den Daten entfernt.
            Beispiel: "x-rr-20261106-karlsruhe-swingin-charlie-20": { seit: "2026-11-29", anzahl: 1 }

  Die Monatsaufgabe pflegt diese Datei. Datumsangaben immer im Format JJJJ-MM-TT.
*/

window.RR_PRUEFUNG = {
  stand: "2026-11-03",
  quellen: {
    "we-love-country.de": "2026-11-29",
    "jukeboxstompers.de": "2026-11-29",
    "swingcalendar.com": "2026-11-29",
    "rock-and-roll-termine.de": "2026-11-29",
    "brokensilence.de": "2026-11-29",
    "vintage-club.de": "2026-11-23",
    "head-over-heels.ch": "2026-11-15",
    "rattlesnake-saloon.com": "2026-11-23",
    "hasseroeder-burghotel.de": "2026-11-15",
    "screaminfestival.com": "2026-11-15",
    "the-hot-club.com": "2026-11-05",
    "wyattchristmasfive.de": "2026-11-05",
    "shotgunjones.de": "2026-11-05",
    "rocats.de": "2026-11-05",
    "b-shakers.ch": "2026-11-05",
    "kajuete-ratzdorf.com": "2026-11-05",
    "dochornberlin.de": "2026-11-05",
    "Eventim": "2026-11-05",
    "Jambase": "2026-11-05",
    "Songkick": "2026-11-05",
    "mvp.de": "2026-11-05",
    "alanpowerandtheaftershocks.com": "2026-11-05",
    "shboomfestival.it": "2026-11-05",
    "golden-oldies.de": "2026-11-29",
    "reindeers.de": "2026-11-23",
    "elbonautics.de": "2026-11-25",
    "rockabillyrules.com": "2026-11-30",
    "4cash-band.de": "2026-11-23",
    "becky-jay.de": "2026-11-23",
    "alexklein.ch": "2026-11-23",
    "pullmancity.de": "2026-11-23",
    "lennerockets.de": "2026-11-23"
  },
  termine: {
    "sc-20270116-berlin-berlin-jive-company": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270307-ettlingen-reindeers": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270129-schorndorf-reindeers": { datum: "2026-11-30", art: "veranstalter" },
    "x-rs-20270205-muenchen-rattlesnake-torpedos": { datum: "2026-11-30", art: "veranstalter" },
    "js-jolys-1210": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270724-cheseauxnora-head-over-heels": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270613-bettlach-head-over-heels": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270522-reiden-head-over-heels": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270320-bettlach-head-over-heels": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270227-rothrist-head-over-heels": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270116-lyss-head-over-heels": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261219-langenthal-head-over-heels": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261220-cork-alan-power-the-aftershoc": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261219-dublin-alan-power-the-aftershoc": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261204-dundalk-alan-power-the-aftershoc": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270530-dresden-the-firebirds": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270219-ramstein-miesenbach-rockabilly-night-mit-kru": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270218-wiesbaden-boppin-b": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270122-duesseldorf-boppin-b": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261205-aarau-the-b-shakers": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261231-niederlungwitz-suffy-sand-rocats": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261212-wernigerode-suffy-sand-rocats": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261211-hasselfelde-suffy-sand-rocats": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270417-karlsruhe-the-wyattchristmasfive": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270202-essen-the-wyattchristmasfive": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270528-davos-ray-collins-hot-club": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270220-hamburg-ray-collins-hot-club": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20270219-nordhorn-ray-collins-hot-club": { datum: "2026-11-30", art: "veranstalter" },
    "x-bd-20261212-forl-ray-collins-hot-club": { datum: "2026-11-30", art: "veranstalter" },
    "js-teadance-1129": { datum: "2026-11-23", art: "veranstalter" },
    "js-teadance-1213": { datum: "2026-11-30", art: "veranstalter" },
    "js-sdn-1212": { datum: "2026-11-30", art: "veranstalter" },
    "x-rr-20261205-stuttgart-feue-jeepers-creepers": { datum: "2026-11-23", art: "veranstalter" },
    "sc-20261205-zuerich-swingfloor-party": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20261127-zuerich-stir-it": { datum: "2026-11-23", art: "veranstalter" },
    "sc-20261210-wien-blues-fever-festival": { datum: "2026-11-23", art: "veranstalter" },
    "sc-20261211-augsburg-xmaswing": { datum: "2026-11-30", art: "veranstalter" },
    "js-xmas-dortmund-2026": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20270108-basel-jitterbugs-delight-202": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20270121-frankfurt-am-main-mainhatten-blues-frank": { datum: "2026-11-30", art: "veranstalter" },
    "js-winter-rockin-jive-2027": { datum: "2026-11-09", art: "veranstalter" },
    "js-triple-step-2027": { datum: "2026-11-09", art: "veranstalter" },
    "js-rts-20-2027": { datum: "2026-11-30", art: "veranstalter" },
    "berlin-shake-5-2027": { datum: "2026-11-09", art: "veranstalter" },
    "sc-20270326-zuerich-istherehop-2027": { datum: "2026-11-30", art: "veranstalter" },
    "js-silvester-boheme-2026": { datum: "2026-11-30", art: "veranstalter" },
    "x-rr-20261219-speyer-la-nuit-boheme-l-a": { datum: "2026-11-23", art: "veranstalter" },
    "sc-20261231-berlin-boh-me-sauvage-berlin-": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20270213-berlin-boh-me-sauvage-berlin-": { datum: "2026-11-09", art: "veranstalter" },
    "sc-20270417-jena-boh-me-sauvage-jena-n-": { datum: "2026-11-09", art: "veranstalter" },
    "sc-20270522-berlin-boh-me-sauvage-berlin-": { datum: "2026-11-30", art: "veranstalter" },
    "js-sdn-burg-1229": { datum: "2026-11-30", art: "veranstalter" },
    "js-golden-swing-2026": { datum: "2026-11-30", art: "veranstalter" },
    "wiesloch-weekender-2027": { datum: "2026-11-30", art: "veranstalter" },
    "rocknroll-forever-2027": { datum: "2026-12-03", art: "veranstalter" },
    "rocking-riot-2027": { datum: "2026-11-15", art: "veranstalter" },
    "js-bb-camp-2027": { datum: "2026-11-15", art: "veranstalter" },
    "js-skyrocket-2027": { datum: "2026-11-30", art: "veranstalter" },
    "js-oldietown-2027": { datum: "2026-11-30", art: "veranstalter" },
    "js-boogie-feets-2027": { datum: "2026-11-15", art: "veranstalter" },
    "js-sommer-oldies-2027": { datum: "2026-11-15", art: "veranstalter" },
    "js-cruise-2027": { datum: "2026-11-30", art: "veranstalter" },
    "screamin-festival-2027": { datum: "2026-11-15", art: "veranstalter" },
    "sc-20270129-bremen-switch-man-tau-2": { datum: "2026-11-15", art: "veranstalter" },
    "sc-20270305-augsburg-sweet-bal-weekend": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20270416-schwerin-swinging-weekender": { datum: "2026-11-15", art: "veranstalter" },
    "x-rr-20261205-filderstadt-bo-the-jitterbug-bite": { datum: "2026-11-23", art: "veranstalter" },
    "sc-20261129-kassel-swingcafe": { datum: "2026-11-23", art: "veranstalter" },
    "sc-20261212-kassel-swing-party-mit-live-act-c": { datum: "2026-11-30", art: "veranstalter" },
    "js-firebirds-2027": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20261231-hamburg-swing-out-2026-swing-i": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20270625-basel-balboa-delight-2027": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20270910-basel-shag-delight-2027": { datum: "2026-11-30", art: "veranstalter" },
    "sc-20261231-hamburg-new-year-s-eve-party-for-": { datum: "2026-11-30", art: "veranstalter" },
    "golden-oldies-2027": { datum: "2026-11-23", art: "veranstalter" },
    "x-pc-20261227-eging-am-see-rockabilly-night": { datum: "2026-11-30", art: "veranstalter" }
  },
  fehlt: {
  }
};
