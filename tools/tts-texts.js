/* Verzamelt alle vaste Spaanse teksten die de app voorleest, met een passende stem per regio.
   Gebruik: node tools/tts-texts.js > texts.json   (de GitHub-actie "Stemmen maken" doet dit automatisch)
   Uitvoer: [{ k: sleutel, text, voice, (ns, pitch, rate, say = uitspraak als die afwijkt van text) }]; het bestand heet audio/<k>.mp3. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const out = new Map();
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/src="((?:js|content)\/[^"?]+\.js)(?:\?[^"]*)?"/g)].map(m => m[1])
  .filter(f => !/(app|lesson|ai|sync)\.js$/.test(f));
/* Elke cursus wordt apart geladen (self.SPT_COURSE), zodat alleen de lesstof van die cursus meedoet. */
let CTX = null;
function load(course) {
  const ctx = CTX = vm.createContext({ console, setTimeout, clearTimeout });
  ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx; ctx.SPT_COURSE = course;
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  return ctx.SPT;
}
const spreekExtra = require('./spreek-extra');
let S = load('es-nl');

/* Edge-neurale stemmen per land: [vrouw, man]. Standaard Mexicaans. */
const VOICES = {
  MX: ['es-MX-DaliaNeural', 'es-MX-JorgeNeural'], CO: ['es-CO-SalomeNeural', 'es-CO-GonzaloNeural'], AR: ['es-AR-ElenaNeural', 'es-AR-TomasNeural'],
  CL: ['es-CL-CatalinaNeural', 'es-CL-LorenzoNeural'], PE: ['es-PE-CamilaNeural', 'es-PE-AlexNeural'], CR: ['es-CR-MariaNeural', 'es-CR-JuanNeural'],
  GT: ['es-GT-MartaNeural', 'es-GT-AndresNeural'], EC: ['es-EC-AndreaNeural', 'es-EC-LuisNeural'], PA: ['es-PA-MargaritaNeural', 'es-PA-RobertoNeural'],
  DO: ['es-DO-RamonaNeural', 'es-DO-EmilioNeural'], CU: ['es-CU-BelkysNeural', 'es-CU-ManuelNeural'], VE: ['es-VE-PaolaNeural', 'es-VE-SebastianNeural'],
  UY: ['es-UY-ValentinaNeural', 'es-UY-MateoNeural'], BO: ['es-BO-SofiaNeural', 'es-BO-MarceloNeural'], PY: ['es-PY-TaniaNeural', 'es-PY-MarioNeural'],
  SV: ['es-SV-LorenaNeural', 'es-SV-RodrigoNeural'], HN: ['es-HN-KarlaNeural', 'es-HN-CarlosNeural'], NI: ['es-NI-YolandaNeural', 'es-NI-FedericoNeural'],
  PR: ['es-PR-KarinaNeural', 'es-PR-VictorNeural'], US: ['es-US-PalomaNeural', 'es-US-AlonsoNeural'],
  ES: ['es-ES-ElviraNeural', 'es-ES-AlvaroNeural'], GQ: ['es-GQ-TeresaNeural', 'es-GQ-JavierNeural']
};
const DEF = VOICES.MX[0];
function country(place) {
  const cps = [...String(place || '')].map(c => c.codePointAt(0)).filter(c => c >= 0x1F1E6 && c <= 0x1F1FF);
  return cps.length >= 2 ? String.fromCharCode(cps[0] - 0x1F1E6 + 65, cps[1] - 0x1F1E6 + 65) : null;
}
/* Dialogen (naamruimte 'ch'): elke spreker een eigen stem die past bij man/vrouw.
   Mannen herkennen we aan de naam (eerste woord niet op -a), met een paar uitzonderingen. */
