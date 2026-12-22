/* Wekelijkse update: wiens zwakke punten neemt de dinsdag-routine mee? «Alleen ik» (standaard) of «iedereen».
   De keuze staat in een klein bestand in de repo zelf (branch app-data, wekelijkse-update.json), omdat de routine
   alleen bij de repo kan en niet bij de geheime gists. Uitleg voor de routine: docs/wekelijkse-update.md.
   - Altijd: de zwakke punten van het hoofdprofiel (zonder naam).
   - Alleen bij «iedereen»: de zwakke punten van de anderen, samengeteld en zonder namen of bestandsnamen.
   Schrijven kan alleen als het GitHub-token ook «Contents: read and write» op deze repo heeft. */
(function (S) {
  'use strict';
  // Marks GitHub-account heette eerst markbus7 en sinds 29-11-2026 7Zeratul7 (app nu op 7zeratul7.github.io).
  // Een token dat nog met de oude naam gekoppeld is, telt ook als Marks account.
  const OWNER = '7Zeratul7', OWNERS = ['7zeratul7', 'markbus7'], REPO = OWNER + '/spanish-trainer', BRANCH = 'app-data', PATH = 'wekelijkse-update.json';
  const KEY = 'spt.update';
  const PCT = 0.8, MIN = 3, DAY = 864e5;

  function readLocal() { try { return Object.assign({ scope: 'ik', t: 0, pushed: 0, error: '' }, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return { scope: 'ik', t: 0, pushed: 0, error: '' }; } }
  function writeLocal(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { /* opslag vol of geblokkeerd */ } }
  let cfg = readLocal();

  /* ---------- gegevens (zonder DOM of netwerk, getest in tests/run.js) ---------- */
  const tagLabel = k => { try { return S.C ? S.C.tag(k) : k; } catch (e) { return k; } };
  const weakCard = c => ((c.l || 0) >= 1 && (c.i || 0) < 7) || ((c.l || 0) >= 4 && (c.i || 0) < 21);
  /** Zwakke punten uit één voortgang: onderwerpen (<80% goed bij ≥3 antwoorden, of ≥2× fout in 30 dagen) en lastige kaarten.
      Geen namen, geen eigen woorden (w|my|…) en geen zinnen die iemand zelf typte. */
  function digest(d, now = Date.now()) {
    d = d || {};
    const since = now - 30 * DAY, recent = {};
    const lupe = d.lupe || {};
    [].concat(lupe.log || [], lupe.ex || []).forEach(e => { if (e && e.tag && e.t >= since && e.tag !== 'other') recent[e.tag] = (recent[e.tag] || 0) + 1; });
    const tags = d.tags || {}, keys = new Set(Object.keys(tags).concat(Object.keys(recent)));
    const zwak = [];
    keys.forEach(tag => {
      if (!tag || tag === 'vocab' || tag === 'other') return;
      const v = tags[tag] || { ok: 0, no: 0 }, n = (v.ok || 0) + (v.no || 0), pct = n ? (v.ok || 0) / n : null;
      const low = n >= MIN && pct < PCT, rec = (recent[tag] || 0) >= 2;
      if (!low && !rec) return;
      zwak.push({ tag, label: tagLabel(tag), pct: pct == null ? null : Math.round(pct * 100), n, fouten30: recent[tag] || 0,
        score: (pct == null ? 0.5 : 1 - pct) + Math.min(0.5, (recent[tag] || 0) * 0.05) });
    });
    zwak.sort((a, b) => b.score - a.score);
    zwak.forEach(z => { delete z.score; });
    const kaarten = Object.entries(d.srs || {}).filter(([id, c]) => c && !id.startsWith('w|my|') && weakCard(c))
      .sort((a, b) => (b[1].l || 0) - (a[1].l || 0)).slice(0, 15).map(([id, c]) => ({ id, fout: c.l || 0 }));
    const days = Object.keys(d.days || {}).filter(k => (d.days[k].min || 0) > 0 || (d.days[k].items || 0) > 0).sort();
    return { laatst: days[days.length - 1] || null, nu: d.current || null, zwak: zwak.slice(0, 12), kaarten };
  }
  /** Bekeken video's en videoverhalen (Mark 2026-12-22): aantallen per niveau en welke, zodat de dinsdag-routine nieuwe
      video's op Marks niveau maakt. Openbare repo: alleen id's, niveaus en aantallen, geen uitslagen of titels. */
  function videos(d, cursus) {
    if (!S.Kijken || !S.Kijken.overview) return null;
    const tl = String(cursus || 'es-nl').split('-')[0], o = S.Kijken.overview(tl, (d && d.kijk) || {});
    if (!o.totaal) return null;
    return { gezien: o.gezien, totaal: o.totaal,
      perNiveau: o.per.map(p => ({ niveau: p.lv, gezien: p.gezien, totaal: p.totaal, youtube: p.yt, verhalen: p.vv })),
      gezienLijst: o.lijst.slice(0, 200).map(x => ({ id: x.id, soort: x.soort === 'vv' ? 'verhaal' : 'youtube', niveau: x.lv.join('–'), datum: x.t ? new Date(x.t).toISOString().slice(0, 10) : null })) };
  }
  const courseOf = (file, fallback) => { const m = /--([a-z]{2}-[a-z]{2})\.json$/.exec(file || ''); return m ? m[1] : fallback; };
  /** Het bestand dat de routine leest. all = [{ file, base, data }] (Sync.readAll); main = hoofdbestand van het hoofdprofiel. */
  function build(scope, all, main, now = Date.now()) {
    scope = scope === 'iedereen' ? 'iedereen' : 'ik';
    const ok = (all || []).filter(r => r && r.data && !r.error);
    const ik = ok.filter(r => r.base === main).map(r => { const cursus = courseOf(r.file, 'es-nl'); return Object.assign({ cursus }, digest(r.data, now), { videos: videos(r.data, cursus) }); });
    let anderen = null;
    if (scope === 'iedereen') {
      const per = {}, people = new Set();
      ok.filter(r => r.base !== main).forEach(r => {
        const c = courseOf(r.file, 'hoofdcursus'), g = digest(r.data, now);
        people.add(r.base);
        const p = per[c] || (per[c] = { cursus: c, leerlingen: 0, actief30: 0, zwak: {}, kaarten: {} });
        p.leerlingen++;
        if (g.laatst && Date.parse(g.laatst + 'T12:00:00') >= now - 30 * DAY) p.actief30++;
        g.zwak.forEach(z => { const t = p.zwak[z.tag] || (p.zwak[z.tag] = { tag: z.tag, label: z.label, leerlingen: 0, pcts: [], fouten30: 0 }); t.leerlingen++; if (z.pct != null) t.pcts.push(z.pct); t.fouten30 += z.fouten30; });
        g.kaarten.forEach(k => { const t = p.kaarten[k.id] || (p.kaarten[k.id] = { id: k.id, leerlingen: 0, fout: 0 }); t.leerlingen++; t.fout += k.fout; });
      });
      anderen = { mensen: people.size, cursussen: Object.values(per).map(p => ({
        cursus: p.cursus, leerlingen: p.leerlingen, actief30: p.actief30,
        zwak: Object.values(p.zwak).map(t => ({ tag: t.tag, label: t.label, leerlingen: t.leerlingen, gemPct: t.pcts.length ? Math.round(t.pcts.reduce((a, b) => a + b, 0) / t.pcts.length) : null, fouten30: t.fouten30 }))
          .sort((a, b) => b.leerlingen - a.leerlingen || (a.gemPct == null ? 100 : a.gemPct) - (b.gemPct == null ? 100 : b.gemPct)).slice(0, 15),
        kaarten: Object.values(p.kaarten).sort((a, b) => b.leerlingen - a.leerlingen || b.fout - a.fout).slice(0, 15)
      })) };
    }
    return { versie: 1, keuze: scope, bijgewerkt: new Date(now).toISOString(), app: ((typeof self !== 'undefined' && self.SPT_VERSION) || {}).number || '', ik, anderen };
  }

  /* ---------- GitHub ---------- */
  const b64 = s => btoa(unescape(encodeURIComponent(s)));
  const unb64 = s => decodeURIComponent(escape(atob(String(s).replace(/\s/g, ''))));
  const NO_RIGHT = 'Het token mag nog niet in de repo schrijven. Geef het op GitHub ook «Contents: Read and write» voor spanish-trainer.';
  const BUSY_ELSEWHERE = 'Het bestand werd net ook ergens anders bijgewerkt. Tik op «Opnieuw proberen».';
  // Altijd vers ophalen: de browser bewaart dit antwoord anders tot een minuut, en met een oude sha weigert GitHub het opslaan (409).
  async function remoteAt(repo, path, branch, noRight) {
    const res = await S.Sync.api('/repos/' + repo + '/contents/' + path + (branch ? '?ref=' + branch : ''), { cache: 'no-store' });
    if (res.status === 404) return null;
    if (res.status === 401 || res.status === 403) throw new Error(noRight);
    if (!res.ok) throw new Error('GitHub-fout ' + res.status);
    const j = await res.json();
    let data = null; try { data = unb64(j.content || ''); } catch (e) { /* kapot bestand: overschrijven */ }
    return { sha: j.sha, data };
  }
  async function remote() {
    const r = await remoteAt(REPO, PATH, BRANCH, NO_RIGHT);
    if (r) { try { r.data = JSON.parse(r.data); } catch (e) { r.data = null; } }
    return r;
  }
  // De branch app-data bestaat nog niet: maak hem vanaf main (alleen de eerste keer).
  async function ensureBranch() {
    const r = await S.Sync.api('/repos/' + REPO + '/git/ref/heads/' + BRANCH);
    if (r.ok) return;
    const m = await S.Sync.api('/repos/' + REPO + '/git/ref/heads/main');
    if (!m.ok) throw new Error(m.status === 403 || m.status === 404 || m.status === 401 ? NO_RIGHT : 'GitHub-fout ' + m.status);
    const sha = (await m.json()).object.sha;
    const c = await S.Sync.api('/repos/' + REPO + '/git/refs', { method: 'POST', body: JSON.stringify({ ref: 'refs/heads/' + BRANCH, sha }) });
    if (c.status === 403 || c.status === 404 || c.status === 401) throw new Error(NO_RIGHT);
    if (!c.ok && c.status !== 422) throw new Error('GitHub-fout ' + c.status); // 422 = bestaat al
  }
  /** Eén bestand opslaan. 409/422 = de sha klopt niet meer (ander apparaat, twee keer snel omgezet): opnieuw ophalen en nog eens proberen. */
  async function putFile(repo, path, branch, text, message, noRight) {
    for (let poging = 1; ; poging++) {
      const cur = await remoteAt(repo, path, branch, noRight);
      const res = await S.Sync.api('/repos/' + repo + '/contents/' + path, { method: 'PUT', body: JSON.stringify({
        message, content: b64(text), branch: branch || undefined, sha: cur ? cur.sha : undefined }) });
      if (res.ok) return;
      if (res.status === 403 || res.status === 404 || res.status === 401) throw new Error(noRight);
      if ((res.status === 409 || res.status === 422) && poging < 3) { await new Promise(r => setTimeout(r, 600 * poging)); continue; }
      throw new Error(res.status === 409 || res.status === 422 ? BUSY_ELSEWHERE : 'GitHub-fout ' + res.status);
    }
  }
  async function push(body) {
    await ensureBranch();
    await putFile(REPO, PATH, BRANCH, JSON.stringify(body, null, 2) + '\n', 'Wekelijkse update: ' + (body.keuze === 'iedereen' ? 'iedereen' : 'alleen ik') + ' (vanuit de app)', NO_RIGHT);
  }

  /* ---------- 📋 privé-rapport voor de dinsdag-update (Mark 2026-12-22) ----------
     Het volledige Lupe-rapport (fouten mét zinnen, zwakke punten, wat al verwerkt is) gaat naar een PRIVÉ-repo,
     zodat Claude in de dinsdag-update zelf de voorstellen bedenkt: geen plakken, geen knop, geen API-tegoed.
     Nooit naar de openbare repo. Alleen het hoofdprofiel (Marks eigen gegevens), nooit zinnen van anderen. */
  const PRIV_REPO = OWNER + '/spanish-trainer-rapport';
  const NO_PRIV = 'De privé-opslag «spanish-trainer-rapport» is nog niet bereikbaar: hij bestaat nog niet, of je token mag er nog niet in schrijven.';
  const PUBLIC_PRIV = '«spanish-trainer-rapport» staat op openbaar. Zet hem op GitHub op privé; tot dan zet de app er niets in.';
  const reportPath = cursus => 'rapport/' + (/^[a-z]{2}-[a-z]{2}$/.test(cursus || '') ? cursus : 'es-nl') + '.md';
  /** De tekst van het privé-rapport: dezelfde tekst die Lupe krijgt bij «✨ Nieuwe voorstellen», met een kop erboven. */
  function reportText(now = Date.now()) {
    const M = S.Mistakes, app = ((typeof self !== 'undefined' && self.SPT_VERSION) || {}).number || '';
    const body = M.asText(M.report(90), { advice: true, proposal: false });
    return ['<!-- Automatisch klaargezet door de app (js/update.js). Uitleg: docs/wekelijkse-update.md -->',
      '# Rapport voor de dinsdag-update', '',
      '- bijgewerkt: ' + new Date(now).toISOString(), '- app: ' + app, '- cursus: ' + ((S.course && S.course.id) || 'es-nl'), '- profiel: hoofdprofiel', '',
      '```text', body.replace(/```/g, '´´´'), '```', ''].join('\n');
  }
  async function pushReport(now = Date.now()) {
    // eerst kijken of de privé-repo er is en echt privé is
    const r = await S.Sync.api('/repos/' + PRIV_REPO, { cache: 'no-store' });
    if (!r.ok) throw new Error(r.status === 404 || r.status === 401 || r.status === 403 ? NO_PRIV : 'GitHub-fout ' + r.status);
    const j = await r.json().catch(() => ({}));
    if (!j || j.private !== true) throw new Error(PUBLIC_PRIV);
    await putFile(PRIV_REPO, reportPath(S.course && S.course.id), j.default_branch || '', reportText(now), 'Rapport bijgewerkt (vanuit de app)', NO_PRIV);
  }
  let rep = (() => { try { return Object.assign({ pushed: 0, tried: 0, error: '' }, JSON.parse(localStorage.getItem(KEY + '.rapport') || '{}')); } catch (e) { return { pushed: 0, tried: 0, error: '' }; } })();
  const saveRep = () => { try { localStorage.setItem(KEY + '.rapport', JSON.stringify(rep)); } catch (e) { /* opslag vol of geblokkeerd */ } };
  let repBusy = null;

  let busy = null, again = false;
  const Update = {
    REPO, BRANCH, PATH, NO_RIGHT, PRIV_REPO, NO_PRIV, digest, build, videos, reportText, reportPath,
    /** Alleen voor het account waarop de repo staat: de routine leest alleen deze repo. */
    available: () => !!(S.Sync && S.Sync.enabled() && OWNERS.includes(String(S.Sync.status().login || '').toLowerCase())),
    scope: () => cfg.scope === 'iedereen' ? 'iedereen' : 'ik',
    status: () => Object.assign({}, cfg, { busy: !!busy }),
    /** Keuze opslaan en meteen naar GitHub sturen. */
    set(scope) { cfg.scope = scope === 'iedereen' ? 'iedereen' : 'ik'; cfg.t = Date.now(); writeLocal(cfg); return Update.publish(); },
    /** Zwakke punten verzamelen en wekelijkse-update.json bijwerken. */
    publish() {
      // Al bezig (bv. twee keer snel omgezet)? Dan daarna nog één keer, zodat de laatste keuze op GitHub komt.
      if (busy) { again = true; return busy; }
      cfg.tried = Date.now(); writeLocal(cfg);
      busy = (async () => {
        do {
          again = false;
          const all = await S.Sync.readAll();
          await push(build(Update.scope(), all, S.Sync.FILE));
        } while (again);
        cfg.pushed = Date.now(); cfg.error = ''; writeLocal(cfg);
      })().catch(e => { again = false; throw e; }).catch(e => { cfg.error = e.message; writeLocal(cfg); throw e; }).finally(() => { busy = null; });
      return busy;
    },
    /** Privé-rapport: status en meteen klaarzetten (knop in #/rapport en één keer per dag vanzelf). */
    reportStatus: () => Object.assign({}, rep, { busy: !!repBusy }),
    publishReport() {
      if (repBusy) return repBusy;
      rep.tried = Date.now(); saveRep();
      repBusy = pushReport().then(() => { rep.pushed = Date.now(); rep.error = ''; saveRep(); })
        .catch(e => { rep.error = e.message; saveRep(); throw e; }).finally(() => { repBusy = null; });
      return repBusy;
    },
    /** Keuze van een ander apparaat overnemen als die nieuwer is. */
    async pull() {
      const r = await remote();
      const k = r && r.data && r.data.keuze, t = r && r.data && Date.parse(r.data.bijgewerkt);
      if ((k === 'ik' || k === 'iedereen') && t > (cfg.t || 0) && k !== cfg.scope) { cfg.scope = k; cfg.t = t; writeLocal(cfg); return true; }
      return false;
    },
    /** Eén keer per dag stil bijwerken (alleen het hoofdprofiel op het account van de repo). */
    init() {
      if (!Update.available() || !S.Profiles || S.Profiles.activeId() !== S.Profiles.MAIN) return;
      setTimeout(() => {
        Update.pull().catch(() => false).then(() => { if (cfg.error || Date.now() - Math.max(cfg.pushed || 0, cfg.tried || 0) > 20 * 3600e3) Update.publish().catch(() => {}); });
        // privé-rapport: één keer per dag (de update is wekelijks); na een fout ook hooguit één keer per dag opnieuw
        if (S.Mistakes && Date.now() - Math.max(rep.pushed || 0, rep.tried || 0) > 20 * 3600e3) Update.publishReport().catch(() => {});
      }, 20000);
    }
  };
  S.Update = Update;
})(window.SPT);
