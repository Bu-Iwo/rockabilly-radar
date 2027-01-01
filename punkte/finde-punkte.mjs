/*
  ROCKABILLY RADAR – Kartenpunkte zu den Adressen suchen
  Nimmt die kommenden Termine, deren Punkt nur auf der Stadtmitte sitzt (Hinweis „(Stadtkoordinate)“), fragt jeden Veranstaltungsort EINMAL bei OpenStreetMap (Nominatim) ab
  und schreibt alle Treffer nach punkte/treffer.json. Ändert selbst keine Termine: Die Treffer werden danach geprüft.
  Regeln des Dienstes: höchstens eine Anfrage pro Sekunde, eigene Kennung, Quelle nennen (© OpenStreetMap-Mitwirkende).
  Aufruf: node punkte/finde-punkte.mjs          (nur Termine mit „(Stadtkoordinate)“)
          node punkte/finde-punkte.mjs --alle   (alle kommenden Termine mit Veranstaltungsort)
*/
import fs from 'node:fs';
import vm from 'node:vm';

const LAND = { Deutschland: 'de', 'Österreich': 'at', Schweiz: 'ch', Niederlande: 'nl', Spanien: 'es', Italien: 'it', Frankreich: 'fr',
  Belgien: 'be', 'Dänemark': 'dk', Schweden: 'se', Norwegen: 'no', Finnland: 'fi', Polen: 'pl', Tschechien: 'cz', Portugal: 'pt',
  'Großbritannien': 'gb', Ungarn: 'hu', Kroatien: 'hr', Slowenien: 'si', Luxemburg: 'lu', Irland: 'ie' };
const w = {};
const ctx = vm.createContext({ window: w });
for (const f of ['events.js', 'events-country-1.js', 'events-country-2.js', 'events-country-3.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
const heute = new Date().toISOString().slice(0, 10);
const liste = [
  ...w.RR_EVENTS.map((e) => ({ end: e.end || e.start, city: e.city, venue: e.venue, note: e.note, land: e.countryName, lat: e.lat, lng: e.lng })),
  ...w.RR_MORE.map((r) => ({ end: r[1] || r[0], city: r[3], venue: r[4], note: r[14], land: r[12] || 'Deutschland', lat: r[10], lng: r[11] })),
].filter((e) => e.venue && e.end >= heute && (process.argv.includes('--alle') || /Stadtkoordinate/.test(e.note || '')));

const orte = new Map();
for (const e of liste) { const k = e.venue + '|' + e.city; if (!orte.has(k)) orte.set(k, e); }

export function strasseAus(venue) {
  const teile = venue.replace(/\(.*?\)/g, '').split(',').map((t) => t.trim()).filter((t) => t && !/^\d{4,5}\b/.test(t));
  const mitNr = teile.filter((t) => /[A-Za-zÀ-ž.]\s*\d+\s*[a-zA-Z]?(\s*[-–/]\s*\d+\s*[a-z]?)?$/.test(t));
  if (mitNr.length) return mitNr[mitNr.length - 1];
  return teile.find((t) => /(str\.?|stra(ß|ss)e|platz|weg|allee|gasse)$/i.test(t)) || '';
}
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
let anfragen = 0, fehler = 0;
async function frage(q, cc) {
  const u = new URL('https://nominatim.openstreetmap.org/search');
  u.search = new URLSearchParams({ q, format: 'jsonv2', addressdetails: '1', limit: '4', 'accept-language': 'de', ...(cc ? { countrycodes: cc } : {}) });
  await pause(1300);
  anfragen++;
  const a = await fetch(u, { headers: { 'User-Agent': 'RockabillyRadar-Kartenpunkte/1.0 (https://github.com/Bu-Iwo/rockabilly-radar)' }, signal: AbortSignal.timeout(30000) });
  if (a.status === 403 || a.status === 429) throw Object.assign(new Error('Dienst lehnt ab: ' + a.status), { stopp: true });
  if (!a.ok) throw new Error('HTTP ' + a.status);
  return (await a.json()).map((t) => ({ lat: +t.lat, lng: +t.lon, name: t.name, art: t.category + '/' + t.type, stufe: t.addresstype, adr: t.address, text: t.display_name }));
}

const aus = [];
for (const [k, e] of orte) {
  const cc = LAND[e.land] || '';
  const stadt = e.city.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim();
  const str = strasseAus(e.venue);
  const name = e.venue.split(',').map((t) => t.trim()).filter((t) => t && t !== str && !/^\d{4,5}\b/.test(t))[0] || '';
  const z = { schluessel: k, venue: e.venue, city: e.city, land: e.land, lat: e.lat, lng: e.lng, strasse: str, name, adresse: [], haus: [] };
  const staedte = [stadt];
  if (/[-/]/.test(stadt)) staedte.push(stadt.split(/[-/]/)[0].trim());
  for (const [feld, was] of [['adresse', str], ['haus', name]]) {
    if (!was) continue;
    for (const s of staedte) {
      try { z[feld] = await frage(was + ', ' + s, cc); } catch (x) {
        if (x.stopp) { console.error(x.message); process.exit(1); }
        fehler++; z.fehler = String(x.message);
      }
      if (z[feld].length) break;
    }
  }
  aus.push(z);
}
if (fehler > 30) { console.error('Zu viele Fehler: ' + fehler); process.exit(1); }
fs.writeFileSync('punkte/treffer.json', JSON.stringify({ stand: heute, quelle: '© OpenStreetMap-Mitwirkende (ODbL)', orte: aus }, null, 1));
console.log(aus.length + ' Orte, ' + anfragen + ' Anfragen, ' + fehler + ' Fehler, mit Treffer: ' + aus.filter((z) => z.adresse.length || z.haus.length).length);