const FEMALE = new Set(['Yarisel', 'Coralis', 'Abuela Lupe', 'Señora Elena', 'Beatriz', 'Isabel', 'Carmen', 'Raquel', 'Inés', 'Pilar', 'Mercedes', 'Luz', 'Sol', 'Belén', 'Abigail', 'Ruth', 'Esther', 'Maribel', 'Soledad', 'Rocío', 'Consuelo', 'Nicole', 'Doña Rosa']);
const MALE = new Set(['Turista', 'Guía Mauricio', 'Mark', 'Luca', 'Nicola', 'Joshua', 'Elías']);
const isMale = w => MALE.has(w) || (!FEMALE.has(w) && !/(a|ora)$/i.test(String(w).split(/\s+/)[0].replace(/[.,]/g, '')) && !/^(Sra|Señorita|Doña|Tía|Abuela|Doctora|Profa)\b/i.test(w));
// eerst de stem van het land; doen er twee mannen of twee vrouwen mee (of Mark naast een man uit het land), dan een andere stem
function castVoices(who, c) {
  const [vf, vm] = VOICES[c] || VOICES.MX;
  const pool = { f: [vf, 'es-MX-DaliaNeural', 'es-US-PalomaNeural', 'es-CO-SalomeNeural'], m: [vm, 'es-MX-JorgeNeural', 'es-US-AlonsoNeural', 'es-CO-GonzaloNeural'] };
  const taken = new Set(), cast = {};
  const pick = g => { const v = pool[g].find(x => !taken.has(x)) || pool[g][0]; taken.add(v); return v; };
  who.filter(w => w !== 'Mark').forEach(w => { cast[w] = pick(isMale(w) ? 'm' : 'f'); });
  if (who.includes('Mark')) cast.Mark = pick('m');
  return cast;
}
/* Wat meer leven in dialoogzinnen: uitroepen iets vlotter en hoger, vragen iets hoger. */
function mood(es) {
  if (/[¡!]/.test(es)) return { rate: '+8%', pitch: '+5Hz' };
  if (/[¿?]/.test(es)) return { pitch: '+3Hz' };
  return {};
}

/* 💬 Oefengesprekken (S.GESPREKKEN, js/gesprek.js): wat de ander zegt, met een stem die bij die persoon past.
   Spaans in naamruimte 'gs' (stem van het land van de unit of van «Op reis»), andere cursussen in hun eigen naamruimte.
   De goede antwoorden van de leerling (zonder {me}) ook, want die worden na het kiezen voorgelezen. */
const GS_FEMALE = /^(doña|ña|la|una|señora|sra\.?|mamá|mama|abuela|tía|de verkoopster|mevrouw|tante|madame|mme|mamie|tantie|ta cheffe|une|frau|die|eine|oma|kommissarin|miss|mrs\.?|ms\.?|ate|coach (amy|dana)|komiser nevin)\b|(hanım|teyze|nine|hoca)$|^(camila|valentina|juliana|daniela|lucía|mariana|yokasta|natalia|ximena|francisca|fernanda|andrea|laura|catalina|rocío|valeria|wara|mariela|suyapa|yesenia|ana|sofía|mayelín|marisela|jessica|megan|ashley|linda|karen|lauren|hannah|lotte|anouk|femke|sanne|emma|fleur|lisa|merel|mila|emily|sarah|kayla|olivia|jen|zoe|darlene|sandra|maureen|wanjiru|shazza|mere|camille|léa|nadia|manon|aïssatou|inès|émilie|fatou|nathalie|chloé|sophie|geneviève|jade|élodie|hélène|martine|laure|sandrine|valérie|clémence|agnès|isabelle|margaux|ginette|lena|anna|sabine|miriam|julia|clara|katrin|jana|lea|petra|zeynep|selin|burcu|pınar|gül|ece|ceren|defne|ayla|flor)\b/i;
const gsFemale = (who, es) => GS_FEMALE.test(String(who).trim()) || (es && !/^(el|un|don)\b/i.test(who) && !isMale(who));
const gsGood = o => !(typeof o[1] === 'string' && o[1].charAt(0) === '✗') && !/\{me\}/.test(o[0]);
let LV = 'X'; // niveau van de unit die nu wordt doorlopen (voor 'offline downloaden per niveau'); X = overig
function add(text, voice = DEF) {
  if (!text || !/[a-záéíóúñü]/i.test(text)) return;
  const k = S.Speech.key(text);
  if (!out.has(k)) out.set(k, { k, text: S.Speech.clean(text), voice, lv: [LV] });
  else if (!out.get(k).lv.includes(LV)) out.get(k).lv.push(LV);
}
/* Invulzinnen worden voorgelezen met een stilte op het gat: elk stuk («Did you …», «… the email?») een eigen opname. */
const gap = (sentence, fn) => (S.Speech.gapParts(sentence) || []).forEach(p => p && fn(p));
/* Woordtegels («Zet de zin in de juiste volgorde»): elk woord los ingesproken, zonder leestekens (Speech.tileWord).
   Zinnen die tegels worden: order-oefeningen, vertaalzinnen (tegels als steun), ingevulde invulzinnen (andere aanpak) en dialoogregels. */
