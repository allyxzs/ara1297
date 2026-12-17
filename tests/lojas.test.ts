import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, analisarLoja, situacaoDe, ErroLoja } from "../src/lojas.ts";
import { executarDemo, LOJAS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = {
  id: "X", name: "X Shop", monthlyGoal: 31000, revenueSoFar: 17000,
  daysInMonth: 31, daysElapsed: 17, orders: 850, visitors: 6800,
  costsSoFar: 11900, previousMonthRevenue: 30000,
};

test("goal progress, pace, projection and daily needed are exact", () => {
  const p = analisarLoja(base);
  assert.equal(p.goalProgressPct, 54.84);
  assert.equal(p.expectedProgressPct, 54.84);
  assert.equal(p.paceRatio, 1);
  assert.equal(p.status, "on-track");
  assert.equal(p.dailyAverage, 1000);
  assert.equal(p.projectedRevenue, 31000);
  assert.equal(p.projectedGoalPct, 100);
  assert.equal(p.remainingDays, 14);
  assert.equal(p.remainingToGoal, 14000);
  assert.equal(p.dailyNeeded, 1000);
  assert.equal(p.averageTicket, 20);
  assert.equal(p.conversionPct, 12.5);
  assert.equal(p.marginPct, 30);
  assert.equal(p.growthVsPreviousPct, 3.33);
  assert.deepEqual(p.alerts, []);
});

test("status bands follow pace and reached goal", () => {
  assert.equal(situacaoDe(106, 1.93), "reached");
  assert.equal(situacaoDe(63, 1.15), "ahead");
  assert.equal(situacaoDe(55, 1), "on-track");
  assert.equal(situacaoDe(45.56, 0.83), "behind");
  assert.equal(situacaoDe(33.64, 0.61), "at-risk");
  assert.equal(situacaoDe(0, null), "on-track");
});

test("demo: 8 shops, summary consistent, alerts sorted by severity", () => {
  const a = executarDemo();
  assert.equal(a.summary.shopCount, 8);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  const statuses = Object.values(a.summary.statuses).reduce((s, v) => s + v, 0);
  assert.equal(statuses, 8);
  assert.equal(a.summary.totalRevenue, LOJAS_DEMO.reduce((s, p) => s + p.revenueSoFar, 0));
  assert.equal(a.summary.totalGoal, LOJAS_DEMO.reduce((s, p) => s + p.monthlyGoal, 0));
  assert.equal(a.summary.overallProgressPct, 61.06);
  assert.equal(a.summary.bestPaceShopId, "L4");
  assert.equal(a.summary.mostAtRiskShopId, "L5");
  assert.equal(a.alerts[0].severity, "high");
  assert.equal(a.alerts[0].shopId, "L5");
});

test("alert rules fire on the demo shops that should trigger them", () => {
  const a = executarDemo();
  const byShop = (id: string) => a.shops.find((p) => p.id === id)!.alerts.map((x) => x.type);
  assert.ok(byShop("L5").includes("goal-at-risk"));
  assert.ok(byShop("L5").includes("pace-behind"));
  assert.ok(byShop("L5").includes("daily-needed-spike"));
  assert.ok(byShop("L5").includes("thin-margin"));
  assert.ok(byShop("L8").includes("thin-margin"));
  assert.ok(byShop("L7").includes("low-conversion"));
  assert.deepEqual(byShop("L4"), ["goal-reached"]);
  assert.deepEqual(byShop("L1"), []);
  assert.ok(a.summary.recommendations.includes("push-at-risk-goals"));
  assert.ok(a.summary.recommendations.includes("celebrate-and-stretch-goal"));
});

test("month not started and month over are handled without dividing by zero", () => {
  const start = analisarLoja({ ...base, revenueSoFar: 0, daysElapsed: 0, orders: 0, visitors: 0, costsSoFar: 0 });
  assert.equal(start.paceRatio, null);
  assert.equal(start.projectedRevenue, null);
  assert.equal(start.dailyAverage, null);
  assert.equal(start.dailyNeeded, 1000); // 31000 / 31 days
  assert.equal(start.averageTicket, null);
  assert.equal(start.conversionPct, null);
  assert.equal(start.marginPct, null);
  const over = analisarLoja({ ...base, revenueSoFar: 20000, daysElapsed: 31 });
  assert.equal(over.remainingDays, 0);
  assert.equal(over.dailyNeeded, null); // goal missed, no days left
  const overReached = analisarLoja({ ...base, revenueSoFar: 32000, daysElapsed: 31 });
  assert.equal(overReached.status, "reached");
  assert.equal(overReached.dailyNeeded, 0);
});

test("validation rejects bad input with clear errors", () => {
  assert.throws(() => analisar([]), ErroLoja);
  assert.throws(() => analisar([{ ...base, monthlyGoal: 0 }]), /monthlyGoal/);
  assert.throws(() => analisar([{ ...base, revenueSoFar: -1 }]), /revenueSoFar/);
  assert.throws(() => analisar([{ ...base, daysInMonth: 32 }]), /daysInMonth/);
  assert.throws(() => analisar([{ ...base, daysElapsed: 32 }]), /daysElapsed/);
  assert.throws(() => analisar([{ ...base, orders: 99999 }]), /orders cannot exceed visitors/);
  assert.throws(() => analisar([base, base]), /duplicate shop id/);
  assert.throws(() => analisar([{ id: "Z" }]), /monthlyGoal/);
});

test("optional fields may be omitted; derived metrics become null", () => {
  const p = analisarLoja({
    id: "Y", name: "Y", monthlyGoal: 10000, revenueSoFar: 6000,
    daysInMonth: 30, daysElapsed: 15,
  });
  assert.equal(p.goalProgressPct, 60);
  assert.equal(p.paceRatio, 1.2);
  assert.equal(p.status, "ahead");
  assert.equal(p.averageTicket, null);
  assert.equal(p.conversionPct, null);
  assert.equal(p.marginPct, null);
  assert.equal(p.growthVsPreviousPct, null);
  assert.equal(p.segment, null);
});

test("demo and chart are deterministic", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.includes("ARA 1297"));
  assert.ok(svg.includes("106%")); // L4 goal progress
  assert.ok(svg.startsWith("<svg"));
});
