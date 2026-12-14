/* My Clubs: club page app for the Tiles football widget. */
(function () {
  const FD = window.FD;
  const KEY = 'mc:settings';
  const DEFAULTS = {
    teams: [
      { id: '83', league: 'esp.1', name: 'Barcelona', abbr: 'BAR' },
      { id: '86', league: 'esp.1', name: 'Real Madrid', abbr: 'RMA' },
      { id: '382', league: 'eng.1', name: 'Man City', abbr: 'MCI' },
    ],
    fav: '83',
    theme: 'auto',
    comps: ['esp.1', 'eng.1', ...FD.OLD_CUPS],
  };
  const S = load();
  const params = new URLSearchParams(location.search);
  // A club opened from the widget that isn't in this list is shown for this visit only.
  const extra = [];
  { const id = params.get('team'), lg = params.get('lg');
    if (id && lg && FD.LEAGUE_NAME[lg] && !S.teams.some(t => t.id === id)) extra.push({ id, league: lg, name: params.get('name') || '', abbr: '' }); }
  const state = {
    tab: ['home', 'matches', 'table', 'teams'].includes(params.get('tab')) ? params.get('tab') : 'home',
    team: [...S.teams, ...extra].some(t => t.id === params.get('team')) ? params.get('team') : (S.teams.some(t => t.id === S.fav) ? S.fav : (S.teams[0] || {}).id),
    filter: 'all', tableLg: null, query: '', cquery: '', clubs: {}, busy: false,
  };
  const view = document.getElementById('view');
  // Show the last saved data straight away, then refresh it.
  [...S.teams, ...extra].forEach(t => { const r = FD.loadSnap(t.id); if (r) state.clubs[t.id] = { d: r.d, at: 0 }; });

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && Array.isArray(s.teams)) {
        // Older versions kept leagues per club and on/off cups; now one list of competitions.
        if (!Array.isArray(s.comps)) { s.comps = [...new Set([...s.teams.map(t => t.league), ...(s.cups || FD.OLD_CUPS)])].filter(id => FD.KIND[id]); delete s.cups; }
        return { ...DEFAULTS, ...s };
      }
    } catch (e) { /* defaults */ }
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  // ---------- theme ----------
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const dark = S.theme === 'dark' || (S.theme === 'auto' && mq.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', dark ? '#0C0D12' : '#EEF0F6'));
  }
  mq.addEventListener && mq.addEventListener('change', applyTheme);
  applyTheme();

  // ---------- helpers ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const google = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);
  const matchLink = e => google(`${e.home.name} vs ${e.away.name}`);
  const logoURL = id => `https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${id}.png&w=96&h=96`;
  function crest(t, size, ringed) {
    const abbr = esc((t.abbr || t.name || '?').slice(0, size < 26 ? 3 : 3));
    return `<span class="crest${ringed ? ' ringed' : ''}" style="--s:${size}px;--c:${esc(t.color || '#64748B')}"><b>${abbr}</b>${t.id ? `<img alt="" loading="lazy" src="${logoURL(esc(t.id))}" onload="this.parentNode.classList.add('logo')" onerror="this.remove()">` : ''}</span>`;
  }
  const I = {
    cal: '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    hist: '<svg class="ic" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/></svg>',
    list: '<svg class="ic" viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    act: '<svg class="ic" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    user: '<svg class="ic" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    ball: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 7.5l4 2.9-1.5 4.7h-5L8 10.4z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    auto: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    cup: '<svg class="ic" viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
    globe: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  };
  const ordinal = n => { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
  const sameDay = (a, b) => a.toDateString() === b.toDateString();
  function fDay(d) {
    const now = new Date(), t = new Date(now); t.setDate(now.getDate() + 1); const y = new Date(now); y.setDate(now.getDate() - 1);
    if (sameDay(d, now)) return 'Today';
    if (sameDay(d, t)) return 'Tomorrow';
    if (sameDay(d, y)) return 'Yesterday';
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');
  }
  const fTime = d => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  function countdown(d) {
    const m = Math.round((d - Date.now()) / 60000);
    if (m < 1) return 'Starting now';
    if (m < 60) return `In ${m} min`;
    const h = Math.round(m / 60);
    if (h < 24) return `In ${h} h`;
    const days = Math.round(h / 24);
    return days === 1 ? 'In 1 day' : `In ${days} days`;
  }
  const teamOf = id => S.teams.find(t => t.id === id) || extra.find(t => t.id === id);
  const lgShort = lg => FD.LEAGUE_SHORT[lg] || lg;
  const lgName = lg => FD.LEAGUE_NAME[lg] || lg;

  // ---------- data ----------
  async function getClub(id, force) {
    const t = teamOf(id);
    if (!t) return null;
    if (!force && state.clubs[id] && Date.now() - state.clubs[id].at < 60000) return state.clubs[id].d;
    if (!force && pending[id]) return pending[id];
    pending[id] = FD.club(t, force, S.comps).then(d => {
      state.clubs[id] = { d, at: Date.now() };
      FD.saveSnap(id, d);
      return d;
    }).finally(() => { delete pending[id]; });
    return pending[id];
  }
  const pending = {};
  // Load the other clubs in the background so switching is instant.
  let warmed = false;
  function warmOthers() {
    if (warmed) return;
    warmed = true;
    S.teams.filter(t => t.id !== state.team).forEach(t => { if (!state.clubs[t.id] || !state.clubs[t.id].at) getClub(t.id).catch(() => {}); });
  }

  // ---------- parts ----------
  const topBar = (title, sub) => `<header class="top"><div style="min-width:0"><h1>${esc(title)}</h1>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}</div>
    <div class="icons"><button class="ibtn${state.busy ? ' spin' : ''}" data-act="refresh" aria-label="Refresh">${I.refresh}</button>
    <button class="ibtn" data-act="theme" aria-label="Theme">${S.theme === 'dark' ? I.moon : S.theme === 'light' ? I.sun : I.auto}</button></div></header>`;
  const rail = () => `<div class="rail">${[...S.teams, ...extra].map(t => `<button class="club${t.id === state.team ? ' on' : ''}" data-club="${esc(t.id)}"><span class="ring"><span>${crest({ ...t, color: (FD.CREST[t.id] || [])[1] }, 46)}</span></span><span class="nm">${esc(t.name)}</span></button>`).join('')}
    <button class="club add" data-tab="teams"><span class="ring">${I.plus}</span><span class="nm">Add</span></button></div>`;
  const head = (ic, label, right = '') => `<div class="head"><span class="l"><span class="chip">${ic}</span>${esc(label)}</span>${right}</div>`;

  function hero(D) {
    const e = D.live || D.next;
    if (!e) return `<div class="tile"><div class="none">No upcoming match found.</div></div>`;
    const sides = `<div class="side">${crest(e.home, 48, !D.live)}<span>${esc(e.home.name)}</span></div>`;
    const sidesB = `<div class="side">${crest(e.away, 48, !D.live)}<span>${esc(e.away.name)}</span></div>`;
    if (D.live) {
      return `<a class="hero live" href="${matchLink(e)}" target="_blank" rel="noopener"><div class="head"><span class="l"><span class="dot"></span>LIVE ${esc(e.detail || '')}</span><span class="muted">${esc(lgName(e.league))}</span></div>
        <div class="vs">${sides}<div class="mid"><span class="big">${e.hs ?? 0} - ${e.as ?? 0}</span></div>${sidesB}</div>
        ${e.scorers && e.scorers.length ? `<div class="line">${esc(e.scorers.map(s => `${s.name} ${s.min}`).join(', '))}</div>` : ''}</a>`;
    }
    const round = !e.cup && e.round ? ` · ${e.round}` : '';
    return `<a class="hero" href="${matchLink(e)}" target="_blank" rel="noopener"><div class="head"><span class="l">${I.cal}Next · ${esc(lgShort(e.league))}${esc(round)}</span><span class="pill">${e.isHome ? 'Home' : 'Away'}</span></div>
      <div class="vs">${sides}<div class="mid"><span class="big">${fTime(e.date)}</span><span class="s">${esc(fDay(e.date))}</span><span class="s">${esc(countdown(e.date))}</span></div>${sidesB}</div></a>`;
  }
  const scorerList = (e, mine) => (e.scorers && e.scorers.length
    ? e.scorers.map(s => `<div class="sc${s.teamId === mine ? ' me' : ''}">${crest(s.team, 16)}<span class="p">${esc(s.name)}</span><span class="m">${esc(s.min)}</span></div>`).join('')
    : `<div class="none">${e.scorers && !(+e.hs || +e.as) ? 'No goals' : 'Scorers not listed'}</div>`);
  function lastTile(D) {
    const e = D.last;
    if (!e) return '';
    return `<a class="tile" href="${matchLink(e)}" target="_blank" rel="noopener">${head(I.hist, 'Last result', `<span style="display:flex;align-items:center;gap:6px"><span class="muted">${esc(e.cup || 'FT')} · ${esc(fDay(e.date))}</span>${e.res ? `<span class="badge ${e.res}">${e.res}</span>` : ''}</span>`)}
      <div class="result"><div class="score">${crest(e.home, 30)}<span class="n">${e.hs ?? '-'} - ${e.as ?? '-'}</span>${crest(e.away, 30)}</div><div class="scorers">${scorerList(e, D.team.id)}</div></div></a>`;
  }
  function minis(D) {
    const form = D.form.length ? `<div class="form">${D.form.map(r => `<i class="${r}">${r}</i>`).join('')}</div>` : '<span class="none">No matches yet</span>';
    const top = D.top ? `<div class="stat"><b>${esc(D.top.name)}</b><em>${D.top.goals ?? ''}</em></div>` : '<span class="none">No goals yet</span>';
    return `<div class="row2"><div class="tile">${head(I.act, 'Form')}${form}</div><div class="tile">${head(I.user, 'Top scorer')}${top}</div></div>`;
  }
  function tableRows(rows, mineIds) {
    return `<div class="tbl"><div class="tr h"><span>#</span><span>Club</span><span class="r">P</span><span class="r">GD</span><span class="r">Pts</span></div>${rows.map(r => `<div class="tr${mineIds.includes(r.team.id) ? ' me' : ''}"><span>${r.rank}</span><span class="t">${crest(r.team, 20)}<span>${esc(r.team.name)}</span></span><span class="r">${r.gp ?? ''}</span><span class="r">${esc(r.gd)}</span><span class="pts">${r.pts ?? ''}</span></div>`).join('')}</div>`;
  }
  function tableTile(D) {
    if (!D.table || !D.table.length) return '';
    const i = Math.max(0, D.table.findIndex(r => r.team.id === D.team.id));
    const from = Math.max(0, Math.min(i - 2, D.table.length - 5));
    return `<div class="tile">${head(I.list, `${lgName(D.league)} table`, `<button class="link" data-table="${esc(D.league)}">See all</button>`)}${tableRows(D.table.slice(from, from + 5), [D.team.id])}</div>`;
  }
  const skeleton = () => `<div class="skel" style="height:172px"></div><div class="skel" style="height:130px"></div><div class="row2"><div class="skel" style="height:84px"></div><div class="skel" style="height:84px"></div></div><div class="skel" style="height:210px"></div>`;
  const errorBox = msg => `<div class="tile err"><b>Couldn't load the latest data</b>${esc(msg)}<div style="margin-top:12px"><button class="fchip on" data-act="refresh" style="margin:0 auto">Try again</button></div></div>`;

  // ---------- pages ----------
  async function home(force) {
    const t = teamOf(state.team);
    if (!t) { state.tab = 'teams'; return render(); }
    const cached = state.clubs[t.id];
    view.innerHTML = topBar(t.name, cached && cached.d.me ? `${lgName(t.league)} · ${ordinal(cached.d.me.rank)} · ${cached.d.me.pts} pts` : lgName(t.league)) + rail() + (cached ? homeBody(cached.d) : skeleton());
    try {
      const D = await getClub(t.id, force);
      if (state.tab !== 'home' || state.team !== t.id) return;
      view.innerHTML = topBar(t.name, D.me ? `${lgName(t.league)} · ${ordinal(D.me.rank)} · ${D.me.pts} pts` : lgName(t.league)) + rail() + homeBody(D);
      schedule(D.live ? 60 : 300);
      warmOthers();
    } catch (e) {
      if (!cached) view.innerHTML = topBar(t.name, lgName(t.league)) + rail() + errorBox('Check your internet connection.');
      schedule(120);
    }
  }
  const homeBody = D => hero(D) + lastTile(D) + minis(D) + tableTile(D);

  async function matches(force) {
    const chips = `<div class="chips"><button class="fchip${state.filter === 'all' ? ' on' : ''}" data-filter="all">All</button>${S.teams.map(t => `<button class="fchip${state.filter === t.id ? ' on' : ''}" data-filter="${esc(t.id)}">${crest({ ...t, color: (FD.CREST[t.id] || [])[1] }, 20)}${esc(t.abbr || t.name)}</button>`).join('')}</div>`;
    const ids = state.filter === 'all' ? S.teams.map(t => t.id) : [state.filter];
    const filter = state.filter;
    const still = () => state.tab === 'matches' && state.filter === filter;
    const mine = new Set(S.teams.map(t => t.id));
    const side = (t, r) => `<span class="tm${r ? ' r' : ''}${mine.has(t.id) ? ' mine' : ''}">${r ? `<span>${esc(t.name)}</span>${crest(t, 26)}` : `${crest(t, 26)}<span>${esc(t.name)}</span>`}</span>`;
    const scorersLine = e => (e.scorers && e.scorers.length ? `<div class="line">${esc(e.scorers.map(s => `${s.name} ${s.min}`).join(', '))}</div>` : '');
    const card = (e, kind) => {
      if (kind === 'live') return `<a class="tile mc live" href="${matchLink(e)}" target="_blank" rel="noopener"><div class="head"><span class="livet"><span class="dot"></span>LIVE ${esc(e.detail)}</span><span class="muted">${esc(lgName(e.league))}</span></div><div class="mrow">${side(e.home)}<span class="sv">${e.hs ?? 0} - ${e.as ?? 0}</span>${side(e.away, 1)}</div>${scorersLine(e)}</a>`;
      if (kind === 'up') return `<a class="tile mc" href="${matchLink(e)}" target="_blank" rel="noopener"><div class="head"><span class="muted">${esc(lgName(e.league))} · ${esc(fDay(e.date))}</span><span class="muted">${esc(countdown(e.date))}</span></div><div class="mrow">${side(e.home)}<span class="tv">${fTime(e.date)}</span>${side(e.away, 1)}</div></a>`;
      return `<a class="tile mc" href="${matchLink(e)}" target="_blank" rel="noopener"><div class="head"><span class="muted">FT · ${esc(lgName(e.league))} · ${esc(fDay(e.date))}</span>${e.res ? `<span class="badge ${e.res}">${e.res}</span>` : ''}</div><div class="mrow">${side(e.home)}<span class="sv">${e.hs ?? '-'} - ${e.as ?? '-'}</span>${side(e.away, 1)}</div>${scorersLine(e)}</a>`;
    };
    const build = ds => {
      const seen = new Set();
      const uniq = arr => arr.filter(e => { if (!e) return false; const k2 = e.home.id + '-' + e.away.id + '-' + e.date.toISOString().slice(0, 10); if (seen.has(e.id) || seen.has(k2)) return false; seen.add(e.id); seen.add(k2); return true; });
      return {
        live: uniq(ds.map(d => d.live)),
        up: uniq(ds.flatMap(d => d.upcoming.slice(0, 2))).sort((a, b) => a.date - b.date),
        res: uniq(ds.flatMap(d => d.results.slice(0, 3))).sort((a, b) => b.date - a.date),
      };
    };
    const draw = m => {
      let html = topBar('Matches', 'All your clubs') + chips;
      if (m.live.length) html += `<div class="day">LIVE NOW</div>` + m.live.map(e => card(e, 'live')).join('');
      if (m.up.length) html += `<div class="day">COMING UP</div>` + m.up.map(e => card(e, 'up')).join('');
      if (m.res.length) html += `<div class="day">RESULTS</div>` + m.res.map(e => card(e, 'res')).join('');
      view.innerHTML = html;
    };
    // Saved data first, then fresh data, then the goal scorers as they arrive.
    const saved = ids.map(id => state.clubs[id] && state.clubs[id].d).filter(Boolean);
    if (saved.length === ids.length) draw(build(saved));
    else view.innerHTML = topBar('Matches', 'All your clubs') + chips + `<div class="skel" style="height:120px"></div><div class="skel" style="height:90px"></div>`;
    const ds = (await Promise.all(ids.map(id => getClub(id, force).catch(() => (state.clubs[id] || {}).d || null)))).filter(Boolean);
    if (!still()) return;
    if (!ds.length) { view.innerHTML = topBar('Matches', 'All your clubs') + chips + errorBox('Check your internet connection.'); return; }
    const m = build(ds);
    draw(m);
    schedule(m.live.length ? 60 : 300);
    const missing = m.res.filter(e => !e.scorers);
    if (!missing.length) return;
    await Promise.all(missing.map(async e => { try { await FD.matchDetails(e, await FD.lookupFor(e.league), 720); } catch (x) { /* skip */ } }));
    if (still()) draw(m);
  }

  async function table(force) {
    const lgs = [...new Set([...S.teams.map(t => t.league), ...S.comps])].filter(l => !FD.NO_TABLE.has(l));
    if (!state.tableLg || !lgs.includes(state.tableLg)) state.tableLg = (teamOf(state.team) || S.teams[0] || {}).league || lgs[0];
    const chips = `<div class="chips">${lgs.map(l => `<button class="fchip${l === state.tableLg ? ' on' : ''}" data-lg="${esc(l)}">${esc(lgName(l))}</button>`).join('')}</div>`;
    view.innerHTML = topBar('Table', lgName(state.tableLg)) + chips + `<div class="skel" style="height:520px"></div>`;
    const lg = state.tableLg;
    try {
      if (force) await FD.getJSON('https://site.api.espn.com/apis/v2/sports/soccer/' + lg + '/standings', 0, true);
      const rows = await FD.standings(lg, S.teams.map(t => t.id));
      if (state.tab !== 'table' || state.tableLg !== lg) return;
      view.innerHTML = topBar('Table', lgName(lg)) + chips + `<div class="tile">${tableRows(rows, S.teams.map(t => t.id))}</div>`;
    } catch (e) {
      view.innerHTML = topBar('Table', lgName(lg)) + chips + errorBox('Check your internet connection.');
    }
  }

  let searchTimer = null;
  const KLABEL = { league: 'League', cup: 'Club cup', nation: 'National teams' };
  const KGROUP = { league: 'Leagues', cup: 'Club cups', nation: 'National teams' };
  const kb = (k, d) => `<span class="kb ${k}" style="--s:${d}px">${k === 'league' ? I.list : k === 'cup' ? I.cup : I.globe}</span>`;
  const norm = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  async function teams() {
    const list = S.teams.map(t => `<div class="trow">${crest({ ...t, color: (FD.CREST[t.id] || [])[1] }, 34)}<span class="nm"><b>${esc(t.name)}</b><small>${esc(lgName(t.league))}</small></span>
      <button class="sbtn${S.fav === t.id ? ' fav' : ''}" data-fav="${esc(t.id)}" aria-label="Make favourite">${I.star}</button>
      <button class="sbtn" data-del="${esc(t.id)}" aria-label="Remove" ${S.teams.length < 2 ? 'disabled' : ''}>${I.x}</button></div>`).join('');
    view.innerHTML = topBar('Teams', 'Clubs you follow') +
      `<div class="tile">${list}</div>` +
      `<div class="tile">${head(I.plus.replace('<svg', '<svg class="ic"'), 'Add a club')}<label class="search">${I.search}<input id="q" type="search" aria-label="Search team or country" placeholder="Search team or country" autocomplete="off" value="${esc(state.query)}"></label><div id="results"></div></div>` +
      `<div class="tile">${head(I.cup, 'Competitions')}<label class="search" id="cField">${I.search}<input id="cq" type="search" aria-label="Search competition" placeholder="Search competition" autocomplete="off" value="${esc(state.cquery)}"><button class="clr${state.copen ? '' : ' hide'}" id="cClr" aria-label="Close">${I.x}</button></label><div id="cResults"></div><div class="cchips" id="cChips"></div></div>` +
      `<div class="tile">${head(I.auto.replace('<svg', '<svg class="ic"'), 'Theme')}<div class="seg">${['auto', 'light', 'dark'].map(m => `<button class="${S.theme === m ? 'on' : ''}" data-setTheme="${m}" aria-label="${m}">${I[m === 'light' ? 'sun' : m === 'dark' ? 'moon' : 'auto']}</button>`).join('')}</div></div>` +
      `<div class="note">Data: ESPN public scores feed. Times in your phone's time zone.</div>`;
    const q = document.getElementById('q');
    q.addEventListener('input', () => { state.query = q.value; clearTimeout(searchTimer); searchTimer = setTimeout(showResults, 150); });
    const cq = document.getElementById('cq');
    cq.addEventListener('focus', () => { state.copen = true; showComps(); });
    cq.addEventListener('input', () => { state.cquery = cq.value; state.copen = true; showComps(); });
    cq.addEventListener('keydown', e => { if (e.key === 'Enter') { const h = compHits(); if (h[0] && state.cquery.trim()) toggleComp(h[0].id); state.cquery = ''; cq.value = ''; showComps(); } });
    document.getElementById('cResults').addEventListener('mousedown', e => e.preventDefault());
    q.addEventListener('focus', () => { if (state.copen) { state.copen = false; state.cquery = ''; cq.value = ''; showComps(); } });
    showResults();
    showComps();
    [...S.comps, ...FD.NATION_POOL].forEach(lg => FD.leagueTeams(lg).catch(() => null)); // ready before you type
  }
  function compHits() {
    const q = norm(state.cquery.trim());
    if (!q) return FD.COMPS;
    const words = q.split(/\s+/);
    const score = c => { const n = norm(c.name); return n.split(/[^a-z0-9]+/).includes(q) ? 2 : n.startsWith(q) ? 1 : 0; };
    return FD.COMPS.filter(c => { const h = norm(`${c.name} ${c.short} ${c.kw || ''}`); return words.every(w => h.includes(w)); }).sort((a, b) => score(b) - score(a));
  }
  function showComps() {
    const box = document.getElementById('cResults'), chips = document.getElementById('cChips');
    if (!box) return;
    document.getElementById('cClr').classList.toggle('hide', !state.copen);
    const row = c => { const on = S.comps.includes(c.id); return `<div class="trow crow${on ? ' on' : ''}" data-comp="${c.id}">${kb(c.k, 34)}<span class="nm"><b>${esc(c.name)}</b><small>${KLABEL[c.k]}</small></span><span class="pk">${on ? I.check : I.plus}</span></div>`; };
    if (!state.copen) box.innerHTML = '';
    else {
      const hits = compHits();
      box.innerHTML = !hits.length ? `<div class="note">No competition found.</div>`
        : state.cquery.trim() ? hits.map(row).join('')
          : ['league', 'cup', 'nation'].map(k => `<div class="grp">${KGROUP[k]}</div>${hits.filter(c => c.k === k).map(row).join('')}`).join('');
    }
    chips.innerHTML = S.comps.map(id => FD.COMPS.find(c => c.id === id)).filter(Boolean).map(c => `<span class="cchip">${kb(c.k, 24)}<span>${esc(c.name)}</span><button class="x" data-rmcomp="${c.id}" aria-label="Remove">${I.x}</button></span>`).join('');
  }
  function toggleComp(id) {
    S.comps = S.comps.includes(id) ? S.comps.filter(x => x !== id) : [...S.comps, id];
    save(); FD.dropSnaps(); Object.values(state.clubs).forEach(c => { c.at = 0; }); warmed = false;
    showComps(); showResults();
  }
  // Teams of every competition you picked, best match first.
  async function showResults() {
    const box = document.getElementById('results');
    if (!box) return;
    const q = norm(state.query.trim());
    if (!q) { box.innerHTML = ''; return; }
    // Your competitions first, then lists that hold almost every national team, so countries can always be found.
    const pool = FD.NATION_POOL.filter(lg => !S.comps.includes(lg));
    const lists = await Promise.all([...S.comps, ...pool].map(lg => FD.leagueTeams(lg).then(l => [lg, l]).catch(() => [lg, pool.includes(lg) ? [] : null])));
    if (norm(state.query.trim()) !== q || !document.getElementById('results')) return;
    const have = new Set(S.teams.map(t => t.id)), best = {}, rank = { league: 0, nation: 1, cup: 2 };
    for (const [lg, l] of lists) for (const t of l || []) {
      if (have.has(t.id) || !norm(`${t.full} ${t.name} ${t.abbr}`).includes(q)) continue;
      const r = (pool.includes(lg) ? 10000 : 0) + (rank[FD.KIND[lg]] ?? 3) * 100 + FD.COMPS.findIndex(c => c.id === lg);
      if (!best[t.id] || r < best[t.id].r) best[t.id] = { t, r };
    }
    const hits = Object.values(best).sort((a, b) => (norm(b.t.name).startsWith(q) ? 1 : 0) - (norm(a.t.name).startsWith(q) ? 1 : 0) || a.r - b.r).map(x => x.t).slice(0, 12);
    const failed = lists.filter(([, l]) => !l).map(([lg]) => lgName(lg));
    box.innerHTML = (hits.map(t => `<div class="trow">${crest(FD.mkTeam({ id: t.id, shortDisplayName: t.name, abbreviation: t.abbr, color: t.color, alternateColor: t.alt }), 30)}<span class="nm"><b>${esc(t.name)}</b><small>${esc(lgName(t.league))}</small></span><button class="sbtn add" data-add="${esc(t.id)}" data-addlg="${esc(t.league)}" data-addname="${esc(t.name)}" data-addabbr="${esc(t.abbr)}" aria-label="Add">${I.plus}</button></div>`).join('')
      || `<div class="note">No team or country found.</div>`)
      + (failed.length ? `<div class="note">Couldn't load ${esc(failed.join(', '))}. Check your internet connection.</div>` : '');
  }

  // ---------- routing and refresh ----------
  let timer = null;
  function schedule(sec) { clearTimeout(timer); timer = setTimeout(() => { if (!document.hidden) render(true); }, sec * 1000); }
  let lastRender = 0;
  async function render(force) {
    lastRender = Date.now();
    document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === state.tab));
    const u = new URL(location.href);
    u.searchParams.set('tab', state.tab);
    if (state.team) u.searchParams.set('team', state.team);
    history.replaceState(null, '', u);
    if (state.tab === 'home') return home(force);
    if (state.tab === 'matches') return matches(force);
    if (state.tab === 'table') return table(force);
    return teams();
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastRender > 120000) render(true); });

  document.addEventListener('click', async ev => {
    const crow = ev.target.closest('.crow');
    if (crow) return toggleComp(crow.dataset.comp);
    if (state.copen && !ev.target.closest('#cField') && !ev.target.closest('#cResults') && !ev.target.closest('#cChips')) { state.copen = false; state.cquery = ''; const cq = document.getElementById('cq'); if (cq) cq.value = ''; showComps(); }
    const b = ev.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.tab) { state.tab = d.tab; window.scrollTo(0, 0); return render(); }
    if (d.club) { state.team = d.club; return render(); }
    if (d.filter) { state.filter = d.filter; return render(); }
    if (d.lg) { state.tableLg = d.lg; return render(); }
    if (d.table) { state.tableLg = d.table; state.tab = 'table'; window.scrollTo(0, 0); return render(); }
    if (d.rmcomp) return toggleComp(d.rmcomp);
    if (b.id === 'cClr') { ev.preventDefault(); const cq = document.getElementById('cq'); if (state.cquery) { state.cquery = ''; cq.value = ''; cq.focus(); } else { state.copen = false; cq.blur(); } return showComps(); }
    if (d.fav) { S.fav = d.fav; save(); return render(); }
    if (d.del) { if (S.teams.length < 2) return; S.teams = S.teams.filter(t => t.id !== d.del); if (S.fav === d.del) S.fav = S.teams[0].id; if (state.team === d.del) state.team = S.fav; save(); return render(); }
    if (d.add) { S.teams.push({ id: d.add, league: d.addlg, name: d.addname, abbr: d.addabbr }); save(); state.query = ''; return render(); }
    if (d.settheme) { S.theme = d.settheme; save(); applyTheme(); return render(); }
    if (d.act === 'theme') { S.theme = S.theme === 'auto' ? 'light' : S.theme === 'light' ? 'dark' : 'auto'; save(); applyTheme(); b.innerHTML = S.theme === 'dark' ? I.moon : S.theme === 'light' ? I.sun : I.auto; return; }
    if (d.act === 'refresh') { if (state.busy) return; state.busy = true; b.classList.add('spin'); try { await render(true); } finally { state.busy = false; document.querySelectorAll('[data-act="refresh"]').forEach(x => x.classList.remove('spin')); } }
  });

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    // A new version takes over: reload once so you see it now, not on the next open.
    const hadSW = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadSW && !reloaded) { reloaded = true; location.reload(); } });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
  }
  render();
})();
