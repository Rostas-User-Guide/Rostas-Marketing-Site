// 11 Dec 2026: the guide's "search found nothing" beacon endpoint.
// Run from the repo root: node --test test/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestPost } from "../functions/api/guide-miss.js";
import { onRequest } from "../functions/_middleware.js";

const routes = JSON.parse(readFileSync(new URL("../_routes.json", import.meta.url), "utf8"));
const GUIDE = "https://rostas-user-guide.github.io";
function post(body, origin = GUIDE) {
  const headers = { "Content-Type": "text/plain" };
  if (origin) headers.Origin = origin;
  return new Request("https://rostas.app/api/guide-miss", { method: "POST", headers, body });
}
function sink() { const points = []; return { points, env: { GUIDE_MISSES: { writeDataPoint: (p) => points.push(p) } } }; }

test("route is listed so the Function runs", () => {
  assert.ok(routes.include.includes("/api/guide-miss"));
});

test("records the query text only, tidied, and answers 204", async () => {
  const s = sink();
  const res = await onRequestPost({ request: post("  How   do I SWAP\n"), env: s.env });
  assert.equal(res.status, 204);
  assert.deepEqual(s.points, [{ blobs: ["how do i swap"], doubles: [1] }]);
});

test("cuts to 100 characters", async () => {
  const s = sink();
  await onRequestPost({ request: post("x".repeat(300)), env: s.env });
  assert.equal(s.points[0].blobs[0].length, 100);
});

test("drops email addresses, phone numbers and empty queries", async () => {
  for (const q of ["jo@example.com", "021 555 1234", "   "]) {
    const s = sink();
    const res = await onRequestPost({ request: post(q), env: s.env });
    assert.equal(res.status, 204, q);
    assert.equal(s.points.length, 0, q);
  }
});

test("other origins get 403 and nothing is stored", async () => {
  const s = sink();
  const res = await onRequestPost({ request: post("abc", "https://evil.example"), env: s.env });
  assert.equal(res.status, 403);
  assert.equal(s.points.length, 0);
});

test("without the binding, or if it throws, still 204", async () => {
  assert.equal((await onRequestPost({ request: post("abc"), env: {} })).status, 204);
  const bad = { GUIDE_MISSES: { writeDataPoint: () => { throw new Error("x"); } } };
  assert.equal((await onRequestPost({ request: post("abc"), env: bad })).status, 204);
});

test("the middleware passes it through, also for Australian visitors", async () => {
  for (const country of ["NZ", "AU"]) {
    const request = Object.assign(post("abc"), { cf: { country } });
    const res = await onRequest({ request, env: {}, next: (r) => onRequestPost({ request: r || request, env: {} }) });
    assert.equal(res.status, 204, country);
  }
});
