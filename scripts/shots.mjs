// Full-page screenshots of an HTML file at desktop (1440) and phone (390) width, with the Mac's Google Chrome over
// the DevTools protocol (Chrome's own --screenshot captures only the window).
// usage: node scripts/shots.mjs <page.html> [out-dir]   writes <name>-1440.png and <name>-390.png
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [file, outDir = path.dirname(path.resolve(file ?? '.'))] = process.argv.slice(2);
if (!file) throw new Error('usage: node scripts/shots.mjs <page.html> [out-dir]');

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'shots-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((resolve, reject) => {
  let err = '';
  chrome.stderr.on('data', (d) => { err += d; const m = /DevTools listening on (ws:\/\/\S+)/.exec(err); if (m) resolve(m[1]); });
  chrome.on('exit', () => reject(new Error(`Chrome exited:\n${err}`)));
});
const port = new URL(wsUrl).port;
const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); });
const send = (method, params = {}) => new Promise((resolve, reject) => {
  pending.set(++id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id, method, params }));
});

await send('Page.enable');
const name = path.basename(file, path.extname(file));
for (const width of [1440, 390]) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: width === 390 ? 844 : 900, deviceScaleFactor: 1, mobile: width === 390 });
  await send('Page.navigate', { url: `file://${path.resolve(file)}` });
  await new Promise((r) => setTimeout(r, 3500)); // fonts, images and entrance motion settle
  const { cssContentSize } = await send('Page.getLayoutMetrics');
  const height = Math.min(Math.ceil(cssContentSize.height), 16000);
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height, scale: 1 } });
  const out = path.join(outDir, `${name}-${width}.png`);
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
  const overflow = Math.ceil(cssContentSize.width) > width ? ` (content is ${Math.ceil(cssContentSize.width)} wide: it scrolls sideways)` : '';
  console.log(`${out}  ${width} × ${height}${overflow}`);
}
ws.close();
const exited = new Promise((r) => chrome.once('exit', r));
chrome.kill();
await exited; // Chrome writes to its profile until it has gone
fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
