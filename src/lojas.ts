// lojas.ts — core of ARA 1297 Small Shop Dashboard (Painel de Pequenas Lojas).
// Pure, deterministic, offline. Turns numbers a small-shop owner already
// has (monthly revenue goal, sales so far, orders, visitors, costs,
// previous month) into goal progress, pace versus the calendar, a
// straight-line month-end projection, the daily sales still needed,
// conversion, average ticket, margin and alerts. It does NOT connect to
// any point-of-sale, bank or marketplace: it only reasons over the
// numbers it is given, with simple transparent rules.

export type Severidade = "critical" | "high" | "medium" | "low";
export type TipoAlerta =
  | "goal-at-risk"
  | "pace-behind"
  | "daily-needed-spike"
  | "thin-margin"
  | "low-conversion"
  | "goal-reached";
export type Situacao = "reached" | "ahead" | "on-track" | "behind" | "at-risk";

export interface LojaEntrada {
  id: string;
  name: string;
  segment?: string;
  monthlyGoal: number; // revenue goal for the month, > 0
  revenueSoFar: number; // revenue already sold this month, >= 0
  daysInMonth: number; // 28..31
  daysElapsed: number; // 0..daysInMonth
  orders?: number; // orders so far this month
  visitors?: number; // visitors / foot traffic so far this month
  costsSoFar?: number; // costs so far this month (for margin)
  previousMonthRevenue?: number; // full previous month, for growth
}

export interface Alerta {
  shopId: string;
  type: TipoAlerta;
  severity: Severidade;
  score: number; // 0..100 urgency score driving the severity
  detail: string; // stable machine-readable detail code + numbers
}

export interface LojaAnalisada {
  id: string;
  name: string;
  segment: string | null;
  monthlyGoal: number;
  revenueSoFar: number;
  goalProgressPct: number; // revenueSoFar / goal * 100 (may exceed 100)
  expectedProgressPct: number; // daysElapsed / daysInMonth * 100
  paceRatio: number | null; // progress / expected; null before day 1
  projectedRevenue: number | null; // straight-line month-end projection
  projectedGoalPct: number | null;
  dailyAverage: number | null; // revenue per elapsed day
  dailyNeeded: number | null; // revenue per remaining day to hit the goal
  remainingDays: number;
  remainingToGoal: number; // max(0, goal - revenueSoFar)
  orders: number | null;
  averageTicket: number | null; // revenue / orders
  conversionPct: number | null; // orders / visitors * 100
  marginPct: number | null; // (revenue - costs) / revenue * 100
  growthVsPreviousPct: number | null; // projected vs previous full month
  status: Situacao;
  alerts: Alerta[];
}

export interface Resumo {
  referenceDate: string;
  shopCount: number;
  totalRevenue: number;
  totalGoal: number;
  overallProgressPct: number;
  totalProjectedRevenue: number | null;
  totalOrders: number;
  totalVisitors: number;
  overallConversionPct: number | null;
  overallAverageTicket: number | null;
  statuses: Record<Situacao, number>;
  alertCounts: Record<Severidade, number>;
  alertsByType: Record<TipoAlerta, number>;
  bestPaceShopId: string | null;
  mostAtRiskShopId: string | null;
  recommendations: string[];
}

export interface Analise {
  shops: LojaAnalisada[];
  alerts: Alerta[]; // all alerts, most severe first
  summary: Resumo;
}

export class ErroLoja extends Error {}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const round2 = (v: number) => Math.round(v * 100) / 100;

function numero(v: unknown, campo: string, id: string): number {
  if (typeof v !== "number" || !Number.isFinite(v)) {
    throw new ErroLoja(`shop ${id}: field "${campo}" must be a finite number`);
  }
  return v;
}