const tiles = (sentence, fn) => String(sentence || '').split(/\s+/).forEach(w => { const t = S.Speech.tileWord(w); if (t) fn(t); });
const ES = /[¿¡áéíóúñ]|\b(el|la|los|las|un|una|de|que|y|es|en|yo|tú|usted|no)\b/i;

for (const u of S.C.all()) {
  LV = u.level;
  const c = country(u.dialogue && u.dialogue.place) || country(u.reading && u.reading.place);
  const [vf, vm_] = VOICES[c] || VOICES.MX;
  u.vocab.forEach(w => { add(w[0]); add(w[0].replace(/…/g, '').trim()); });
  (u.grammar || []).forEach(g => (g.ex || []).forEach(([e]) => add(e)));
  if (u.dialogue) {
    u.dialogue.lines.forEach(l => tiles(l[1], add));
    const who = [...new Set(u.dialogue.lines.map(l => l[0]))];
    u.dialogue.lines.forEach(([w, es]) => add(es, w === 'Mark' ? vm_ : (who.filter(x => x !== 'Mark').indexOf(w) % 2 ? vm_ : vf))); // oude opnames (andere plekken)
    const cast = castVoices(who, c);
    u.dialogue.lines.forEach(([w, es]) => {
      const k = S.Speech.clipKey(es, 'ch');
      // personage uit de vaste cast (js/cast.js): altijd dezelfde stem, met zijn eigen toonhoogte en tempo
      const ch = S.Cast && S.Cast.forSpeaker(w, u.dialogue.place), cv = ch && ch.voice;
      const m = mood(es), num = x => parseInt(x || 0, 10);
      const spec = cv ? { voice: cv.v, pitch: (num(m.pitch) + cv.pitch >= 0 ? '+' : '') + (num(m.pitch) + cv.pitch) + 'Hz', rate: (num(m.rate) + cv.rate >= 0 ? '+' : '') + (num(m.rate) + cv.rate) + '%' } : Object.assign({ voice: cast[w] }, m);
      if (!out.has(k)) out.set(k, Object.assign({ k, ns: 'ch', text: S.Speech.clean(es), lv: [LV] }, spec));
      else if (!out.get(k).lv.includes(LV)) out.get(k).lv.push(LV);
    });
  }
  if (u.reading) {
    u.reading.p.forEach(([es]) => {
      add(es, vf);
      es.split(/(?<=[.!?»])\s+/).forEach(x => add(x.replace(/[«»]/g, '').trim(), vf));
    });
    (u.reading.words || []).forEach(([es]) => add(es));
  }
  if (u.cultura) { // 🎭 cultuurmoment: stem van het land op de vlag
    const [cf] = VOICES[country(u.cultura.place)] || [vf];
    u.cultura.p.forEach(([es]) => { add(es, cf); es.split(/(?<=[.!?»])\s+/).forEach(x => add(x.replace(/[«»]/g, '').trim(), cf)); });
  }
  (u.say || []).forEach(([es]) => add(es));
  if (u.task && u.task.model) add(u.task.model);
  u.ex.forEach(e => {
    if (e.t === 'order') { add(e.s); tiles(e.s, add); }
    if (e.t === 'tr') { add(e.a[0]); tiles(e.a[0], add); }
    if (e.t === 'cloze') { const a = (e.o || e.a)[0]; add(e.s.replace('___', a)); add(a); gap(e.s, add); tiles(e.s.replace('___', a), add); }
    if (e.t === 'match') e.p.forEach(([es]) => add(es));
    if (e.t === 'dict') add(e.s); // 🎧 dictee als vaste oefening
    if (e.t === 'mc' && e.o.every(o => ES.test(o))) add(e.o[0]);
  });
  (u.verbs || []).forEach(v => (u.tenses || []).forEach(t => {
    if (!S.conj.table(v, t)) return;
    S.conj.personsFor(t).forEach(p => {
      const a = S.conj.alternatives(v, t, p)[0]; if (!a) return;
      add(a); add(S.conj.personLabel(t, p) + ' ' + a);
    });
  }));
}
// niveautest: de ingevulde zin wordt na het antwoord voorgelezen
(S.placement || []).forEach(q => {
  LV = q.lv;
  if (q.q.includes('___')) { add(q.q.replace('___', q.o[0])); gap(q.q, add); }
});
// woordspellen lezen de eerste vorm van een woord voor (zonder '…' en zonder alternatief na '/')
for (const u of S.C.all()) {
  LV = u.level;
  S.C.words(u).forEach(w => add(String(w.es).split(/\s*\/\s*/)[0].replace(/…|\.\.\./g, '').trim()));
}
// Vervoegingstabellen (Práctica): elke vorm van elk werkwoord heeft een 🔊-knop
for (const v of Object.keys(S.conj.VERBS)) for (const t of Object.keys(S.conj.TENSES)) {
  const tb = S.conj.table(v, t); if (!tb) continue;
  LV = S.conj.TENSES[t].level || 'X';
  S.conj.personsFor(t).forEach(p => add(tb[p]));
}
LV = 'X';
(S.phrases || []).forEach(p => add(p[0]));
/* Zinnen die pas tijdens het oefenen ontstaan (goede alternatieven, Kijken en zeggen, dictee van vervoegingen): tools/spreek-extra.js */
spreekExtra(S, { Math: vm.runInContext('Math', CTX) }).forEach(t => add(t));
/* Op reis (content/landen.js): alles van een land met de stem van dat land, in naamruimte 'pl-<land>'.
   Woorden met een uitspraakhint (4e veld) houden hun sleutel, maar de stem leest de hint. De klankzinnen
   komen ook zonder naamruimte (Mexicaanse stem) voor de knop «Neutraal». */
