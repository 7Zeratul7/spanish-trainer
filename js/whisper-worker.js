/* Spraakherkenning op het apparaat zelf (Whisper, via Transformers.js). Draait als module-worker, zodat de app
   niet hapert terwijl hij luistert. Het model wordt één keer gedownload en daarna door de browser bewaard.
   Berichten in:  { type: 'load', model }  |  { type: 'run', id, audio: Float32Array (16 kHz, mono), lang }
   Berichten uit: { type: 'progress', p (0–1) } | { type: 'ready', ms } | { type: 'result', id, text, ms } | { type: 'error', id?, message } */
import { pipeline, env } from '../vendor/transformers/transformers.min.js'; // Transformers.js 3.8.1 (npm), lokaal

// Alles van het eigen adres: het model staat in models/ (zie .github/workflows/spraakmodel.yml), de rekenmotor in vendor/.
// De service worker bewaart het (eigen cache die een update overleeft), dus het werkt daarna ook offline.
env.allowRemoteModels = false;
env.allowLocalModels = true;
env.localModelPath = new URL('../models/', import.meta.url).href;
env.useBrowserCache = false;
try { env.backends.onnx.wasm.wasmPaths = new URL('../vendor/transformers/', import.meta.url).href; env.backends.onnx.wasm.proxy = false; } catch (e) { /* */ }

const LANG = { es: 'spanish', en: 'english', nl: 'dutch', fr: 'french', de: 'german', tr: 'turkish' };
let asr = null, loading = null, loadedModel = null;

function load(model) {
  if (loading && loadedModel === model) return loading;
  loadedModel = model;
  const files = {}; let last = 0;
  const t0 = Date.now();
  loading = pipeline('automatic-speech-recognition', model, {
    dtype: 'q8', device: 'wasm',
    progress_callback: p => {
      if (p.status !== 'progress' || !p.file || !p.total) return;
      files[p.file] = [p.loaded, p.total];
      let a = 0, b = 0; Object.values(files).forEach(([l, t]) => { a += l; b += t; });
      const now = Date.now();
      if (now - last > 200) { last = now; self.postMessage({ type: 'progress', p: b ? a / b : 0, mb: Math.round(b / 1e6) }); }
    }
  }).then(x => { asr = x; self.postMessage({ type: 'ready', ms: Date.now() - t0 }); return x; },
    e => { loading = null; throw e; });
  return loading;
}

self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'load') { await load(data.model); return; }
    if (data.type === 'run') {
      await load(data.model);
      const t0 = Date.now();
      const out = await asr(data.audio, { language: LANG[data.lang] || 'spanish', task: 'transcribe' });
      self.postMessage({ type: 'result', id: data.id, text: (out && out.text || '').trim(), ms: Date.now() - t0 });
    }
  } catch (e) {
    self.postMessage({ type: 'error', id: data && data.id, message: String(e && e.message || e) });
  }
};
