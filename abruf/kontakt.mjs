// Entfernt E-Mail-Adressen und Telefonnummern. Benutzt vom Wochen-Abruf und vom Prueflauf (.claude/werkzeuge/pruefe.mjs).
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
export function ohneKontakt(t) {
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
