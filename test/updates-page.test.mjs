// rostas.app/updates and the privacy wording Google reads for Rostas Updates (31 Dec 2026)
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read = (f) => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const page = read("updates.html"), privacy = read("privacy.html");

test("the page names the app, says what it does, and links to the privacy policy and terms", () => {
  assert.match(page, /<title>Rostas Updates \| Rostas<\/title>/);
  assert.match(page, /<link rel="canonical" href="https:\/\/rostas\.app\/updates">/);
  for (const href of ["/privacy#google-updates", "/privacy", "/terms", "mailto:support@rostas.app"]) assert.ok(page.includes('href="' + href + '"'), href);
});

test("both pages cover the same three permissions, and the privacy link lands", () => {
  assert.equal(privacy.split('id="google-updates"').length, 2);
  for (const html of [page, privacy]) for (const w of [/email address/, /Apps Script projects/, /Apps Script deployments/, /doesn't open your spreadsheet|does not open your spreadsheet/]) assert.match(html, w);
});

test("the privacy policy says the sign-in is not kept and carries Google's Limited Use statement", () => {
  assert.match(privacy, /We do not store the pass, your email address or your code/);
  assert.match(privacy, /Google API Services User Data Policy<\/a>, including the Limited Use requirements/);
  assert.match(privacy, /Your Google sign-in on the Rostas Updates page: not kept/);
});
