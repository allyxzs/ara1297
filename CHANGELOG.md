# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1297 Small Shop Dashboard (Painel de Pequenas
  Lojas), family 12xx Trabalho, Negócios & Produção.
- Goal progress per shop, pace versus the calendar, straight-line
  month-end projection, daily sales still needed, conversion, average
  ticket, margin, growth versus the previous month, status bands
  (reached / ahead / on-track / behind / at-risk) and alerts
  (goal-at-risk, pace-behind, daily-needed-spike, thin-margin,
  low-conversion, goal-reached) with severity and recommendations.
- CLI: `demo`, `analyze <shops.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:12970 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual golden shop-window page (EN
  default, PT, ES) with a saved language preference, a semicircular
  goal gauge and clickable shop cards.
- Deterministic demo (8 fictional shops, 2026-12-17) and chart.