/* Op reis, verdieping per land (content/landen-praten.js): de dialoog van een land in de naamruimte van dat land.
   Een getekend personage (js/cast.js) houdt zijn eigen stem; anders de stem van het land die bij man/vrouw past (dialog.who).
   Twee sprekers krijgen nooit dezelfde stem: de tweede valt terug op de basisstem van de cursus of op een reservestem. */
function placeDialog(p, ns, land, base, spare, lv) {
  const d = p.dialog; if (!d) return;
  const me = d.me || 'Mark'; // de bezoeker: Mark in de Spaanse cursus, anders dialog.me
  const who = [...new Set(d.lines.map(l => l[0]))], taken = new Set(), spec = {};
  const num = x => parseInt(x || 0, 10), sign = n => (n >= 0 ? '+' : '') + n;
  // eerst de personages en de mensen van het land, dan de bezoeker (Mark)
  who.slice().sort((a, b) => (a === me) - (b === me)).forEach(w => {
    const ch = S.Cast && w !== me && S.Cast.forSpeaker(w, d.place), cv = ch && ch.voice, i = d.who[w] === 'm' ? 1 : 0;
    if (cv && !taken.has(cv.v)) { taken.add(cv.v); spec[w] = { voice: cv.v, p: cv.pitch, r: cv.rate }; return; }
    const v = (w === me ? [base[i], spare[i], land[i]] : [land[i], base[i], spare[i]]).find(x => !taken.has(x)) || land[i];
    taken.add(v); spec[w] = { voice: v, p: 0, r: 0 };
  });
  d.lines.forEach(([w, t]) => {
    const k = S.Speech.clipKey(t, ns), m = mood(t), sp = spec[w];
    if (!out.has(k)) out.set(k, { k, ns, text: S.Speech.clean(t), voice: sp.voice, pitch: sign(num(m.pitch) + sp.p) + 'Hz', rate: sign(num(m.rate) + sp.r) + '%', lv: [lv] });
  });
  // de vragen over de dialoog en hun goede antwoord, met de vrouwenstem van het land
  (d.q || []).forEach(q => [q.q, q.o && q.o[0]].forEach(t => { if (!t || !/\p{L}/u.test(t)) return; const k = S.Speech.clipKey(t, ns); if (!out.has(k)) out.set(k, { k, ns, text: S.Speech.clean(t), voice: land[0], lv: [lv] }); }));
  return spec;
}
for (const p of S.places || []) {
  const [vf, vm_] = VOICES[p.voice] || VOICES.MX, ns = S.Mundo.ns(p);
  const put = (text, voice, said) => {
    if (!text) return;
    const k = S.Speech.clipKey(text, ns);
    if (!out.has(k)) out.set(k, Object.assign({ k, ns, text: S.Speech.clean(text), voice, lv: [ns + ':X'] }, said ? { say: S.Speech.clean(said) } : {}));
  };
  put(p.hello[0], vm_, p.hello[2]);
  (p.sounds || []).forEach(([, , es, , neu], i) => { put(es, i % 2 ? vm_ : vf); add(neu || es); });
  p.words.forEach(([es, , , said]) => put(es, vf, said));
  placeDialog(p, ns, [vf, vm_], VOICES.MX, VOICES.US, ns + ':X');
}
add('¡Hola! ¿Cómo estás? Bienvenido a tu clase de español.');

