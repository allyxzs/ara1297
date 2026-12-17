// main.ts — CLI of ARA 1297 Small Shop Dashboard (Painel de Pequenas Lojas).
//
//   bin/ara1297 demo [--json]
//   bin/ara1297 analyze exemplo/lojas.json [--json]
//   bin/ara1297 grafico [file.svg]
//   bin/ara1297 serve [--porta 12970]
//   bin/ara1297 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroLoja } from "./lojas.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1297 · Small Shop Dashboard ${VERSAO}
A shop window in numbers — local and private.

Visualizes the numbers and goals of small shops you describe: monthly
revenue goal, revenue so far, days elapsed, orders, visitors, costs and
previous month become goal progress, pace versus the calendar, a
straight-line month-end projection, the daily sales still needed,
conversion, average ticket, margin, status and alerts. It connects to
nothing: no point-of-sale, no bank, no marketplace — it reasons over
the numbers you give it.

Usage:
  ./bin/ara1297 demo                          offline demo (fictional shops)
  ./bin/ara1297 demo --json                   the same demo as JSON
  ./bin/ara1297 analyze exemplo/lojas.json    analyze shops from a JSON file
  ./bin/ara1297 analyze file.json --json      full analysis as JSON
  ./bin/ara1297 grafico                       print assets/grafico.svg
  ./bin/ara1297 grafico out.svg               write the chart to out.svg
  ./bin/ara1297 serve                         dashboard at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1297 --version                     version
  ./bin/ara1297 help                          this help

Input JSON: an array of shops, or {"shops":[...]}. Each shop:
  id, name, monthlyGoal (> 0), revenueSoFar, daysInMonth (28-31),
  daysElapsed (0..daysInMonth), and optionally segment, orders,
  visitors, costsSoFar, previousMonthRevenue.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1297 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroLoja("usage: ara1297 analyze <shops.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroLoja(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorioDemo(analise, `analysis of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroLoja("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
