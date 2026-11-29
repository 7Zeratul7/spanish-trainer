/* Synchronisatie van de voortgang tussen apparaten via een geheime GitHub Gist.
   Het token staat alleen in deze browser (eigen opslagsleutel), nooit in de voortgang, back-ups of de gist zelf. */
(function (S) {
  'use strict';
  const { Store, Profiles } = S;
  // Elk profiel heeft een eigen instelling en een eigen bestand in de gist. Het eerste profiel houdt de oude sleutel en het oude bestand.
  const CFG_KEY = Profiles ? Profiles.syncKey(Profiles.activeId()) : 'spt.sync';
  const FILE = 'espanol-latino-voortgang.json';
  const FILE_RE = /^espanol-latino-voortgang(-[a-z0-9-]+)?\.json$/;
  // Volgt een profiel meer cursussen, dan krijgt elke extra cursus een eigen bestand naast het hoofdbestand: <hoofd>--en-es.json
  const COURSE = S.course ? S.course.id : 'es-nl';
  const prof = Profiles && Profiles.active();
  const SUB = !!(prof && prof.courses && prof.courses[0] !== COURSE);
  const fileOf = c => SUB ? (c.file || FILE).replace(/\.json$/, '') + '--' + COURSE + '.json' : (c.file || FILE);
  // gist-id van de actieve cursus
  const gid = () => SUB ? ((cfg.c && cfg.c[COURSE] && cfg.c[COURSE].gistId) || '') : cfg.gistId;
  const setGid = id => { if (SUB) { cfg.c = cfg.c || {}; cfg.c[COURSE] = { gistId: id }; } else cfg.gistId = id; };
  const DESC = 'Español Latino – voortgang (automatisch gesynchroniseerd, niet bewerken)';
  const API = 'https://api.github.com';

  let cfg = readCfg();
  let busy = null, pushTimer = null, dirty = false, lastPull = 0, held = false;
  const listeners = new Set();

  function readCfg() {
    try { return Object.assign({ token: '', gistId: '', file: '', login: '', last: 0, error: '' }, JSON.parse(localStorage.getItem(CFG_KEY) || '{}')); }
    catch (e) { return { token: '', gistId: '', file: '', login: '', last: 0, error: '' }; }
  }
  function writeCfg() { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) { /* opslag vol of geblokkeerd */ } }
  function emit() { listeners.forEach(fn => { try { fn(Sync.status()); } catch (e) { /* negeer */ } }); }

  async function gh(path, opts = {}) {
    const res = await fetch(path.startsWith('http') ? path : API + path, Object.assign({}, opts, {
      headers: Object.assign({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + cfg.token, 'X-GitHub-Api-Version': '2022-11-28' },
        opts.body ? { 'Content-Type': 'application/json' } : {})
    }));
    if (res.status === 401) throw new Error('Token ongeldig of verlopen');
    if (res.status === 403 || res.status === 404) {
      const body = await res.json().catch(() => ({}));
      if (/rate limit/i.test(body.message || '')) throw new Error('GitHub-limiet bereikt, probeer het later opnieuw');
      throw new Error(res.status === 404 ? 'Gist niet gevonden of token mist het recht «Gists»' : 'Geen toegang: geef het token het recht «Gists: read and write»');
    }
    if (!res.ok) throw new Error('GitHub-fout ' + res.status);
    return res.status === 204 ? null : res.json();
  }

  // Voortgang zonder geheimen, zoals hij in de gist komt
  function payload(state) {
    const data = JSON.parse(JSON.stringify(state));
    data.settings.aiKey = '';
    return JSON.stringify(data);
  }

  async function findGist() {
    for (let page = 1; page <= 5; page++) {
      const list = await gh('/gists?per_page=100&page=' + page);
      const hit = list.find(g => g.files && g.files[fileOf(cfg)]);
      if (hit) return hit.id;
      if (list.length < 100) break;
    }
    return '';
  }
  async function readRemote(direct) {
    const g = await gh('/gists/' + (direct ? direct.gistId : gid()));
    const f = g.files && g.files[direct ? direct.file : fileOf(cfg)];
    if (!f) return null;
    let text = f.content;
    if (f.truncated && f.raw_url) { const r = await fetch(f.raw_url); if (!r.ok) throw new Error('Kon voortgang niet downloaden'); text = await r.text(); }
    try { return JSON.parse(text); } catch (e) { return null; }
  }
  async function writeRemote(text) {
    const file = fileOf(cfg);
    if (gid()) await gh('/gists/' + gid(), { method: 'PATCH', body: JSON.stringify({ files: { [file]: { content: text } } }) });
    else {
      const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: DESC, public: false, files: { [file]: { content: text } } }) });
      setGid(g.id); writeCfg();
    }
  }

  const lessonOpen = () => { const el = document.getElementById('lesson'); return !!(el && !el.hidden); };

  // vergelijkbare vorm, zodat we alleen uploaden als er echt iets veranderd is
  const normal = st => payload(Store.mergeStates(st, st));

  // Ophalen, samenvoegen en terugschrijven
  async function run() {
    if (!cfg.token) return;
    if (lessonOpen()) { Sync.changed(); return { deferred: true }; } // niet midden in een les de voortgang vervangen
    if (!gid()) setGid(await findGist());
    const remote = gid() ? await readRemote() : null;
    if (lessonOpen()) { Sync.changed(); return { deferred: true }; }
    const before = normal(Store.state);
    const merged = remote ? Store.mergeStates(Store.state, remote) : Store.state;
    const text = normal(merged);
    const changedLocal = text !== before;
    if (changedLocal) { Store.state = merged; Store.save({ quiet: true }); }
    if (!remote || text !== normal(remote)) await writeRemote(text);
    dirty = false;
    cfg.last = Date.now(); cfg.error = ''; writeCfg(); lastPull = Date.now();
    if (changedLocal && S.render) S.render();
    return { changedLocal };
  }
  function syncNow() {
    if (!cfg.token || held) return Promise.resolve(null);
    if (busy) return busy;
    clearTimeout(pushTimer); pushTimer = null;
    emit();
    busy = run().catch(e => { cfg.error = e.message; writeCfg(); throw e; })
      .finally(() => { busy = null; emit(); });
    emit();
    return busy;
  }
  const quiet = () => syncNow().catch(() => {});

  /* Alle gist-bestanden waarvoor mine(naam) waar is weghalen; een gist die daarna leeg is, gaat helemaal weg. */
  async function removeFiles(mine, token) {
    const prev = cfg, tok = token || cfg.token;
    if (!tok) throw new Error('Zet eerst synchroniseren aan');
    cfg = Object.assign({}, prev, { token: tok });
    let n = 0;
    try {
      const hits = [];
      for (let page = 1; page <= 5; page++) {
        const list = await gh('/gists?per_page=100&page=' + page);
        for (const g of list) { const names = Object.keys(g.files || {}), del = names.filter(mine); if (del.length) hits.push({ id: g.id, all: del.length === names.length, del }); }
        if (list.length < 100) break;
      }
      for (const g of hits) {
        if (g.all) await gh('/gists/' + g.id, { method: 'DELETE' });
        else await gh('/gists/' + g.id, { method: 'PATCH', body: JSON.stringify({ files: Object.fromEntries(g.del.map(f => [f, null])) }) });
        n += g.del.length;
      }
    } finally { cfg = prev; }
    return n;
  }

  const Sync = {
    FILE,
    enabled: () => !!cfg.token,
    status: () => ({ enabled: !!cfg.token, login: cfg.login, gistId: gid(), file: fileOf(cfg), last: cfg.last, error: cfg.error, busy: !!busy, pending: !!pushTimer }),
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    /* Welke voortgangen staan er al in de gists van dit token? Zo kies je bij het koppelen welke bij dit profiel hoort. */
    async scan(token) {
      token = String(token || '').trim();
      if (!token) throw new Error('Vul eerst een token in');
      const prev = cfg;
      cfg = { token, gistId: '', file: '', login: '', last: 0, error: '' };
      try {
        const me = await gh('/user');
        const found = [];
        for (let page = 1; page <= 5; page++) {
          const list = await gh('/gists?per_page=100&page=' + page);
          for (const g of list) for (const name of Object.keys(g.files || {})) if (FILE_RE.test(name) && !name.includes('--')) found.push({ gistId: g.id, file: name, updated: Date.parse(g.updated_at) || 0 });
          if (list.length < 100) break;
        }
        // naam en XP uit elke voortgang, zodat je ziet van wie hij is
        for (const f of found.slice(0, 12)) {
          try { const d = await readRemote(f); if (d) { f.name = d.name || ''; f.xp = d.xp || 0; } } catch (e) { /* zonder naam tonen */ }
        }
        return { login: me.login || '', found: found.sort((a, b) => b.updated - a.updated) };
      } finally { cfg = prev; }
    },
    /* Beheerdersoverzicht: alle voortgangen op dit GitHub-account (ook van vrienden op andere toestellen), kort samengevat. */
    async overview() {
      return (await Sync.readAll()).map(r => r.error ? r : Object.assign(Sync.summary(r.data), { file: r.file, base: r.base, updated: r.updated, mine: r.mine }));
    },
    /* Alle voortgangen op dit GitHub-account als ruwe gegevens: [{ file, base, updated, mine, data } of { …, error }]. Nieuwste eerst, max 25. */
    async readAll() {
      if (!cfg.token) throw new Error('Zet eerst synchroniseren aan');
      const found = [];
      for (let page = 1; page <= 5; page++) {
        const list = await gh('/gists?per_page=100&page=' + page);
        for (const g of list) for (const name of Object.keys(g.files || {})) if (FILE_RE.test(name)) found.push({ gistId: g.id, file: name, updated: Date.parse(g.updated_at) || 0 });
        if (list.length < 100) break;
      }
      found.sort((a, b) => b.updated - a.updated);
      const out = [];
      for (const f of found.slice(0, 25)) {
        try { const d = await readRemote(f); if (d) out.push({ file: f.file, base: Sync.baseOf(f.file), updated: f.updated, mine: f.file === fileOf(cfg), data: d }); }
        catch (e) { out.push({ file: f.file, base: Sync.baseOf(f.file), updated: f.updated, error: e.message }); }
      }
      return out;
    },
    /* Samenvatting van één voortgang (zonder iets op te slaan). */
    summary(d) {
      const U = S.U, C = S.C;
      const today = U.todayKey(), yest = U.todayKey(new Date(Date.now() - 864e5));
      const st = d.streak || {};
      const days = Object.keys(d.days || {}).filter(k => (d.days[k].min || 0) > 0 || (d.days[k].items || 0) > 0).sort();
      const week = Object.keys(d.days || {}).filter(k => k > U.todayKey(new Date(Date.now() - 7 * 864e5))).reduce((a, k) => a + (d.days[k].min || 0), 0);
      const cur = C && d.current ? C.get(d.current) : null;
      const weak = Object.entries(d.tags || {}).filter(([, t]) => t.ok + t.no >= 3 && t.ok / (t.ok + t.no) < 0.75)
        .sort((a, b) => a[1].ok / (a[1].ok + a[1].no) - b[1].ok / (b[1].ok + b[1].no)).slice(0, 3)
        .map(([k, t]) => ({ label: C ? C.tag(k) : k, pct: Math.round(t.ok / (t.ok + t.no) * 100) }));
      const words = Object.keys(d.srs || {}).filter(k => k.startsWith('w|')).length;
      const tests = (d.tests || []).slice().sort((a, b) => (b.date || 0) - (a.date || 0));
      return {
        name: d.name || '', xp: d.xp || 0, words,
        level: (tests[0] && tests[0].level) || (d.placement && d.placement.level) || (cur && cur.level) || null,
        unit: cur ? cur.level + ' · ' + cur.title : (d.current || ''),
        unitsDone: Object.values(d.units || {}).filter(u => u && u.done).length,
        streak: st.last === today || st.last === yest ? (st.cur || 0) : 0, best: st.best || 0,
        lastDay: days[days.length - 1] || st.last || null, weekMin: Math.round(week), weak
      };
    },
    /* Koppelen. pick = { gistId, file } van een bestaande voortgang, of { fresh: true } voor een nieuwe, lege voortgang.
       Zonder pick (oude manier): het standaardbestand. */
    async connect(token, pick) {
      token = String(token || '').trim();
      if (!token) throw new Error('Vul eerst een token in');
      const prev = cfg;
      cfg = { token, gistId: '', file: '', login: '', last: 0, error: '' };
      if (pick && pick.gistId) { cfg.gistId = pick.gistId; cfg.file = pick.file || ''; }
      else if (pick && pick.fresh) cfg.file = Sync.freshFile(pick.name);
      try {
        const me = await gh('/user');
        cfg.login = me.login || '';
        writeCfg();
        await syncNow();
      } catch (e) { cfg = prev; writeCfg(); emit(); throw e; }
      // Extra cursussen van deze voortgang meteen terugzetten (bv. na een nieuw webadres of op een nieuw apparaat)
      try { const back = await Sync.restoreCourses(); if (back.length) Sync.restored = back; } catch (e) { /* later opnieuw */ }
      return Sync.status();
    },
    /* Cursussen terughalen: welke extra cursussen van dit profiel staan wél in de gists, maar niet op dit apparaat?
       Dat gebeurt bv. op een nieuw apparaat of een nieuw webadres (de browseropslag hoort bij het adres, dus op
       7zeratul7.github.io begint alles leeg). Ze komen terug in de cursuslijst van het profiel, mét hun voortgang.
       Een cursus die je bewust verwijdert, gaat ook uit de gist (removeCourse), dus die komt niet terug.
       Geeft de lijst met teruggehaalde cursus-id's. */
    async restoreCourses() {
      if (!cfg.token || !Profiles || held) return [];
      const id = Profiles.activeId(), p = Profiles.active(), known = S.COURSES || {};
      if (!p) return [];
      const stem = Sync.baseOf(cfg.file || FILE).replace(/\.json$/, '') + '--';
      const hits = {};
      for (let page = 1; page <= 5; page++) {
        const list = await gh('/gists?per_page=100&page=' + page);
        for (const g of list) for (const name of Object.keys(g.files || {})) {
          if (!name.startsWith(stem)) continue;
          const m = /--([a-z]{2}-[a-z]{2})\.json$/.exec(name), c = m && m[1];
          if (!c || !known[c] || p.courses.includes(c) || name !== stem + c + '.json') continue;
          const t = Date.parse(g.updated_at) || 0;
          if (!hits[c] || t > hits[c].t) hits[c] = { gistId: g.id, file: name, t };
        }
        if (list.length < 100) break;
      }
      const back = [];
      for (const c of Object.keys(hits)) {
        const key = Profiles.storeKey(id, c);
        let had = false; try { had = !!localStorage.getItem(key); } catch (e) { /* negeer */ }
        if (!had) {
          let d = null; try { d = await readRemote(hits[c]); } catch (e) { d = null; }
          if (d) { try { d.settings = Object.assign({}, d.settings, { aiKey: '' }); localStorage.setItem(key, JSON.stringify(d)); } catch (e) { /* opslag vol */ } }
        }
        Profiles.addCourse(id, c); // maakt alleen een lege voortgang als er nog niets staat
        cfg.c = cfg.c || {}; cfg.c[c] = { gistId: hits[c].gistId };
        back.push(c);
      }
      cfg.rc = Date.now(); writeCfg();
      if (back.length) emit();
      return back;
    },
    /* Bestandsnaam voor een nieuwe voortgang: naam van het profiel plus een kort toeval, zodat twee profielen nooit hetzelfde bestand delen. */
    freshFile(name) {
      const slug = String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 20) || 'profiel';
      return 'espanol-latino-voortgang-' + slug + '-' + Math.random().toString(36).slice(2, 6) + '.json';
    },
    /* Hoofdbestand van een voortgang: «x--en-es.json» hoort bij «x.json». */
    baseOf: f => String(f || FILE).replace(/--[a-z]{2}-[a-z]{2}\.json$/, '.json'),
    /* Het hoofdbestand van een profiel op dit apparaat (of '' als het niet synchroniseert). */
    localBase(id) {
      try { const c = JSON.parse(localStorage.getItem(Profiles.syncKey(id)) || 'null'); return c && c.token ? Sync.baseOf(c.file || FILE) : ''; } catch (e) { return ''; }
    },
    /* Een hele voortgang (alle cursussen) uit de gists halen. Bevat een gist daarna niets meer, dan gaat de gist zelf weg.
       token: dat van een ander profiel op dit apparaat; zonder token dat van het actieve profiel. Geeft het aantal verwijderde bestanden. */
    async removeAccount(base, token) {
      base = Sync.baseOf(base);
      return removeFiles(f => f === base || f.startsWith(base.replace(/\.json$/, '') + '--'), token);
    },
    /* Bestandsnaam van een extra cursus naast het hoofdbestand. */
    courseFile: (base, course) => Sync.baseOf(base).replace(/\.json$/, '') + '--' + course + '.json',
    /* Alleen één extra cursus uit de gists halen; het hoofdbestand (de hoofdcursus) blijft altijd staan.
       localId: profiel op dit apparaat waarvan de gist-koppeling voor die cursus vergeten moet worden. */
    async removeCourse(base, course, token, localId) {
      const file = Sync.courseFile(base, course);
      if (file === Sync.baseOf(base)) throw new Error('De hoofdcursus kan niet los weg');
      const n = await removeFiles(f => f === file, token);
      if (localId && Profiles) {
        const k = Profiles.syncKey(localId);
        if (k === CFG_KEY) { if (cfg.c && cfg.c[course]) { delete cfg.c[course]; writeCfg(); } }
        else { try { const c = JSON.parse(localStorage.getItem(k) || 'null'); if (c && c.c && c.c[course]) { delete c.c[course]; localStorage.setItem(k, JSON.stringify(c)); } } catch (e) { /* negeer */ } }
      }
      return n;
    },
    /* Niets meer uploaden tot het herladen (bv. omdat de actieve cursus net is verwijderd). De koppeling zelf blijft bewaard. */
    hold() { held = true; clearTimeout(pushTimer); pushTimer = null; },
    disconnect() { clearTimeout(pushTimer); pushTimer = null; cfg = { token: '', gistId: '', file: '', login: '', last: 0, error: '' }; try { localStorage.removeItem(CFG_KEY); } catch (e) { /* negeer */ } emit(); },
    syncNow,
    /* Rechtstreeks naar de GitHub-API met het token van dit profiel (bv. voor de keuze van de wekelijkse update, js/update.js).
       Geeft de Response terug; foutcodes handelt de aanroeper zelf af. */
    api(path, opts = {}) {
      if (!cfg.token) return Promise.reject(new Error('Zet eerst synchroniseren aan'));
      return fetch(API + path, Object.assign({}, opts, { headers: Object.assign({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + cfg.token, 'X-GitHub-Api-Version': '2022-11-28' }, opts.body ? { 'Content-Type': 'application/json' } : {}) }));
    },
    // aangeroepen door Store.save(): even wachten en dan in één keer uploaden
    changed() {
      if (!cfg.token || held) return;
      dirty = true;
      clearTimeout(pushTimer);
      pushTimer = setTimeout(() => { pushTimer = null; quiet(); }, 8000);
      emit();
    },
    init() {
      if (!cfg.token) return;
      quiet();
      // Af en toe (en zeker de eerste keer na deze update) kijken of er cursussen in de gists staan die hier ontbreken.
      if (Date.now() - (cfg.rc || 0) > 12 * 36e5) {
        setTimeout(() => Sync.restoreCourses().then(back => { if (back.length && S.coursesRestored) S.coursesRestored(back); }).catch(() => {}), 1500);
      }
      document.addEventListener('visibilitychange', () => {
        if (!cfg.token) return;
        if (document.visibilityState === 'hidden') { if (pushTimer || dirty) quiet(); }
        else if (Date.now() - lastPull > 30000) quiet();
      });
      window.addEventListener('online', quiet);
    }
  };
  S.Sync = Sync;
})(window.SPT);
