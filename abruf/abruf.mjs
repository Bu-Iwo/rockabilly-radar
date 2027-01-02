// ROCKABILLY RADAR - Abrufer
// Liest die Seiten aus quellen.json (hoeflich: robots.txt beachten, 1 Sekunde Pause),
// speichert den Text jeder Seite und eine Uebersicht (_index.json) sowie neue Links (_kandidaten.json).
// Es wird nichts angemeldet, nichts umgangen. Gesperrte Seiten werden nur gemeldet.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const UA = 'RockabillyRadarAbruf/1.0 (+https://github.com/Bu-Iwo/rockabilly-radar)';
const OUT = process.argv[2] || 'out';
const PAUSE_MS = 1000;
const PREV = process.env.PREV || '';
const REPO = process.env.REPO || '.';
const quellen = JSON.parse(fs.readFileSync(process.env.QUELLEN || new URL('./quellen.json', import.meta.url), 'utf8'));

// ---- Automatische Liste: Veranstalter-Links aus events*.js und Band-Seiten aus kuenstler.js ----
const kalenderRegex = /(swingcalendar|we-love-country|boogietanzen|rock-and-roll-termine|brokensilence|jukeboxstompers)/i;
const nichtLesen = /(facebook|instagram|fb\.me|youtube|twitter|x\.com|tiktok|google\.|wa\.me|whatsapp)/i;
// Seiten, die nie gelesen werden (gilt auch fuer eingebettete Fenster und Weiterleitungen)
const blockiert = new Set((process.env.NICHT_LESEN || 'the-firebirds.de,c-a-t-enterprises.de,boozebombs.de,reach-country.de').split(','));
function kurz(u) { const x = new URL(u); return (x.hostname.replace(/^www\./, '') + x.pathname).replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '').slice(0, 50) + '-' + crypto.createHash('md5').update(u).digest('hex').slice(0, 6); }
function ladeJs(datei) {
  const f = path.join(REPO, datei);
  if (!fs.existsSync(f)) return null;
  const ctx = { window: {} }; ctx.self = ctx.window;
  try { vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx, { timeout: 5000 }); } catch { return null; }
  return ctx.window;
}
function autoSeiten() {
  const urls = new Map(); // url -> typ
  const heute = new Date().toISOString().slice(0, 10);
  const jahr = new Date(Date.now() + 366 * 864e5).toISOString().slice(0, 10);
  const nimm = (u, typ) => {
    if (!u || typeof u !== 'string' || !/^https?:\/\//i.test(u)) return;
    if (nichtLesen.test(u) || kalenderRegex.test(u)) return;
    u = u.split('#')[0];
    if (!urls.has(u)) urls.set(u, typ);
  };
  const ev = ladeJs('events.js');
  for (const e of (ev && ev.RR_EVENTS) || []) if (e.end >= heute && e.start <= jahr) { nimm(e.info, 'veranstalter'); nimm(e.tickets, 'tickets'); }
  for (const f of ['events-country-1.js', 'events-country-2.js', 'events-country-3.js']) {
    const w = ladeJs(f);
    for (const r of (w && w.RR_MORE) || []) if (r[1] >= heute && r[0] <= jahr) { nimm(r[8], 'veranstalter'); nimm(r[9], 'tickets'); }
  }
  const k = ladeJs('kuenstler.js');
  for (const b of (k && k.RR_KUENSTLER && k.RR_KUENSTLER.eintraege) || []) {
    if (b.lesbar === 'nur-facebook') continue;
    nimm(b.terminseite, 'band'); nimm(b.homepage, 'band');
  }
  return [...urls].filter(([u]) => !blockiert.has(hostOf(u))).map(([url, typ]) => ({ id: typ[0] + '-' + kurz(url), url, typ, js: false, auto: true }));
}
let alle = quellen.seiten.map(s => ({ ...s, typ: s.typ || 'kalender' }));
if (!process.env.KEINE_AUTO) {
  const bekanntUrl = new Set(alle.map(s => s.url));
  for (const a of autoSeiten()) if (!bekanntUrl.has(a.url)) alle.push(a);
}
{ const gesehen = new Set(); for (const a of alle) { let i = a.id, n = 2; while (gesehen.has(i)) i = a.id + '-' + (n++); a.id = i; gesehen.add(i); } }
// Testlauf: nur die genannten ids lesen (Komma-getrennt)
if (process.env.NUR) { const nur = new Set(process.env.NUR.split(',').map(x => x.trim())); alle = alle.filter(a => nur.has(a.id)); }
if (process.env.NUR_LISTE) { for (const a of alle) console.log(a.typ, a.url); console.log('GESAMT', alle.length); process.exit(0); }

fs.mkdirSync(OUT, { recursive: true });

const sleep = ms => new Promise(r => setTimeout(r, ms));
function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } }
const bekannt = new Set();
const ignoriert = /(facebook|instagram|twitter|x\.com|youtube|google|apple|tiktok|whatsapp|linkedin|paypal|wikipedia|spotify|fb\.me|goo\.gl|bit\.ly|openstreetmap|maps)/i;

