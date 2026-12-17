// pagina.ts — trilingual shop-window page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Layout: a golden shopfront — striped awning, a semicircular goal
// gauge as hero, shelf cards you can click to inspect one shop.

export const DICIONARIOS = {
  en: {
    title: "Small Shop Dashboard",
    subtitle: "Your shop window in numbers: monthly goal, pace versus the calendar, projection, daily target, ticket and margin.",
    storefront: "Shop window · local only",
    shops: "Shops on the shelf",
    selectHint: "Click a shop card to inspect it in detail below.",
    detail: "Shop detail",
    summary: "Month summary",
    overallProgress: "of the combined goal",
    totalRevenue: "Revenue so far",
    totalGoal: "Combined goal",
    projected: "Projected month-end",
    orders: "Orders",
    conversion: "Conversion",
    avgTicket: "Average ticket",
    shopCount: "Shops tracked",
    alerts: "Alerts",
    noAlerts: "No alerts for these shops.",
    goalProgress: "Goal progress",
    pace: "Pace vs calendar",
    expected: "Expected by today",
    dailyNeeded: "Needed per day",
    dailyAverage: "Daily average",
    remaining: "Still to goal",
    remainingDays: "Days left",
    ticket: "Ticket",
    margin: "Margin",
    growth: "Growth vs last month (projected)",
    loadDemo: "Reload demo shops",
    analyzeTitle: "Analyze your own shop",
    analyzeHint: "Type the numbers from your till or notebook; nothing leaves this machine.",
    fName: "Shop name", fGoal: "Monthly goal", fRevenue: "Revenue so far",
    fDaysInMonth: "Days in month", fDaysElapsed: "Days elapsed",
    fOrders: "Orders", fVisitors: "Visitors", fCosts: "Costs so far",
    analyze: "Analyze shop",
    result: "Result",
    error: "Could not analyze. Check the values and try again.",
    loading: "Opening the shop window…",
    status_reached: "Goal reached", status_ahead: "Ahead", status_on_track: "On track",
    status_behind: "Behind", status_at_risk: "At risk",
    alert_goal_at_risk: "Goal at risk", alert_pace_behind: "Pace behind",
    alert_daily_needed_spike: "Daily target spike", alert_thin_margin: "Thin margin",
    alert_low_conversion: "Low conversion", alert_goal_reached: "Goal reached",
    sev_critical: "Critical", sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    rec_critical: "Handle critical alerts first.",
    rec_goal: "Push the at-risk goals: promotion, window display, regulars.",
    rec_daily: "Plan the daily push: the needed-per-day jumped above your average.",
    rec_margin: "Review costs and prices where the margin is thin.",
    rec_conversion: "Improve conversion: many visitors, few orders.",
    rec_celebrate: "Celebrate reached goals — and consider stretching them.",
    rec_rhythm: "Keep the rhythm: pace and goals look healthy.",
    recommendations: "Recommended next steps",
    bestPace: "Best pace",
    mostAtRisk: "Most at risk",
    limits: "Honest limits: this dashboard only reasons over numbers you provide, with a straight-line projection that ignores weekends, holidays and seasonality. It does not replace your point-of-sale, your accounting or a professional financial advisor, and the demo shops are fictional.",
    footer: "ARA 1297 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    score: "score",
  },
  pt: {
    title: "Painel de Pequenas Lojas",
    subtitle: "Sua vitrine em números: meta do mês, ritmo versus o calendário, projeção, alvo diário, ticket e margem.",
    storefront: "Vitrine da loja · só local",
    shops: "Lojas na prateleira",
    selectHint: "Clique num cartão de loja para inspecioná-la em detalhe abaixo.",
    detail: "Detalhe da loja",
    summary: "Resumo do mês",
    overallProgress: "da meta combinada",
    totalRevenue: "Faturamento até aqui",
    totalGoal: "Meta combinada",
    projected: "Projeção de fim de mês",
    orders: "Pedidos",
    conversion: "Conversão",
    avgTicket: "Ticket médio",
    shopCount: "Lojas acompanhadas",
    alerts: "Alertas",
    noAlerts: "Nenhum alerta para estas lojas.",
    goalProgress: "Progresso da meta",
    pace: "Ritmo vs calendário",
    expected: "Esperado até hoje",
    dailyNeeded: "Necessário por dia",
    dailyAverage: "Média diária",
    remaining: "Falta para a meta",
    remainingDays: "Dias restantes",
    ticket: "Ticket",
    margin: "Margem",
    growth: "Crescimento vs mês passado (projetado)",
    loadDemo: "Recarregar lojas da demo",
    analyzeTitle: "Analise sua própria loja",
    analyzeHint: "Digite os números do caixa ou do caderno; nada sai desta máquina.",
    fName: "Nome da loja", fGoal: "Meta do mês", fRevenue: "Faturamento até aqui",
    fDaysInMonth: "Dias no mês", fDaysElapsed: "Dias decorridos",
    fOrders: "Pedidos", fVisitors: "Visitantes", fCosts: "Custos até aqui",
    analyze: "Analisar loja",
    result: "Resultado",
    error: "Não foi possível analisar. Confira os valores e tente de novo.",
    loading: "Abrindo a vitrine…",
    status_reached: "Meta batida", status_ahead: "À frente", status_on_track: "No ritmo",
    status_behind: "Atrás", status_at_risk: "Em risco",
    alert_goal_at_risk: "Meta em risco", alert_pace_behind: "Ritmo atrás",
    alert_daily_needed_spike: "Salto do alvo diário", alert_thin_margin: "Margem apertada",
    alert_low_conversion: "Conversão baixa", alert_goal_reached: "Meta batida",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    rec_critical: "Trate os alertas críticos primeiro.",
    rec_goal: "Empurre as metas em risco: promoção, vitrine, clientes fiéis.",
    rec_daily: "Planeje o empurrão diário: o necessário por dia saltou acima da sua média.",
    rec_margin: "Revise custos e preços onde a margem está apertada.",
    rec_conversion: "Melhore a conversão: muitos visitantes, poucos pedidos.",
    rec_celebrate: "Comemore as metas batidas — e considere esticá-las.",
    rec_rhythm: "Mantenha o ritmo: ritmo e metas parecem saudáveis.",
    recommendations: "Próximos passos recomendados",
    bestPace: "Melhor ritmo",
    mostAtRisk: "Maior risco",
    limits: "Limites honestos: este painel só raciocina sobre os números que você fornece, com projeção em linha reta que ignora fins de semana, feriados e sazonalidade. Não substitui seu ponto de venda, sua contabilidade nem um consultor financeiro profissional, e as lojas da demo são fictícias.",
    footer: "ARA 1297 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    score: "pontos",
  },
  es: {
    title: "Panel de Pequeñas Tiendas",
    subtitle: "Tu escaparate en números: meta del mes, ritmo frente al calendario, proyección, objetivo diario, ticket y margen.",
    storefront: "Escaparate de la tienda · solo local",
    shops: "Tiendas en el estante",
    selectHint: "Haz clic en una tarjeta de tienda para inspeccionarla en detalle abajo.",
    detail: "Detalle de la tienda",
    summary: "Resumen del mes",
    overallProgress: "de la meta combinada",
    totalRevenue: "Ingresos hasta ahora",
    totalGoal: "Meta combinada",
    projected: "Proyección de fin de mes",
    orders: "Pedidos",
    conversion: "Conversión",
    avgTicket: "Ticket medio",
    shopCount: "Tiendas seguidas",
    alerts: "Alertas",
    noAlerts: "Sin alertas para estas tiendas.",
    goalProgress: "Progreso de la meta",
    pace: "Ritmo vs calendario",
    expected: "Esperado hasta hoy",
    dailyNeeded: "Necesario por día",
    dailyAverage: "Promedio diario",
    remaining: "Falta para la meta",
    remainingDays: "Días restantes",
    ticket: "Ticket",
    margin: "Margen",
    growth: "Crecimiento vs mes pasado (proyectado)",
    loadDemo: "Recargar tiendas de la demo",
    analyzeTitle: "Analiza tu propia tienda",
    analyzeHint: "Escribe los números de la caja o del cuaderno; nada sale de esta máquina.",
    fName: "Nombre de la tienda", fGoal: "Meta del mes", fRevenue: "Ingresos hasta ahora",
    fDaysInMonth: "Días en el mes", fDaysElapsed: "Días transcurridos",
    fOrders: "Pedidos", fVisitors: "Visitantes", fCosts: "Costos hasta ahora",
    analyze: "Analizar tienda",
    result: "Resultado",
    error: "No se pudo analizar. Revisa los valores e inténtalo de nuevo.",
    loading: "Abriendo el escaparate…",
    status_reached: "Meta alcanzada", status_ahead: "Por delante", status_on_track: "En ritmo",
    status_behind: "Por detrás", status_at_risk: "En riesgo",
    alert_goal_at_risk: "Meta en riesgo", alert_pace_behind: "Ritmo por detrás",
    alert_daily_needed_spike: "Salto del objetivo diario", alert_thin_margin: "Margen ajustado",
    alert_low_conversion: "Conversión baja", alert_goal_reached: "Meta alcanzada",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    rec_critical: "Atiende primero las alertas críticas.",
    rec_goal: "Empuja las metas en riesgo: promoción, escaparate, clientes fieles.",
    rec_daily: "Planifica el empuje diario: lo necesario por día saltó sobre tu promedio.",
    rec_margin: "Revisa costos y precios donde el margen es ajustado.",
    rec_conversion: "Mejora la conversión: muchos visitantes, pocos pedidos.",
    rec_celebrate: "Celebra las metas alcanzadas — y considera estirarlas.",
    rec_rhythm: "Mantén el ritmo: ritmo y metas se ven saludables.",
    recommendations: "Próximos pasos recomendados",
    bestPace: "Mejor ritmo",
    mostAtRisk: "Mayor riesgo",
    limits: "Límites honestos: este panel solo razona sobre los números que tú proporcionas, con una proyección en línea recta que ignora fines de semana, feriados y estacionalidad. No reemplaza tu punto de venta, tu contabilidad ni un asesor financiero profesional, y las tiendas de la demo son ficticias.",
    footer: "ARA 1297 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    score: "puntos",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1297 · Small Shop Dashboard</title>
<style>
:root{--bg:#14100a;--panel:rgba(46,36,18,.72);--panel2:rgba(62,48,22,.6);--line:#57431c;--gold:#f5c518;--gold2:#b8860b;--cream:#fff7e0;--text:#fdf3d8;--muted:#c9b37e;--green:#4ade80;--orange:#fb923c;--red:#f87171}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 85% -10%,#3d2f10 0,transparent 60%),radial-gradient(700px 420px at -10% 30%,#2a2010 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.awning{height:34px;background:repeating-linear-gradient(90deg,var(--gold) 0 46px,#241a08 46px 92px);border-bottom:3px solid var(--gold2);border-radius:0 0 50% 50%/0 0 18px 18px;box-shadow:0 10px 28px rgba(245,197,24,.25)}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{min-width:min(100%,340px);flex:1}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--gold)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--gold);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--gold);color:#241a08}
.hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px;margin:24px 0;align-items:stretch}
.gauge-card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:24px;padding:18px;text-align:center;backdrop-filter:blur(8px)}
.gauge-card svg{max-width:300px;width:100%;height:auto}
.gauge-num{font-size:52px;font-weight:850;color:var(--gold);line-height:1;margin-top:-64px}
.gauge-lab{color:var(--muted);font-size:13.5px;margin-top:6px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:14px}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:30px;font-weight:800;color:var(--gold);line-height:1.1;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 6px}.hint{color:var(--muted);font-size:13.5px;margin:0 0 12px}
.shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,256px),1fr));gap:14px;border-bottom:10px solid #3a2c10;padding-bottom:18px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:16px;position:relative;overflow:hidden;cursor:pointer;text-align:left}
.card:hover,.card:focus-visible{border-color:var(--gold);outline:none}
.card.sel{border-color:var(--gold);box-shadow:0 0 0 2px var(--gold),0 12px 30px rgba(245,197,24,.18)}
.card .id{color:var(--gold);font-weight:800;font-size:12px;letter-spacing:.12em}
.card .name{font-size:18px;font-weight:750;margin:2px 0 4px;overflow-wrap:anywhere}
.seg{display:inline-block;padding:2px 10px;border:1px solid var(--line);border-radius:999px;color:var(--muted);font-size:12px;margin-bottom:10px}
.big{font-size:42px;font-weight:850;line-height:1}.big small{font-size:13px;color:var(--muted)}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);margin-left:8px;vertical-align:middle}
.b-reached{color:var(--green)}.b-ahead{color:var(--gold)}.b-on-track{color:#eab308}.b-behind{color:var(--orange)}.b-at-risk{color:var(--red)}
.meter{height:10px;border-radius:99px;background:#241a08;margin:12px 0 4px;position:relative}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--gold2),var(--gold))}
.meter .tick{position:absolute;top:-4px;width:3px;height:18px;background:var(--cream);border-radius:2px}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:8px}
.rows b{color:var(--text);float:right}
.alerts{display:flex;flex-direction:column;gap:9px}
.alert{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid #eab308;border-radius:14px;padding:11px 15px}
.alert.critical{border-left-color:var(--red)}.alert.high{border-left-color:var(--orange)}.alert.low{border-left-color:var(--green)}
.alert .sev{font-weight:800}.alert .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
.detail-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:6px 28px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#1d1508;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{background:var(--gold);color:#241a08;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--gold);border:1px solid var(--gold2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
</style>
</head>
<body>
<div class="awning" aria-hidden="true"></div>
<div class="wrap">
<header>
  <div class="brand">
    <h1><span class="n">ARA 1297</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="storefront"></span>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="hero">
  <div class="gauge-card" id="gauge"></div>
  <div class="stats" id="stats"></div>
</section>

<h2 data-i18n="shops"></h2>
<p class="hint" data-i18n="selectHint"></p>
<div class="shelf" id="grid"><p class="muted" data-i18n="loading"></p></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 data-i18n="detail"></h2>
<div class="panel" id="detail"></div>

<h2 data-i18n="alerts"></h2>
<div class="alerts" id="alerts"></div>

<h2 data-i18n="summary"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="analyzeTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="analyzeHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="My shop"></label>
    <label><span data-i18n="fGoal"></span><input id="f-goal" type="number" step="any" value="20000"></label>
    <label><span data-i18n="fRevenue"></span><input id="f-revenue" type="number" step="any" value="9000"></label>
    <label><span data-i18n="fDaysInMonth"></span><input id="f-dim" type="number" step="1" value="31"></label>
    <label><span data-i18n="fDaysElapsed"></span><input id="f-elapsed" type="number" step="1" value="17"></label>
    <label><span data-i18n="fOrders"></span><input id="f-orders" type="number" step="any" value="450"></label>
    <label><span data-i18n="fVisitors"></span><input id="f-visitors" type="number" step="any" value="6000"></label>
    <label><span data-i18n="fCosts"></span><input id="f-costs" type="number" step="any" value="7200"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="analyze"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1297-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
var selectedId = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function fmt(v){ if (v === null || v === undefined) return "—"; var loc = lang === "pt" ? "pt-BR" : lang === "es" ? "es-ES" : "en-US"; return Number(v).toLocaleString(loc, {maximumFractionDigits: 2}); }
function statusKey(s){ return "status_" + s.replace(/-/g, "_"); }
function alertKey(s){ return "alert_" + s.replace(/-/g, "_"); }
var REC = {"critical-alerts-first":"rec_critical","push-at-risk-goals":"rec_goal","plan-daily-push":"rec_daily","review-costs-and-prices":"rec_margin","improve-conversion":"rec_conversion","celebrate-and-stretch-goal":"rec_celebrate","keep-the-rhythm":"rec_rhythm"};
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1297 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  var pct = Math.min(100, Math.max(0, s.overallProgressPct));
  var arc = 251.33; /* half circumference, r=80 */
  document.getElementById("gauge").innerHTML =
    '<svg viewBox="0 0 200 112" role="img" aria-label="' + t("goalProgress") + '">' +
    '<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#241a08" stroke-width="16" stroke-linecap="round"/>' +
    '<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#f5c518" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + (arc * pct / 100).toFixed(1) + ' ' + arc + '"/></svg>' +
    '<div class="gauge-num">' + fmt(s.overallProgressPct) + '%</div>' +
    '<div class="gauge-lab">' + t("overallProgress") + ' · ' + fmt(s.totalRevenue) + ' / ' + fmt(s.totalGoal) + '</div>';
  document.getElementById("stats").innerHTML =
    stat(fmt(s.totalProjectedRevenue), t("projected")) +
    stat(fmt(s.totalOrders), t("orders")) +
    stat(fmt(s.overallConversionPct) + "%", t("conversion")) +
    stat(fmt(s.overallAverageTicket), t("avgTicket")) +
    stat(s.shopCount, t("shopCount")) +
    stat(demo.alerts.length, t("alerts"));
  if (!selectedId || !demo.shops.some(function(p){ return p.id === selectedId; })) selectedId = demo.shops[0].id;
  document.getElementById("grid").innerHTML = demo.shops.map(function(p){
    var bar = Math.min(100, p.goalProgressPct);
    var tick = Math.min(100, p.expectedProgressPct);
    return '<article class="card' + (p.id === selectedId ? " sel" : "") + '" tabindex="0" role="button" data-shop="' + esc(p.id) + '">' +
      '<div class="id">' + esc(p.id) + '</div><div class="name">' + esc(p.name) + '</div>' +
      (p.segment ? '<span class="seg">' + esc(p.segment) + '</span>' : '') +
      '<div class="big">' + fmt(p.goalProgressPct) + '%<small> ' + t("goalProgress") + '</small>' +
      '<span class="badge b-' + p.status + '">' + t(statusKey(p.status)) + '</span></div>' +
      '<div class="meter"><i style="width:' + bar + '%"></i><span class="tick" style="left:' + tick + '%"></span></div>' +
      '<div class="rows">' + t("pace") + ' <b>' + fmt(p.paceRatio) + '×</b><br>' +
      t("dailyNeeded") + ' <b>' + fmt(p.dailyNeeded) + '</b><br>' +
      t("ticket") + ' <b>' + fmt(p.averageTicket) + '</b></div></article>';
  }).join("");
  document.querySelectorAll("[data-shop]").forEach(function(el){
    var pick = function(){ selectedId = el.getAttribute("data-shop"); render(); };
    el.addEventListener("click", pick);
    el.addEventListener("keydown", function(ev){ if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); } });
  });
  var p = demo.shops.filter(function(x){ return x.id === selectedId; })[0];
  var row = function(k, v){ return '<div class="rows" style="font-size:14.5px">' + k + ' <b>' + v + '</b></div>'; };
  document.getElementById("detail").innerHTML =
    '<div class="name" style="font-size:20px;font-weight:800">' + esc(p.id) + ' · ' + esc(p.name) +
    ' <span class="badge b-' + p.status + '">' + t(statusKey(p.status)) + '</span></div>' +
    '<div class="detail-grid">' +
    row(t("goalProgress"), fmt(p.goalProgressPct) + "%") +
    row(t("expected"), fmt(p.expectedProgressPct) + "%") +
    row(t("pace"), fmt(p.paceRatio) + "×") +
    row(t("totalRevenue"), fmt(p.revenueSoFar) + " / " + fmt(p.monthlyGoal)) +
    row(t("remaining"), fmt(p.remainingToGoal)) +
    row(t("remainingDays"), p.remainingDays) +
    row(t("dailyAverage"), fmt(p.dailyAverage)) +
    row(t("dailyNeeded"), fmt(p.dailyNeeded)) +
    row(t("projected"), fmt(p.projectedRevenue) + " (" + fmt(p.projectedGoalPct) + "%)") +
    row(t("orders"), fmt(p.orders)) +
    row(t("ticket"), fmt(p.averageTicket)) +
    row(t("conversion"), fmt(p.conversionPct) + "%") +
    row(t("margin"), fmt(p.marginPct) + "%") +
    row(t("growth"), fmt(p.growthVsPreviousPct) + "%") +
    '</div>';
  document.getElementById("alerts").innerHTML = demo.alerts.length ? demo.alerts.map(function(a){
    return '<div class="alert ' + a.severity + '"><span class="sev">' + t("sev_" + a.severity) + '</span><b>' + esc(a.shopId) + ' · ' + t(alertKey(a.type)) + '</b><span>' + a.score + ' ' + t("score") + '</span><span class="det">' + esc(a.detail) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noAlerts") + '</p>';
  document.getElementById("summary").innerHTML =
    '<div class="rows" style="font-size:15px">' + t("bestPace") + ' <b>' + esc(s.bestPaceShopId) + '</b><br>' +
    t("mostAtRisk") + ' <b>' + esc(s.mostAtRiskShopId) + '</b></div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("grid").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1297-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var shop = { id: "X1", name: document.getElementById("f-name").value,
    monthlyGoal: num("f-goal"), revenueSoFar: num("f-revenue"),
    daysInMonth: num("f-dim"), daysElapsed: num("f-elapsed"),
    orders: num("f-orders"), visitors: num("f-visitors"), costsSoFar: num("f-costs") };
  fetch("/api/analyze", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ shops: [shop] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var p = d.shops[0];
      var lines = [t("result") + ": " + p.name + " — " + t(statusKey(p.status)),
        t("goalProgress") + ": " + fmt(p.goalProgressPct) + "% · " + t("pace") + ": " + fmt(p.paceRatio) + "×",
        t("dailyNeeded") + ": " + fmt(p.dailyNeeded) + " · " + t("projected") + ": " + fmt(p.projectedRevenue) + " (" + fmt(p.projectedGoalPct) + "%)",
        t("ticket") + ": " + fmt(p.averageTicket) + " · " + t("conversion") + ": " + fmt(p.conversionPct) + "% · " + t("margin") + ": " + fmt(p.marginPct) + "%"];
      if (d.alerts.length) d.alerts.forEach(function(a){ lines.push(t("sev_" + a.severity) + " · " + t(alertKey(a.type)) + " · " + a.score + " " + t("score")); });
      else lines.push(t("noAlerts"));
      document.getElementById("result").textContent = lines.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