export function validarLoja(raw: unknown, indice = 0): LojaEntrada {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new ErroLoja(`shop at index ${indice} must be an object`);
  }
  const p = raw as Record<string, unknown>;
  const id = typeof p.id === "string" && p.id.trim() ? p.id.trim() : `S${indice + 1}`;
  const name = typeof p.name === "string" && p.name.trim() ? p.name.trim() : id;
  const segment =
    typeof p.segment === "string" && p.segment.trim() ? p.segment.trim() : undefined;
  const monthlyGoal = numero(p.monthlyGoal, "monthlyGoal", id);
  const revenueSoFar = numero(p.revenueSoFar, "revenueSoFar", id);
  const daysInMonth = numero(p.daysInMonth, "daysInMonth", id);
  const daysElapsed = numero(p.daysElapsed, "daysElapsed", id);
  if (monthlyGoal <= 0) throw new ErroLoja(`shop ${id}: monthlyGoal must be > 0`);
  if (revenueSoFar < 0) throw new ErroLoja(`shop ${id}: revenueSoFar must be >= 0`);
  if (!Number.isInteger(daysInMonth) || daysInMonth < 28 || daysInMonth > 31)
    throw new ErroLoja(`shop ${id}: daysInMonth must be an integer 28..31`);
  if (!Number.isInteger(daysElapsed) || daysElapsed < 0 || daysElapsed > daysInMonth)
    throw new ErroLoja(`shop ${id}: daysElapsed must be an integer 0..daysInMonth`);
  const opt = (campo: string): number | undefined =>
    p[campo] === undefined ? undefined : numero(p[campo], campo, id);
  const orders = opt("orders");
  const visitors = opt("visitors");
  const costsSoFar = opt("costsSoFar");
  const previousMonthRevenue = opt("previousMonthRevenue");
  for (const [campo, v] of [
    ["orders", orders],
    ["visitors", visitors],
    ["costsSoFar", costsSoFar],
    ["previousMonthRevenue", previousMonthRevenue],
  ] as const) {
    if (v !== undefined && v < 0) throw new ErroLoja(`shop ${id}: ${campo} must be >= 0`);
  }
  if (orders !== undefined && visitors !== undefined && orders > visitors)
    throw new ErroLoja(`shop ${id}: orders cannot exceed visitors`);
  return {
    id, name, segment, monthlyGoal, revenueSoFar, daysInMonth, daysElapsed,
    orders, visitors, costsSoFar, previousMonthRevenue,
  };
}

/** Status from goal progress versus the calendar pace. */
export function situacaoDe(goalProgressPct: number, paceRatio: number | null): Situacao {
  if (goalProgressPct >= 100) return "reached";
  if (paceRatio === null) return "on-track"; // month has not started yet
  if (paceRatio >= 1.05) return "ahead";
  if (paceRatio >= 0.9) return "on-track";
  if (paceRatio >= 0.7) return "behind";
  return "at-risk";
}

function severidade(score: number): Severidade {
  if (score >= 80) return "critical";
  if (score >= 60) return "high";
  if (score >= 40) return "medium";
  return "low";
}