/* Profe Lupe: al haar vaste zinnen (begroeting, feedback, eindschermen, grammaticasamenvatting), in twee varianten
   (instelling 'Stem van Lupe': meisje of vrouw). Mexicaanse vrouwenstem; het meisje iets hoger en vlotter.
   Eigen sleutel (naamruimte lupe-…), zodat dezelfde zin in de lesstof zijn gewone stem houdt. */
const LUPE_EN = { girl: { voice: 'en-US-JennyNeural', pitch: '+30Hz', rate: '+6%' }, woman: { voice: 'en-US-JennyNeural', pitch: '+0Hz', rate: '+0%' } };
const LUPE = { girl: { voice: 'es-MX-DaliaNeural', pitch: '+30Hz', rate: '+6%' }, woman: { voice: 'es-MX-DaliaNeural', pitch: '+0Hz', rate: '+0%' } };
const LUPE_DE = { girl: { voice: 'de-DE-KatjaNeural', pitch: '+30Hz', rate: '+6%' }, woman: { voice: 'de-DE-KatjaNeural', pitch: '+0Hz', rate: '+0%' } };
/* Lupes stem per doeltaal waarin ze praat (S.Tutor.lineLang). Nieuwe taal: hier een rij. */
const LUPE_FR = { girl: { voice: 'fr-FR-EloiseNeural', pitch: '+0Hz', rate: '+0%' }, woman: { voice: 'fr-FR-VivienneMultilingualNeural', pitch: '+0Hz', rate: '+0%' } };
const LUPE_TR = { girl: { voice: 'tr-TR-EmelNeural', pitch: '+30Hz', rate: '+6%' }, woman: { voice: 'tr-TR-EmelNeural', pitch: '+0Hz', rate: '+0%' } };
const LUPE_BY = { es: LUPE, en: LUPE_EN, de: LUPE_DE, fr: LUPE_FR, tr: LUPE_TR };
// 💬 oefengesprekken (Spaans)
for (const [id, g] of Object.entries(S.GESPREKKEN || {})) {
  const u = S.C.all().find(x => x.id === id);
  LV = u ? u.level : 'X';
  const m = /^pais-es-(\w\w)$/.exec(id);
  const c = m ? m[1].toUpperCase() : u && (country(u.dialogue && u.dialogue.place) || country(u.reading && u.reading.place));
  const [vf, vm_] = VOICES[c] || VOICES.MX, voice = gsFemale(g.who, true) ? vf : vm_;
  const npc = es => { const k = S.Speech.clipKey(es, 'gs'); if (!out.has(k)) out.set(k, Object.assign({ k, ns: 'gs', text: S.Speech.clean(es), voice, lv: [LV] }, mood(es))); };
  g.turns.forEach(([es, , opts]) => { npc(es); opts.filter(gsGood).forEach(o => add(o[0])); });
  npc(g.end[0]);
}
for (const es of S.Tutor.lines.every(S.C.all())) for (const [v, o] of Object.entries(LUPE)) {
  const ns = 'lupe-' + v, k = S.Speech.clipKey(es, ns);
  if (!out.has(k)) out.set(k, { k, ns, text: S.Speech.clean(es), voice: o.voice, pitch: o.pitch, rate: o.rate, lv: ['X'] });
}


