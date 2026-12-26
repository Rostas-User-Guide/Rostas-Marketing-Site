#!/usr/bin/env node
/* The app phones on the home page wear the volunteer app's own CSS.
 *
 *   node scripts/app_demo_css.js path/to/MobileRostas/css/app.css page.html frame.jsx avail.jsx replace.jsx
 *
 * Reads page.html (from export_template.py extract) and the packed demo
 * scripts (from bundle_script.js get), finds every ap-… class they use, takes the matching light-mode rules from the app's app.css
 * as they apply on a 372px-wide phone, prefixes them, and rewrites the block
 * between the "from the volunteer app" markers in page.html. Needs Playwright.
 * Then compare the demo's markup with js/app.js: this only copies the look.
 */
const fs = require('fs');
const { chromium } = require('playwright');
const [appCss, pagePath, ...demoPaths] = process.argv.slice(2);
if (!appCss || !pagePath) { console.error('usage: app_demo_css.js app.css page.html [demo.jsx …]'); process.exit(1); }
const START = '/* ═══ from the volunteer app: made by scripts/app_demo_css.js, do not edit ═══ */';
const END = '/* ═══ end of the volunteer app ═══ */';
const page = fs.readFileSync(pagePath, 'utf8');
const a = page.indexOf(START), b = page.indexOf(END);
if (a === -1 || b < a) { console.error('Markers not found in the page.'); process.exit(1); }
const rest = page.slice(0, a) + page.slice(b) + demoPaths.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const used = [...new Set((rest.match(/\bap-[a-z][\w-]*/g) || []).map((c) => c.slice(3)))];
// Class names the demo's script finishes with a status, e.g. 'ap-avail-card--' + key.
const stems = used.filter((c) => c.endsWith('-'));

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 372, height: 823 } });
  await p.setContent('<style>' + fs.readFileSync(appCss, 'utf8') + '</style>');
  const css = await p.evaluate(({ used, stems }) => {
    const has = (c) => used.includes(c) || stems.some((s) => c.startsWith(s) && !c.slice(s.length).includes('-'));
    const out = [], vars = [], ids = { '#next-assignment-list': '.next-assignment-list' };
    const walk = (rules, wrap) => {
      for (const r of rules) {
        if (r instanceof CSSMediaRule) {
          const q = r.conditionText;
          if (/prefers-reduced-motion/.test(q)) walk(r.cssRules, q);
          else if (!/prefers-color-scheme/.test(q) && matchMedia(q).matches) walk(r.cssRules, wrap);
          continue;
        }
        if (r instanceof CSSFontFaceRule || r instanceof CSSKeyframesRule || !(r instanceof CSSStyleRule)) continue;
        if (r.selectorText === ':root') { if (!wrap) vars.push(r.style.cssText); continue; }
        const keep = r.selectorText.split(/,(?![^(]*\))/).map((s) => {
          s = s.trim();
          for (const id in ids) s = s.replace(id, ids[id]);
          if (/#|\bbody\b|\bhtml\b/.test(s)) return null;
          const cls = [...s.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map((m) => m[1]);
          if (!cls.length || !cls.every(has)) return null;
          return '.ap-root ' + s.replace(/\.([a-zA-Z_])/g, '.ap-$1');
        }).filter(Boolean);
        if (!keep.length) continue;
        const text = keep.join(', ') + ' { ' + r.style.cssText.replace(/position: (fixed|sticky)/g, (m, x) => 'position: ' + (x === 'fixed' ? 'absolute' : 'relative')) + ' }';
        out.push(wrap ? '@media ' + wrap + ' { ' + text + ' }' : text);
      }
    };
    for (const s of document.styleSheets) walk(s.cssRules, '');
    return ['.ap-root { ' + vars.join(' ') + ' --u: 1px; --u-cap: 1px; --safe-top: 26px; --safe-bottom: 6px; }',
      '.ap-root *, .ap-root *::before, .ap-root *::after { box-sizing: border-box; }',
      '.ap-root * { margin: 0; padding: 0; }', '.ap-root button { font-family: inherit; cursor: pointer; }'].concat(out).join('\n');
  }, { used, stems });
  await browser.close();
  const done = css.replace(/["']?Material Symbols Rounded["']?/g, "'Rostas App Icons'");
  fs.writeFileSync(pagePath, page.slice(0, a) + START + '\n' + done + '\n' + page.slice(b));
  console.log(done.split('\n').length + ' rules, ' + Math.round(done.length / 1024) + ' KB, for ' + used.length + ' class names.');
})();
