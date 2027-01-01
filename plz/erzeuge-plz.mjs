/*
  ROCKABILLY RADAR - PLZ-Tabelle erzeugen
  Liest die GeoNames-Postleitzahlen (DE.txt, AT.txt, CH.txt) und schreibt plz.js.
  Aufruf:  node plz/erzeuge-plz.mjs <Ordner mit den .txt-Dateien> <Ausgabedatei>
  Quelle:  https://download.geonames.org/export/zip/  (Lizenz CC BY 4.0, Namensnennung steht in der App-Fußzeile)

  Format je Land: ein Text, eine Zeile pro Eintrag, durch \n getrennt: PLZ;Ort;Breite;Länge
  (Breite und Länge mit zwei Nachkommastellen, das sind rund 1 km Genauigkeit - genug für den Umkreis)
*/
import fs from 'node:fs';
import path from 'node:path';

var ordner = process.argv[2];
var ausgabe = process.argv[3];
if (!ordner || !ausgabe) { console.error('Aufruf: node plz/erzeuge-plz.mjs <Ordner> <Ausgabedatei>'); process.exit(2); }

/* Mindestanzahl je Land und gültige Lage: schützt davor, dass eine kaputte Datei veröffentlicht wird */
var LAENDER = {
  DE: { min: 7000, plzLen: 5, breite: [46.5, 55.5], laenge: [5.0, 15.5] },
  AT: { min: 1500, plzLen: 4, breite: [46.2, 49.2], laenge: [9.4, 17.3] },
  CH: { min: 2500, plzLen: 4, breite: [45.7, 47.9], laenge: [5.8, 10.6] }
};

var ergebnis = { stand: new Date().toISOString().slice(0, 10) };
var fehler = [];

Object.keys(LAENDER).forEach(function (land) {
  var cfg = LAENDER[land];
  var datei = path.join(ordner, land + '.txt');
  if (!fs.existsSync(datei)) { fehler.push(land + ': Datei fehlt (' + datei + ')'); return; }
  var zeilen = fs.readFileSync(datei, 'utf8').split(/\r?\n/);
  var gesehen = {};
  var aus = [];
  zeilen.forEach(function (z) {
    if (!z.trim()) return;
    var f = z.split('\t');
    /* GeoNames: Land, PLZ, Ort, Bundesland, Code, Kreis, Code, Gemeinde, Code, Breite, Länge, Genauigkeit */
    var plz = (f[1] || '').trim();
    var ort = (f[2] || '').replace(/[;\n\r]/g, ' ').trim();
    var lat = parseFloat(f[9]);
    var lng = parseFloat(f[10]);
    if (!plz || !ort || !isFinite(lat) || !isFinite(lng)) return;
    if (plz.length !== cfg.plzLen && land === 'DE') plz = ('00000' + plz).slice(-5);
    if (plz.length !== cfg.plzLen) return;
    if (lat < cfg.breite[0] || lat > cfg.breite[1] || lng < cfg.laenge[0] || lng > cfg.laenge[1]) return;
    var schluessel = plz + '|' + ort;
    if (gesehen[schluessel]) return;
    gesehen[schluessel] = 1;
    aus.push([plz, ort, lat.toFixed(2), lng.toFixed(2)]);
  });
  aus.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1].localeCompare(b[1], 'de'); });
  if (aus.length < cfg.min) { fehler.push(land + ': nur ' + aus.length + ' Einträge, erwartet mindestens ' + cfg.min); return; }
  ergebnis[land] = aus.map(function (r) { return r.join(';'); }).join('\n');
  console.log(land + ': ' + aus.length + ' Einträge');
});

if (fehler.length) {
  console.error('FEHLER, plz.js wird nicht geschrieben:\n- ' + fehler.join('\n- '));
  process.exit(1);
}

var kopf = '/*\n  ROCKABILLY RADAR - Postleitzahlen und Orte (Deutschland, Österreich, Schweiz)\n' +
  '  Wird automatisch erzeugt (plz/erzeuge-plz.mjs), nicht von Hand ändern.\n' +
  '  Quelle: GeoNames (https://www.geonames.org), Lizenz CC BY 4.0. Stand ' + ergebnis.stand + '.\n' +
  '  Je Land ein Text, eine Zeile pro Eintrag: PLZ;Ort;Breite;Länge\n*/\n';
var inhalt = kopf + 'window.RR_PLZ = ' + JSON.stringify(ergebnis) + ';\n';
fs.writeFileSync(ausgabe, inhalt);
console.log('Geschrieben: ' + ausgabe + ' (' + Math.round(inhalt.length / 1024) + ' KB)');
