// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: futbol;

/*
  Tiles Football widget  v1.5
  Next match, last result with goal scorers, league table, form and stats
  for your teams. Data: ESPN public scores feed (free, no key).

  Run it inside Scriptable to open the menu (setup, previews, refresh).
  Widget parameter (optional, long press the widget > Edit Widget):
    a team name or code, plus "next" or "last", for example:  Man City, last
*/

const APP = 'TilesFootball';
const VERSION = '1.6'; // TILES_FOOTBALL_SCRIPT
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
const LEAGUE_SHORT = Object.fromEntries(COMPS.map(l => [l.id, l.short]));
const LEAGUE_NAME = Object.fromEntries(COMPS.map(l => [l.id, l.name]));
const SITE = 'https://site.api.espn.com/apis/site/v2/sports/soccer/';
const CORE = 'https://site.api.espn.com/apis/v2/sports/soccer/';

// Badge code and colour for a few clubs (ESPN team id). Others use ESPN colours.
const CREST = {
  '83': ['BAR', '#A50044'], '86': ['RMA', '#1B4F9C'], '382': ['MCI', '#5FA8DC'],
  '363': ['CHE', '#034694'], '1068': ['ATM', '#CB3524'],
};
const PALETTE = ['#4F46E5', '#0D9488', '#D97706', '#2563EB', '#9333EA', '#DB2777', '#059669', '#B45309', '#0891B2', '#7C3AED', '#DC2626', '#475569'];

const DEFAULTS = {
  v: 3,
  leagues: ['esp.1', 'eng.1', ...OLD_CUPS],
  teams: [
    { id: '83', league: 'esp.1', name: 'Barcelona', full: 'Barcelona', abbr: 'BAR' },
    { id: '86', league: 'esp.1', name: 'Real Madrid', full: 'Real Madrid', abbr: 'RMA' },
    { id: '382', league: 'eng.1', name: 'Man City', full: 'Manchester City', abbr: 'MCI' },
  ],
  fav: '83',
  pick: 'auto', // club on a widget with no Parameter: 'auto' or a team id
  show: { next: true, last: true, standings: true, scorers: true, form: true, goals: false, topScorer: false },
  size: 'large',
  theme: 'auto',
};
const RECENT_HOURS = 20; // after a match, small and medium widgets show the result for this long

// ---------- storage and network ----------

const fm = FileManager.local();
const DIR = fm.joinPath(fm.documentsDirectory(), APP);
const CACHE = fm.joinPath(fm.cacheDirectory(), APP);
for (const d of [DIR, CACHE]) if (!fm.fileExists(d)) fm.createDirectory(d, true);
const SETTINGS = fm.joinPath(DIR, 'settings.json');
const LOGO_DIR = fm.joinPath(DIR, 'logos');
if (!fm.fileExists(LOGO_DIR)) fm.createDirectory(LOGO_DIR, true);
const LOGOS = {};
let FORCE = false;

const clone = o => JSON.parse(JSON.stringify(o));
function loadSettings() {
  try {
    if (fm.fileExists(SETTINGS)) {
      const s = JSON.parse(fm.readString(SETTINGS));
      // v2 adds the European cups: switch them on for existing setups.
      if ((s.v || 1) < 2) s.leagues = [...new Set([...(s.leagues || []), ...OLD_CUPS])];
      // v3: competitions come from the search list; keep only ones it knows.
      if ((s.v || 1) < 3) { s.leagues = (s.leagues || []).filter(l => KIND[l]); s.v = 3; }
      return { ...clone(DEFAULTS), ...s, show: { ...DEFAULTS.show, ...(s.show || {}) } };
    }
  } catch (e) { console.warn('settings: ' + e); }
  return clone(DEFAULTS);
}
const saveSettings = s => fm.writeString(SETTINGS, JSON.stringify(s));

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

// Cached JSON fetch. Serves fresh cache, else network, else stale cache.
async function getJSON(url, maxMinutes) {
  const p = fm.joinPath(CACHE, hash(url) + '.json');
  const has = fm.fileExists(p);
  if (has && !FORCE) {
    const age = (Date.now() - fm.modificationDate(p).getTime()) / 60000;
    if (age < maxMinutes) {
      try { return JSON.parse(fm.readString(p)); } catch (e) { /* refetch */ }
    }
  }
  try {
    const r = new Request(url);
    r.timeoutInterval = 12;
    const j = await r.loadJSON();
    const code = r.response && r.response.statusCode;
    if (code && code >= 400) throw new Error('HTTP ' + code);
    fm.writeString(p, JSON.stringify(j));
    return j;
  } catch (e) {
    if (has) {
      try { return JSON.parse(fm.readString(p)); } catch (_) { /* fall through */ }
    }
    throw e;
  }
}

// ---------- data ----------

function num(v) {
  if (v == null) return null;
  if (typeof v === 'object') v = v.displayValue != null ? v.displayValue : v.value;
  const n = parseFloat(v);
  return isNaN(n) ? null : n;
}

