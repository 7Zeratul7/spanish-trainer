/* 🗣️ Natuurlijke stem, live ingesproken (optioneel, eigen Azure-sleutel).
   Alles wat níet vooraf is ingesproken (antwoorden van de AI-docent, je eigen woorden, de verbeterde zin in een
   oefengesprek) klinkt anders via de apparaatstem, en die is vaak robotachtig. Met een gratis Azure Speech-sleutel
   (laag F0: 500.000 tekens per maand) spreekt de app zulke tekst live in met dezelfde neurale stemmen als de opnames:
   Lupe = es-MX-DaliaNeural met haar meisjes- of vrouwenstem, net als haar vaste zinnen.

   - Sleutel en regio staan alleen op dit apparaat (localStorage spt.azkey / spt.azregion), nooit in back-ups of sync.
   - Eerst de REST-dienst (fetch). Weigert de browser die (CORS), dan de Speech SDK van Microsoft (websocket),
     lokaal in vendor/azure-speech/ (MIT), pas geladen als hij nodig is.
   - Lukt het niet (geen internet, sleutel fout, gratis tegoed op), dan valt Speech.say terug op de apparaatstem.
   - Telt per maand hoeveel tekens er live zijn ingesproken (Instellingen). */
(function (S) {
  'use strict';
  const KEY = 'spt.azkey', REGION = 'spt.azregion', USE = 'spt.az.use', MODE = 'spt.az.mode', OFF = 'spt.az.off';
  const REGIONS = [['westeurope', 'West Europe (Nederland)'], ['northeurope', 'North Europe (Ierland)'], ['germanywestcentral', 'Germany West Central'],
    ['francecentral', 'France Central'], ['swedencentral', 'Sweden Central'], ['uksouth', 'UK South'], ['eastus', 'East US'], ['westus2', 'West US 2']];
  const FREE = 500000;
  /* Stem per taal: [gewone stem, Lupe meisje, Lupe vrouw]. Gelijk aan tools/tts-texts.js (LUPE_BY, OTHER). */
  const VOICES = {
    es: { voice: 'es-MX-DaliaNeural', lang: 'es-MX', girl: { pitch: '+30Hz', rate: '+6%' }, woman: {} },
    en: { voice: 'en-US-JennyNeural', lang: 'en-US', girl: { pitch: '+30Hz', rate: '+6%' }, woman: {} },
    nl: { voice: 'nl-NL-FennaNeural', lang: 'nl-NL', girl: { pitch: '+30Hz', rate: '+6%' }, woman: {} },
    de: { voice: 'de-DE-KatjaNeural', lang: 'de-DE', girl: { pitch: '+30Hz', rate: '+6%' }, woman: {} },
    fr: { voice: 'fr-FR-DeniseNeural', lang: 'fr-FR', girl: { voice: 'fr-FR-EloiseNeural' }, woman: { voice: 'fr-FR-VivienneMultilingualNeural' } },
    tr: { voice: 'tr-TR-EmelNeural', lang: 'tr-TR', girl: { pitch: '+30Hz', rate: '+6%' }, woman: {} }
  };
  const ls = {
    get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } },
    set: (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) { /* */ } }
  };
  const key = () => ls.get(KEY).trim();
  const region = () => ls.get(REGION) || 'westeurope';
  let broken = null; // reden waarom het deze sessie niet meer lukt (sleutel fout, tegoed op)

  function set(k, r) { ls.set(KEY, String(k || '').trim()); ls.set(REGION, r || 'westeurope'); ls.set(MODE, ''); broken = null; cache.clear(); }
  const off = () => ls.get(OFF) === '1';
  function setOff(v) { ls.set(OFF, v ? '1' : ''); }
  const enabled = () => !!key() && !off() && !broken && typeof fetch === 'function';

  function month() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
  function usage() { try { const u = JSON.parse(ls.get(USE) || 'null'); return u && u.m === month() ? u.n : 0; } catch (e) { return 0; } }
  function count(n) { ls.set(USE, JSON.stringify({ m: month(), n: usage() + n })); }

  /* Welke stem: Lupe (naamruimte lupe-girl/lupe-woman) met haar eigen toon, anders de gewone stem van de taal. */
  function voiceFor(opt = {}) {
    const lang = String(opt.lang || (S.course && S.course.target) || 'es').slice(0, 2);
    const V = VOICES[lang] || VOICES.es;
    const ns = String(opt.liveNs || '');
    const lupe = /^lupe-(girl|woman)$/.exec(ns);
    let v = { voice: V.voice, lang: V.lang, pitch: '+0Hz', rate: '+0%' };
    if (lupe) {
      Object.assign(v, V[lupe[1]]);
      // een docent met een eigen stem voor haar Spaanse zinnen (js/docenten.js) houdt die stem
      if (lang === 'es' && S.Docent && S.Docent.voice) v.voice = S.Docent.voice;
    }
    // 🐢 langzamer: zelfde verhouding als bij de opnames (Speech.SLOW)
    const slow = S.Speech ? S.Speech.slowFactor(opt.slow, true) : 1;
    if (slow !== 1) v.rate = Math.round(((1 + parseInt(v.rate || 0, 10) / 100) * slow - 1) * 100) + '%';
    return v;
  }
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  function ssml(text, v) {
    return `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${v.lang}'><voice name='${v.voice}'><prosody pitch='${v.pitch || '+0Hz'}' rate='${v.rate || '+0%'}'>${esc(text)}</prosody></voice></speak>`;
  }

  /* Kleine cache in het geheugen: dezelfde zin nog eens (🔊) kost geen tekens. */
  const cache = new Map();
  function remember(k, url) {
    cache.set(k, url);
    if (cache.size > 80) { const [old, u] = cache.entries().next().value; cache.delete(old); try { URL.revokeObjectURL(u); } catch (e) { /* */ } }
  }

  function fail(status) {
    const e = new Error(status === 401 || status === 403 ? 'De Azure-sleutel of regio klopt niet.' : status === 429 ? 'Het gratis tegoed van Azure is op (of te veel tegelijk).' : 'Azure gaf fout ' + status + '.');
    e.status = status; return e;
  }
  async function viaRest(text, v) {
    const res = await fetch('https://' + region() + '.tts.speech.microsoft.com/cognitiveservices/v1', {
      method: 'POST',
      headers: { 'Ocp-Apim-Subscription-Key': key(), 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3' },
      body: ssml(text, v)
    });
    if (!res.ok) throw fail(res.status);
    return res.blob();
  }
  let sdkP = null;
  function loadSdk() {
    if (window.SpeechSDK) return Promise.resolve(window.SpeechSDK);
    return sdkP || (sdkP = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = 'vendor/azure-speech/speech-sdk.min.js';
      s.onload = () => window.SpeechSDK ? res(window.SpeechSDK) : rej(new Error('Speech SDK niet geladen'));
      s.onerror = () => { sdkP = null; rej(new Error('Speech SDK niet geladen')); };
      document.head.appendChild(s);
    }));
  }
  async function viaSdk(text, v) {
    const SDK = await loadSdk();
    const cfg = SDK.SpeechConfig.fromSubscription(key(), region());
    cfg.speechSynthesisOutputFormat = SDK.SpeechSynthesisOutputFormat.Audio24Khz48KBitRateMonoMp3;
    const syn = new SDK.SpeechSynthesizer(cfg, null); // null = niet zelf afspelen, alleen de mp3 teruggeven
    return new Promise((res, rej) => syn.speakSsmlAsync(ssml(text, v), r => {
      syn.close();
      if (r.reason === SDK.ResultReason.SynthesizingAudioCompleted) return res(new Blob([r.audioData], { type: 'audio/mpeg' }));
      const d = String(r.errorDetails || '');
      rej(/401|403|auth/i.test(d) ? fail(401) : /429|quota|throttl/i.test(d) ? fail(429) : new Error(d || 'Azure gaf geen geluid.'));
    }, e => { try { syn.close(); } catch (x) { /* */ } rej(new Error(String(e))); }));
  }
  /* mp3 van één stuk tekst (met cache). */
  async function fetchAudio(text, v) {
    const k = v.voice + '|' + v.pitch + '|' + v.rate + '|' + text;
    if (cache.has(k)) return cache.get(k);
    let blob;
    if (ls.get(MODE) !== 'sdk') {
      try { blob = await viaRest(text, v); ls.set(MODE, 'rest'); } catch (e) {
        if (e.status || ls.get(MODE) === 'rest') throw e; // echte fout van Azure, of REST werkte eerder wel (dan is het het netwerk)
        ls.set(MODE, 'sdk'); // de browser liet de REST-dienst niet toe (CORS): voortaan via de SDK
      }
    }
    if (!blob) blob = await viaSdk(text, v);
    count(text.length);
    const url = URL.createObjectURL(blob);
    remember(k, url);
    return url;
  }

  /* Spreek tekst live in. Lange tekst in zinnen: de eerste speelt al terwijl de volgende wordt opgehaald.
     isCurrent(): false als er intussen iets anders is gestart (dan stoppen we). Geeft een fout terug als het niet lukte
     vóórdat er iets klonk; dan valt Speech.say terug op de apparaatstem. */
  async function speak(text, opt = {}, isCurrent = () => true) {
    const Sp = S.Speech;
    const clean = String(text).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/[*_#`>→]+/g, ' ');
    const parts = Sp.chunks(clean);
    if (!parts.length) return;
    const v = voiceFor(opt);
    let next = fetchAudio(parts[0], v);
    for (let i = 0; i < parts.length; i++) {
      let url;
      try { url = await next; } catch (e) {
        if (e.status === 401 || e.status === 403 || e.status === 429) { broken = e.message; warn(e.message); }
        if (i === 0) throw e; return;
      }
      if (i + 1 < parts.length) { next = fetchAudio(parts[i + 1], v); next.catch(() => { /* fout komt bij de volgende ronde */ }); }
      if (!isCurrent()) return;
      Sp.last = { src: 'live', voice: v.voice };
      await Sp.playClip(parts[i], Object.assign({}, opt, { _src: url }));
    }
  }
  let warned = false;
  function warn(msg) {
    if (warned) return; warned = true;
    try { S.toast && S.toast('⚠️ ' + msg + ' Je hoort nu de apparaatstem. Zie Instellingen → Natuurlijke stem.', 6000); } catch (e) { /* */ }
  }
  /* Test in Instellingen: één zin van Lupe live laten inspreken. */
  async function test() {
    if (!key()) throw new Error('Vul eerst een sleutel in.');
    broken = null; warned = false;
    const T = S.Tutor, line = T ? T.loc(T.lines.voiceTest) : '¡Hola!';
    const text = (typeof line === 'string' ? line : line.es) + ' ' + ({ es: 'Ahora hablo con voz natural.', en: 'Now I speak with a natural voice.', de: 'Jetzt spreche ich mit einer natürlichen Stimme.', fr: 'Maintenant, je parle avec une voix naturelle.', tr: 'Artık doğal bir sesle konuşuyorum.' }[T ? T.lineLang : 'es'] || 'Ahora hablo con voz natural.');
    const v = S.Store.state.settings.lupeVoice === 'woman' ? 'woman' : 'girl';
    const lang = T ? T.lineLang : 'es';
    S.Speech.stop();
    const url = await fetchAudio(text, voiceFor({ liveNs: 'lupe-' + v, lang }));
    await S.Speech.playClip(text, { _src: url });
    return ls.get(MODE) === 'sdk' ? 'via de Speech SDK' : 'rechtstreeks';
  }

  S.Neural = { REGIONS, FREE, key, region, set, off, setOff, enabled, usage, voiceFor, ssml, speak, test, broken: () => broken };
})(window.SPT);
