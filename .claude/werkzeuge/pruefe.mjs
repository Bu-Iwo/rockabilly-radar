// Prüflauf für die Termindaten von Rockabilly Radar.
// Aufruf: node .claude/werkzeuge/pruefe.mjs   (Rückgabewert 1 bei FEHLER)
import fs from 'node:fs';
import vm from 'node:vm';
import { ohneKontakt } from '../../abruf/kontakt.mjs';

const WURZEL = new URL('../../', import.meta.url);
const HEUTE = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());
const fehler = [], hinweise = [];
const w = {};

for (const f of ['events.js', 'events-country-1.js', 'events-country-2.js', 'events-country-3.js', 'events-world.js', 'pruefung.js', 'kuenstler.js', 'uebersetzung-en.js']) {
  try { vm.runInNewContext(fs.readFileSync(new URL(f, WURZEL), 'utf8'), { window: w }, { filename: f, timeout: 5000 }); }
  catch (e) { fehler.push(`${f}: Datei ist nicht lesbar (${e.message})`); }
}
// Keine fremden Kontaktdaten: Das Repository ist öffentlich (Wunsch des Auftraggebers, 02.01.2027)
for (const f of ['events.js', 'events-country-1.js', 'events-country-2.js', 'events-country-3.js', 'events-world.js', 'pruefung.js', 'kuenstler.js', 'uebersetzung-en.js', 'abruf/quellen.json']) {
  fs.readFileSync(new URL(f, WURZEL), 'utf8').split('\n').forEach((z, i) => {
    if (/\[(?:E-Mail|Telefon) entfernt\]/.test(ohneKontakt(z))) fehler.push(`${f}, Zeile ${i + 1}: enthält eine E-Mail-Adresse oder Telefonnummer, bitte entfernen`);
  });
}
try { JSON.parse(fs.readFileSync(new URL('abruf/quellen.json', WURZEL), 'utf8')); }
catch (e) { fehler.push(`abruf/quellen.json: Datei ist nicht lesbar (${e.message})`); }

const zeile = r => ({ start: r[0], end: r[1] || r[0], title: r[2], city: r[3], styles: r[5], kind: r[7], info: r[8], tickets: r[9], lat: r[10], lng: r[11], status: 'kalender', felder: r.length });
const alle = [
  ...(w.RR_EVENTS || []).map(e => ({ ...e, wo: 'events.js' })),
  ...(w.RR_WORLD || []).map(e => ({ ...e, wo: 'events-world.js' })),
  ...(w.RR_MORE || []).map(r => ({ ...zeile(r), wo: 'events-country' })),
];
const STILE = new Set(["Rock'n'Roll", 'Rockabilly', 'Swing', 'Boogie', 'Country', 'Charleston', 'Lindy Hop', 'Balboa', 'Shag', 'Blues', 'Jazz']);
const tagOk = t => /^\d{4}-\d\d-\d\d$/.test(t || '') && !isNaN(Date.parse(t)) && new Date(t).toISOString().slice(0, 10) === t;
const linkOk = u => { try { return /^https?:$/.test(new URL(u).protocol); } catch { return false; } };
const ids = new Set(), tagOrt = new Map();
let vorbei = 0;

for (const e of alle) {
  const name = `${e.wo}: "${e.title || '?'}" (${e.start})`;
  const f = t => fehler.push(`${name}: ${t}`);
  if (e.felder !== undefined && e.felder !== 15) f(`Zeile hat ${e.felder} statt 15 Felder`);
  if (!e.title) f('Titel fehlt');
  if (!e.city) f('Ort fehlt');
  if (!tagOk(e.start) || !tagOk(e.end)) f('Datum ungültig'); else if (e.end < e.start) f('Ende liegt vor dem Beginn');
  if (!['festival', 'local', 'course', 'tribute', 'show'].includes(e.kind)) f(`unbekannte Art "${e.kind}"`);
  if (!['ok', 'kalender', 'check'].includes(e.status)) f(`unbekannter Status "${e.status}"`);
  if (!Number.isFinite(e.lat) || !Number.isFinite(e.lng) || Math.abs(e.lat) > 90 || Math.abs(e.lng) > 180) f('Koordinaten ungültig');
  if (!Array.isArray(e.styles) || !e.styles.length) f('Stil fehlt');
  else for (const s of e.styles) if (!STILE.has(s)) hinweise.push(`${name}: neuer Stil "${s}", Schreibweise prüfen`);
  for (const k of ['info', 'tickets']) if (e[k] && !linkOk(e[k])) f(`Link ungültig: ${e[k]}`);
  if (!e.info) hinweise.push(`${name}: kein Info-Link`);
  if (e.felder === undefined) {
    if (!e.id) f('id fehlt'); else if (ids.has(e.id)) f(`id doppelt: ${e.id}`); else ids.add(e.id);
  }
  if (e.end < HEUTE) vorbei++;
  const s = `${e.start}|${String(e.city).toLowerCase()}`;
  tagOrt.set(s, [...(tagOrt.get(s) || []), e.title]);
}
for (const [s, t] of tagOrt) {
  const norm = t.map(x => String(x).toLowerCase().replace(/[^a-zäöüß0-9]/g, ''));
  if (new Set(norm).size < norm.length) hinweise.push(`Möglicherweise doppelt am ${s.replace('|', ' in ')}: ${t.join(' / ')}`);
}
for (const [k, p] of Object.entries(w.RR_PRUEFUNG?.termine || {})) if (!tagOk(p.datum)) fehler.push(`pruefung.js: "${k}" hat ein ungültiges Datum`);
if (vorbei) hinweise.push(`${vorbei} Termine sind vorbei und können aufgeräumt werden`);

fehler.forEach(t => console.log('FEHLER   ' + t));
hinweise.forEach(t => console.log('HINWEIS  ' + t));
console.log(`${alle.length} Termine geprüft, Stand ${HEUTE}: ${fehler.length} Fehler, ${hinweise.length} Hinweise`);
process.exit(fehler.length ? 1 : 0);
