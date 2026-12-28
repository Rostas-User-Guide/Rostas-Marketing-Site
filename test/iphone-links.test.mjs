// 28 Dec 2026: tapped rostas.app/r links open the iPhone app (Universal Links).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const file = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("apple-app-site-association names the iPhone app, for short links only", () => {
  const d = JSON.parse(file(".well-known/apple-app-site-association")).applinks.details[0];
  assert.deepEqual(d.appIDs, ["L5A2TQ4GVM.app.rostas.mobile"]);
  assert.deepEqual(d.components.map((c) => c["/"]), ["/r", "/r/"]);
});

test("it is sent as JSON (it must have no file extension)", () => {
  assert.match(file("_headers"), /^\/\.well-known\/apple-app-site-association\n\s+Content-Type: application\/json$/m);
});