/* Andere cursussen (uitleg in het Spaans): Amerikaans-Engelse en Nederlandse stemmen, eigen naamruimte (= cursus-id),
   en per niveau 'cursus:niveau' voor offline downloaden. */
const OTHER = { 'en-es': ['en-US-JennyNeural', 'en-US-GuyNeural'], 'en-nl': ['en-US-AriaNeural', 'en-US-GuyNeural'], 'nl-es': ['nl-NL-FennaNeural', 'nl-NL-MaartenNeural'],
  'fr-nl': ['fr-FR-DeniseNeural', 'fr-FR-HenriNeural'],
  'de-nl': ['de-DE-KatjaNeural', 'de-DE-ConradNeural'],
  'tr-nl': ['tr-TR-EmelNeural', 'tr-TR-AhmetNeural'] };
for (const [course, [vf, vm_]] of Object.entries(OTHER)) {
  S = load(course);
  const ns = S.course.ns;
  let lv = 'X';
  const put = (text, voice = vf) => {
    if (!text || !/\p{L}/u.test(text)) return;
    const k = S.Speech.clipKey(text, ns), L = course + ':' + lv;
    if (!out.has(k)) out.set(k, { k, ns, text: S.Speech.clean(text), voice, lv: [L] });
    else if (!out.get(k).lv.includes(L)) out.get(k).lv.push(L);
  };
  for (const u of S.C.all()) {
    lv = u.level;
    u.vocab.forEach(w => { put(w[0]); put(w[0].replace(/…/g, '').trim()); });
    (u.grammar || []).forEach(g => { (g.ex || []).forEach(([e]) => put(e)); put(g.sum); });
    const who = [...new Set(u.dialogue.lines.map(l => l[0]))];
    u.dialogue.lines.forEach(([w, t]) => put(t, who.indexOf(w) % 2 ? vm_ : vf));
    u.reading.p.forEach(([t]) => { put(t); t.split(/(?<=[.!?»”])\s+/).forEach(x => put(x.replace(/[«»“”]/g, '').trim())); });
    if (u.cultura) u.cultura.p.forEach(([t]) => { put(t); t.split(/(?<=[.!?»”])\s+/).forEach(x => put(x.replace(/[«»“”]/g, '').trim())); });
    (u.say || []).forEach(([t]) => put(t));
    if (u.task && u.task.model) put(u.task.model);
    u.dialogue.lines.forEach(l => tiles(l[1], put));
    const g = S.GESPREKKEN && S.GESPREKKEN[u.id];
    if (g) { const v = gsFemale(g.who, S.course.target === 'es') ? vf : vm_; g.turns.forEach(([t, , opts]) => { put(t, v); opts.filter(gsGood).forEach(o => put(o[0])); }); put(g.end[0], v); }
    u.ex.forEach(e => {
      if (e.t === 'order') { put(e.s); tiles(e.s, put); }
      if (e.t === 'tr') { put(e.a[0]); tiles(e.a[0], put); }
      if (e.t === 'cloze') { const a = (e.o || e.a)[0]; put(e.s.replace('___', a)); put(a); gap(e.s, put); tiles(e.s.replace('___', a), put); }
      if (e.t === 'match') e.p.forEach(([t]) => put(t));
      if (e.t === 'dict') put(e.s);
    });
    S.C.words(u).forEach(w => put(String(w.es).split(/\s*\/\s*/)[0].replace(/…|\.\.\./g, '').trim()));
  }
  (S.placement || []).forEach(q => { lv = q.lv; if (q.q.includes('___')) { put(q.q.replace('___', q.o[0])); gap(q.q, put); } });
  lv = 'X';
  spreekExtra(S, { pics: false }).forEach(t => put(t)); // goede alternatieven en wat er verder tijdens het oefenen ontstaat
  (S.phrases || []).forEach(p => put(p[0]));
  put(S.course.hello);
  // Lupes vaste zinnen in deze cursus: in en-nl praat ze Engels (Amerikaanse stem, met unit-titels en grammaticasamenvattingen),
  // anders haar Spaanse zinnen (bijv. «tu profe de inglés») met haar Mexicaanse stem
  // de docent van een cursus met Spaanse uitleg kan een eigen stem voor haar Spaanse zinnen hebben (js/docenten.js: voice)
  const dv = S.Docent && S.Docent.voice;
  const lupeV = LUPE_BY[S.Tutor.lineLang] || (dv ? { girl: { voice: dv, pitch: '+30Hz', rate: '+6%' }, woman: { voice: dv, pitch: '+0Hz', rate: '+0%' } } : LUPE);
  for (const es of S.Tutor.lines.every(S.Tutor.lineLang !== 'es' ? S.C.all() : [])) for (const [v, o] of Object.entries(lupeV)) {
    const lns = 'lupe-' + v, k = S.Speech.clipKey(es, lns);
    if (!out.has(k)) out.set(k, { k, ns: lns, text: S.Speech.clean(es), voice: o.voice, pitch: o.pitch, rate: o.rate, lv: ['X'] });
  }
}
/* Op reis in andere talen (content/<cursus>/landen.js): stemmen per land, [vrouw, man]. Geen eigen stem (Jamaica,
   Suriname, Curaçao)? Dan een verwante stem; de app zegt dat erbij (voiceNote). Nieuwe taal: hier een rij toevoegen. */
