#!/usr/bin/env node
/* Get or replace one of the scripts packed inside raw-export.html.

   The home page's interactive demos (PhoneFrame, the availability, role and
   replacement demos, the board demo) are text/babel scripts that the page loads
   by id, e.g. <script type="text/babel" src="3bcb31a5-...">. Their source sits
   gzipped in the <script type="__bundler/manifest"> block, so it isn't in the
   page that export_template extracts. This gets it out and puts it back:

     node scripts/bundle_script.js list raw-export.html
     node scripts/bundle_script.js get  raw-export.html <id> demo.jsx
     node scripts/bundle_script.js put  raw-export.html <id> demo.jsx

   `put` swaps only that entry's data, so the rest of the file is untouched.
   Ids as of 9 Dec 2026: PhoneFrame 6548af55-..., AvailabilityDemo 36c59d91-...,
   RolePreferenceDemo d804da3c-..., ReplacementDemo 3bcb31a5-...,
   BoardDemo 624df742-..., RosterBoardShowcase 947b63ab-... (run `list`). */
const fs = require('fs'), zlib = require('zlib');
const [cmd, exportPath, id, file] = process.argv.slice(2);
const fail = (msg) => { console.error(msg); process.exit(1); };
if (!['list', 'get', 'put'].includes(cmd) || !exportPath) fail('usage: bundle_script.js list|get|put raw-export.html [id file]');

const text = fs.readFileSync(exportPath, 'utf8');
const man = text.match(/<script type="__bundler\/manifest"[^>]*>([\s\S]*?)<\/script>/);
if (!man) fail('No __bundler/manifest block found.');
const manifest = JSON.parse(man[1]);
const decode = (e) => { const b = Buffer.from(e.data, 'base64'); return e.compressed ? zlib.gunzipSync(b) : b; };

if (cmd === 'list') {
  for (const [k, e] of Object.entries(manifest)) {
    if (!/javascript/.test(e.mime)) continue;
    const src = decode(e).toString('utf8');
    const name = (src.match(/window\.(\w+)\s*=/) || src.match(/function (\w+)/) || [])[1] || '';
    console.log(k, String(src.length).padStart(8), name);
  }
  process.exit(0);
}
if (!id || !file) fail('get/put need an id and a file.');
const entry = manifest[id];
if (!entry) fail(id + ' is not in the manifest.');
if (!/javascript/.test(entry.mime)) fail(id + ' is not a script (' + entry.mime + ').');

if (cmd === 'get') {
  fs.writeFileSync(file, decode(entry));
  console.log(file + ' written.');
} else {
  const src = fs.readFileSync(file);
  const data = (entry.compressed ? zlib.gzipSync(src, { level: 9 }) : src).toString('base64');
  const re = new RegExp('("' + id + '"\\s*:\\s*\\{[^{}]*?"data"\\s*:\\s*")[^"]*(")', 'g');
  const hits = text.match(re) || [];
  if (hits.length !== 1) fail(id + ' should appear once in the manifest (found ' + hits.length + ').');
  const out = text.replace(re, (_, a, b) => a + data + b);
  // Read it back the way the browser will.
  const back = JSON.parse(out.match(/<script type="__bundler\/manifest"[^>]*>([\s\S]*?)<\/script>/)[1])[id];
  if (!decode(back).equals(src)) fail('Script did not read back identically; nothing written.');
  fs.writeFileSync(exportPath, out);
  console.log('Packed ' + file + ' into ' + exportPath + ' as ' + id + '.');
}
