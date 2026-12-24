#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, fills in today, seeds made-up sample history,
   checks the calendar, streaks, reviewing and editing a past day, and the PIN lock. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, deviceScaleFactor: 1 });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    /* Made-up sample history (generic text only): three weeks before today, two days skipped and two started but not
       finished. It is written before the app's script runs, because the app saves what it has in memory when a page
       is left, so data written into localStorage behind its back would be overwritten on reload. */
    await ctx.addInitScript(() => {
      if (localStorage.getItem('smoke.seeded')) return;
      localStorage.setItem('smoke.seeded', '1');

        const pad = n => String(n).padStart(2, '0');
        const key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        const notes = [
          ['You made coffee before I woke up.', 'You listened when I talked about work.', 'Garden is coming in', 'Tired after the drive'],
          ['You handled the kids\u2019 bedtime.', 'You remembered my appointment.', 'Good walk together', 'Bills piled up'],
          ['Thanks for the quick call at lunch.', 'You fed the animals in the rain.', 'Quiet evening', 'Busy day at work'],
        ];
        const data = {};
        for (let i = 1; i <= 21; i++) {
          if (i === 5 || i === 12) continue; // skipped days
          const d = new Date(); d.setDate(d.getDate() - i);
          const n = notes[i % 3];
          data[key(d)] = {
            settled: true,
            appreciation: { him: n[0], her: n[1] },
            day: { him: 5 + (i % 4), her: 6 + (i % 3) },
            connected: { him: 6 + (i % 4), her: 7 + (i % 3) },
            high: { him: n[2], her: n[2] },
            low: { him: n[3], her: '' },
            need: { him: 'An early night.', her: 'Help with the dishes.' },
            ahead: { him: 'Saturday breakfast out.', her: 'Seeing friends Sunday.' },
            closed: i !== 3 && i !== 9, // two days started but not finished
            updated: d.getTime(),
          };
        }
        localStorage.setItem('dailyCouplesCheckin.v1', JSON.stringify(data));
    });
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    /* full-page shots: the sticky header would be drawn halfway down the picture, so it's made static first */
    const shot = async (name, full) => {
      if (full) await pg.addStyleTag({ content: 'header.top{position:static!important}' }).catch(() => {});
      await pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
      if (full) await pg.evaluate(() => document.querySelectorAll('style:not(:first-of-type)').forEach(st => st.textContent.startsWith('header.top{position:static') && st.remove()));
    };
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    /* The PIN is optional in this app, so a fresh install opens straight to today's check-in. There is no version
       in the footer; the version lives in sw.js only. */
    await step('opens unlocked on today', async () => {
      if (await pg.evaluate(() => document.getElementById('lock').classList.contains('open'))) throw new Error('locked on first open');
      const t = await pg.evaluate(() => document.getElementById('dateLabel').textContent);
      if (!t.startsWith('Today')) throw new Error(`date bar says "${t}"`);
    });
    await shot('1-today-empty');

    /* fill in today the way a couple would, then finish it */
    await step('fill in today', async () => {
      await pg.fill('[data-field="appreciation.him"]', 'Thanks for packing my lunch before my early start.');
      await pg.fill('[data-field="appreciation.her"]', 'You fixed the porch light without being asked.');
      await tap('.pills[data-rating="day.him"] button:nth-child(7)');
      await tap('.pills[data-rating="connected.him"] button:nth-child(8)');
      await tap('.pills[data-rating="day.her"] button:nth-child(6)');
      await tap('.pills[data-rating="connected.her"] button:nth-child(9)');
      await pg.fill('[data-field="high.him"]', 'Finished the fence repair.');
      await pg.fill('[data-field="low.her"]', 'Long wait at the clinic.');
      await pg.fill('[data-field="need.her"]', 'Twenty quiet minutes after dinner.');
      await pg.fill('[data-field="plans"]', 'Grocery run at 5, call Mom at 7.');
      await pg.check('[data-field="settled"]');
      await pg.check('[data-field="closed"]');
      await pg.waitForTimeout(2600); // let the 'Check-in done' message fade
      const e = await pg.evaluate(() => JSON.parse(localStorage.getItem('dailyCouplesCheckin.v1')));
      const k = Object.keys(e).sort().pop();
      if (!e[k].closed || e[k].day.him !== 7) throw new Error('today was not saved');
    });
    await shot('2-today-filled', true);

    await step('calendar and streaks', async () => {
      await tap('nav.tabs button[data-view="calendar"]');
      await pg.waitForTimeout(200);
      const s = await pg.evaluate(() => [1, 2, 3].map(i => document.querySelectorAll('.stat .num')[i - 1].textContent));
      if (s[0] !== '3') throw new Error(`day streak shows ${s[0]}, expected 3 (today and the two days before)`);
      if (!(Number(s[2]) >= 17)) throw new Error(`check-ins shows ${s[2]}`);
    });
    await shot('3-calendar');

    await step('review a past day', async () => {
      const d = new Date(); d.setDate(d.getDate() - 2);
      if (d.getMonth() !== new Date().getMonth()) await tap('#prevMonth');
      await pg.evaluate(n => [...document.querySelectorAll('.cal-day:not(.blank)')].find(b => b.textContent === String(n)).click(), d.getDate());
      await pg.waitForTimeout(400);
      if (await pg.evaluate(() => document.getElementById('reviewCard').hidden)) throw new Error('review did not open');
    });
    await shot('4-day-review', true);

    await step('edit the reviewed day', async () => {
      await tap('#editDayBtn');
      await pg.waitForTimeout(200);
      const v = await pg.inputValue('[data-field="appreciation.him"]');
      if (!v) throw new Error('the form did not load that day');
      await pg.fill('[data-field="repair.him"]', 'Sorry I was short with you this morning.');
      await pg.waitForTimeout(500);
    });
    await shot('5-editing-past-day');

    await step('more tab', async () => {
      await tap('nav.tabs button[data-view="more"]');
      await pg.waitForTimeout(200);
    });
    await shot('6-more', true);

    await step('set a PIN and lock', async () => {
      await tap('#setPinBtn');
      for (let k = 0; k < 2; k++) {
        for (const d of '1234') await pg.evaluate(x => [...document.querySelectorAll('#keypad button')].find(b => b.textContent === x).click(), d);
        await pg.waitForTimeout(400);
      }
      if (!(await pg.evaluate(() => !!localStorage.getItem('dailyCouplesCheckin.pin')))) throw new Error('PIN not saved');
      await tap('#lockNowBtn');
      await pg.waitForTimeout(200);
      if (!(await pg.evaluate(() => document.getElementById('lock').classList.contains('open')))) throw new Error('did not lock');
    });
    await shot('7-pin');
    await step('unlock with the PIN', async () => {
      for (const d of '1234') await pg.evaluate(x => [...document.querySelectorAll('#keypad button')].find(b => b.textContent === x).click(), d);
      await pg.waitForTimeout(500);
      if (await pg.evaluate(() => document.getElementById('lock').classList.contains('open'))) throw new Error('still locked');
    });

    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