const robotsCache = new Map();
function musterZuRegex(m) {
  const ende = m.endsWith('$');
  const kern = (ende ? m.slice(0, -1) : m).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  return new RegExp('^' + kern + (ende ? '$' : ''));
}
async function robotsErlaubt(url) {
  const u = new URL(url);
  if (!robotsCache.has(u.origin)) {
    const regeln = []; // { erlaubt, laenge, re }
    try {
      const r = await fetch(u.origin + '/robots.txt', { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
      if (r.ok && /text|plain/i.test(r.headers.get('content-type') || 'text/plain')) {
        let gilt = false, letzteWarAgent = false;
        for (const zeile of (await r.text()).split(/\r?\n/)) {
          const z = zeile.split('#')[0].trim();
          const m = z.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
          if (!m) continue;
          const k = m[1].toLowerCase(), v = m[2].trim();
          if (k === 'user-agent') {
            const trifft = (v === '*' || /rockabillyradar/i.test(v));
            gilt = letzteWarAgent ? (gilt || trifft) : trifft;
            letzteWarAgent = true;
          } else {
            letzteWarAgent = false;
            if (gilt && (k === 'disallow' || k === 'allow') && v) regeln.push({ erlaubt: k === 'allow', laenge: v.length, re: musterZuRegex(v) });
          }
        }
      }
    } catch { /* robots.txt nicht lesbar: dann gilt nichts als gesperrt */ }
    robotsCache.set(u.origin, regeln);
  }
  const p = u.pathname + u.search;
  let best = null;
  for (const r of robotsCache.get(u.origin)) if (r.re.test(p) && (!best || r.laenge > best.laenge || (r.laenge === best.laenge && r.erlaubt))) best = r;
  return !best || best.erlaubt;
}

function htmlZuText(html, basis) {
  const links = [];
  let t = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi, ' ');
  t = t.replace(/<a\s[^>]*href=["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, h, inner) => {
    let abs = ''; try { abs = new URL(h, basis).href; } catch {}
    if (abs.startsWith('http')) links.push(abs);
    return ' ' + inner + (abs ? ' [' + abs + '] ' : ' ');
  });
  t = t.replace(/<(br|\/p|\/div|\/li|\/tr|\/h\d|\/td)[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' ');
  t = t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
       .replace(/&auml;/g, 'ä').replace(/&ouml;/g, 'ö').replace(/&uuml;/g, 'ü').replace(/&Auml;/g, 'Ä').replace(/&Ouml;/g, 'Ö').replace(/&Uuml;/g, 'Ü').replace(/&szlig;/g, 'ß');
  t = t.replace(/[ \t\r]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
  return { text: t, links };
}

let browser = null;
async function mitBrowser(url) {
  if (!browser) {
    const { chromium } = await import('playwright');
    browser = await chromium.launch();
  }
  const page = await browser.newPage({ userAgent: UA });
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 45000 });
    // Manche Seiten laden nie ganz zu Ende: dann nach 15 Sekunden mit dem arbeiten, was da ist
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    return await page.content();
  } finally { await page.close(); }
}

for (const s of alle) bekannt.add(hostOf(s.url));
const index = { gestartet: new Date().toISOString(), seiten: [] };
const kandidaten = new Map();
const vorher = {};
try { for (const x of JSON.parse(fs.readFileSync(path.join(PREV, '_index.json'), 'utf8')).seiten) vorher[x.id] = x; } catch { /* erster Lauf */ }
const MAX_ZEICHEN = 600000;

