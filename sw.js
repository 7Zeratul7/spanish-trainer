/* Service worker: offline gebruik. Het versienummer staat in js/version.js. */
importScripts('js/version.js');
const VERSION = 'espanol-latino-' + self.SPT_VERSION.number;
// Opnames veranderen nooit (de bestandsnaam is een hash van de tekst), dus ze krijgen een eigen cache die een update overleeft.
// -2: opnames zijn luider gemaakt (v1.64.1); de oude, zachte cache wordt bij activeren vanzelf weggegooid.
const AUDIO_CACHE = 'espanol-latino-audio-2';
// Spraakherkenning op het apparaat: rekenmotor (vendor/) en Whisper-model (models/), groot en zelden anders.
const SPRAAK_CACHE = 'espanol-latino-spraak-1';
const ASSETS = ['./', 'index.html', 'css/app.css', 'js/version.js', 'js/changelog.js', 'js/core.js', 'js/getallen.js', 'js/badges.js', 'js/i18n.js', 'js/i18n-es.js', 'js/sync.js', 'js/update.js', 'js/overzetten.js', 'js/conjugate.js', 'js/curriculum.js', 'js/gen.js', 'js/games.js', 'js/words.js', 'js/vocab.js', 'content/kijken.js', 'js/kijken.js', 'content/videoverhalen.js', 'content/videoverhalen-q2.js', 'content/videoverhalen-regie.js', 'js/regie.js', 'content/mond-vv.js', 'js/verhaal.js', 'js/dagvideo.js', 'js/zwak.js', 'js/inzien.js', 'js/plaatjes.js', 'js/strategie.js', 'js/methodes.js', 'content/beslisregels.js', 'js/woordtoets.js', 'js/dagplan.js', 'js/beloning.js', 'js/gloss.js', 'js/mistakes.js', 'js/look.js', 'js/look-fr.js', 'js/look-de.js', 'js/look-tr.js', 'js/docenten.js', 'js/tutor.js', 'js/stemlive.js', 'js/cast.js', 'js/life.js', 'js/icons.js', 'js/unit-art.js', 'js/ai.js', 'js/whisper.js', 'js/whisper-worker.js', 'js/mic.js', 'js/mundo.js', 'js/begrippen.js', 'js/begrippen-fr.js', 'js/begrippen-de.js', 'js/begrippen-tr.js', 'js/hint.js', 'js/lesson.js', 'js/gesprek.js', 'js/schrijfcheck.js', 'js/ask.js', 'js/app.js',
  'content/a1.js', 'content/a2.js', 'content/a1-plus.js', 'content/a2-plus.js', 'content/b1.js', 'content/b2.js', 'content/b2-2.js', 'content/cultura.js', 'content/extra.js', 'content/gesprekken.js', 'content/gesprekken-b2.js', 'content/landen.js', 'content/landen-praten.js', 'content/landen-gesprekken.js', 'content/kaarten/es.js', 'content/kaarten/en.js', 'content/kaarten/nl.js', 'content/kaarten/fr.js', 'content/kaarten/de.js', 'content/kaarten/tr.js', 'content/oefeningen-plus.js', 'content/synoniemen.js', 'content/uitleg.js', 'js/uitzonderingen.js', 'content/regiowoorden.js', 'js/regio.js', 'content/en-es/a1.js', 'content/en-es/a1-2.js', 'content/en-es/a2.js', 'content/en-es/a2-2.js', 'content/en-es/b1.js', 'content/en-es/b1-2.js', 'content/en-es/extra.js', 'content/en-es/cultura.js', 'content/en-es/gesprekken.js', 'content/nl-es/a1.js', 'content/nl-es/a1-2.js', 'content/nl-es/a2.js', 'content/nl-es/a2-2.js', 'content/nl-es/b1.js', 'content/nl-es/b1-2.js', 'content/nl-es/extra.js', 'content/nl-es/cultura.js', 'content/nl-es/gesprekken.js', 'content/nl-es/landen.js', 'content/nl-es/landen-praten.js', 'content/nl-es/landen-gesprekken.js', 'content/en-nl/a1.js', 'content/en-nl/a1-2.js', 'content/en-nl/a2.js', 'content/en-nl/a2-2.js', 'content/en-nl/b1.js', 'content/en-nl/b1-2.js', 'content/en-nl/b2.js', 'content/en-nl/b2-2.js', 'content/en-nl/c1.js', 'content/en-nl/c1-2.js', 'content/en-nl/c2.js', 'content/en-nl/c2-2.js', 'content/en-nl/extra.js', 'content/en-nl/cultura.js', 'content/en-nl/gesprekken.js', 'content/en-nl/gesprekken-b2.js', 'content/en-nl/landen.js', 'content/en-nl/landen-praten.js', 'content/en-nl/landen-gesprekken.js', 'content/fr-nl/a1.js', 'content/fr-nl/a1-2.js', 'content/fr-nl/b2.js', 'content/fr-nl/b2-2.js', 'content/fr-nl/c1.js', 'content/fr-nl/c1-2.js', 'content/fr-nl/c2.js', 'content/fr-nl/c2-2.js', 'content/fr-nl/a2.js', 'content/fr-nl/a2-2.js', 'content/fr-nl/b1.js', 'content/fr-nl/b1-2.js', 'content/fr-nl/extra.js', 'content/fr-nl/gesprekken.js', 'content/fr-nl/gesprekken-b2.js', 'content/fr-nl/cultura.js', 'content/fr-nl/landen.js', 'content/fr-nl/landen-praten.js', 'content/fr-nl/landen-gesprekken.js', 'content/de-nl/a1.js', 'content/de-nl/a1-2.js', 'content/de-nl/a2.js', 'content/de-nl/a2-2.js', 'content/de-nl/b1.js', 'content/de-nl/b1-2.js', 'content/de-nl/b2.js', 'content/de-nl/b2-2.js', 'content/de-nl/c1.js', 'content/de-nl/c1-2.js', 'content/de-nl/c2.js', 'content/de-nl/c2-2.js', 'content/de-nl/extra.js', 'content/de-nl/gesprekken.js', 'content/de-nl/gesprekken-b2.js', 'content/de-nl/cultura.js', 'content/de-nl/landen.js', 'content/de-nl/landen-praten.js', 'content/de-nl/landen-gesprekken.js', 'content/tr-nl/a1.js', 'content/tr-nl/a1-2.js', 'content/tr-nl/a2.js', 'content/tr-nl/a2-2.js', 'content/tr-nl/a2-3.js', 'content/tr-nl/a2-4.js', 'content/tr-nl/a2-5.js', 'content/tr-nl/b1.js', 'content/tr-nl/b1-2.js', 'content/tr-nl/b1-3.js', 'content/tr-nl/b1-4.js', 'content/tr-nl/b1-5.js', 'content/tr-nl/b2.js', 'content/tr-nl/b2-2.js', 'content/tr-nl/b2-3.js', 'content/tr-nl/b2-4.js', 'content/tr-nl/b2-5.js', 'content/tr-nl/c1.js', 'content/tr-nl/c1-2.js', 'content/tr-nl/c1-3.js', 'content/tr-nl/c1-4.js', 'content/tr-nl/c1-5.js', 'content/tr-nl/c2.js', 'content/tr-nl/c2-2.js', 'content/tr-nl/c2-3.js', 'content/tr-nl/c2-4.js', 'content/tr-nl/c2-5.js', 'content/tr-nl/extra.js', 'content/tr-nl/gesprekken.js', 'content/tr-nl/gesprekken-b2.js', 'content/tr-nl/cultura.js', 'content/tr-nl/landen.js', 'content/tr-nl/landen-praten.js', 'content/tr-nl/landen-gesprekken.js', 'manifest.webmanifest', 'icons/vlaggen/TwemojiCountryFlags.woff2', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: 'no-cache' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== AUDIO_CACHE && k !== SPRAAK_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname === 'api.anthropic.com' || url.hostname === 'api.github.com') return;
  // ?direct=1: de app probeert een opname rechtstreeks van het netwerk als het via de cache niet lukte
  if (url.origin === location.origin && /\/audio\/[^/]+\.mp3$/.test(url.pathname) && !url.searchParams.has('direct')) {
    // opname: eerst uit de cache (ook offline), anders het hele bestand ophalen en bewaren
    // gaat er iets mis met de cache (bijv. opslag vol), haal de opname dan gewoon van het netwerk
    e.respondWith(audio(url.origin + url.pathname, e.request.headers.get('range')).catch(() => fetch(e.request)));
  } else if (url.origin === location.origin && /\/(models|vendor)\//.test(url.pathname)) {
    // spraakherkenning op het apparaat (js/whisper-worker.js): groot en verandert (bijna) nooit → eigen cache die een update overleeft
    e.respondWith(caches.open(SPRAAK_CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(m => m || fetch(e.request).then(r => { if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }))));
  } else if (url.origin === location.origin) {
    // eerst netwerk (altijd de nieuwste versie), anders cache. 'no-cache' slaat ook de
    // HTTP-cache van de browser over, zodat herladen meteen de nieuwste versie geeft.
    e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else if (/fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })));
  }
});

// Safari speelt audio uit een service worker alleen af als een 'Range'-verzoek een 206-antwoord krijgt.
async function audio(key, range) {
  const c = await caches.open(AUDIO_CACHE);
  let r = await c.match(key);
  if (!r) {
    r = await fetch(key);
    if (!r.ok || r.status !== 200) return r;
    try { await c.put(key, r.clone()); } catch (err) { /* opslag vol: dan alleen nu afspelen, niet bewaren */ }
  }
  if (!range) return r;
  const buf = await r.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range) || [], size = buf.byteLength;
  let start = m[1] ? +m[1] : 0, end = m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (!m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; }
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
