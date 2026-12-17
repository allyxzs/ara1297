import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1297", porta: 12970 });
});

test("GET /api/demo returns the fictional shop analysis", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.shopCount, 8);
  assert.equal(d.summary.overallProgressPct, 61.06);
  assert.ok(d.alerts.length > 0);
});

test("POST /api/analyze analyzes user shops", async () => {
  const r = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ shops: [{ id: "Z1", name: "Slow Shop", monthlyGoal: 20000, revenueSoFar: 5000, daysInMonth: 31, daysElapsed: 17, orders: 100, visitors: 20000, costsSoFar: 4800 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.shops[0].id, "Z1");
  assert.equal(d.shops[0].status, "at-risk");
  assert.ok(d.alerts.some((a: { type: string }) => a.type === "goal-at-risk"));
});

test("POST /api/analyze rejects invalid JSON and invalid shops", async () => {
  const bad = await fetch(`${baseUrl}/api/analyze`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ shops: [{ id: "Z", monthlyGoal: -1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1297"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