// ---- Kontaktdaten entfernen: Der Zweig abruf-daten ist oeffentlich, E-Mail-Adressen und Telefonnummern gehoeren nicht hinein ----
const TR = '[ \\u00a0\\u2009\\u202f()/.\\u2010-\\u2014-]'; // Zeichen, die in Telefonnummern zwischen den Ziffern stehen
function keineNummer(t) { // Datum, Uhrzeit, Jahreszahlen, Postleitzahlen, Kalenderzeilen
  const gruppen = (t.match(/\d+/g) || []).map(Number);
  const schritt = gruppen[1] - gruppen[0];
  return /(?<!\d)(?:0?[1-9]|[12]\d|3[01])\.\s?(?:[/–-]\s?(?:0?[1-9]|[12]\d|3[01])\.\s?)?(?:0?[1-9]|1[0-2])\.(?!\d{3}(?!\d))/.test(t)
    || /(?<!\d)(?:19|20)\d\d-[01]\d-[0-3]\d(?!\d)/.test(t)
    || /(?<!\d)\d{1,2}[/-]\d{1,2}[/-](?:19|20)\d\d(?!\d)/.test(t)
    || /(?<!\d)(?:0?[1-9]|1[0-2])[/.](?:19|20)\d\d(?!\d)/.test(t)
    || /(?<!\d)(?:[01]?\d|2[0-4])\.[0-5]\d\s?[–-]\s?(?:[01]?\d|2[0-4])\.[0-5]\d(?!\d)/.test(t)
    || /^\(?(?:19|20)\d\d\s?[–/-]\s?(?:(?:19|20)\d\d|\d\d)\)?$/.test(t.trim())
    || (/^\d{5}\s?[–/-]\s?\d{5}$/.test(t.trim()) && schritt > 0 && schritt < 1000)
    || (gruppen.length >= 4 && schritt > 0 && gruppen.every((g, k) => g < 32 && (k === 0 || g - gruppen[k - 1] === schritt)));
}
function ohneKontakt(t) {
  const weg = m => (keineNummer(m) || m.replace(/\D/g, '').length < 7 ? m : '[Telefon entfernt]');
  return t
    // Als Zahl geschriebene Zeichen (&#64; = @) lesbar machen, sonst rutschen versteckte Adressen durch
    .replace(/&#(?:x([0-9a-f]{1,5})|0*(\d{1,6}));/gi, (m, h, d) => { const c = h ? parseInt(h, 16) : +d; return c > 31 && c !== 34 && c !== 92 && c < 0x10ffff ? String.fromCodePoint(c) : m; })
    .replace(/&commat;/gi, '@')
    .replace(/(?<![\w.+%-])[\w.+%-]+[ \u00a0]{0,2}(?:@|[([{<] ?@ ?[)\]}>]|%40)[ \u00a0]{0,2}[\wäöüß%-]+(?: ?(?:\.|[([](?:dot|punkt)[)\]]| (?:dot|punkt) ) ?[\wäöüß%-]+)+/gi, '[E-Mail entfernt]')
    // Ausgeschrieben, z. B. „name (at) band.de“. Nur mit echter Endung, denn „(AT)“ und „(A)“ stehen oft fuer Oesterreich
    .replace(/(?<![\w.+%-])[\w.+%-]+[ \u00a0]{0,2}(?:[([{<] ?(?:at|ät|a) ?[)\]}>]|[ \u00a0]at(?=[ \u00a0][\w-]+ (?:dot|punkt) ))[ \u00a0]{0,2}(?!\d{1,2}\.)[\wäöüß%-]+(?:(?:\.| ?[([](?:dot|punkt)[)\]] ?| (?:dot|punkt) )[\wäöüß%-]+)*(?:\.| ?[([](?:dot|punkt)[)\]] ?| (?:dot|punkt) )(?:de|com|net|org|at|ch|eu|info|fr|nl|uk|it|es|be|dk|se|cz|pl)(?![\wäöüß])/gi, '[E-Mail entfernt]')
    .replace(/(wa\.me\/|phone=|(?:tel|callto|sms):)(?:\+|%2B)?[\d ()%/.-]{6,}\d/gi, '$1[Telefon entfernt]')
    .replace(new RegExp('(?<![\\p{L}\\d])(tel|telefon|telefonnummer|tel[eé]fono|t[eé]l[eé]phone|rufnummer|fon|phone|mob|mobil|mobile|handy|fax|telefax|whatsapp)(?![\\p{L}\\d])([.:\\s]{0,4})(\\+?' + TR + '{0,2}\\d(?:' + TR + '{0,3}\\d){5,15})(?!\\d)', 'giu'), (m, wort, zw, nr) => (keineNummer(nr) ? m : wort + zw + '[Telefon entfernt]'))
    .replace(new RegExp('(?<![\\w/=.,:-])(?:\\+[ \\u00a0]?\\(?|00)[1-9]\\d{0,2}\\)?(?:' + TR + '{0,3}\\([0oO]\\))?(?:' + TR + '{0,3}\\d){6,13}(?!\\d)', 'g'), weg)
    .replace(new RegExp('(?<![\\w/=.,:+-])\\(?0' + TR + '?[1-9](?:' + TR + '{0,3}\\d){5,12}(?!\\d)(?!:\\d)', 'g'), weg);
}

async function holen(s) {
  let letzterFehler = '';
  for (let versuch = 1; versuch <= 3; versuch++) {
    try {
      if (s.js) return await mitBrowser(s.url);
      // Weiterleitungen einzeln folgen, damit keine gesperrte Seite ueber einen Umweg gelesen wird
      let ziel = s.url, r;
      for (let schritt = 0; ; schritt++) {
        if (blockiert.has(hostOf(ziel))) throw Object.assign(new Error('Seite steht auf der Sperrliste'), { endgueltig: true });
        r = await fetch(ziel, { headers: { 'User-Agent': UA, 'Accept-Language': 'de,en;q=0.8' }, redirect: 'manual', signal: AbortSignal.timeout(45000) });
        const weiter = r.status >= 300 && r.status < 400 && r.headers.get('location');
        if (!weiter) break;
        if (schritt >= 10) throw Object.assign(new Error('zu viele Weiterleitungen'), { endgueltig: true });
        await r.body?.cancel(); ziel = new URL(weiter, ziel).href;
      }
      if (r.status === 403 || r.status === 401 || r.status === 404 || r.status === 410) throw Object.assign(new Error('HTTP ' + r.status), { endgueltig: true });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const typ = r.headers.get('content-type') || '';
      if (!/text|html|xml|json/i.test(typ) && typ) throw Object.assign(new Error('kein Text: ' + typ), { endgueltig: true });
      // Zuerst streng als UTF-8 lesen; nur wenn das nicht passt, gilt der angegebene Zeichensatz (aeltere Seiten)
      const roh = Buffer.from(await r.arrayBuffer());
      try { return new TextDecoder('utf-8', { fatal: true }).decode(roh); } catch { /* kein UTF-8 */ }
      const satz = (typ.match(/charset=["']?([\w-]+)/i) || roh.subarray(0, 3000).toString('latin1').match(/<meta[^>]+charset=["']?([\w-]+)/i) || [])[1] || 'windows-1252';
      // Angeblich UTF-8, aber vereinzelt fehlerhaft: wie bisher lesen, wenn die meisten Umlaute stimmen
      if (/^utf-?8$/i.test(satz)) { const t = roh.toString('utf8'); return /[äöüßÄÖÜ]/.test(t) ? t : new TextDecoder('windows-1252').decode(roh); }
      try { return new TextDecoder(satz).decode(roh); } catch { return new TextDecoder('windows-1252').decode(roh); }
    } catch (e) {
      letzterFehler = String(e.message || e);
      if (e.endgueltig) break;
      await sleep(3000 * versuch);
    }
  }
  throw new Error(letzterFehler);
}

// ---- Text aus Bildern (nur fuer Seiten mit "bilder" in quellen.json) ----
// Manche Veranstalter stellen ihr Programm als Bild ein. Das Bild wird nur kurz zum Lesen geladen,
// gespeichert wird allein der erkannte Text. "bilder" ist ein Suchmuster fuer Adresse oder Beschreibung des Bildes.
const MAX_BILDER = 8, MAX_BILD_BYTES = 20e6;
function bildAdressen(html, basis, muster) {
  const re = new RegExp(muster, 'i');
  const funde = new Map(); // Adresse ohne Groessenangaben -> Adresse
  const nimm = (u, text) => {
    let abs; try { abs = new URL(u.replace(/&amp;/g, '&').trim(), basis).href; } catch { return; }
    if (!/^https?:/.test(abs)) return;
    let lesbar = abs; try { lesbar = decodeURIComponent(abs); } catch { /* Adresse bleibt, wie sie ist */ }
    if (!re.test(lesbar + ' ' + (text || ''))) return;
    const kern = abs.replace(/\/cdn-cgi\/image\/[^/]+/, '').split('?')[0];
    if (!funde.has(kern)) funde.set(kern, abs);
  };
  for (const m of html.matchAll(/<a\s[^>]*href=["']([^"']+\.(?:jpe?g|png|webp|gif))(?:\?[^"']*)?["'][^>]*>([\s\S]*?)<\/a>/gi)) nimm(m[1], m[2].replace(/<[^>]+>/g, ' '));
  for (const m of html.matchAll(/<img\s[^>]*>/gi)) {
    const attr = n => (m[0].match(new RegExp('\\s' + n + '=["\']([^"\']+)["\']', 'i')) || [])[1] || '';
    const satz = (attr('data-srcset') || attr('srcset')).split(/,\s+/).map(x => x.trim().split(/\s+/)).filter(x => x[0]);
    satz.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
    const u = (satz[0] && satz[0][0]) || attr('data-src') || attr('src');
    if (u && !u.startsWith('data:')) nimm(u, attr('alt') + ' ' + attr('title'));
  }
  return [...funde.values()].slice(0, MAX_BILDER);
}
async function bildText(url) {
  if (!(await robotsErlaubt(url))) return { fehler: 'robots.txt verbietet das Lesen' };
  const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept': 'image/jpeg,image/png,image/*;q=0.8' }, signal: AbortSignal.timeout(45000) });
  if (!r.ok) return { fehler: 'HTTP ' + r.status };
  if (!/^image\/(jpe?g|png|webp|gif)/i.test(r.headers.get('content-type') || '')) return { fehler: 'kein Bild' };
  const daten = Buffer.from(await r.arrayBuffer());
  if (daten.length > MAX_BILD_BYTES) return { fehler: 'Bild zu gross' };
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), 'bild-'));
  try {
    const roh = path.join(ordner, 'roh'), klar = path.join(ordner, 'klar.png');
    fs.writeFileSync(roh, daten);
    execFileSync('convert', [roh + '[0]', '-auto-orient', '-background', 'white', '-flatten', '-colorspace', 'Gray', '-resize', '2400x2400<', '-resize', '3500x3500>', klar], { timeout: 60000, stdio: 'pipe' });
    const text = execFileSync('tesseract', [klar, 'stdout', '-l', 'deu+eng', '--psm', '3'], { timeout: 120000, stdio: 'pipe', maxBuffer: 5e6 }).toString();
    return { text: text.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim() };
  } finally { fs.rmSync(ordner, { recursive: true, force: true }); }
}
async function bilderLesen(s, html) {
  const teile = []; let gelesen = 0; const fehler = [];
  for (const u of bildAdressen(html, s.url, s.bilder)) {
    await sleep(PAUSE_MS);
    try {
      const b = await bildText(u);
      if (b.fehler) { fehler.push(b.fehler); continue; }
      if (b.text.length < 20) continue; // Logo oder Foto ohne Text
      gelesen++; teile.push('=== TEXT AUS BILD (automatisch gelesen, kann Lesefehler enthalten) [' + u + '] ===\n' + b.text);
    } catch (e) { fehler.push(String(e.message || e).split('\n')[0].slice(0, 120)); }
  }
  return { text: teile.join('\n'), gelesen, fehler };
}

// ---- Eingebettete Fenster (frame/iframe): aeltere Seiten zeigen ihren Inhalt oft nur darin ----
async function fensterLesen(html, basis, fehler = [], tiefe = 1, gesehen = new Set([basis])) {
  const teile = [];
  for (const m of html.matchAll(/<i?frame\s[^>]*?src=["']?([^"'\s>]+)/gi)) {
    let u; try { u = new URL(m[1].replace(/&amp;/g, '&'), basis).href; } catch { continue; }
    if (!/^https?:/.test(u) || gesehen.has(u) || gesehen.size > 8 || nichtLesen.test(u) || blockiert.has(hostOf(u))) continue;
    gesehen.add(u);
    try {
      if (!(await robotsErlaubt(u))) continue;
      await sleep(PAUSE_MS);
      const innen = await holen({ url: u, js: false });
      const { text, links } = htmlZuText(innen, u);
      if (text) teile.push({ text: '=== EINGEBETTETES FENSTER [' + u + '] ===\n' + text, links });
      if (tiefe < 3) teile.push(...await fensterLesen(innen, u, fehler, tiefe + 1, gesehen));
    } catch (e) { if (/^<frame/i.test(m[0])) fehler.push(u + ': ' + String(e.message || e).slice(0, 80)); }
  }
  return teile;
}

for (const s of alle) {
  const eintrag = { id: s.id, url: s.url, typ: s.typ, status: 'fehler', bytes: 0, fehler: '', ok_seit: '' };
  try {
    if (!(await robotsErlaubt(s.url))) { eintrag.status = 'robots'; eintrag.fehler = 'robots.txt verbietet das Lesen'; }
    else {
      const html = await holen(s);
      const { text: seitentext, links } = htmlZuText(html, s.url);
      // Pruefseite statt Inhalt (Schutz vor Programmen): nicht umgehen, als Fehler melden, letzten guten Text behalten
      if (seitentext.length < 600 && /w(ä|ae)hrend Ihre Anfrage gepr(ü|ue)ft wird|checking your browser|verify you are human|just a moment/i.test(seitentext)) throw new Error('Pruefseite statt Inhalt');
      let text = seitentext;
      if (seitentext.length < 1500) {
        const fensterFehler = [];
        const fenster = await fensterLesen(html, s.url, fensterFehler);
        // Seite besteht aus Fenstern und eines fehlt: als Fehler melden, damit der letzte gute Text bleibt
        if (fensterFehler.length) throw new Error('Fenster nicht lesbar: ' + fensterFehler[0]);
        if (fenster.length) { eintrag.fenster = fenster.length; text += '\n' + fenster.map(f => f.text).join('\n'); for (const f of fenster) links.push(...f.links); }
      }
      if (s.bilder) {
        const b = await bilderLesen(s, html);
        eintrag.bilder_gelesen = b.gelesen;
        if (b.fehler.length) eintrag.bilder_fehler = b.fehler.slice(0, 5);
        if (b.text) text = b.text + '\n=== TEXT DER SEITE ===\n' + text;
      }
      fs.writeFileSync(path.join(OUT, s.id + '.txt'), ohneKontakt(text).slice(0, MAX_ZEICHEN));
      eintrag.status = 'ok'; eintrag.bytes = Math.min(text.length, MAX_ZEICHEN); eintrag.ok_seit = index.gestartet.slice(0, 10);
      for (const l of links) {
        const h = hostOf(l);
        if (h && !bekannt.has(h) && !ignoriert.test(h)) {
          const k = kandidaten.get(h) || { domain: h, beispiel: l, gefunden_auf: s.id, anzahl: 0 };
          k.anzahl++; kandidaten.set(h, k);
        }
      }
    }
  } catch (e) { eintrag.fehler = String(e.message || e).slice(0, 200); }
  // Ausfall-Schutz: Beim Fehler den letzten guten Text behalten und als veraltet kennzeichnen.
  if (eintrag.status !== 'ok' && PREV) {
    const alt = path.join(PREV, s.id + '.txt');
    if (fs.existsSync(alt) && vorher[s.id] && vorher[s.id].ok_seit) {
      fs.writeFileSync(path.join(OUT, s.id + '.txt'), ohneKontakt(fs.readFileSync(alt, 'utf8')));
      eintrag.veraltet = true; eintrag.ok_seit = vorher[s.id].ok_seit; eintrag.bytes = vorher[s.id].bytes;
    }
  }
  index.seiten.push(eintrag);
  console.log(eintrag.status + (eintrag.veraltet ? '(veraltet)' : ''), s.id, eintrag.bytes, eintrag.fehler);
  await sleep(PAUSE_MS);
}
if (browser) await browser.close();
const z = (st) => index.seiten.filter(x => x.status === st).length;
index.zusammenfassung = { gesamt: index.seiten.length, ok: z('ok'), robots: z('robots'), fehler: z('fehler'), veraltet: index.seiten.filter(x => x.veraltet).length,
  hauptquellen_ok: index.seiten.filter(x => x.typ === 'kalender' && x.status === 'ok').length, hauptquellen_gesamt: index.seiten.filter(x => x.typ === 'kalender').length };
index.beendet = new Date().toISOString();
fs.writeFileSync(path.join(OUT, '_index.json'), ohneKontakt(JSON.stringify(index, null, 1)));
fs.writeFileSync(path.join(OUT, '_kandidaten.json'), JSON.stringify([...kandidaten.values()].sort((a, b) => b.anzahl - a.anzahl).slice(0, 200), null, 1).replace(/[\w.+-]+@[\w.-]+/g, '[E-Mail entfernt]'));
