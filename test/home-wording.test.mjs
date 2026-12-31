// 23 Nov 2026 (bug hunt): the home page's words checked against the product
// decisions. Reads raw-export.html, the source the Action builds index.html from.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const out = join(mkdtempSync(join(tmpdir(), "home-")), "page.html");
execFileSync("python3", [root + "scripts/export_template.py", "extract", root + "raw-export.html", out], { stdio: "ignore" });
const home = readFileSync(out, "utf8").replace(/<[^>]+>/g, " ");

test("S5: texts only follow a coordinator's nudge (the automatic day-2 text is off)", () => {
  assert.doesNotMatch(home, /A text nudges anyone/);
  assert.match(home, /You can send a text nudge to anyone who hasn't replied\./);
});

// 23 Nov 2026 (bug hunt S4, Guy): one answer to "where is Rostas offered":
// New Zealand and Australia, as the terms, the page title and the country
// allowlist say. Was the bug hunt's proof site-04.
test("S4: home page, llms.txt, beta pop-up and terms agree: New Zealand and Australia", () => {
  const read = (f) => readFileSync(root + f, "utf8");
  const terms = read("terms.html").replace(/<[^>]+>/g, " ");
  const llms = read("llms.txt");
  const popup = read("scripts/checkout-script.html");
  assert.match(terms, /invited organisations in New Zealand and Australia/);
  assert.match(home, /New Zealand and Australia, by invitation while we're in beta\./);
  assert.match(llms, /New Zealand and Australia, by invitation while Rostas is in beta\./);
  assert.match(popup, /We're inviting a small number of volunteer organisations in New Zealand and Australia:/);
  for (const [name, text] of [["home", home], ["llms.txt", llms], ["pop-up", popup]]) {
    assert.doesNotMatch(text, /Australia to follow/, name);
    assert.doesNotMatch(text, /ten New Zealand churches|small number of NZ churches/, name);
  }
});

// 29 Dec 2026 (Guy): "ten churches" could put off other volunteer organisations.
test("the beta pop-up speaks to every volunteer organisation, not only churches", () => {
  const popup = readFileSync(root + "scripts/checkout-script.html", "utf8").replace(/^\s*\/\/.*$/gm, "");
  assert.match(popup, /textContent = "Tell us about your organisation"/);
  assert.match(popup, /community groups, clubs, op shops, charities, churches and more/);
  assert.doesNotMatch(popup, /ten churches|your church/);
});

// 31 Dec 2026 (Guy): the invitation can land in Gmail's Promotions tab.
test("the beta pop-up says where the reply comes from and where to look for it", () => {
  const popup = readFileSync(root + "scripts/checkout-script.html", "utf8");
  assert.match(popup, /comes by email from info@rostas\.app/);
  assert.match(popup, /check the Promotions tab and Spam too/);
  assert.match(popup, /box\.appendChild\(watch\)/);
});

// 31 Dec 2026 (Guy): "access to your data may be lost" reads like data loss.
test("set-up explains Google's second warning, on the page and in the video guide", () => {
  assert.match(readFileSync(root + "welcome.html", "utf8"), /doesn't mean any of your data will be deleted/);
  assert.match(readFileSync(root + "guide.html", "utf8"), /doesn’t mean your data will be deleted/);
});