function lum(hex) {
  hex = String(hex || '').replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(hex)) return 1;
  const c = [0, 2, 4].map(i => parseInt(hex.substr(i, 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function crestColor(id, abbr, c1, c2) {
  if (CREST[id]) return CREST[id][1];
  for (const c of [c1, c2]) {
    if (c && lum(c) < 0.45) return '#' + String(c).replace('#', '');
  }
  return PALETTE[parseInt(hash(abbr || id || 'x'), 36) % PALETTE.length];
}

// Normalise a team from any ESPN payload.
function mkTeam(raw, lookup) {
  raw = raw || {};
  const id = String(raw.id != null ? raw.id : '');
  const L = lookup[id] || {};
  const name = raw.shortDisplayName || L.name || raw.displayName || raw.name || '';
  const abbr = (CREST[id] && CREST[id][0]) || raw.abbreviation || L.abbr || name.slice(0, 3).toUpperCase();
  return { id, abbr, name: name || abbr, color: crestColor(id, abbr, raw.color || L.color, raw.alternateColor || L.alt) };
}

async function leagueTeams(lg) {
  const j = await getJSON(SITE + lg + '/teams', 60 * 24 * 7);
  const arr = (((j.sports || [])[0] || {}).leagues || [])[0];
  return ((arr && arr.teams) || []).map(x => x.team).filter(Boolean).map(t => ({
    id: String(t.id), league: lg,
    name: t.shortDisplayName || t.displayName, full: t.displayName,
    abbr: (CREST[t.id] && CREST[t.id][0]) || t.abbreviation,
    color: t.color, alt: t.alternateColor,
  }));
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
    id: String(ev.id), date: new Date(ev.date),
    state: st.state, completed: !!st.completed, detail: st.shortDetail || st.detail || '',
    home: team(home), away: team(away), hs: num(home.score), as: num(away.score),
    isHome: me.homeAway === 'home', opp: team(op), me: myId, scorers: null,
    round: (ev.week && ev.week.text) || '',
    league: (ev.league && ev.league.slug) || lg,
  };
  if (ev.league && ev.league.name && !LEAGUE_NAME[e.league]) LEAGUE_NAME[e.league] = ev.league.name;
  // A match outside the team's own league is labelled with its competition.
  e.cup = e.league !== lg ? (LEAGUE_SHORT[e.league] || (ev.league && (ev.league.abbreviation || ev.league.name)) || '') : '';
  if (e.cup) e.round = e.cup;
  setResult(e);
  return e;
}

function setResult(e) {
  const mine = e.isHome ? e.hs : e.as, theirs = e.isHome ? e.as : e.hs;
  e.res = mine == null || theirs == null ? null : mine > theirs ? 'W' : mine < theirs ? 'L' : 'D';
}

function cleanName(a) {
  if (!a) return '';
  const n = a.shortName || a.displayName || a.fullName || '';
  return n.replace(/^([A-Z]\.\s*)+/, '').trim();
}

const ymd = d => d.toISOString().slice(0, 10).replace(/-/g, '');

// Goal scorers (and live status) for one match, from the league scoreboard.
async function matchDetails(e, lg, lookup, ttl) {
  // ESPN groups matches by US Eastern date; try that day, then the UTC day.
  const days = [...new Set([ymd(new Date(e.date.getTime() - 5 * 3600000)), ymd(e.date)])];
  let ev = null;
  for (const d of days) {
    const j = await getJSON(`${SITE}${lg}/scoreboard?dates=${d}`, ttl);
    ev = (j.events || []).find(x => String(x.id) === e.id);
    if (ev) break;
  }
  if (!ev) return;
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
}

// Table for a competition. With groups (World Cup, Euro), the group that has myId.
function pickGroup(j, myId) {
  const groups = (j.children || []).map(c => c.standings).filter(Boolean);
  if (!groups.length) return j.standings || {};
  return groups.find(g => (g.entries || []).some(en => String((en.team || {}).id) === String(myId))) || groups[0];
}
async function standings(lg, lookup, myId) {
  const j = await getJSON(CORE + lg + '/standings', 60);
  const group = pickGroup(j, myId);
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
  const pick = mine || L[0];
  if (!pick) return null;
  return { name: cleanName(pick.athlete), goals: num(pick.value), own: !!mine };
}

async function loadData(t, s) {
  const lg = t.league, id = t.id, now = Date.now();
  const lookup = {};
  // One feed holds the club's league and cup matches. The league feed is the fallback.
  const sched = (q, ttl) => getJSON(`${SITE}all/teams/${id}/schedule${q}`, ttl)
    .catch(() => getJSON(`${SITE}${lg}/teams/${id}/schedule${q}`, ttl))
    .catch(e => { console.warn(e); return null; });
  const [teamsList, past, fut] = await Promise.all([
    leagueTeams(lg).catch(e => { console.warn('teams: ' + e); return []; }),
    sched('', 30), sched('?fixture=true', 180),
  ]);
  teamsList.forEach(x => { lookup[x.id] = x; });
  if (!past && !fut) throw new Error('offline');

  // Clubs: their league plus the competitions you picked. National teams: every match.
  const nation = KIND[lg] === 'nation';
  const show = new Set([lg, ...(s.leagues || [])]);
  const byId = {};
  for (const ev of [...((past && past.events) || []), ...((fut && fut.events) || [])]) {
    const e = parseEvent(ev, id, lookup, lg);
    if (e && (nation || show.has(e.league)) && (!byId[e.id] || e.completed)) byId[e.id] = e;
  }
  const evs = Object.values(byId);

  // A match that should be on now: check it every few minutes.
  const hot = evs.find(e => !(e.state === 'post' && e.completed) && e.date.getTime() <= now + 5 * 60000 && e.date.getTime() >= now - 3 * 3600000);
  if (hot) { try { await matchDetails(hot, hot.league, lookup, 2); } catch (e) { console.warn(e); } }

  const live = evs.find(e => e.state === 'in') || null;
  const done = evs.filter(e => e.state === 'post' && e.completed).sort((a, b) => b.date - a.date);
  const next = evs.filter(e => e.state === 'pre' && e.date.getTime() > now - 3 * 3600000 && e !== live)
    .sort((a, b) => a.date - b.date)[0] || null;
  const last = done[0] || null;
  if (last && !last.scorers && (s.show.scorers || s.show.last)) {
    const fresh = now - last.date.getTime() < 6 * 3600000;
    try { await matchDetails(last, last.league, lookup, fresh ? 10 : 720); } catch (e) { console.warn(e); }
  }

  const D = {
    team: mkTeam({ id, shortDisplayName: t.name, abbreviation: t.abbr }, lookup),
    league: lg, leagueName: LEAGUE_NAME[lg] || '', next, last, live,
    form: done.slice(0, 5).reverse().map(e => e.res).filter(Boolean),
    table: null, me: null, top: null,
  };
  // Table and top scorer load side by side.
  await Promise.all([
    (s.show.standings || s.show.goals) && !NO_TABLE.has(lg) ? standings(lg, lookup, id).then(tb => {
      D.table = tb; D.me = tb.find(r => r.team.id === id) || null;
    }).catch(e => console.warn('table: ' + e)) : null,
    s.show.topScorer ? topScorer(lg, id).then(x => { D.top = x; }).catch(e => console.warn('top: ' + e)) : null,
  ]);

  // When to refresh next.
  let mins = 30;
  if (live) mins = 5;
  else if (next) {
    const until = (next.date.getTime() - now) / 60000;
    if (until < 30) mins = Math.max(3, Math.ceil(until) + 2);
  }
  D.refresh = new Date(now + mins * 60000);
  return D;
}

// ---------- club logos (downloaded once, kept on the phone) ----------

function shrink(img, px) {
  if (!img || !img.size || img.size.width <= px * 1.2) return img;
  const dc = new DrawContext();
  dc.size = new Size(px, px); dc.opaque = false; dc.respectScreenScale = false;
  dc.drawImageInRect(img, new Rect(0, 0, px, px));
  return dc.getImage();
}

async function loadLogo(id) {
  if (!id || LOGOS[id] !== undefined) return;
  const p = fm.joinPath(LOGO_DIR, id + '.png');
  if (fm.fileExists(p)) {
    try { LOGOS[id] = fm.readImage(p); if (LOGOS[id]) return; } catch (e) { /* download again */ }
  }
  LOGOS[id] = null;
  const urls = [
    `https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/${id}.png&w=96&h=96`,
    `https://a.espncdn.com/i/teamlogos/soccer/500/${id}.png`,
  ];
  for (const u of urls) {
    try {
      const r = new Request(u);
      r.timeoutInterval = 10;
      const img = shrink(await r.loadImage(), 96);
      if (img && img.size && img.size.width > 0) { fm.writeImage(p, img); LOGOS[id] = img; return; }
    } catch (e) { /* try next */ }
  }
}

function logoIds(D) {
  const ids = new Set();
  const add = t => { if (t && t.id) ids.add(t.id); };
  for (const e of [D.next, D.last, D.live]) {
    if (!e) continue;
    add(e.home); add(e.away);
    for (const g of e.scorers || []) add(g.team);
  }
  if (D.table) {
    const i = Math.max(0, D.table.findIndex(r => r.team.id === D.team.id));
    D.table.slice(Math.max(0, i - 4), i + 6).forEach(r => add(r.team));
  }
  return [...ids];
}

// ---------- look ----------

const PAL = {
  light: { bg: '#EEF0F6', tile: '#FFFFFF', fg: '#111827', sub: '#6B7280', accent: '#7C3AED', chip: '#F3EFFE', hi: '#F3EFFE', g1: '#7C3AED', g2: '#4F46E5' },
  dark: { bg: '#0C0D12', tile: '#1A1C24', fg: '#F3F4F6', sub: '#9CA3AF', accent: '#A78BFA', chip: '#2A2440', hi: '#2A2440', g1: '#6D28D9', g2: '#4338CA' },
};
const RES = { W: '#16A34A', D: '#94A3B8', L: '#DC2626' };
const LIVE = '#EF4444';
let THEME = 'auto';

function C(k) {
  const l = new Color(PAL.light[k]), d = new Color(PAL.dark[k]);
  return THEME === 'light' ? l : THEME === 'dark' ? d : Color.dynamic(l, d);
}
function grad() {
  const g = new LinearGradient();
  g.colors = [C('g1'), C('g2')];
  g.locations = [0, 1];
  g.startPoint = new Point(0, 0);
  g.endPoint = new Point(1, 1);
  return g;
}
function font(size, w) {
  switch (w) {
    case 'heavy': return Font.heavySystemFont(size);
    case 'bold': return Font.boldSystemFont(size);
    case 'semibold': return Font.semiboldSystemFont(size);
    case 'medium': return Font.mediumSystemFont(size);
    default: return Font.systemFont(size);
  }
}
function txt(p, s, size, weight, color, o = {}) {
  const t = p.addText(String(s));
  t.font = font(size, weight);
  t.textColor = color;
  t.lineLimit = o.lines || 1;
  if (o.scale) t.minimumScaleFactor = o.scale;
  if (o.opacity != null) t.textOpacity = o.opacity;
  return t;
}
function hstack(p, gap = 0) { const s = p.addStack(); s.layoutHorizontally(); s.centerAlignContent(); s.spacing = gap; return s; }
function vstack(p, gap = 0) { const s = p.addStack(); s.layoutVertically(); s.spacing = gap; return s; }
function sym(p, name, size, color) {
  const sf = SFSymbol.named(name) || SFSymbol.named('circle');
  sf.applyFont(font(size, 'semibold'));
  const i = p.addImage(sf.image);
  i.imageSize = new Size(size, size);
  i.tintColor = color;
  return i;
}
function chip(p, icon) {
  const s = hstack(p);
  s.size = new Size(22, 22); s.cornerRadius = 7; s.backgroundColor = C('chip');
  s.addSpacer(); sym(s, icon, 12, C('accent')); s.addSpacer();
  return s;
}
function crest(p, t, d, ring = false) {
  const img = LOGOS[t.id];
  const s = hstack(p);
  s.size = new Size(d, d);
  if (img) {
    if (ring) { s.cornerRadius = d / 2; s.backgroundColor = Color.white(); }
    s.addSpacer();
    const i = s.addImage(img);
    const k = Math.round(ring ? d * 0.68 : d);
    i.imageSize = new Size(k, k);
    s.addSpacer();
    return s;
  }
  s.cornerRadius = d / 2; s.backgroundColor = new Color(t.color);
  if (ring) { s.borderWidth = 2; s.borderColor = new Color('#FFFFFF', 0.9); }
  s.addSpacer();
  txt(s, d < 26 ? t.abbr.slice(0, 1) : t.abbr, Math.max(7, Math.round(d * (d < 26 ? 0.5 : 0.3))), 'heavy', Color.white(), { scale: 0.5 });
  s.addSpacer();
  return s;
}
function badge(p, text, color) {
  const s = hstack(p);
  s.setPadding(2, 6, 2, 6); s.cornerRadius = 6; s.backgroundColor = new Color(color);
  txt(s, text, 10, 'bold', Color.white());
  return s;
}
function resBadge(p, e) {
  if (e.state === 'in') return badge(p, 'LIVE', LIVE);
  if (e.res) return badge(p, e.res, RES[e.res]);
  return null;
}
function head(p, icon, label, right) {
  const h = hstack(p, 6);
  chip(h, icon);
  txt(h, label, 11, 'semibold', C('sub'), { scale: 0.8 });
  h.addSpacer();
  if (right) right(h);
  return h;
}
function tile(p, pad = 10) {
  const s = vstack(p);
  s.backgroundColor = C('tile'); s.cornerRadius = 16; s.setPadding(pad, pad, pad, pad);
  return s;
}
function centered(p, gap = 0) { const r = hstack(p, gap); r.addSpacer(); return r; }

// ---------- formatting ----------

const fTime = d => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(d);
function fDay(d) {
  const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day(d) - day(new Date())) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  const p = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).formatToParts(d);
  const g = t => (p.find(x => x.type === t) || {}).value || '';
  return `${g('weekday')} ${g('day')} ${g('month')}`;
}
function ordinal(n) {
  if (n == null) return '';
  const v = n % 100;
  return n + (v >= 11 && v <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th');
}
const score = e => (e.hs == null || e.as == null ? 'vs' : `${e.hs} - ${e.as}`);
const status = e => (e.state === 'in' ? e.detail || 'Live' : `${e.cup || 'FT'} · ${fDay(e.date)}`);
const resultOf = D => D.live || D.last;
// Taps open the My Clubs app on this club. Match cards inside the app open a Google search.
const APP_URL = 'https://najm5362hq-dot.github.io/football-widget/app/';
let TAP = null; // club shown in this widget
const appURL = (D, tab) => (D ? `${APP_URL}?team=${encodeURIComponent(D.team.id)}&lg=${encodeURIComponent(D.league)}&name=${encodeURIComponent(D.team.name)}&tab=${tab}` : null);
const matchURL = e => (e ? appURL(TAP, 'home') : null);
const teamURL = D => appURL(D, 'home');
const tableURL = D => appURL(D, 'table');

// ---------- tiles ----------

function nextTile(p, D, big) {
  const N = D.next, W = Color.white();
  const s = vstack(p);
  s.backgroundGradient = grad(); s.cornerRadius = 16;
  s.url = matchURL(N);
  s.setPadding(11, 12, 11, 12);
  const hd = hstack(s, 5);
  sym(hd, 'calendar', 11, W);
  txt(hd, N.cup ? `Next · ${N.cup}` : big && N.round ? `Next · ${N.round}` : 'Next', 11, 'semibold', W, { opacity: 0.9, scale: 0.8 });
  hd.addSpacer();
  const pill = hstack(hd); pill.setPadding(2, 7, 2, 7); pill.cornerRadius = 8; pill.backgroundColor = new Color('#FFFFFF', 0.18);
  txt(pill, N.isHome ? 'Home' : 'Away', 10, 'semibold', W);
  s.addSpacer();
  const crests = (row, d) => {
    crest(row, N.home, d, true);
    txt(row, 'vs', 11, 'bold', W, { opacity: 0.8 });
    crest(row, N.away, d, true);
  };
  if (big) {
    const r = hstack(s, 10);
    const c = hstack(r, 6); crests(c, 30);
    const nm = vstack(r, 1);
    txt(nm, `vs ${N.opp.name}`, 13, 'bold', W, { scale: 0.7 });
    txt(nm, LEAGUE_NAME[N.league] || D.leagueName, 11, 'medium', W, { opacity: 0.85 });
    const tm = vstack(r, 0);
    const a = hstack(tm); a.addSpacer(); txt(a, fTime(N.date), 22, 'heavy', W, { scale: 0.7 });
    const b = hstack(tm); b.addSpacer(); txt(b, fDay(N.date), 11, 'semibold', W, { opacity: 0.85 });
  } else {
    const r = hstack(s, 6); crests(r, 32);
    s.addSpacer();
    txt(s, fTime(N.date), 22, 'heavy', W, { scale: 0.7 });
    txt(s, fDay(N.date), 12, 'semibold', W, { opacity: 0.85 });
  }
  return s;
}

function scorerRows(p, e, max, size, rowH) {
  const list = e.scorers || [];
  if (!list.length) {
    txt(p, e.hs === 0 && e.as === 0 ? 'No goals' : 'Scorers not listed', size, 'medium', C('sub'));
    return;
  }
  const shown = list.length > max ? list.slice(0, max - 1) : list;
  for (const g of shown) {
    const r = hstack(p, 6);
    if (rowH) r.size = new Size(0, rowH);
    crest(r, g.team, Math.max(14, Math.round(size * 1.25)));
    txt(r, g.name, size, g.teamId === e.me ? 'semibold' : 'medium', C('fg'), { scale: 0.75 });
    r.addSpacer();
    txt(r, g.min, size - 1, 'semibold', C('sub'), { scale: 0.7 });
  }
  if (shown.length < list.length) txt(p, `+${list.length - shown.length} more`, size - 1, 'semibold', C('sub'));
}

function resultTileTall(p, D, s) {
  const e = resultOf(D);
  const t = tile(p);
  t.url = matchURL(e);
  head(t, e.state === 'in' ? 'dot.radiowaves.left.and.right' : 'clock.arrow.circlepath', e.state === 'in' ? 'Live' : 'Last result');
  t.addSpacer();
  const r = hstack(t);
  r.addSpacer();
  crest(r, e.home, 30);
  r.addSpacer(6);
  txt(r, score(e).replace(/ /g, ''), 24, 'heavy', C('fg'), { scale: 0.6 });
  r.addSpacer(6);
  crest(r, e.away, 30);
  r.addSpacer();
  t.addSpacer(6);
  const b = centered(t); resBadge(b, e); b.addSpacer();
  t.addSpacer();
  const f = centered(t); txt(f, status(e), 10, 'semibold', e.state === 'in' ? new Color(LIVE) : C('sub')); f.addSpacer();
  return t;
}

function compactResult(p, D, s, opt = {}) {
  const e = resultOf(D);
  const t = opt.into || tile(p);
  if (!opt.into) t.url = matchURL(e);
  head(t, e.state === 'in' ? 'dot.radiowaves.left.and.right' : 'clock.arrow.circlepath', e.state === 'in' ? 'Live' : 'Last', h => resBadge(h, e));
  t.addSpacer(6);
  const r = hstack(t, 7);
  crest(r, e.home, 22);
  txt(r, score(e), 18, 'heavy', C('fg'), { scale: 0.6 });
  crest(r, e.away, 22);
  t.addSpacer(6);
  if (s.show.scorers) {
    const l = vstack(t, 2);
    scorerRows(l, e, opt.max || 3, 11);
  } else {
    txt(t, status(e), 11, 'semibold', e.state === 'in' ? new Color(LIVE) : C('sub'));
  }
  t.addSpacer();
  return t;
}

function scorersTile(p, D) {
  const e = resultOf(D);
  const t = tile(p);
  t.url = matchURL(e);
  head(t, 'soccerball', 'Goal scorers', h => txt(h, LEAGUE_SHORT[(e && e.league) || D.league] || '', 10, 'semibold', C('sub')));
  t.addSpacer(6);
  const l = vstack(t, 3);
  scorerRows(l, e, 4, 13);
  t.addSpacer();
  return t;
}

function tableRows(p, D, n) {
  const T = D.table, i = T.findIndex(r => r.team.id === D.team.id);
  const start = Math.max(0, Math.min(i < 0 ? 0 : i - 1, T.length - n));
  for (const r of T.slice(start, start + n)) {
    const me = r.team.id === D.team.id;
    const row = hstack(p, 6);
    row.size = new Size(0, 21); row.setPadding(0, 6, 0, 6); row.cornerRadius = 8;
    if (me) row.backgroundColor = C('hi');
    const fg = me ? C('accent') : C('fg');
    const w = me ? 'bold' : 'medium';
    const rk = hstack(row); rk.size = new Size(18, 0); txt(rk, r.rank, 12, w, fg); rk.addSpacer();
    crest(row, r.team, 15);
    txt(row, r.team.name, 12, w, fg, { scale: 0.8 });
    row.addSpacer();
    const gd = hstack(row); gd.size = new Size(40, 0); gd.addSpacer(); txt(gd, r.gd, 12, w, me ? C('accent') : C('sub'), { scale: 0.7 });
    const pt = hstack(row); pt.size = new Size(28, 0); pt.addSpacer(); txt(pt, r.pts == null ? '' : r.pts, 12, 'bold', fg, { scale: 0.7 });
  }
}

function statTile(p, kind, D) {
  const t = hstack(p, 5);
  t.backgroundColor = C('tile'); t.cornerRadius = 14; t.setPadding(0, 7, 0, 8);
  t.size = new Size(0, 40);
  const big = v => txt(t, v, 16, 'heavy', C('fg'), { scale: 0.6 });
  if (kind === 'form') {
    chip(t, 'waveform.path.ecg');
    t.addSpacer();
    const bars = hstack(t, 3);
    for (const f of D.form) { const b = bars.addStack(); b.size = new Size(7, 14); b.cornerRadius = 3; b.backgroundColor = new Color(RES[f]); }
  } else if (kind === 'pos') {
    chip(t, 'list.bullet'); txt(t, 'Pos', 10, 'semibold', C('sub'), { scale: 0.7 }); t.addSpacer(); big(ordinal(D.me.rank));
  } else if (kind === 'pts') {
    chip(t, 'chart.bar'); txt(t, 'Pts', 10, 'semibold', C('sub'), { scale: 0.7 }); t.addSpacer(); big(D.me.pts);
  } else if (kind === 'goals') {
    chip(t, 'target'); t.addSpacer(); big(`${D.me.gf}-${D.me.ga}`);
  } else if (kind === 'top') {
    sym(t, 'person', 12, C('accent')); txt(t, D.top.name, 11, 'semibold', C('fg'), { scale: 0.6 }); t.addSpacer(); big(D.top.goals);
  }
  return t;
}

function message(w, title, body) {
  w.backgroundColor = C('tile');
  w.setPadding(14, 14, 14, 14);
  const h = hstack(w, 6); chip(h, 'soccerball'); txt(h, 'Tiles football', 11, 'semibold', C('sub'));
  w.addSpacer();
  txt(w, title, 15, 'bold', C('fg'), { lines: 2, scale: 0.8 });
  w.addSpacer(4);
  txt(w, body, 11, 'medium', C('sub'), { lines: 3, scale: 0.8 });
  w.addSpacer();
}

// ---------- widgets ----------

function pickView(D, s, size, forced) {
  const hasRes = !!resultOf(D) && s.show.last;
  const hasNext = !!D.next && s.show.next;
  if (D.live && s.show.last) return 'last';
  if (forced === 'next' && hasNext) return 'next';
  if (forced === 'last' && hasRes) return 'last';
  if (hasRes && Date.now() - D.last.date.getTime() < RECENT_HOURS * 3600000) return 'last';
  if (hasNext) return 'next';
  if (hasRes) return 'last';
  return 'none';
}

function small(w, D, s, forced) {
  const v = pickView(D, s, 'small', forced);
  if (v === 'none') return message(w, D.team.name, 'No upcoming match or recent result.');
  if (v === 'next') {
    w.backgroundGradient = grad();
    w.setPadding(0, 0, 0, 0);
    const t = nextTile(w, D, false);
    t.setPadding(14, 14, 14, 14);
    t.cornerRadius = 0;
    return;
  }
  w.backgroundColor = C('tile');
  w.setPadding(12, 12, 12, 12);
  compactResult(w, D, s, { into: w, max: 3 });
}

function medium(w, D, s, forced) {
  const v = pickView(D, s, 'medium', forced);
  if (v === 'none') return message(w, D.team.name, 'No upcoming match or recent result.');
  w.backgroundColor = C('bg');
  w.setPadding(8, 8, 8, 8);
  const row = hstack(w, 8);
  row.topAlignContent();
  const left = vstack(row); left.size = new Size(140, 0);
  if (v === 'next') {
    nextTile(left, D, false);
    const right = vstack(row);
    if (resultOf(D) && s.show.last) compactResult(right, D, s, { max: 3 });
    else if (D.table && s.show.standings) { const t = tile(right, 6); t.url = tableURL(D); tableRows(t, D, 5); t.addSpacer(); }
    else { const t = tile(right); txt(t, D.leagueName, 12, 'semibold', C('sub')); t.addSpacer(); }
  } else {
    resultTileTall(left, D, s);
    const right = vstack(row);
    if (s.show.scorers) scorersTile(right, D);
    else if (D.table && s.show.standings) { const t = tile(right, 6); t.url = tableURL(D); tableRows(t, D, 5); t.addSpacer(); }
    else if (D.next && s.show.next) nextTile(right, D, false);
    else { const t = tile(right); t.addSpacer(); }
  }
}

function large(w, D, s) {
  w.backgroundColor = C('bg');
  w.setPadding(10, 10, 10, 10);
  w.spacing = 7;
  let used = 0;
  if (D.next && s.show.next) {
    const n = nextTile(w, D, true); n.size = new Size(0, 82); used++;
  }
  const e = resultOf(D);
  if (e && s.show.last) {
    const t = tile(w); t.setPadding(9, 10, 9, 10); t.spacing = 5; t.url = matchURL(e);
    head(t, e.state === 'in' ? 'dot.radiowaves.left.and.right' : 'clock.arrow.circlepath', e.state === 'in' ? 'Live' : 'Last result', h => {
      txt(h, status(e), 10, 'semibold', e.state === 'in' ? new Color(LIVE) : C('sub'));
      h.addSpacer(6);
      resBadge(h, e);
    });
    const r = hstack(t, 12);
    const sc = hstack(r, 7);
    crest(sc, e.home, 24); txt(sc, score(e), 18, 'heavy', C('fg'), { scale: 0.6 }); crest(sc, e.away, 24);
    if (s.show.scorers) { const l = vstack(r, 1); scorerRows(l, e, 3, 12, 17); }
    else r.addSpacer();
    used++;
  }
  w.addSpacer();
  if (D.table && D.table.length && s.show.standings) {
    const t = tile(w, 6); t.spacing = 1; t.url = tableURL(D);
    const tall = Device.screenSize().height >= 870;
    tableRows(t, D, used < 2 ? 6 : tall ? 5 : 4);
    used++;
  }
  w.addSpacer();
  const kinds = [];
  if (s.show.form && D.form.length) kinds.push('form');
  if (s.show.topScorer && D.top) kinds.push('top');
  if (s.show.goals && D.me) kinds.push('goals');
  if (s.show.standings && D.me) kinds.push('pos', 'pts');
  if (kinds.length) {
    const r = hstack(w, 8);
    r.url = teamURL(D);
    for (const k of kinds.slice(0, 3)) statTile(r, k, D);
  }
}

function pickTeam(s, param) {
  const out = { team: null, view: null };
  for (const tok of String(param || '').split(/[,;|]/).map(x => x.trim().toLowerCase()).filter(Boolean)) {
    if (tok === 'next' || tok === 'last') { out.view = tok; continue; }
    const vals = t => [t.id, t.abbr, t.name, t.full].filter(Boolean).map(v => String(v).toLowerCase());
    out.team = s.teams.find(t => vals(t).includes(tok)) || s.teams.find(t => vals(t).some(v => v.includes(tok))) || out.team;
  }
  return out;
}

// Auto: the club that is live, then one that just played, then the one that plays next.
async function autoTeam(s) {
  const now = Date.now(), best = [];
  await Promise.all(s.teams.map(async (t, i) => {
    const sched = (q, ttl) => getJSON(`${SITE}all/teams/${t.id}/schedule${q}`, ttl)
      .catch(() => getJSON(`${SITE}${t.league}/teams/${t.id}/schedule${q}`, ttl)).catch(() => null);
    const [past, fut] = await Promise.all([sched('', 30), sched('?fixture=true', 180)]);
    const nation = KIND[t.league] === 'nation', show = new Set([t.league, ...(s.leagues || [])]);
    let score = Infinity;
    for (const ev of [...((past && past.events) || []), ...((fut && fut.events) || [])]) {
      const e = parseEvent(ev, t.id, {}, t.league);
      if (!e || !(nation || show.has(e.league))) continue;
      const at = e.date.getTime();
      if (e.state === 'in' || (!e.completed && at <= now + 5 * 60000 && at >= now - 3 * 3600000)) score = Math.min(score, 0);
      else if (e.completed && now - at < RECENT_HOURS * 3600000) score = Math.min(score, 1 + (now - at) / 864e5);
      else if (e.state === 'pre' && at > now) score = Math.min(score, 10 + (at - now) / 864e5);
    }
    best.push({ t, score, i });
  }));
  best.sort((a, b) => a.score - b.score || a.i - b.i);
  return best.length && best[0].score < Infinity ? best[0].t : null;
}

async function buildWidget(size, param) {
  const s = loadSettings();
  THEME = s.theme || 'auto';
  const w = new ListWidget();
  const pick = pickTeam(s, param);
  if (!pick.team && s.pick && s.pick !== 'auto') pick.team = s.teams.find(t => t.id === s.pick) || null;
  if (!pick.team && (s.pick || 'auto') === 'auto') { try { pick.team = await autoTeam(s); } catch (e) { console.warn('auto: ' + e); } }
  if (!pick.team) pick.team = s.teams.find(t => t.id === s.fav) || s.teams[0] || null;
  if (!pick.team) { message(w, 'Pick your teams', 'Open Scriptable and run this script to set it up.'); return w; }
  let D;
  try { D = await loadData(pick.team, s); } catch (e) {
    console.error(e);
    message(w, pick.team.name, 'Could not load matches. It will try again soon.');
    w.refreshAfterDate = new Date(Date.now() + 15 * 60000);
    return w;
  }
  TAP = D;
  try { await Promise.all(logoIds(D).map(loadLogo)); } catch (e) { console.warn('logos: ' + e); }
  w.url = teamURL(D);
  if (size === 'small') {
    small(w, D, s, pick.view);
    const v = pickView(D, s, 'small', pick.view);
    if (v === 'next') w.url = matchURL(D.next);
    else if (v === 'last') w.url = matchURL(resultOf(D));
  }
  else if (size === 'medium') medium(w, D, s, pick.view);
  else large(w, D, s);
  w.refreshAfterDate = D.refresh;
  return w;
}

// ---------- setup screen ----------

const compact = t => ({ id: t.id, league: t.league, name: t.name, full: t.full, abbr: t.abbr, color: crestColor(t.id, t.abbr, t.color, t.alt) });

// Teams of the competitions you picked, one entry per team.
async function teamsFor(ids) {
  const lists = await Promise.all((ids || []).map(l => leagueTeams(l).catch(() => [])));
  return lists.flat().map(compact);
}

// Countries can always be found: these lists hold almost every national team.
const NATION_POOL = ['fifa.world', 'fifa.worldq.uefa', 'fifa.worldq.afc', 'fifa.worldq.caf', 'fifa.worldq.conmebol', 'fifa.worldq.concacaf', 'afc.cupq', 'aff.championship'];

async function setupScreen() {
  const s = loadSettings();
  const teams = await teamsFor([...new Set([...s.leagues, ...NATION_POOL])]);
  for (const t of s.teams) t.color = t.color || crestColor(t.id, t.abbr);
  const data = { settings: s, comps: COMPS, teams, site: SITE, pool: NATION_POOL };
  const wv = new WebView();
  let saved = null;
  wv.shouldAllowRequest = req => {
    const u = String(req.url || '');
    if (u.startsWith('tileswidget://save')) {
      try {
        const n = JSON.parse(decodeURIComponent(u.split('d=')[1] || ''));
        saved = { ...s, ...n, show: { ...s.show, ...(n.show || {}) } };
        saveSettings(saved);
      } catch (e) { console.error(e); }
      return false;
    }
    return !u.startsWith('tileswidget://');
  };
  await wv.loadHTML(setupHTML(data));
  // While the screen is open, load the teams of any competition you add
  // (the page asks for them when it can't load them itself).
  let open = true;
  const shown = wv.present(false).finally(() => { open = false; });
  if (typeof Timer !== 'undefined') {
    (async () => {
      while (open) {
        await new Promise(r => Timer.schedule(500, false, r));
        if (!open) break;
        try {
          const need = JSON.parse((await wv.evaluateJavaScript('JSON.stringify(window.__need||[])')) || '[]');
          for (const lg of need) {
            const list = await leagueTeams(lg).then(l => l.map(compact)).catch(() => null);
            if (open) await wv.evaluateJavaScript('window.__got(' + JSON.stringify(lg) + ',' + JSON.stringify(list).replace(/</g, '\\u003c') + ')');
          }
        } catch (e) { /* screen closed */ }
      }
    })();
  }
  await shown;
  if (!saved) {
    try {
      const r = await wv.evaluateJavaScript('window.__saved || ""');
      if (r) { const n = JSON.parse(r); saved = { ...s, ...n, show: { ...s.show, ...(n.show || {}) } }; saveSettings(saved); }
    } catch (e) { /* closed without saving */ }
  }
  return saved;
}

function setupHTML(data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<style>
:root{--bg:#F4F5F8;--card:#FFFFFF;--fg:#111827;--sub:#6B7280;--field:#EEF0F4;--line:#EEF0F4;--accent:#7C3AED;--soft:rgba(124,58,237,.12);--glow:0 0 0 4px rgba(124,58,237,.20);--off:#D9DCE3;--chip:#FFFFFF;--seg:#E6E8EE;--segOn:#FFFFFF;--kl:#7C3AED;--kc:#D97706;--kn:#0D9488}
@media (prefers-color-scheme:dark){:root{--bg:#0B0C10;--card:#17191F;--fg:#F3F4F6;--sub:#9CA3AF;--field:#1F222A;--line:#24272F;--accent:#A78BFA;--soft:rgba(167,139,250,.16);--glow:0 0 0 4px rgba(167,139,250,.25);--off:#3A3E48;--chip:#1F222A;--seg:#1F222A;--segOn:#30343E;--kl:#7C3AED;--kc:#D97706;--kn:#0D9488}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;background:var(--bg);color:var(--fg);font:15px -apple-system,system-ui,sans-serif;padding:14px 16px 40px}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.top h1{font-size:17px;font-weight:700;margin:0}
.ib{width:40px;height:40px;border-radius:40px;border:0;background:var(--field);color:var(--fg);display:flex;align-items:center;justify-content:center}
.ib.p{background:var(--accent);color:#fff}
.lbl{font-size:13px;font-weight:600;color:var(--sub);margin:16px 4px 8px}
.field{height:46px;border-radius:14px;background:var(--field);display:flex;align-items:center;gap:10px;padding:0 14px;border:1.5px solid transparent;transition:box-shadow .15s,border-color .15s}
.field.focus{border-color:var(--accent);box-shadow:var(--glow)}
.field .ic{color:var(--accent)}
.field input{flex:1;min-width:0;border:0;background:transparent;color:var(--fg);font:inherit;outline:none}
.field input::placeholder{color:var(--sub)}
.field input::-webkit-search-cancel-button{display:none}
.clr{width:28px;height:28px;border-radius:28px;border:0;background:transparent;color:var(--sub);display:flex;align-items:center;justify-content:center;padding:0}
.plus{width:28px;height:28px;border-radius:28px;border:0;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center}
.plus svg{width:15px;height:15px;stroke-width:2.6}
.list{background:var(--card);border-radius:16px;overflow:hidden;margin-top:8px}
.opt{display:flex;align-items:center;gap:12px;min-height:44px;padding:0 14px;border-bottom:1px solid var(--line)}
.opt:last-child{border-bottom:0}
.opt .n{flex:1;font-weight:500}
.opt .s{font-size:12px;color:var(--sub)}
.grp{font-size:12px;font-weight:600;color:var(--sub);padding:10px 14px 4px;border-bottom:1px solid var(--line)}
.copt{display:flex;align-items:center;gap:12px;min-height:58px;padding:7px 14px;border-bottom:1px solid var(--line)}
.copt:last-child{border-bottom:0}
.copt .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.copt .tx b{font-weight:600;font-size:15px}
.copt .tx small{font-size:12.5px;color:var(--sub)}
.kb{border-radius:50%;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex:none}
.kb.league{background:var(--kl)}.kb.cup{background:var(--kc)}.kb.nation{background:var(--kn)}
.pk{width:30px;height:30px;border-radius:30px;border:0;background:var(--soft);color:var(--accent);display:flex;align-items:center;justify-content:center;padding:0;flex:none}
.pk svg{width:16px;height:16px;stroke-width:2.6}
.copt.on .pk{background:var(--accent);color:#fff}
.crest{border-radius:50%;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;flex:none;letter-spacing:-.2px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.chip{height:34px;border-radius:36px;background:var(--chip);border:1px solid var(--line);display:flex;align-items:center;gap:7px;padding:0 6px;font-weight:600;font-size:14px}
.chip .star{width:13px;height:13px;color:#F59E0B;fill:#F59E0B;stroke-width:2}
.chip .x{width:22px;height:22px;border-radius:22px;border:0;background:var(--field);color:var(--sub);display:flex;align-items:center;justify-content:center;padding:0}
.chip .x svg{width:12px;height:12px;stroke-width:2.6}
.hint{font-size:12px;color:var(--sub);margin:8px 4px 0}
.row{display:flex;align-items:center;gap:12px;height:44px;padding:0 14px;border-bottom:1px solid var(--line)}
.row:last-child{border-bottom:0}
.row .i{width:30px;height:30px;border-radius:9px;background:var(--soft);color:var(--accent);display:flex;align-items:center;justify-content:center}
.row .i svg{width:16px;height:16px}
.row .t{flex:1;font-weight:500}
.row .t small{display:block;font-size:12px;font-weight:400;color:var(--sub)}
#pick .row{height:auto;min-height:48px;padding:6px 14px}
.row .ck{width:22px;height:22px;color:var(--accent);flex:none}
.row .ck svg{width:22px;height:22px;stroke-width:2.6}
.tg{width:46px;height:28px;border-radius:28px;background:var(--off);padding:3px;display:flex;transition:background .15s}
.tg i{width:22px;height:22px;border-radius:22px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .15s}
.tg.on{background:var(--accent)}.tg.on i{transform:translateX(18px)}
.segs{display:flex;gap:8px}
.seg{flex:1;background:var(--seg);border-radius:12px;padding:3px;display:flex;gap:3px}
.seg button{flex:1;height:34px;border-radius:9px;border:0;background:transparent;color:var(--sub);font:500 13px -apple-system,system-ui;display:flex;align-items:center;justify-content:center}
.seg button.on{background:var(--segOn);color:var(--fg);font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,.12)}
.seg svg{width:16px;height:16px}
.toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,20px);opacity:0;background:var(--fg);color:var(--bg);padding:10px 16px;border-radius:14px;font-weight:600;font-size:14px;transition:all .2s;white-space:nowrap;pointer-events:none}
.toast.show{opacity:1;transform:translate(-50%,0)}
.hide{display:none}
</style></head><body>
<div class="top">
  <button class="ib" id="cancel" aria-label="Discard"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  <h1>Widget setup</h1>
  <button class="ib p" id="save" aria-label="Save"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></button>
</div>
<div class="lbl">Competitions</div>
<div class="field" id="cField"><svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><input id="cq" type="search" aria-label="Search competition" placeholder="Search competition" autocomplete="off" autocorrect="off"><button class="clr hide" id="cClr" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
<div class="list hide" id="cResults"></div>
<div class="chips" id="cChips"></div>
<div class="lbl">Teams</div>
<div class="field" id="qField"><svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><input id="q" aria-label="Search team or country" placeholder="Search team or country" autocomplete="off" autocorrect="off"><button class="plus" id="add" aria-label="Add team"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div>
<div class="list hide" id="results"></div>
<div class="chips" id="chips"></div>
<div class="lbl">Club on widget</div>
<div class="list" id="pick"></div>
<div class="hint">To show another club on one widget only: long press it, Edit Widget, Parameter.</div>
<div class="lbl">Show on widget</div>
<div class="list" id="items"></div>
<div class="lbl">Look</div>
<div class="segs"><div class="seg" id="size"></div><div class="seg" id="theme"></div></div>
<div class="hint">Size sets the preview after you save. Pick the real size when you add the widget.</div>
<div class="toast" id="toast"></div>
<script>
const DATA=${json};
const S=JSON.parse(JSON.stringify(DATA.settings));
const $=id=>document.getElementById(id);
const IC={calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',history:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',ball:'<circle cx="12" cy="12" r="10"/><path d="M12 7.5l4 2.9-1.5 4.7h-5L8 10.4zM12 7.5V2.5M16 10.4l4.6-1.6M14.5 15.1l2.8 4M9.5 15.1l-2.8 4M8 10.4 3.4 8.8"/>',activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M12 5v14M5 12h14"/>',star:'<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',cup:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'};
const svg=(n,c='')=>'<svg viewBox="0 0 24 24" class="'+c+'">'+IC[n]+'</svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const COMPS=DATA.comps, CBY=Object.fromEntries(COMPS.map(c=>[c.id,c]));
const KLABEL={league:'League',cup:'Club cup',nation:'National teams'}, KICON={league:'list',cup:'cup',nation:'globe'}, KRANK={league:0,nation:1,cup:2};
const LN=id=>(CBY[id]||{}).name||id;
const kb=(k,d)=>'<span class="kb '+k+'" style="width:'+d+'px;height:'+d+'px">'+svg(KICON[k]).replace('<svg','<svg style="width:'+Math.round(d*.55)+'px;height:'+Math.round(d*.55)+'px"')+'</span>';
const crest=(t,d)=>'<span class="crest" style="width:'+d+'px;height:'+d+'px;background:'+esc(t.color||'#7C3AED')+';font-size:'+Math.round(d*.3)+'px">'+esc(t.abbr||'')+'</span>';
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2600)}
S.leagues=(S.leagues||[]).filter(id=>CBY[id]);

// ----- competitions -----
let cOpen=false;
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
function compHits(){
  const q=norm($('cq').value.trim());
  if(!q)return COMPS;
  const words=q.split(/\\s+/);
  const score=c=>{const n=norm(c.name);return n.split(/[^a-z0-9]+/).includes(q)?2:n.startsWith(q)?1:0};
  return COMPS.filter(c=>{const h=norm(c.name+' '+c.short+' '+(c.kw||''));return words.every(w=>h.includes(w))})
    .sort((a,b)=>score(b)-score(a));
}
function compRow(c){const on=S.leagues.includes(c.id);return '<div class="copt'+(on?' on':'')+'" data-c="'+c.id+'">'+kb(c.k,34)+'<span class="tx"><b>'+esc(c.name)+'</b><small>'+KLABEL[c.k]+'</small></span><button class="pk" aria-label="'+(on?'Remove':'Add')+'">'+svg(on?'check':'plus')+'</button></div>'}
function renderComps(){
  const r=$('cResults');
  $('cClr').classList.toggle('hide',!cOpen);
  $('cField').classList.toggle('focus',cOpen);
  if(!cOpen){r.classList.add('hide')}else{
    r.classList.remove('hide');
    const hits=compHits(),q=$('cq').value.trim();
    if(!hits.length)r.innerHTML='<div class="opt"><span class="n s">No competition found</span></div>';
    else if(q)r.innerHTML=hits.map(compRow).join('');
    else r.innerHTML=['league','cup','nation'].map(k=>'<div class="grp">'+(k==='league'?'Leagues':k==='cup'?'Club cups':'National teams')+'</div>'+hits.filter(c=>c.k===k).map(compRow).join('')).join('');
  }
  $('cChips').innerHTML=S.leagues.map(id=>CBY[id]).filter(Boolean).map(c=>'<div class="chip">'+kb(c.k,24)+'<span>'+esc(c.name)+'</span><button class="x" data-rmc="'+c.id+'" aria-label="Remove">'+svg('x')+'</button></div>').join('');
}
function toggleComp(id){
  if(S.leagues.includes(id))S.leagues=S.leagues.filter(x=>x!==id);
  else{S.leagues=[...S.leagues,id];need(id)}
  renderComps();search();
}
$('cq').onfocus=()=>{cOpen=true;renderComps()};
$('cq').oninput=()=>{cOpen=true;renderComps()};
$('cq').onkeydown=e=>{if(e.key==='Enter'){const h=compHits();if(h[0]&&$('cq').value.trim())toggleComp(h[0].id);$('cq').value='';renderComps()}};
$('cField').onclick=e=>{if(e.target.closest('#cClr'))return;$('cq').focus()};
$('cClr').onclick=e=>{e.stopPropagation();if($('cq').value){$('cq').value='';$('cq').focus();renderComps()}else{cOpen=false;$('cq').blur();renderComps()}};
$('cResults').onmousedown=e=>e.preventDefault();
document.addEventListener('focusin',e=>{if(cOpen&&!e.target.closest('#cField')&&!e.target.closest('#cResults')){cOpen=false;$('cq').value='';renderComps()}});
$('cResults').onclick=e=>{const o=e.target.closest('.copt');if(o)toggleComp(o.dataset.c)};
$('cChips').onclick=e=>{const b=e.target.closest('[data-rmc]');if(b)toggleComp(b.dataset.rmc)};
document.addEventListener('click',e=>{if(cOpen&&!e.target.closest('#cField')&&!e.target.closest('#cResults')&&!e.target.closest('#cChips')){cOpen=false;$('cq').value='';renderComps()}});

// ----- team lists of each competition -----
const TEAMS={};
for(const t of DATA.teams)(TEAMS[t.league]=TEAMS[t.league]||[]).push(t);
for(const id of S.leagues)if(!TEAMS[id])TEAMS[id]=null;
window.__need=[];
const FAILED={};
window.__got=(lg,list)=>{window.__need=window.__need.filter(x=>x!==lg);if(list)TEAMS[lg]=list;else FAILED[lg]=1;search()};
const hex=c=>/^[0-9a-f]{6}$/i.test(String(c||''))?'#'+c:'';
async function need(lg){
  if(TEAMS[lg])return;
  delete FAILED[lg];
  try{
    const ctl=new AbortController();setTimeout(()=>ctl.abort(),8000);
    const r=await fetch(DATA.site+lg+'/teams',{signal:ctl.signal});
    const j=await r.json();
    const arr=(((j.sports||[])[0]||{}).leagues||[])[0];
    const list=((arr&&arr.teams)||[]).map(x=>x.team).filter(Boolean).map(t=>({id:String(t.id),league:lg,name:t.shortDisplayName||t.displayName,full:t.displayName,abbr:t.abbreviation,color:hex(t.color)||'#7C3AED'}));
    if(!list.length)throw new Error('empty');
    TEAMS[lg]=list;search();
  }catch(e){if(!TEAMS[lg]&&!window.__need.includes(lg))window.__need.push(lg)}
}
S.leagues.forEach(id=>{if(!TEAMS[id])need(id)});

// ----- teams -----
function matches(){
  const q=norm($('q').value.trim());
  if(!q)return[];
  const have=new Set(S.teams.map(t=>t.id)),best={};
  const pool=(DATA.pool||[]).filter(l=>!S.leagues.includes(l));
  [...S.leagues,...pool].forEach((lg,i)=>{for(const t of TEAMS[lg]||[]){
    if(have.has(t.id)||!norm(t.name+' '+t.full+' '+t.abbr).includes(q))continue;
    const k=(CBY[lg]||{}).k,rank=(S.leagues.includes(lg)?0:10000)+(KRANK[k]??3)*100+COMPS.findIndex(c=>c.id===lg);
    if(!best[t.id]||rank<best[t.id].rank)best[t.id]={t,rank};
  }});
  return Object.values(best).sort((a,b)=>(norm(b.t.name).startsWith(q)?1:0)-(norm(a.t.name).startsWith(q)?1:0)||a.rank-b.rank).map(x=>x.t).slice(0,6);
}
function search(){
  const m=matches(),r=$('results');
  if(!$('q').value.trim()){r.classList.add('hide');return}
  r.classList.remove('hide');
  const waiting=S.leagues.filter(l=>!TEAMS[l]&&!FAILED[l]),failed=S.leagues.filter(l=>FAILED[l]);
  let html=m.map(t=>'<div class="opt" data-id="'+t.id+'" data-lg="'+t.league+'">'+crest(t,26)+'<span class="n">'+esc(t.name)+'</span><span class="s">'+esc(LN(t.league))+'</span></div>').join('');
  if(!m.length)html='<div class="opt"><span class="n s">No team or country found</span></div>';
  if(waiting.length)html+='<div class="opt"><span class="n s">Loading teams of '+esc(waiting.map(LN).join(', '))+'</span></div>';
  if(failed.length)html+='<div class="opt"><span class="n s">Couldn\\'t load '+esc(failed.map(LN).join(', '))+'. Check your internet.</span></div>';
  r.innerHTML=html;
}
function addTeam(t){
  if(!t||S.teams.some(x=>x.id===t.id))return;
  S.teams.push({id:t.id,league:t.league,name:t.name,full:t.full,abbr:t.abbr,color:t.color});
  if(!S.fav)S.fav=t.id;
  $('q').value='';search();renderChips();
}
$('q').oninput=search;
$('q').onfocus=()=>$('qField').classList.add('focus');
$('q').onblur=()=>setTimeout(()=>$('qField').classList.remove('focus'),150);
$('q').onkeydown=e=>{if(e.key==='Enter'){addTeam(matches()[0]);$('q').blur()}};
$('add').onclick=e=>{e.preventDefault();addTeam(matches()[0])};
$('results').onclick=e=>{const o=e.target.closest('.opt');if(!o||!o.dataset.id)return;addTeam((TEAMS[o.dataset.lg]||[]).find(t=>t.id===o.dataset.id))};
function renderChips(){
  if($('pick'))renderPick();
  $('chips').innerHTML=S.teams.map(t=>'<div class="chip" data-id="'+t.id+'">'+crest(t,24)+'<span>'+esc(t.name)+'</span>'+'<button class="x" data-rm="'+t.id+'" aria-label="Remove">'+svg('x')+'</button></div>').join('');
}
$('chips').onclick=e=>{
  const rm=e.target.closest('[data-rm]');
  if(rm){S.teams=S.teams.filter(t=>t.id!==rm.dataset.rm);if(S.fav===rm.dataset.rm)S.fav=(S.teams[0]||{}).id||null;if(S.pick===rm.dataset.rm)S.pick='auto';renderChips();search();return}
};
function renderPick(){
  const cur=S.pick||'auto', ck=v=>'<span class="ck">'+(cur===v?svg('check'):'')+'</span>';
  $('pick').innerHTML='<div class="row'+(cur==='auto'?' sel':'')+'" data-p="auto"><span class="i">'+svg('auto')+'</span><span class="t">Auto<small>Live match first, then the next one</small></span>'+ck('auto')+'</div>'+
    S.teams.map(t=>'<div class="row'+(cur===t.id?' sel':'')+'" data-p="'+t.id+'">'+crest(t,30)+'<span class="t">'+esc(t.name)+'</span>'+ck(t.id)+'</div>').join('');
}
$('pick').onclick=e=>{const r=e.target.closest('.row');if(!r)return;S.pick=r.dataset.p;if(S.pick!=='auto')S.fav=S.pick;renderPick()};
const ITEMS=[['next','calendar','Next match'],['last','history','Last result'],['standings','list','Standings'],['scorers','ball','Goal scorers'],['form','activity','Form'],['goals','target','Goal stats'],['topScorer','user','Top scorer']];
function renderItems(){
  $('items').innerHTML=ITEMS.map(([k,i,n])=>'<div class="row" data-k="'+k+'"><span class="i">'+svg(i)+'</span><span class="t">'+n+'</span><span class="tg'+(S.show[k]?' on':'')+'"><i></i></span></div>').join('');
}
$('items').onclick=e=>{const r=e.target.closest('.row');if(!r)return;S.show[r.dataset.k]=!S.show[r.dataset.k];renderItems()};
function seg(id,key,opts){
  $(id).innerHTML=opts.map(([v,l,ic])=>'<button class="'+(S[key]===v?'on':'')+'" data-v="'+v+'" aria-label="'+esc(l)+'">'+(ic?svg(ic):esc(l))+'</button>').join('');
  $(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;S[key]=b.dataset.v;seg(id,key,opts)};
}
$('save').onclick=()=>{
  if(!S.teams.length){toast('Add at least one team');return}
  const out=JSON.stringify(S);window.__saved=out;
  location.href='tileswidget://save?d='+encodeURIComponent(out);
  toast('Saved. Swipe down to close.');
};
$('cancel').onclick=()=>{window.__saved='';toast('Not saved. Swipe down to close.')};
renderComps();renderChips();renderItems();
seg('size','size',[['small','S'],['medium','M'],['large','L']]);
seg('theme','theme',[['auto','Auto','auto'],['light','Light','sun'],['dark','Dark','moon']]);
</script></body></html>`;
}

// ---------- run ----------

async function preview(size) {
  const w = await buildWidget(size, null);
  if (size === 'small') await w.presentSmall();
  else if (size === 'medium') await w.presentMedium();
  else await w.presentLarge();
}

async function appMenu() {
  const s = loadSettings();
  const a = new Alert();
  a.title = 'Tiles football';
  a.message = 'Version ' + VERSION + '\nTeams: ' + (s.teams.map(t => t.name).join(', ') || 'none yet');
  a.addAction('Widget setup');
  a.addAction('Preview small');
  a.addAction('Preview medium');
  a.addAction('Preview large');
  a.addAction('Refresh data now');
  a.addCancelAction('Close');
  const i = await a.presentSheet();
  if (i === 0) {
    const saved = await setupScreen();
    if (saved) await preview(saved.size || 'large');
  } else if (i >= 1 && i <= 3) {
    await preview(['small', 'medium', 'large'][i - 1]);
  } else if (i === 4) {
    FORCE = true;
    await preview(s.size || 'large');
  }
}

if (config.runsInWidget) {
  const w = await buildWidget(config.widgetFamily, args.widgetParameter);
  Script.setWidget(w);
} else {
  await appMenu();
}
Script.complete();