export function analisarLoja(p: LojaEntrada): LojaAnalisada {
  const goalProgressPct = round2((p.revenueSoFar / p.monthlyGoal) * 100);
  const expectedProgressPct = round2((p.daysElapsed / p.daysInMonth) * 100);
  const paceRatio =
    p.daysElapsed === 0
      ? null
      : round2((p.revenueSoFar / p.monthlyGoal) / (p.daysElapsed / p.daysInMonth));
  const dailyAverage =
    p.daysElapsed === 0 ? null : round2(p.revenueSoFar / p.daysElapsed);
  const projectedRevenue =
    p.daysElapsed === 0
      ? null
      : round2((p.revenueSoFar / p.daysElapsed) * p.daysInMonth);
  const projectedGoalPct =
    projectedRevenue === null
      ? null
      : round2((projectedRevenue / p.monthlyGoal) * 100);
  const remainingDays = p.daysInMonth - p.daysElapsed;
  const remainingToGoal = round2(Math.max(0, p.monthlyGoal - p.revenueSoFar));
  const dailyNeeded =
    remainingToGoal === 0 ? 0 : remainingDays === 0 ? null : round2(remainingToGoal / remainingDays);
  const averageTicket =
    p.orders === undefined || p.orders === 0
      ? null
      : round2(p.revenueSoFar / p.orders);
  const conversionPct =
    p.orders === undefined || p.visitors === undefined || p.visitors === 0
      ? null
      : round2((p.orders / p.visitors) * 100);
  const marginPct =
    p.costsSoFar === undefined || p.revenueSoFar === 0
      ? null
      : round2(((p.revenueSoFar - p.costsSoFar) / p.revenueSoFar) * 100);
  const growthVsPreviousPct =
    projectedRevenue === null ||
    p.previousMonthRevenue === undefined ||
    p.previousMonthRevenue === 0
      ? null
      : round2(((projectedRevenue - p.previousMonthRevenue) / p.previousMonthRevenue) * 100);
  const status = situacaoDe(goalProgressPct, paceRatio);

  const alerts: Alerta[] = [];
  if (status === "reached") {
    alerts.push({
      shopId: p.id, type: "goal-reached", severity: "low", score: 10,
      detail: `goalProgressPct=${goalProgressPct} revenueSoFar=${p.revenueSoFar} monthlyGoal=${p.monthlyGoal}`,
    });
  } else {
    if (projectedGoalPct !== null && projectedGoalPct < 90) {
      const score = round2(clamp((90 - projectedGoalPct) * 2.2, 0, 100));
      alerts.push({
        shopId: p.id, type: "goal-at-risk", severity: severidade(score), score,
        detail: `projectedGoalPct=${projectedGoalPct} projectedRevenue=${projectedRevenue} monthlyGoal=${p.monthlyGoal}`,
      });
    }
    if (paceRatio !== null && paceRatio < 0.9) {
      const score = round2(clamp((0.9 - paceRatio) * 160, 0, 100));
      alerts.push({
        shopId: p.id, type: "pace-behind", severity: severidade(score), score,
        detail: `paceRatio=${paceRatio} goalProgressPct=${goalProgressPct} expectedProgressPct=${expectedProgressPct}`,
      });
    }
    if (
      dailyNeeded !== null && dailyAverage !== null && dailyAverage > 0 &&
      dailyNeeded > dailyAverage * 1.5
    ) {
      const score = round2(clamp((dailyNeeded / dailyAverage - 1.5) * 70, 0, 100));
      alerts.push({
        shopId: p.id, type: "daily-needed-spike", severity: severidade(score), score,
        detail: `dailyNeeded=${dailyNeeded} dailyAverage=${dailyAverage} remainingDays=${remainingDays}`,
      });
    }
  }
  if (marginPct !== null && marginPct < 10) {
    const score = round2(clamp((10 - marginPct) * 6, 0, 100));
    alerts.push({
      shopId: p.id, type: "thin-margin", severity: severidade(score), score,
      detail: `marginPct=${marginPct} revenueSoFar=${p.revenueSoFar} costsSoFar=${p.costsSoFar}`,
    });
  }
  if (conversionPct !== null && conversionPct < 1.5) {
    const score = round2(clamp((1.5 - conversionPct) * 45, 0, 100));
    alerts.push({
      shopId: p.id, type: "low-conversion", severity: severidade(score), score,
      detail: `conversionPct=${conversionPct} orders=${p.orders} visitors=${p.visitors}`,
    });
  }
  alerts.sort((a, b) => b.score - a.score);

  return {
    id: p.id, name: p.name, segment: p.segment ?? null,
    monthlyGoal: p.monthlyGoal, revenueSoFar: p.revenueSoFar,
    goalProgressPct, expectedProgressPct, paceRatio,
    projectedRevenue, projectedGoalPct, dailyAverage, dailyNeeded,
    remainingDays, remainingToGoal,
    orders: p.orders ?? null, averageTicket, conversionPct, marginPct,
    growthVsPreviousPct, status, alerts,
  };
}

const ORDEM_SEV: Record<Severidade, number> = { critical: 0, high: 1, medium: 2, low: 3 };

