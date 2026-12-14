/* Football data from ESPN's free public feed (no key). Shared by the app pages. */
(function () {
  const SITE = 'https://site.api.espn.com/apis/site/v2/sports/soccer/';
  const CORE = 'https://site.api.espn.com/apis/v2/sports/soccer/';
  // Every competition you can pick. k: league, cup (club cup) or nation (national teams).
  // nt: no table for it. kw: extra words the search matches.
  const COMPS = [
    { id: 'esp.1', name: 'La Liga', short: 'La Liga', k: 'league', kw: 'spain laliga' },
    { id: 'eng.1', name: 'Premier League', short: 'EPL', k: 'league', kw: 'england epl' },
    { id: 'ita.1', name: 'Serie A', short: 'Serie A', k: 'league', kw: 'italy' },
    { id: 'ger.1', name: 'Bundesliga', short: 'Bundesliga', k: 'league', kw: 'germany' },
    { id: 'fra.1', name: 'Ligue 1', short: 'Ligue 1', k: 'league', kw: 'france' },
    { id: 'ned.1', name: 'Eredivisie', short: 'Eredivisie', k: 'league', kw: 'netherlands holland dutch' },
    { id: 'por.1', name: 'Primeira Liga', short: 'Liga Portugal', k: 'league', kw: 'portugal' },
    { id: 'eng.2', name: 'Championship', short: 'Championship', k: 'league', kw: 'england efl' },
    { id: 'sco.1', name: 'Scottish Premiership', short: 'SPFL', k: 'league', kw: 'scotland' },
    { id: 'bel.1', name: 'Belgian Pro League', short: 'Pro League', k: 'league', kw: 'belgium' },
    { id: 'tur.1', name: 'Super Lig', short: 'Super Lig', k: 'league', kw: 'turkey turkiye' },
    { id: 'ksa.1', name: 'Saudi Pro League', short: 'SPL', k: 'league', kw: 'saudi arabia roshn' },
    { id: 'mys.1', name: 'Malaysia Super League', short: 'MSL', k: 'league', kw: 'malaysia liga' },
    { id: 'jpn.1', name: 'J1 League', short: 'J1', k: 'league', kw: 'japan j.league' },
    { id: 'aus.1', name: 'A-League Men', short: 'A-League', k: 'league', kw: 'australia' },
    { id: 'usa.1', name: 'MLS', short: 'MLS', k: 'league', kw: 'usa america major league soccer' },
    { id: 'mex.1', name: 'Liga MX', short: 'Liga MX', k: 'league', kw: 'mexico' },
    { id: 'bra.1', name: 'Brasileirao', short: 'Brasileirao', k: 'league', kw: 'brazil serie a' },
    { id: 'arg.1', name: 'Argentine Primera', short: 'Primera', k: 'league', kw: 'argentina liga profesional' },
    { id: 'uefa.champions', name: 'Champions League', short: 'UCL', k: 'cup', kw: 'uefa ucl europe' },
    { id: 'uefa.europa', name: 'Europa League', short: 'UEL', k: 'cup', kw: 'uefa uel europe' },
    { id: 'uefa.europa.conf', name: 'Conference League', short: 'UECL', k: 'cup', kw: 'uefa uecl europe' },
    { id: 'uefa.super_cup', name: 'UEFA Super Cup', short: 'Super Cup', k: 'cup', nt: 1, kw: 'europe' },
    { id: 'fifa.cwc', name: 'Club World Cup', short: 'CWC', k: 'cup', kw: 'fifa' },
    { id: 'afc.champions', name: 'AFC Champions League Elite', short: 'ACL', k: 'cup', kw: 'asia acl' },
    { id: 'conmebol.libertadores', name: 'Copa Libertadores', short: 'Libertadores', k: 'cup', kw: 'conmebol south america' },
    { id: 'conmebol.sudamericana', name: 'Copa Sudamericana', short: 'Sudamericana', k: 'cup', kw: 'conmebol south america' },
    { id: 'concacaf.champions', name: 'Concacaf Champions Cup', short: 'CCC', k: 'cup', kw: 'north america' },
    { id: 'caf.champions', name: 'CAF Champions League', short: 'CAF CL', k: 'cup', kw: 'africa' },
    { id: 'eng.fa', name: 'FA Cup', short: 'FA Cup', k: 'cup', nt: 1, kw: 'england' },
    { id: 'eng.league_cup', name: 'Carabao Cup', short: 'Carabao', k: 'cup', nt: 1, kw: 'england league cup efl' },
    { id: 'eng.charity', name: 'Community Shield', short: 'Shield', k: 'cup', nt: 1, kw: 'england' },
    { id: 'esp.copa_del_rey', name: 'Copa del Rey', short: 'Copa', k: 'cup', nt: 1, kw: 'spain' },
    { id: 'esp.super_cup', name: 'Supercopa de Espana', short: 'Supercopa', k: 'cup', nt: 1, kw: 'spain super cup' },
    { id: 'ita.coppa_italia', name: 'Coppa Italia', short: 'Coppa', k: 'cup', nt: 1, kw: 'italy cup' },
    { id: 'ger.dfb_pokal', name: 'DFB-Pokal', short: 'Pokal', k: 'cup', nt: 1, kw: 'germany cup' },
    { id: 'fra.coupe_de_france', name: 'Coupe de France', short: 'Coupe', k: 'cup', nt: 1, kw: 'france cup' },
    { id: 'fifa.world', name: 'World Cup', short: 'WC', k: 'nation', kw: 'fifa' },
    { id: 'uefa.euro', name: 'Euro', short: 'Euro', k: 'nation', kw: 'uefa european championship' },
    { id: 'afc.asian.cup', name: 'Asian Cup', short: 'Asian Cup', k: 'nation', kw: 'afc asia' },
    { id: 'caf.nations', name: 'Africa Cup of Nations', short: 'AFCON', k: 'nation', kw: 'caf afcon' },
    { id: 'conmebol.america', name: 'Copa America', short: 'Copa America', k: 'nation', kw: 'conmebol south america' },
    { id: 'concacaf.gold', name: 'Gold Cup', short: 'Gold Cup', k: 'nation', kw: 'concacaf north america' },
    { id: 'aff.championship', name: 'ASEAN Championship', short: 'ASEAN', k: 'nation', kw: 'aff mitsubishi suzuki asia malaysia' },
    { id: 'uefa.nations', name: 'Nations League', short: 'UNL', k: 'nation', kw: 'uefa europe' },
    { id: 'fifa.worldq.afc', name: 'World Cup Qualifying: Asia', short: 'WCQ', k: 'nation', kw: 'afc qualifiers' },
    { id: 'fifa.worldq.uefa', name: 'World Cup Qualifying: Europe', short: 'WCQ', k: 'nation', kw: 'uefa qualifiers' },
    { id: 'fifa.worldq.conmebol', name: 'World Cup Qualifying: South America', short: 'WCQ', k: 'nation', kw: 'conmebol qualifiers' },
    { id: 'fifa.worldq.caf', name: 'World Cup Qualifying: Africa', short: 'WCQ', k: 'nation', kw: 'caf qualifiers' },
    { id: 'fifa.worldq.concacaf', name: 'World Cup Qualifying: Concacaf', short: 'WCQ', k: 'nation', kw: 'north america qualifiers' },
    { id: 'afc.cupq', name: 'Asian Cup Qualifying', short: 'ACQ', k: 'nation', kw: 'afc asia qualifiers' },
    { id: 'uefa.euroq', name: 'Euro Qualifying', short: 'Euro Q', k: 'nation', kw: 'uefa qualifiers' },
    { id: 'fifa.friendly', name: 'International Friendlies', short: 'Friendly', k: 'nation', nt: 1, kw: 'fifa friendly' },
    { id: 'fifa.wwc', name: "Women's World Cup", short: 'WWC', k: 'nation', kw: 'fifa women' },
  ];
  const LEAGUES = COMPS;
  const OLD_CUPS = ['uefa.champions', 'uefa.europa', 'uefa.europa.conf'];
  const KIND = Object.fromEntries(COMPS.map(l => [l.id, l.k]));
  const NO_TABLE = new Set(COMPS.filter(l => l.nt).map(l => l.id));
  const LEAGUE_NAME = Object.fromEntries(COMPS.map(l => [l.id, l.name]));
  const LEAGUE_SHORT = Object.fromEntries(COMPS.map(l => [l.id, l.short]));
  const CREST = {
    '83': ['BAR', '#A50044'], '86': ['RMA', '#1B4F9C'], '382': ['MCI', '#5FA8DC'],
    '363': ['CHE', '#034694'], '1068': ['ATM', '#CB3524'],
  };
  const PALETTE = ['#4F46E5', '#0D9488', '#D97706', '#2563EB', '#9333EA', '#DB2777', '#059669', '#B45309', '#0891B2', '#7C3AED', '#DC2626', '#475569'];

  const PREFIX = 'mc:cache:';
  const mem = {};
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

  // Cached fetch: fresh cache, else network, else stale cache.
  // Big feeds stay in memory only; the parsed club snapshot is what gets saved.
  async function getJSON(url, maxMinutes, force, memOnly) {
    const key = PREFIX + hash(url);
    let hit = mem[key];
    if (!hit) { try { hit = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { hit = null; } }
    if (hit && !force && (Date.now() - hit.t) / 60000 < maxMinutes) return hit.j;
    try {
      let r;
      try { r = await fetch(url, { cache: 'no-store' }); } catch (e) {
        // ESPN's servers sometimes hand back a stored copy that a web page isn't allowed to read; ask for a fresh one.
        r = await fetch(url + (url.includes('?') ? '&' : '?') + '_=' + Date.now(), { cache: 'no-store' });
      }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      const rec = { t: Date.now(), j };
      mem[key] = rec;
      if (!memOnly) { try { localStorage.setItem(key, JSON.stringify(rec)); } catch (e) { prune(); } }
      return j;
    } catch (e) {
      if (hit) return hit.j;
      throw e;
    }
  }
  function prune() {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(PREFIX)) keys.push(k); }
    keys.forEach(k => localStorage.removeItem(k));
  }

  // v3 saves team lists in a short form; clear the old full copies once.
  try { if (!localStorage.getItem('mc:v3')) { prune(); localStorage.setItem('mc:v3', '1'); } } catch (e) { /* private mode */ }

  const num = v => {
    if (v == null) return null;
    if (typeof v === 'object') v = v.displayValue != null ? v.displayValue : v.value;
    const n = parseFloat(v);
    return isNaN(n) ? null : n;
  };
  function lum(hex) {
    hex = String(hex || '').replace('#', '');
    if (!/^[0-9a-f]{6}$/i.test(hex)) return 1;
    const c = [0, 2, 4].map(i => parseInt(hex.substr(i, 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function crestColor(id, abbr, c1, c2) {
    if (CREST[id]) return CREST[id][1];
    for (const c of [c1, c2]) if (c && lum(c) < 0.45) return '#' + String(c).replace('#', '');
    return PALETTE[parseInt(hash(abbr || id || 'x'), 36) % PALETTE.length];
  }
  function mkTeam(raw, lookup) {
    raw = raw || {};
    const id = String(raw.id != null ? raw.id : '');
    const L = (lookup && lookup[id]) || {};
    const name = raw.shortDisplayName || L.name || raw.displayName || raw.name || '';
    const abbr = (CREST[id] && CREST[id][0]) || raw.abbreviation || L.abbr || name.slice(0, 3).toUpperCase();
    return { id, abbr, name: name || abbr, color: crestColor(id, abbr, raw.color || L.color, raw.alternateColor || L.alt) };
  }

  // Team list of a competition. Only the short list is saved, not the whole feed.
  const TEAMS_KEY = 'mc:teams2:';
  const TEAMS_MEM = {};
  const TEAMS_PENDING = {};
  // One request per competition at a time, however often it is asked for.
  function leagueTeams(lg) {
    if (TEAMS_MEM[lg]) return Promise.resolve(TEAMS_MEM[lg]);
    if (!TEAMS_PENDING[lg]) TEAMS_PENDING[lg] = loadTeams(lg).finally(() => { delete TEAMS_PENDING[lg]; });
    return TEAMS_PENDING[lg];
  }
  async function loadTeams(lg) {
    let hit = null;
    try { hit = JSON.parse(localStorage.getItem(TEAMS_KEY + lg) || 'null'); } catch (e) { hit = null; }
    // A list taken from the table can miss teams, so it is kept for an hour only.
    if (hit && Date.now() - hit.t < (hit.fb ? 3600000 : 7 * 24 * 3600000)) return (TEAMS_MEM[lg] = hit.l);
    try {
      let raw, fb = false;
      try {
        const j = await getJSON(SITE + lg + '/teams', 60, false, true);
        const arr = (((j.sports || [])[0] || {}).leagues || [])[0];
        raw = ((arr && arr.teams) || []).map(x => x.team).filter(Boolean);
      } catch (e) { raw = []; }
      if (!raw.length) {
        // ESPN's team list sometimes can't be read from a web page; the table lists the same teams.
        fb = true;
        const j = await getJSON(CORE + lg + '/standings', 60);
        const seen = new Set();
        raw = [j, ...(j.children || [])].flatMap(g => ((g.standings || {}).entries || []).map(x => x.team))
          .filter(t => t && t.id && !seen.has(t.id) && seen.add(t.id));
      }
      const l = raw.map(t => ({
        id: String(t.id), league: lg, name: t.shortDisplayName || t.displayName, full: t.displayName,
        abbr: (CREST[t.id] && CREST[t.id][0]) || t.abbreviation, color: t.color, alt: t.alternateColor,
      }));
      if (!l.length && hit) return (TEAMS_MEM[lg] = hit.l);
      if (l.length) { try { localStorage.setItem(TEAMS_KEY + lg, JSON.stringify({ t: Date.now(), l, fb })); } catch (e) { prune(); } }
      return (TEAMS_MEM[lg] = l);
    } catch (e) {
      if (hit) return (TEAMS_MEM[lg] = hit.l);
      throw e;
    }
  }
  const LOOKUPS = {};
  async function lookupFor(lg) {
    if (LOOKUPS[lg]) return LOOKUPS[lg];
    const map = {};
    try { (await leagueTeams(lg)).forEach(x => { map[x.id] = x; }); } catch (e) { /* names come from events */ }
    return (LOOKUPS[lg] = map);
  }

  function setResult(e) {
    const mine = e.isHome ? e.hs : e.as, theirs = e.isHome ? e.as : e.hs;
    e.res = mine == null || theirs == null ? null : mine > theirs ? 'W' : mine < theirs ? 'L' : 'D';
  }
  function parseEvent(ev, myId, lookup, lg) {
    const comp = (ev.competitions || [])[0] || {};
    const st = (comp.status && comp.status.type) || (ev.status && ev.status.type) || {};
    const cs = comp.competitors || [];
    const idOf = c => String(c.id != null ? c.id : (c.team && c.team.id));
    const me = cs.find(c => idOf(c) === myId);
    const op = cs.find(c => c !== me);
    if (!me || !op || !ev.date) return null;
    const home = cs.find(c => c.homeAway === 'home') || cs[0];
    const away = cs.find(c => c.homeAway === 'away') || cs[1];
    const team = c => mkTeam(c.team || { id: c.id }, lookup);
    const e = {
      id: String(ev.id), date: new Date(ev.date), league: (ev.league && ev.league.slug) || lg,
      state: st.state, completed: !!st.completed, detail: st.shortDetail || st.detail || '',
      home: team(home), away: team(away), hs: num(home.score), as: num(away.score),
      isHome: me.homeAway === 'home', opp: team(op), me: myId, scorers: null,
      round: (ev.week && ev.week.text) || '',
    };
    if (ev.league && ev.league.name && !LEAGUE_NAME[e.league]) LEAGUE_NAME[e.league] = ev.league.name;
    // A match outside the team's own league is labelled with its competition.
    e.cup = e.league !== lg ? (LEAGUE_SHORT[e.league] || (ev.league && (ev.league.abbreviation || ev.league.name)) || '') : '';
    setResult(e);
    return e;
  }
  const cleanName = a => (a ? (a.shortName || a.displayName || a.fullName || '').replace(/^([A-Z]\.\s*)+/, '').trim() : '');
  const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, '');

  async function matchDetails(e, lookup, ttl) {
    const days = [...new Set([ymd(new Date(e.date.getTime() - 5 * 3600000)), ymd(e.date)])];
    let ev = null;
    for (const d of days) {
      const j = await getJSON(`${SITE}${e.league}/scoreboard?dates=${d}`, ttl);
      ev = (j.events || []).find(x => String(x.id) === e.id);
      if (ev) break;
    }
    if (!ev) return e;
    const comp = (ev.competitions || [])[0] || {};
    const st = (comp.status && comp.status.type) || (ev.status && ev.status.type) || {};
    if (st.state) { e.state = st.state; e.completed = !!st.completed; e.detail = st.shortDetail || st.detail || e.detail; }
    for (const c of comp.competitors || []) {
      const s = num(c.score);
      if (s == null) continue;
      if (c.homeAway === 'home') e.hs = s; else if (c.homeAway === 'away') e.as = s;
    }
    setResult(e);
    const goals = (comp.details || []).filter(d => (d.scoringPlay || /goal/i.test((d.type && d.type.text) || '')) && !d.shootout);
    const list = [];
    for (const d of goals) {
      const tid = String((d.team && d.team.id) || '');
      const name = cleanName((d.athletesInvolved || [])[0]) || 'Goal';
      let min = (d.clock && d.clock.displayValue) || '';
      const kind = (d.type && d.type.text) || '';
      if (d.ownGoal || /own goal/i.test(kind)) min += ' OG';
      else if (d.penaltyKick || /penalty/i.test(kind)) min += ' P';
      const same = list.find(x => x.name === name && x.teamId === tid);
      if (same) same.min += ' ' + min;
      else list.push({ name, teamId: tid, team: tid === e.home.id ? e.home : tid === e.away.id ? e.away : mkTeam({ id: tid }, lookup), min });
    }
    e.scorers = list;
    return e;
  }

  // Table of a competition. With groups (World Cup, Euro), the group that has one of ids.
  async function standings(lg, ids) {
    const lookup = await lookupFor(lg);
    const j = await getJSON(CORE + lg + '/standings', 30);
    const want = new Set((ids || []).map(String));
    const groups = (j.children || []).map(c => c.standings).filter(Boolean);
    const group = groups.find(g => (g.entries || []).some(en => want.has(String((en.team || {}).id)))) || groups[0] || j.standings || {};
    const rows = (group.entries || []).map(en => {
      const s = {}, d = {};
      for (const x of en.stats || []) { s[x.name] = x.value != null ? x.value : num(x.displayValue); d[x.name] = x.displayValue; }
      const gd = s.pointDifferential;
      return {
        team: mkTeam(en.team, lookup), rank: s.rank, pts: s.points,
        gd: d.pointDifferential || (gd == null ? '' : (gd > 0 ? '+' : '') + gd),
        gf: s.pointsFor, ga: s.pointsAgainst, gp: s.gamesPlayed,
      };
    });
    rows.sort((a, b) => (a.rank == null ? 99 : a.rank) - (b.rank == null ? 99 : b.rank));
    rows.forEach((r, i) => { if (r.rank == null) r.rank = i + 1; });
    return rows;
  }

  async function topScorer(lg, myId) {
    const j = await getJSON(SITE + lg + '/statistics', 360);
    const cat = (j.stats || []).find(s => /goal/i.test(s.name || '')) || (j.stats || [])[0];
    const L = (cat && cat.leaders) || [];
    const tid = l => String((l.athlete && l.athlete.team && l.athlete.team.id) || (l.team && l.team.id) || '');
    const mine = L.find(l => tid(l) === myId);
    if (!mine) return null;
    return { name: cleanName(mine.athlete), goals: num(mine.value) };
  }

  // Everything the club page needs for one club: league and cup matches together.
  async function club(t, force, comps) {
    const lg = t.league, id = t.id, now = Date.now();
    const sched = (q, ttl) => getJSON(`${SITE}all/teams/${id}/schedule${q}`, force ? 0 : ttl, false, true)
      .catch(() => getJSON(`${SITE}${lg}/teams/${id}/schedule${q}`, force ? 0 : ttl, false, true))
      .catch(() => null);
    const [lookup, past, fut] = await Promise.all([lookupFor(lg), sched('', 15), sched('?fixture=true', 120)]);
    if (!past && !fut) throw new Error('offline');
    // Clubs: their league plus the competitions you picked. National teams: every match.
    const nation = KIND[lg] === 'nation';
    const show = new Set([lg, ...(comps || [])]);
    const byId = {};
    for (const ev of [...((past && past.events) || []), ...((fut && fut.events) || [])]) {
      const e = parseEvent(ev, id, lookup, lg);
      if (e && (nation || show.has(e.league)) && (!byId[e.id] || e.completed)) byId[e.id] = e;
    }
    const evs = Object.values(byId);
    const hot = evs.find(e => !(e.state === 'post' && e.completed) && e.date.getTime() <= now + 5 * 60000 && e.date.getTime() >= now - 3 * 3600000);
    const done0 = evs.filter(e => e.state === 'post' && e.completed).sort((a, b) => b.date - a.date);
    const last0 = done0[0];
    const out = {
      team: mkTeam({ id, shortDisplayName: t.name, abbreviation: t.abbr }, lookup),
      league: lg, live: null, next: null, upcoming: [], last: null, results: [], form: [],
      table: null, me: null, top: null,
    };
    // Scores, table and top scorer all load at the same time.
    await Promise.all([
      hot ? matchDetails(hot, lookup, 1).catch(() => null) : null,
      last0 && last0 !== hot ? matchDetails(last0, lookup, now - last0.date.getTime() < 6 * 3600000 ? 10 : 720).catch(() => null) : null,
      NO_TABLE.has(lg) ? null : standings(lg, [id]).then(tb => { out.table = tb; out.me = tb.find(r => r.team.id === id) || null; }).catch(() => null),
      topScorer(lg, id).then(x => { out.top = x; }).catch(() => null),
    ]);
    const live = evs.find(e => e.state === 'in') || null;
    const done = evs.filter(e => e.state === 'post' && e.completed).sort((a, b) => b.date - a.date);
    const upcoming = evs.filter(e => e.state === 'pre' && e.date.getTime() > now - 3 * 3600000 && e !== live).sort((a, b) => a.date - b.date);
    const last = done[0] || null;
    if (last && !last.scorers && last !== last0) { try { await matchDetails(last, lookup, 10); } catch (e) { /* no scorers */ } }
    Object.assign(out, { live, next: upcoming[0] || null, upcoming, last, results: done, form: done.slice(0, 5).reverse().map(e => e.res).filter(Boolean) });
    return out;
  }

  // Saved copy of each club page, shown at once on the next open.
  const SNAP = 'mc:snap:';
  function saveSnap(id, d) {
    const small = { ...d, results: d.results.slice(0, 8), upcoming: d.upcoming.slice(0, 6) };
    try { localStorage.setItem(SNAP + id, JSON.stringify({ t: Date.now(), d: small })); } catch (e) { prune(); }
  }
  function loadSnap(id) {
    try {
      const r = JSON.parse(localStorage.getItem(SNAP + id) || 'null', (k, v) => (k === 'date' && typeof v === 'string' ? new Date(v) : v));
      if (!r || !r.d) return null;
      const d = r.d, byId = {};
      [...d.results, ...d.upcoming].forEach(e => { byId[e.id] = e; });
      if (d.last && byId[d.last.id]) d.last = byId[d.last.id];
      if (d.next && byId[d.next.id]) d.next = byId[d.next.id];
      return r;
    } catch (e) { return null; }
  }
  function dropSnaps() {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(SNAP)) keys.push(k); }
    keys.forEach(k => localStorage.removeItem(k));
  }

  window.FD = { NATION_POOL: ['fifa.world', 'fifa.worldq.uefa', 'fifa.worldq.afc', 'fifa.worldq.caf', 'fifa.worldq.conmebol', 'fifa.worldq.concacaf', 'afc.cupq', 'aff.championship'], LEAGUES, COMPS, KIND, NO_TABLE, OLD_CUPS, saveSnap, loadSnap, dropSnaps, LEAGUE_NAME, LEAGUE_SHORT, CREST, getJSON, leagueTeams, lookupFor, matchDetails, standings, club, mkTeam };
})();
