/*
  ROCKABILLY RADAR – Ortsteile und Dörfer für die Ortseingabe (orte.js)
  Die PLZ-Tabelle (plz.js) kennt nur Gemeinden. Diese Datei ergänzt Ortsteile und Dörfer in D, A und CH, z. B. Cainsdorf oder Crossen bei Zwickau.
  Quelle: GeoNames (https://www.geonames.org), Lizenz CC BY 4.0. Läuft im Workflow „PLZ-Daten“.
  Aufruf: node plz/erzeuge-orte.mjs <Ordner mit DE.txt, AT.txt, CH.txt aus export/dump> <Ausgabedatei>
*/
import fs from 'node:fs';
import path from 'node:path';

const [ordner, ziel] = process.argv.slice(2);
if (!ordner || !ziel) { console.error('Aufruf: node plz/erzeuge-orte.mjs <Ordner> <Ausgabedatei>'); process.exit(1); }
const MINDEST = { DE: 60000, AT: 15000, CH: 9000 };
const GRENZEN = { DE: [47, 55.2, 5.5, 15.5], AT: [46.3, 49.1, 9.4, 17.3], CH: [45.7, 47.9, 5.8, 10.6] };
const WEG = new Set(['PPLH', 'PPLCH', 'PPLQ', 'PPLW']); /* frühere, verlassene oder zerstörte Orte */
const aus = { stand: new Date().toISOString().slice(0, 10) };
for (const land of ['DE', 'AT', 'CH']) {
  const g = GRENZEN[land], zeilen = new Set(), arten = {};
  for (const l of fs.readFileSync(path.join(ordner, land + '.txt'), 'utf8').split('\n')) {
    const f = l.split('\t');
    if (f.length < 15 || f[6] !== 'P' || WEG.has(f[7])) continue;
    const name = f[1].replace(/[;\r\n]/g, ' ').trim(), lat = +f[4], lng = +f[5];
    if (!name || !(lat >= g[0] && lat <= g[1] && lng >= g[2] && lng <= g[3])) continue;
    arten[f[7]] = (arten[f[7]] || 0) + 1;
    zeilen.add(name + ';' + (+lat.toFixed(2)) + ';' + (+lng.toFixed(2)));
  }
  console.log(land, zeilen.size, 'Orte', JSON.stringify(arten));
  if (zeilen.size < MINDEST[land]) { console.error(land + ': zu wenige Orte, nichts geschrieben'); process.exit(1); }
  aus[land] = [...zeilen].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)).join('\n');
}
const kopf = '/* ROCKABILLY RADAR – Ortsteile und Dörfer (D, A, CH) für die Ortseingabe. Zeile: Ort;Breite;Länge\n   Quelle: GeoNames (https://www.geonames.org), Lizenz CC BY 4.0. Erzeugt von plz/erzeuge-orte.mjs, nicht von Hand ändern. */\n';
fs.writeFileSync(ziel, kopf + 'window.RR_ORTE = ' + JSON.stringify(aus) + ';\n');
console.log(ziel, fs.statSync(ziel).size, 'Bytes');