export function analisar(entradas: unknown, referenceDate = "2026-12-17"): Analise {
  const lista = Array.isArray(entradas)
    ? entradas
    : (entradas as { shops?: unknown })?.shops;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroLoja('expected a non-empty array of shops or {"shops":[...]}');
  if (lista.length > 500) throw new ErroLoja("at most 500 shops per analysis");
  const lojas = lista.map((r, i) => validarLoja(r, i));
  const ids = new Set<string>();
  for (const p of lojas) {
    if (ids.has(p.id)) throw new ErroLoja(`duplicate shop id: ${p.id}`);
    ids.add(p.id);
  }
  const analisadas = lojas.map(analisarLoja);
  const alerts = analisadas
    .flatMap((p) => p.alerts)
    .sort(
      (a, b) =>
        ORDEM_SEV[a.severity] - ORDEM_SEV[b.severity] ||
        b.score - a.score ||
        a.shopId.localeCompare(b.shopId),
    );
  const totalRevenue = round2(analisadas.reduce((s, p) => s + p.revenueSoFar, 0));
  const totalGoal = round2(analisadas.reduce((s, p) => s + p.monthlyGoal, 0));
  const overallProgressPct = round2((totalRevenue / totalGoal) * 100);
  const projetadas = analisadas.filter((p) => p.projectedRevenue !== null);
  const totalProjectedRevenue =
    projetadas.length === 0
      ? null
      : round2(projetadas.reduce((s, p) => s + (p.projectedRevenue ?? 0), 0));
  const totalOrders = analisadas.reduce((s, p) => s + (p.orders ?? 0), 0);
  const totalVisitors = lojas.reduce((s, p) => s + (p.visitors ?? 0), 0);
  const overallConversionPct =
    totalVisitors === 0 ? null : round2((totalOrders / totalVisitors) * 100);
  const overallAverageTicket =
    totalOrders === 0 ? null : round2(totalRevenue / totalOrders);
  const statuses: Record<Situacao, number> = {
    reached: 0, ahead: 0, "on-track": 0, behind: 0, "at-risk": 0,
  };
  for (const p of analisadas) statuses[p.status]++;
  const alertCounts: Record<Severidade, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  const alertsByType: Record<TipoAlerta, number> = {
    "goal-at-risk": 0, "pace-behind": 0, "daily-needed-spike": 0,
    "thin-margin": 0, "low-conversion": 0, "goal-reached": 0,
  };
  for (const a of alerts) { alertCounts[a.severity]++; alertsByType[a.type]++; }
  const comRitmo = analisadas.filter((p) => p.paceRatio !== null);
  const best = [...comRitmo].sort((a, b) => (b.paceRatio ?? 0) - (a.paceRatio ?? 0))[0];
  const riskiest = [...comRitmo].sort(
    (a, b) => (a.paceRatio ?? 0) - (b.paceRatio ?? 0) || a.goalProgressPct - b.goalProgressPct,
  )[0];
  const recommendations: string[] = [];
  if (alertCounts.critical > 0) recommendations.push("critical-alerts-first");
  if (alertsByType["goal-at-risk"] > 0) recommendations.push("push-at-risk-goals");
  if (alertsByType["daily-needed-spike"] > 0) recommendations.push("plan-daily-push");
  if (alertsByType["thin-margin"] > 0) recommendations.push("review-costs-and-prices");
  if (alertsByType["low-conversion"] > 0) recommendations.push("improve-conversion");
  if (statuses.reached > 0) recommendations.push("celebrate-and-stretch-goal");
  if (recommendations.length === 0) recommendations.push("keep-the-rhythm");
  return {
    shops: analisadas, alerts,
    summary: {
      referenceDate, shopCount: analisadas.length, totalRevenue, totalGoal,
      overallProgressPct, totalProjectedRevenue, totalOrders, totalVisitors,
      overallConversionPct, overallAverageTicket, statuses, alertCounts,
      alertsByType,
      bestPaceShopId: best?.id ?? null,
      mostAtRiskShopId: riskiest?.id ?? null,
      recommendations,
    },
  };
}