const PLACE_VOICES = {
  en: {
    US: ['en-US-AriaNeural', 'en-US-GuyNeural'], CA: ['en-CA-ClaraNeural', 'en-CA-LiamNeural'], GB: ['en-GB-SoniaNeural', 'en-GB-RyanNeural'],
    IE: ['en-IE-EmilyNeural', 'en-IE-ConnorNeural'], AU: ['en-AU-NatashaNeural', 'en-AU-WilliamNeural'], NZ: ['en-NZ-MollyNeural', 'en-NZ-MitchellNeural'],
    ZA: ['en-ZA-LeahNeural', 'en-ZA-LukeNeural'], IN: ['en-IN-NeerjaNeural', 'en-IN-PrabhatNeural'], NG: ['en-NG-EzinneNeural', 'en-NG-AbeoNeural'],
    KE: ['en-KE-AsiliaNeural', 'en-KE-ChilembaNeural'], SG: ['en-SG-LunaNeural', 'en-SG-WayneNeural'], PH: ['en-PH-RosaNeural', 'en-PH-JamesNeural'],
    JM: ['en-GB-LibbyNeural', 'en-GB-ThomasNeural']
  },
  nl: {
    NL: ['nl-NL-FennaNeural', 'nl-NL-MaartenNeural'], BE: ['nl-BE-DenaNeural', 'nl-BE-ArnaudNeural'], SR: ['nl-NL-ColetteNeural', 'nl-NL-MaartenNeural'],
    CW: ['nl-NL-ColetteNeural', 'nl-NL-MaartenNeural'], AF: ['af-ZA-AdriNeural', 'af-ZA-WillemNeural']
  },
  // Frans: eigen stemmen voor Frankrijk, België, Zwitserland en Canada; de Afrikaanse landen en Haïti lenen de Franse stem (voiceNote in de app)
  de: {
    DE: ['de-DE-KatjaNeural', 'de-DE-ConradNeural'], AT: ['de-AT-IngridNeural', 'de-AT-JonasNeural'], CH: ['de-CH-LeniNeural', 'de-CH-JanNeural']
  },
  fr: {
    FR: ['fr-FR-DeniseNeural', 'fr-FR-HenriNeural'], BE: ['fr-BE-CharlineNeural', 'fr-BE-GerardNeural'], CH: ['fr-CH-ArianeNeural', 'fr-CH-FabriceNeural'],
    CA: ['fr-CA-SylvieNeural', 'fr-CA-JeanNeural'], AFR: ['fr-FR-VivienneMultilingualNeural', 'fr-FR-RemyMultilingualNeural']
  },
  // Turks: alleen Turkije en Azerbeidzjan (zustertaal) hebben een eigen stem; de andere landen gebruiken de Turkse stem (voiceNote in de app)
  tr: {
    TR: ['tr-TR-EmelNeural', 'tr-TR-AhmetNeural'], CY: ['tr-TR-EmelNeural', 'tr-TR-AhmetNeural'], BG: ['tr-TR-EmelNeural', 'tr-TR-AhmetNeural'],
    DE: ['tr-TR-EmelNeural', 'tr-TR-AhmetNeural'], NL: ['tr-TR-EmelNeural', 'tr-TR-AhmetNeural'], AZ: ['az-AZ-BanuNeural', 'az-AZ-BabekNeural']
  }
};
for (const course of Object.keys(OTHER)) {
  S = load(course);
  if (!(S.places || []).length) continue;
  const meta = S.Mundo.meta(), V = PLACE_VOICES[meta.target] || {}, base = V[meta.base] || OTHER[course];
  for (const p of S.places) {
    const [vf, vm_] = V[p.voice] || base, ns = S.Mundo.ns(p);
    const put = (text, voice, said, n = ns) => {
      if (!text) return;
      const k = S.Speech.clipKey(text, n);
      if (!out.has(k)) out.set(k, Object.assign({ k, ns: n, text: S.Speech.clean(text), voice, lv: [(n === ns ? ns : course) + ':X'] }, said ? { say: S.Speech.clean(said) } : {}));
    };
    put(p.hello[0], vm_, p.hello[2]);
    // klankzin met de stem van het land; de neutrale versie (knop «Neutraal») in de naamruimte van de cursus, met de basisstem
    (p.sounds || []).forEach(([, , t, , neu], i) => { put(t, i % 2 ? vm_ : vf); put(neu || t, base[0], null, S.course.ns); });
    p.words.forEach(([t, , , said]) => put(t, vf, said));
    placeDialog(p, ns, [vf, vm_], base, OTHER[course], ns + ':X');
    // 💬 vast oefengesprek van dit land (stem van het land; jouw antwoorden in de naamruimte van de cursus)
    const g = (S.GESPREKKEN || {})['pais-' + meta.target + '-' + p.id];
    if (g) { const v = gsFemale(g.who, meta.target === 'es') ? vf : vm_; g.turns.forEach(([t, , opts]) => { put(t, v); opts.filter(gsGood).forEach(o => put(o[0], base[0], null, S.course.ns)); }); put(g.end[0], v); }
  }
}
/* 🎬 Videoverhalen (content/videoverhalen.js): elke regel met de vaste stem van het personage (js/cast.js), de verteller met v.nv.
   Naamruimte 'vv' (Verhaal.NS), voor elke doeltaal dezelfde; de app speelt ze af in js/verhaal.js. */
