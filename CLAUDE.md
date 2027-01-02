# Rockabilly Radar – Regeln für die KI-Zentrale

Web-App mit Rockabilly-, Rock'n'Roll-, Swing-, Boogie- und Country-Terminen. Kein Build-Schritt: Was auf `main` liegt, ist über GitHub Pages sofort bei den Nutzern live. Das Repository ist öffentlich.

Der Auftraggeber programmiert nicht und liest meist am Handy. Antworte auf Deutsch, kurz und ohne Fachwörter.

## Vorrang

Die geplante Sonntags-Pflege hat eigene Anweisungen (Pflege-Anweisung, Nachtrag, Vollmacht im Projekt). Wo sie dieser Datei widersprechen, gelten jene.

## Wer macht was

Die Hauptsitzung ist die **Leitstelle**: Sie nimmt den Auftrag an, verteilt ihn, führt Ergebnisse zusammen und berichtet. Der Auftraggeber wünscht ausdrücklich, dass passende Arbeit an die Assistenten in `.claude/agents/` abgegeben wird.

| Assistent | Aufgabe | Schreibt in |
|---|---|---|
| `termin-sucher` | findet neue, geänderte und abgesagte Termine in den Quellen | nichts |
| `termin-redakteur` | trägt geprüfte Termine ein, räumt vergangene auf, übersetzt Hinweise | Datendateien |
| `app-techniker` | ändert Aussehen und Funktionen, behebt Fehler | `index.html`, `sw.js`, `manifest.json`, `abruf/abruf.mjs` |
| `pruefer` | kontrolliert Daten und App vor jeder Übergabe | nichts |

Üblicher Ablauf für Termine: `termin-sucher` → `termin-redakteur` → `pruefer`. Für die App: `app-techniker` → `pruefer`.

- Mehrere Sucher dürfen gleichzeitig laufen, wenn jeder andere Quellen bekommt.
- Nie zwei Assistenten gleichzeitig in dieselbe Datei schreiben lassen.
- Kleinigkeiten (eine Uhrzeit, ein Link) erledigt die Leitstelle selbst; der Prüflauf unten bleibt Pflicht.
- Assistenten kennen das Gespräch nicht. Gib ihnen Auftrag, Quellen, Zeitraum und bisherige Funde vollständig mit.
- Findet der Prüfer Fehler, geht die Liste an den zuständigen Assistenten zurück, danach wird neu geprüft.

## Datendateien

- `events.js` (`RR_EVENTS`, `RR_PENDING`): Haupttermine. Format steht im Dateikopf.
- `events-country-1.js` bis `-3.js` (`RR_MORE`): Country-Termine als Zeilen. Format steht in Teil 1.
- `events-world.js` (`RR_WORLD`): Termine außerhalb von D/A/CH, Reiter „Weltweit“.
- `pruefung.js`: wann und wie ein Termin geprüft wurde.
- `kuenstler.js`: Bandliste für die Pflege, wird von der App nicht geladen.
- `uebersetzung-en.js`: englische Texte.
- `abruf/quellen.json`: Seiten, die der wöchentliche Abruf auf GitHub liest. Ergebnis im Zweig `abruf-daten`.
- `plz.js` (`RR_PLZ`): Postleitzahlen und Orte für die Ortseingabe (D, A, CH). Wird aus GeoNames erzeugt (`plz/erzeuge-plz.mjs`, Workflow „PLZ-Daten", Ergebnis als Zweig `plz-daten-…` mit Pull Request). Nicht von Hand ändern, nicht in der Sonntags-Pflege anfassen.
- `punkte/finde-punkte.mjs` (Workflow „Kartenpunkte“, von Hand starten): sucht für Termine mit „(Stadtkoordinate)“ den genauen Punkt bei OpenStreetMap. Ergebnis als Zweig `punkte-treffer-…`. Treffer immer prüfen (richtiger Ort, Straße und Hausnummer oder Name des Hauses), erst dann eintragen und „(Stadtkoordinate)“ entfernen. Findet ein neuer Termin in einem Haus statt, das schon in den Daten steht, dessen Punkt übernehmen.
- Jeder Termin braucht `lat` und `lng` (auch bei Ausland), sonst stimmen Umkreis und Sortierung nach Entfernung nicht.

## Feste Regeln

- Nichts erfinden. Jeder Termin braucht eine gelesene Quelle; Unsicheres bekommt `status: "check"` oder bleibt draußen.
- Vom Nutzer abgelehnte Termine (`ignorieren` in `kuenstler.js`) nicht wieder vorschlagen.
- Nicht lesen: the-firebirds.de, c-a-t-enterprises.de, boozebombs.de, reach-country.de. Kein Facebook oder Instagram, keine Anmeldung, `robots.txt` und eine Sekunde Pause beachten. Sperren nie umgehen.
- Keine privaten Angaben ins Repository.
- Keine fremden Telefonnummern oder E-Mail-Adressen ins Repository, auch keine öffentlichen von Gaststätten oder Veranstaltern. Stattdessen den Info-Link setzen. Der Prüflauf meldet sie als FEHLER.
- Nie direkt auf `main` schreiben, kein Force-Push, keine Zweige löschen.

## Prüflauf

```
node .claude/werkzeuge/pruefe.mjs
```

Muss vor jedem Commit mit Datenänderungen ohne FEHLER enden. HINWEISE sind zu lesen, blockieren aber nicht.
