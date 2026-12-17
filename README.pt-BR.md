# ARA 1297 · Painel de Pequenas Lojas

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1297 Painel de Pequenas Lojas](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1297" width="96" align="left">

**Sua vitrine em números — meta do mês, ritmo versus o calendário,
projeção, alvo diário, ticket e margem, calculados localmente a partir
dos números que você já tem.**

O ARA 1297 visualiza os números e as metas de pequenas lojas: informe
lojas com meta de faturamento do mês, faturamento até aqui, dias
decorridos, pedidos, visitantes, custos e o mês passado, e ele devolve
progresso da meta, ritmo versus o calendário, projeção de fim de mês em
linha reta, quanto ainda precisa vender por dia restante, conversão,
ticket médio, margem, crescimento versus o mês passado, uma faixa de
situação e alertas com severidade. Tudo roda na sua máquina: sem conta,
sem telemetria, sem rede externa, zero dependências (só a biblioteca
padrão do Node 22+).

<br clear="left">

![Página vitrine dourada com o medidor de meta e os cartões na prateleira](assets/print.png)

## O que ele faz

- **Progresso da meta e ritmo por loja** — faturamento até aqui versus
  a meta do mês, comparado com o que o calendário espera até hoje
  (dia 17 de 31 ⇒ 54,84%). Ritmo 1,15× significa 15% à frente do prazo.
- **Projeção e alvo diário** — projeção de fim de mês em linha reta e
  exatamente quanto ainda precisa vender por dia restante.
- **Economia da loja** — conversão (pedidos/visitantes), ticket médio,
  margem a partir dos custos até aqui e crescimento projetado versus o
  mês passado.
- **Situação e alertas com severidade** — meta batida / à frente / no
  ritmo / atrás / em risco, mais alertas de meta em risco, ritmo
  atrás, salto do alvo diário, margem apertada, conversão baixa e meta
  batida, cada um com pontos de 0–100, ordenados do mais grave.
- **Página vitrine trilíngue** — interface completa em inglês (padrão),
  português e espanhol, com seletor EN/PT/ES visível e preferência
  salva em `localStorage`. O herói é um medidor semicircular dourado de
  meta sob um toldo listrado; clique em qualquer cartão da prateleira
  para inspecionar aquela loja em detalhe, ou analise sua própria loja
  no formulário.

![Progresso da meta por loja, gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1297 demo
ARA 1297 Small Shop Dashboard — demo (fictional shops) (2026-12-17)
Shops: 8 · Revenue so far: 127000 of 208000 goal (61.06%) · Projected: 231588.25
Orders: 8045 · Visitors: 71730 · Conversion: 11.22% · Average ticket: 15.79
Statuses: reached 1 · ahead 3 · on-track 1 · behind 2 · at-risk 1

Shops (goal % / pace / projected goal % / daily needed):
  L1  Golden Crumb Bakery        goal     63%  pace  1.15  proj 114.88%  need/day   792.86  ahead
  L4  Bloom & Stem Florist       goal    106%  pace  1.93  proj 193.29%  need/day        0  reached
  L5  Pedal Works Bike Repair    goal  33.64%  pace  0.61  proj  61.34%  need/day 1042.86  at-risk
  ...

Alerts: 11 (critical 0, high 2, medium 1, low 8)
  [high] L5 goal-at-risk score=63.05 projectedGoalPct=61.34 projectedRevenue=13494.12 monthlyGoal=22000
  [high] L5 daily-needed-spike score=62.7 dailyNeeded=1042.86 dailyAverage=435.29 remainingDays=14
  ...
Best pace: L4 · Most at risk: L5
```

Analise suas próprias lojas a partir de um arquivo JSON (veja
`exemplo/lojas.json`):

```console
$ ./bin/ara1297 analyze exemplo/lojas.json
$ ./bin/ara1297 analyze exemplo/lojas.json --json
```

A entrada é um array de lojas ou `{"shops":[...]}`. Cada loja precisa
de `id`, `name`, `monthlyGoal` (> 0), `revenueSoFar`, `daysInMonth`
(28–31) e `daysElapsed` (0..daysInMonth); `segment`, `orders`,
`visitors`, `costsSoFar` e `previousMonthRevenue` são opcionais. Os
valores são números simples, na moeda que você usar.

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem etapa
de instalação, sem dependências.

```console
./bin/ara1297 demo          # demo offline com lojas fictícias
./bin/ara1297 serve         # painel em http://127.0.0.1:12970/
./bin/ara1297 grafico       # imprime o gráfico SVG determinístico
./bin/ara1297 --version
make test                   # node --test tests/*.test.ts
make check                  # testes + diff do gráfico + demo + exemplo
```

## API local

O servidor escuta **só** em `127.0.0.1:12970`.

| Rota | Descrição |
|---|---|
| `GET /` | Página vitrine trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1297","porta":12970}` |
| `GET /api/demo` | Análise completa das 8 lojas fictícias da demo |
| `POST /api/analyze` | Corpo: `{"shops":[...]}` → lojas, alertas, resumo |

Entrada inválida retorna HTTP 400 com uma mensagem de `error` clara.

## Testes

```console
make test
```

16 testes cobrem o núcleo de meta/ritmo/projeção, as faixas de
situação, as regras de alerta, as bordas de início e fim de mês, a
validação de entrada, o determinismo da demo e do gráfico, o contrato
HTTP e a regra trilíngue (dicionários EN/PT/ES com conjuntos de chaves
idênticos, seletor + preferência salva + inglês padrão no HTML servido
e os três READMEs se linkando).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem
CDN, sem telemetria, sem conta e sem requisição externa. Os números da
sua loja nunca saem da máquina; a única preferência guardada é o idioma
da interface no `localStorage` do navegador.

## Limites honestos

Este painel **não se conecta a nada**: sem ponto de venda, sem banco,
sem marketplace — ele só raciocina sobre os números que você digita ou
cola, com regras simples e transparentes e uma projeção em linha reta
que ignora fins de semana, feriados e sazonalidade. Ele **não**
substitui seu ponto de venda, sua contabilidade nem um consultor
financeiro profissional. As lojas da demo são fictícias, com data de
referência fixa (2026-12-17).

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
