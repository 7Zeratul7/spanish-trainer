/* 🎙️ Spraakherkenning «op dit apparaat»: zelf opnemen met de microfoon en het daarna op het apparaat zelf omzetten
   naar tekst met Whisper (js/whisper-worker.js). Zo zijn we niet afhankelijk van de spraakdienst van Safari, die op
   iPhone/iPad (iOS 26/27, WebKit-fout 321436) na de eerste beurt vaak doof blijft.
   Het model (±80 MB) wordt één keer gedownload en daarna door de browser bewaard; daarna werkt het ook offline. */
(function (S) {
  'use strict';
  const W = {
    MODEL: 'onnx-community/whisper-base',
    MB: 80,
    worker: null, ready: false, loadP: null, progress: 0, jobs: {}, nextId: 1,
    rec: null, // lopende opname
    /* Kan dit apparaat het? (microfoon + Web Audio + module-worker + WebAssembly) */
    supported() {
      try {
        return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext)
          && window.Worker && window.WebAssembly);
      } catch (e) { return false; }
    },
    /* Model al eens gedownload? (dan is het opstarten snel en werkt het ook offline) */
    cached() { try { return localStorage.getItem('spt-whisper-ok') === this.MODEL; } catch (e) { return false; } },
    log(t) { try { S.Speech.mlog('🧠 ' + t); } catch (e) { /* */ } },
    _worker() {
      if (this.worker) return this.worker;
      const w = new Worker('js/whisper-worker.js?v=' + ((self.SPT_VERSION && self.SPT_VERSION.number) || '1'), { type: 'module' });
      w.onmessage = ({ data: d }) => {
        if (d.type === 'progress') { this.progress = d.p; if (d.mb) this.MB = d.mb; (this.onProgress || []).forEach(f => { try { f(d.p); } catch (e) { /* */ } }); }
        else if (d.type === 'ready') { this.ready = true; this.log('model klaar (' + d.ms + ' ms)'); try { localStorage.setItem('spt-whisper-ok', this.MODEL); } catch (e) { /* */ } if (this._loadRes) this._loadRes(); }
        else if (d.type === 'result') { const j = this.jobs[d.id]; delete this.jobs[d.id]; this.log('omgezet in ' + d.ms + ' ms'); if (j) j.res(d.text); }
        else if (d.type === 'error') {
          this.log('fout: ' + d.message);
          if (d.id && this.jobs[d.id]) { const j = this.jobs[d.id]; delete this.jobs[d.id]; j.rej(new Error(d.message)); }
          else if (this._loadRej) { this.loadP = null; this._loadRej(new Error(d.message)); }
        }
      };
      w.onerror = e => {
        this.log('worker-fout: ' + (e && e.message)); this.worker = null; this.ready = false; this.loadP = null;
        const err = new Error(e && e.message || 'worker'); if (this._loadRej) this._loadRej(err);
        Object.values(this.jobs).forEach(j => j.rej(err)); this.jobs = {};
      };
      this.worker = w;
      return w;
    },
    onProgress: [],
    /* Model laden (alvast op de achtergrond, bijv. als er een spreekoefening aankomt). */
    warm() {
      if (this.ready) return Promise.resolve();
      if (this.loadP) return this.loadP;
      this.log('model laden');
      this.loadP = new Promise((res, rej) => { this._loadRes = res; this._loadRej = rej; });
      this.loadP.catch(() => { /* fout wordt bij listen gemeld */ });
      try { this._worker().postMessage({ type: 'load', model: this.MODEL }); } catch (e) { this._loadRej(e); this.loadP = null; }
      return this.loadP || Promise.reject(new Error('worker'));
    },
    transcribe(audio) {
      const id = this.nextId++;
      return new Promise((res, rej) => {
        this.jobs[id] = { res, rej };
        this._worker().postMessage({ type: 'run', id, audio, model: this.MODEL, lang: S.course.target }, [audio.buffer]);
      });
    },
    isRecording() { return !!this.rec; },
    stop() { if (this.rec) this.rec.stop(); },
    abort() { if (this.rec) this.rec.abort(); },

    /* Whisper verzint soms een zin bij (bijna) stilte, zoals ondertitel-aftitelingen. Die tellen niet. */
    junk(t) {
      const s = String(t || '').toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, ' ').replace(/\s+/g, ' ').trim();
      if (!s) return true;
      return /amara\.?org|subt[ií]tulos|gracias por ver|suscr[ií]bete|thanks for watching|ondertitel|untertitel|sous titres/.test(s)
        || /^\[?(m[uú]sica|music|risas|aplausos|silencio)\]?$/.test(s);
    },

    /* Opnemen tot je stil bent (of op 🎙️ tikt), dan omzetten. Zelfde vorm als Speech.listen: belofte met een lijst
       mogelijke zinnen, fouten met .code/.help. opt.onState: 'loading' | 'listening' | 'sound' | 'speech' | 'thinking'. */
    listen(opt = {}) {
      const Speech = S.Speech;
      const state = (s, x) => { try { opt.onState && opt.onState(s, x); } catch (e) { /* */ } };
      if (this.rec) this.rec.abort();
      Speech.releaseAudio();
      const AC = window.AudioContext || window.webkitAudioContext;
      // Nog in de tik zelf aanmaken: iOS start geluid alleen vanuit een tik.
      let ctx = null;
      try { ctx = new AC(); } catch (e) { return Promise.reject(Speech.micError('start-failed', e && e.message)); }
      this.warm();
      const max = opt.max || 15000;
      return new Promise((resolve, reject) => {
        let stream = null, src = null, proc = null, mute = null, done = false, stopped = false;
        const chunks = []; let total = 0;
        let speechAt = -1, lastLoud = 0, loudRun = 0, floor = 0, floorN = 0, peak = 0;
        const timers = [];
        const t0 = Date.now();
        const close = () => {
          timers.forEach(clearTimeout);
          try { proc && (proc.onaudioprocess = null); proc && proc.disconnect(); src && src.disconnect(); mute && mute.disconnect(); } catch (e) { /* */ }
          try { stream && stream.getTracks().forEach(t => t.stop()); } catch (e) { /* */ }
          try { ctx.close(); } catch (e) { /* */ }
          if (this.rec === rec) this.rec = null;
          Speech._lastEnd = Date.now();
        };
        const fail = err => { if (done) return; done = true; close(); Speech.mlog('fout: ' + err.code); reject(err); };
        const finish = async () => {
          if (done) return; done = true;
          const rate = ctx.sampleRate;
          close();
          if (speechAt < 0) { this.log('geen spraak gehoord (piek ' + peak.toFixed(3) + ')'); return reject(Speech.micError(peak < 0.004 ? 'no-audio' : 'no-speech')); }
          // samenvoegen, stilte vooraf wegknippen (0,5 s marge) en naar 16 kHz
          const all = new Float32Array(total); let o = 0; chunks.forEach(c => { all.set(c, o); o += c.length; });
          const cut = (pre, post) => {
            const from = Math.max(0, speechAt - Math.round(rate * pre)), to = Math.min(all.length, lastLoud + Math.round(rate * post));
            const y = this.resample(all.subarray(from, Math.max(from + 1, to)), rate, 16000);
            // zacht ingesproken? even op een gewoon niveau brengen (we zetten de automatische versterking van de microfoon uit)
            let pk = 0; for (let i = 0; i < y.length; i++) pk = Math.max(pk, Math.abs(y[i]));
            if (pk > 0.01 && pk < 0.5) { const g = Math.min(8, 0.7 / pk); for (let i = 0; i < y.length; i++) y[i] *= g; }
            return y;
          };
          const audio = cut(0.5, 0.8);
          this.log('opname ' + (audio.length / 16000).toFixed(1) + ' s');
          state('thinking');
          try {
            if (!this.ready) state('loading', this.progress);
            await this.warm();
            state('thinking');
            const text = await this.transcribe(audio);
            Speech.mlog('klaar: «' + text + '»');
            const alts = this.junk(text) ? [] : [text];
            /* Weet de oefening welke zin je moest zeggen en lijkt het er niet op? Dan nog één keer luisteren met iets
               meer stilte eromheen: Whisper verstaat korte zinnetjes dan soms net anders (bijv. «que es» ↔ «qué hora es»).
               Dat is geen voorzeggen: het model krijgt de zin niet te zien, alleen dezelfde opname nog een keer. */
            const want = [].concat(opt.expect || []).filter(Boolean);
            const sc = (a, w) => S.check.spoken ? S.check.spoken(a, w).score : S.check.similarity(a, w); // zelfde maat als de oefening (getallen/tijden als woorden)
            const best = a => Math.max(0, ...want.map(w => sc(a, w)));
            if (want.length && !(alts.length && best(alts[0]) >= 0.75)) {
              const t2 = await this.transcribe(cut(1.0, 1.0));
              Speech.mlog('2e keer: «' + t2 + '»');
              if (!this.junk(t2) && !alts.includes(t2)) alts.push(t2);
            }
            if (!alts.length) return reject(Speech.micError('no-speech'));
            alts.sort((x, y) => best(y) - best(x));
            try { opt.onInterim && opt.onInterim(alts[0]); } catch (e) { /* */ }
            resolve(alts);
          } catch (e) {
            reject(Speech.micError(navigator.onLine === false && !this.cached() ? 'whisper-offline' : 'whisper-failed', e && e.message));
          }
        };
        const rec = {
          stop: () => { if (done || stopped) return; stopped = true; Speech.mlog('zelf gestopt'); finish(); },
          abort: () => fail(Object.assign(Speech.micError('aborted'), { quiet: true }))
        };
        this.rec = rec;
        Speech.mlog('opnemen (op dit apparaat)');
        state('starting');
        navigator.mediaDevices.getUserMedia(/* ruwe microfoon: ruisonderdrukking en echo-filter vervormen de stem en Whisper verstaat hem dan slechter (getest) */
          { audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }).then(st => {
          stream = st;
          if (done) { close(); return; }
          if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
          src = ctx.createMediaStreamSource(stream);
          proc = ctx.createScriptProcessor(4096, 1, 1);
          mute = ctx.createGain(); mute.gain.value = 0; // ScriptProcessor moet ergens heen lopen, maar we willen het niet horen
          src.connect(proc); proc.connect(mute); mute.connect(ctx.destination);
          const track = stream.getAudioTracks()[0];
          if (track) track.onended = () => { if (!done) { Speech.mlog('microfoon viel weg'); speechAt >= 0 ? finish() : fail(Speech.micError('audio-capture')); } };
          Speech.mlog('microfoon open (' + ctx.sampleRate + ' Hz)');
          state('listening');
          const rate = ctx.sampleRate;
          proc.onaudioprocess = e => {
            if (done || stopped) return;
            const d = e.inputBuffer.getChannelData(0);
            chunks.push(new Float32Array(d)); total += d.length;
            let sum = 0; for (let i = 0; i < d.length; i++) sum += d[i] * d[i];
            const rms = Math.sqrt(sum / d.length);
            peak = Math.max(peak, rms);
            try { opt.onLevel && opt.onLevel(Math.min(1, rms * 8)); } catch (er) { /* */ }
            // achtergrondgeluid in het eerste kwart seconde meten; spraak = duidelijk harder dan dat
            if (total <= rate * 0.25) { floor = (floor * floorN + rms) / (floorN + 1); floorN++; return; }
            const thr = Math.max(0.012, Math.min(0.05, floor * 3));
            if (rms > thr) {
              loudRun++; lastLoud = total;
              if (loudRun >= 2 && speechAt < 0) { speechAt = Math.max(0, total - d.length * 3); Speech.mlog('spraak'); state('speech'); }
            } else loudRun = 0;
            const ms = Date.now() - t0;
            if (speechAt >= 0 && (total - lastLoud) / rate > (opt.silence || 1.4)) { Speech.mlog('stilte → klaar'); stopped = true; finish(); }
            else if (speechAt < 0 && ms > (opt.noSpeech || 8000)) { stopped = true; finish(); }
            else if (ms > max) { stopped = true; finish(); }
          };
          timers.push(setTimeout(() => { if (!done && !total) fail(Speech.micError('start-timeout')); }, 5000));
        }, e => {
          const name = e && e.name;
          fail(Speech.micError(name === 'NotAllowedError' || name === 'SecurityError' ? 'not-allowed' : name === 'NotFoundError' || name === 'NotReadableError' ? 'audio-capture' : 'start-failed', e && e.message));
        });
      });
    },
    /* Van de opnamesnelheid (meestal 48 kHz) naar 16 kHz: gemiddelde over elk venster (eenvoudig laagdoorlaatfilter). */
    resample(x, from, to) {
      if (from === to) return new Float32Array(x);
      const ratio = from / to, n = Math.floor(x.length / ratio), out = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const a = Math.floor(i * ratio), b = Math.min(x.length, Math.max(a + 1, Math.floor((i + 1) * ratio)));
        let s = 0; for (let j = a; j < b; j++) s += x[j];
        out[i] = s / (b - a);
      }
      return out;
    }
  };
  S.Whisper = W;
})(window.SPT = window.SPT || {});
