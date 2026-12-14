// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-purple; icon-glyph: futbol;

/*
  Football widget loader
  Paste this once into Scriptable and point your widget at it.
  Each run it fetches the newest widget code from GitHub, keeps a copy
  on the phone, and uses that copy when there is no internet.
*/

const SOURCE = 'https://raw.githubusercontent.com/najm5362hq-dot/football-widget/main/widget.js';
const MARK = 'TILES_FOOTBALL_SCRIPT';

const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), 'TilesFootball');
if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
const saved = fm.joinPath(dir, 'widget-code.js');

function compile(code) {
  return new Function('return (async () => {\n' + code + '\n})()');
}

let code = null;
let run = null;
try {
  const req = new Request(SOURCE + '?t=' + Date.now());
  req.timeoutInterval = 10;
  const fresh = await req.loadString();
  if (req.response && req.response.statusCode === 200 && fresh.includes(MARK)) {
    run = compile(fresh);
    code = fresh;
    fm.writeString(saved, fresh);
  }
} catch (e) {
  console.warn('Update check failed, using saved copy: ' + e);
}

if (!run && fm.fileExists(saved)) {
  code = fm.readString(saved);
  run = compile(code);
}

if (run) {
  await run();
} else {
  const w = new ListWidget();
  w.addText('Football widget').font = Font.boldSystemFont(14);
  w.addSpacer(4);
  w.addText('Connect to the internet once to download it.').font = Font.systemFont(12);
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  if (config.runsInWidget) Script.setWidget(w); else await w.presentSmall();
  Script.complete();
}
