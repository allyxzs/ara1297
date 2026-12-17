// demo.ts — deterministic offline demo: 8 fictional small shops on day
// 17 of a 31-day month, fixed reference date.
import { analisar } from "./lojas.ts";
import type { Analise, LojaEntrada } from "./lojas.ts";

export const DATA_REFERENCIA = "2026-12-17";

const MES = { daysInMonth: 31, daysElapsed: 17 };

export const LOJAS_DEMO: LojaEntrada[] = [
  { id: "L1", name: "Golden Crumb Bakery", segment: "bakery", monthlyGoal: 30000, revenueSoFar: 18900, orders: 2100, visitors: 8400, costsSoFar: 13230, previousMonthRevenue: 32000, ...MES },
  { id: "L2", name: "Corner Bookstore", segment: "books", monthlyGoal: 18000, revenueSoFar: 8200, orders: 410, visitors: 5200, costsSoFar: 6970, previousMonthRevenue: 17500, ...MES },
  { id: "L3", name: "Happy Paws Pet Shop", segment: "pet shop", monthlyGoal: 42000, revenueSoFar: 31500, orders: 1050, visitors: 4200, costsSoFar: 22050, previousMonthRevenue: 40000, ...MES },
  { id: "L4", name: "Bloom & Stem Florist", segment: "florist", monthlyGoal: 15000, revenueSoFar: 15900, orders: 530, visitors: 2650, costsSoFar: 9540, previousMonthRevenue: 14000, ...MES },
  { id: "L5", name: "Pedal Works Bike Repair", segment: "bike repair", monthlyGoal: 22000, revenueSoFar: 7400, orders: 185, visitors: 1480, costsSoFar: 7030, previousMonthRevenue: 21000, ...MES },
  { id: "L6", name: "Sunrise Coffee", segment: "coffee shop", monthlyGoal: 26000, revenueSoFar: 14300, orders: 2860, visitors: 11440, costsSoFar: 10010, previousMonthRevenue: 25500, ...MES },
  { id: "L7", name: "Little Rocket Toys", segment: "toy store", monthlyGoal: 20000, revenueSoFar: 9800, orders: 490, visitors: 35000, costsSoFar: 8330, previousMonthRevenue: 23000, ...MES },
  { id: "L8", name: "Velvet Thread Boutique", segment: "clothing", monthlyGoal: 35000, revenueSoFar: 21000, orders: 420, visitors: 3360, costsSoFar: 19950, previousMonthRevenue: 33000, ...MES },
];

export function executarDemo(): Analise {
  return analisar(LOJAS_DEMO, DATA_REFERENCIA);
}

const fmt = (v: number | null) => (v === null ? "n/a" : String(v));

export function relatorioDemo(a: Analise = executarDemo(), titulo = "demo (fictional shops)"): string {
  const s = a.summary;
  const lines = [
    `ARA 1297 Small Shop Dashboard — ${titulo} (${s.referenceDate})`,
    `Shops: ${s.shopCount} · Revenue so far: ${s.totalRevenue} of ${s.totalGoal} goal (${s.overallProgressPct}%) · Projected: ${fmt(s.totalProjectedRevenue)}`,
    `Orders: ${s.totalOrders} · Visitors: ${s.totalVisitors} · Conversion: ${fmt(s.overallConversionPct)}% · Average ticket: ${fmt(s.overallAverageTicket)}`,
    `Statuses: reached ${s.statuses.reached} · ahead ${s.statuses.ahead} · on-track ${s.statuses["on-track"]} · behind ${s.statuses.behind} · at-risk ${s.statuses["at-risk"]}`,
    "",
    "Shops (goal % / pace / projected goal % / daily needed):",
    ...a.shops.map((p) =>
      `  ${p.id.padEnd(3)} ${p.name.padEnd(26)} goal ${String(p.goalProgressPct).padStart(6)}%  pace ${fmt(p.paceRatio).padStart(5)}  proj ${fmt(p.projectedGoalPct).padStart(6)}%  need/day ${fmt(p.dailyNeeded).padStart(8)}  ${p.status}`),
    "",
    `Alerts: ${a.alerts.length} (critical ${s.alertCounts.critical}, high ${s.alertCounts.high}, medium ${s.alertCounts.medium}, low ${s.alertCounts.low})`,
    ...a.alerts.map((al) => `  [${al.severity}] ${al.shopId} ${al.type} score=${al.score} ${al.detail}`),
    "",
    `Best pace: ${s.bestPaceShopId} · Most at risk: ${s.mostAtRiskShopId}`,
    `Recommendations: ${s.recommendations.join(", ")}`,
    "Note: numbers supplied by you (fictional in the demo), straight-line",
    "projection — this does not replace your point-of-sale, accounting",
    "or a professional financial advisor.",
  ];
  return lines.join("\n") + "\n";
}