Object.entries(S.VERHALEN || {}).forEach(([tl, items]) => items.forEach(v => v.lines.forEach(([who, t]) => {
  const k = S.Speech.clipKey(t, 'vv'); if (out.has(k)) return;
  const cv = S.Verhaal.voiceOf(v, who), sign = n => (n >= 0 ? '+' : '') + (n || 0);
  out.set(k, { k, ns: 'vv', text: S.Speech.clean(t), voice: cv.v, pitch: sign(cv && cv.pitch) + 'Hz', rate: sign(cv && cv.rate) + '%', lv: ['vv:' + tl + ':' + v.lv[0]] });
})));
/* Klanknabootsingen zonder klinker (Mmm, Hmm, Brr …) spelt de stem als letters: die laten we weg (Speech.spoken).
   De sleutel (Speech.key) gaat al over de uitgesproken vorm; blijft er niets over, dan geen opname. */
const list = [...out.values()].filter(x => {
  const said = S.Speech.lone(S.Speech.spoken(x.say || x.text)); // losse «y» → «i» (anders «i griega»)
  if (said !== (x.say || x.text)) x.say = said;
  return /\p{L}/u.test(said);
});
if (process.argv.includes('--stats')) {
  const chars = list.reduce((s, x) => s + x.text.length, 0);
  console.error(list.length + ' teksten, ' + chars + ' tekens, ' + new Set(list.map(x => x.voice)).size + ' stemmen');
}
process.stdout.write(JSON.stringify(list));
