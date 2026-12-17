# ARA 1297 · Panel de Pequeñas Tiendas

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1297 Panel de Pequeñas Tiendas](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1297" width="96" align="left">

**Tu escaparate en números — meta del mes, ritmo frente al calendario,
proyección, objetivo diario, ticket y margen, calculados localmente a
partir de los números que ya tienes.**

ARA 1297 visualiza los números y las metas de pequeñas tiendas: dale
tiendas con meta de ingresos del mes, ingresos hasta ahora, días
transcurridos, pedidos, visitantes, costos y el mes pasado, y devuelve
progreso de la meta, ritmo frente al calendario, proyección de fin de
mes en línea recta, cuánto aún necesitas vender por día restante,
conversión, ticket medio, margen, crecimiento frente al mes pasado, una
banda de estado y alertas con severidad. Todo funciona en tu máquina:
sin cuenta, sin telemetría, sin red externa, cero dependencias (solo la
biblioteca estándar de Node 22+).

<br clear="left">

![Página escaparate dorada con el medidor de meta y las tarjetas en el estante](assets/print.png)

## Qué hace

- **Progreso de la meta y ritmo por tienda** — ingresos hasta ahora
  frente a la meta del mes, comparado con lo que el calendario espera
  hasta hoy (día 17 de 31 ⇒ 54,84 %). Ritmo 1,15× significa 15 % por
  delante del plazo.
- **Proyección y objetivo diario** — proyección de fin de mes en línea
  recta y exactamente cuánto aún necesitas vender por día restante.
- **Economía de la tienda** — conversión (pedidos/visitantes), ticket
  medio, margen a partir de los costos hasta ahora y crecimiento
  proyectado frente al mes pasado.
- **Estado y alertas con severidad** — meta alcanzada / por delante /
  en ritmo / por detrás / en riesgo, más alertas de meta en riesgo,
  ritmo por detrás, salto del objetivo diario, margen ajustado,
  conversión baja y meta alcanzada, cada una con puntos de 0–100,
  ordenadas de la más grave.
- **Página escaparate trilingüe** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. El héroe es un medidor
  semicircular dorado de meta bajo un toldo a rayas; haz clic en
  cualquier tarjeta del estante para inspeccionar esa tienda en
  detalle, o analiza tu propia tienda en el formulario.

![Progreso de la meta por tienda, generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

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

Analiza tus propias tiendas desde un archivo JSON (ver
`exemplo/lojas.json`):

```console
$ ./bin/ara1297 analyze exemplo/lojas.json
$ ./bin/ara1297 analyze exemplo/lojas.json --json
```

La entrada es un array de tiendas o `{"shops":[...]}`. Cada tienda
necesita `id`, `name`, `monthlyGoal` (> 0), `revenueSoFar`,
`daysInMonth` (28–31) y `daysElapsed` (0..daysInMonth); `segment`,
`orders`, `visitors`, `costsSoFar` y `previousMonthRevenue` son
opcionales. Los valores son números simples, en la moneda que uses.

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin paso
de instalación, sin dependencias.

```console
./bin/ara1297 demo          # demo sin conexión con tiendas ficticias
./bin/ara1297 serve         # panel en http://127.0.0.1:12970/
./bin/ara1297 grafico       # imprime el gráfico SVG determinístico
./bin/ara1297 --version
make test                   # node --test tests/*.test.ts
make check                  # pruebas + diff del gráfico + demo + ejemplo
```

## API local

El servidor escucha **solo** en `127.0.0.1:12970`.

| Ruta | Descripción |
|---|---|
| `GET /` | Página escaparate trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1297","porta":12970}` |
| `GET /api/demo` | Análisis completo de las 8 tiendas ficticias de la demo |
| `POST /api/analyze` | Cuerpo: `{"shops":[...]}` → tiendas, alertas, resumen |

La entrada inválida devuelve HTTP 400 con un mensaje de `error` claro.

## Pruebas

```console
make test
```

16 pruebas cubren el núcleo de meta/ritmo/proyección, las bandas de
estado, las reglas de alerta, los bordes de inicio y fin de mes, la
validación de entrada, el determinismo de la demo y del gráfico, el
contrato HTTP y la regla trilingüe (diccionarios EN/PT/ES con conjuntos
de claves idénticos, selector + preferencia guardada + inglés por
defecto en el HTML servido y los tres README enlazándose).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
sin CDN, sin telemetría, sin cuenta y sin peticiones externas. Los
números de tu tienda nunca salen de la máquina; la única preferencia
guardada es el idioma de la interfaz en el `localStorage` del navegador.

## Límites honestos

Este panel **no se conecta a nada**: sin punto de venta, sin banco, sin
marketplace — solo razona sobre los números que escribes o pegas, con
reglas simples y transparentes y una proyección en línea recta que
ignora fines de semana, feriados y estacionalidad. **No** reemplaza tu
punto de venta, tu contabilidad ni un asesor financiero profesional.
Las tiendas de la demo son ficticias, con fecha de referencia fija
(2026-12-17).

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
