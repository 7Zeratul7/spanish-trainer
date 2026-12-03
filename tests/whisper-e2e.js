/* Spraakherkenning op het apparaat (js/whisper.js) van begin tot eind: Chromium krijgt een echte Spaanse opname als
   «microfoon» (nep-microfoon met een wav-bestand), de app neemt op, knipt de stilte weg en Whisper zet het om.
   Gebruik: node tests/whisper-e2e.js            (echt model, internet nodig: huggingface.co + cdn.jsdelivr.net)
            MOCK=1 node tests/whisper-e2e.js     (zonder internet: nep-worker, test alleen opnemen/stilte/knippen)
   Optioneel: MODELS=onnx-community/whisper-tiny,onnx-community/whisper-base */
'use strict';
const { chromium } = require('playwright');
const { execFileSync, spawn } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm');
const root = path.join(__dirname, '..');
const MOCK = !!process.env.MOCK;
const PORT = 8000 + Math.floor(Math.random() * 900);

// Sleutel van de opname van een zin (zelfde als in de app)
const c = vm.createContext({ console, setTimeout, clearTimeout }); c.window = c; c.globalThis = c;
vm.runInContext(fs.readFileSync(path.join(root, 'js/core.js'), 'utf8'), c);
const SENTS = [...(process.env.REPEAT ? Array(+process.env.REPEAT).fill(0) : [0])].flatMap(() => ['¿Cómo te llamas?', '¿Dónde está el baño?', 'Tengo dos hermanos.', 'Me gusta el café.', 'Soy de Holanda.', '¿Qué hora es?'])
  .map(t => ({ t, f: path.join(root, 'audio', c.SPT.Speech.clipKey(t) + '.mp3') })).filter(x => fs.existsSync(x.f) && (!process.env.ONLY || x.t.includes(process.env.ONLY)));
// tegenproef: een héél andere zin zeggen mag niet goed gerekend worden (ook niet na de tweede luisterbeurt)
if (SENTS.length > 2 && !process.env.ONLY) SENTS.push({ t: SENTS[0].t, f: SENTS[2].f, neg: true });
if (!SENTS.length) { console.log('geen opnames gevonden'); process.exit(1); }

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wh-'));
function wav(mp3, name, before = 1.0, after = 3.0) {
  const out = path.join(tmp, name + '.wav');
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'lavfi', '-t', String(before), '-i', 'anullsrc=r=48000:cl=mono', '-i', mp3,
    '-f', 'lavfi', '-t', String(after), '-i', 'anullsrc=r=48000:cl=mono',
    '-filter_complex', '[1:a]aresample=48000,aformat=channel_layouts=mono[s];[0:a][s][2:a]concat=n=3:v=0:a=1', '-ac', '1', '-ar', '48000', out]);
  return out;
}

const MOCK_WORKER = `self.onmessage = ({ data }) => {
  if (data.type === 'load') { let p = 0; const t = setInterval(() => { p += 0.25; self.postMessage({ type: 'progress', p: Math.min(p, 1), mb: 80 }); if (p >= 1) { clearInterval(t); self.postMessage({ type: 'ready', ms: 5 }); } }, 150); }
  if (data.type === 'run') setTimeout(() => self.postMessage({ type: 'result', id: data.id, text: 'nep: ' + (data.audio.length / 16000).toFixed(2) + ' s', ms: 7 }), 300);
};`;

(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: root, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const models = (process.env.MODELS || 'onnx-community/whisper-base').split(',');
  let fails = 0;
  try {
    for (const model of (MOCK ? ['mock'] : models)) {
      for (const [i, s] of SENTS.entries()) {
        const w = wav(s.f, 's' + i);
        const browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + w + '%noloop', '--autoplay-policy=no-user-gesture-required'] });
        const page = await browser.newPage();
        page.on('console', m => { if (m.type() === 'error') console.log('  [console]', m.text().slice(0, 200)); });
        if (MOCK) await page.route('**/js/whisper-worker.js*', r => r.fulfill({ contentType: 'text/javascript', body: MOCK_WORKER }));
        await page.goto(`http://localhost:${PORT}/index.html`);
        await page.waitForFunction(() => window.SPT && SPT.Whisper && SPT.Store && SPT.Store.state);
        const res = await page.evaluate(async ([model, expect]) => {
          const W = SPT.Whisper; if (model !== 'mock') W.MODEL = model;
          SPT.Store.state.settings.micEngine = 'whisper';
          const t0 = performance.now(); await W.warm(); const load = Math.round(performance.now() - t0);
          const states = []; const t1 = performance.now();
          try {
            const alts = await SPT.Speech.listen({ onState: s => states.push(s), expect });
            return { ok: true, alts, load, total: Math.round(performance.now() - t1), states: states.join('>'), log: SPT.Speech.micLogText() };
          } catch (e) { return { ok: false, err: e.code + ' ' + e.message, load, states: states.join('>'), log: SPT.Speech.micLogText() }; }
        }, [model, s.t]);
        const sim = res.ok ? await page.evaluate(([a, b]) => SPT.check.similarity(a, b), [res.alts[0], s.t]) : 0;
        const good = s.neg ? !res.ok || sim < 0.75 : res.ok && (MOCK || sim >= 0.75);
        if (!good) fails++;
        console.log(`${good ? '✓' : '✗'} ${s.neg ? '(tegenproef) ' : ''}[${model.split('/').pop()}] «${s.t}» → ${res.ok ? '«' + res.alts[0] + '» (' + Math.round(sim * 100) + '%)' : res.err}  · laden ${res.load} ms · opname+omzetten ${res.total || '-'} ms · ${res.states}`);
        if (!good || process.env.LOG) console.log(res.log.replace(/^/gm, '    '));
        await browser.close();
      }
    }
  } finally { srv.kill(); }
  console.log(fails ? fails + ' mislukt' : 'alles goed');
  process.exit(fails ? 1 : 0);
})();
