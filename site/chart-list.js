// Every chart of the course. draw() gets the slider values and returns the picture and one sentence that says what it shows.
// All numbers are worked out here, from the rule the lesson explains. Invented data says so in its sentence.
const css = (name) => (typeof document === "undefined" ? "#000" : getComputedStyle(document.documentElement).getPropertyValue(name).trim());
const V = () => css("--pr-violet"), A = () => css("--pr-amber");
const pc = (v) => `${Math.round(v * 100)}%`;
const range = (from, to, count) => Array.from({ length: count }, (_, i) => from + ((to - from) * i) / (count - 1));
const ln = (name, data, color, more = {}) => ({ name, type: "line", data, showSymbol: false, itemStyle: { color }, ...more, lineStyle: { width: 3, color, ...more.lineStyle } });
const dot = (name, data, color) => ({ name, type: "scatter", data, symbolSize: 16, z: 5, itemStyle: { color, borderColor: css("--ink-line"), borderWidth: 1.5 } });

/** The 95% Wilson interval for `passed` out of `cases`. The practice sheet uses the same formula. */
export function wilson(passed, cases, z = 1.96) {
  const middle = passed + z ** 2 / 2, side = z * Math.sqrt((passed * (cases - passed)) / cases + z ** 2 / 4), all = cases + z ** 2;
  return [Math.max(0, (middle - side) / all), Math.min(1, (middle + side) / all)];
}

/** Dollars for one ticket with 6,000 tokens in and 500 out. Prices for a million tokens, read on 29 December 2026. */
export const PRICES = { medium: [2, 10], small: [0.1, 0.5], large: [4, 20] };
export const modelCost = ([read, written]) => (6000 * read + 500 * written) / 1e6;
/** What a finished ticket costs: the model, and the repair of the share that fails. */
export const taskCost = (price, pass, fix) => modelCost(price) + (1 - pass) * fix;

/** Invented: the share of the weekly sample that passes, in %, in four weeks of the rollout. */
export const WEEKS = [94, 92, 86, 93];

export const CHARTS = {
  "pass-rate-interval": {
    height: 320, sliders: [["cases", "Number of cases", 10, 300, 30, 5], ["rate", "Share that pass, in %", 0, 100, 73]],
    draw({ cases, rate }) {
      const passed = Math.round((cases * rate) / 100), [low, high] = wilson(passed, cases), edge = (side) => range(10, 300, 117).map((x) => [x, wilson((x * rate) / 100, x)[side] * 100]);
      return {
        option: {
          legend: { top: 0, data: ["Edges of the likely range", "Your range", "Your score"] },
          tooltip: { trigger: "item", formatter: (p) => `${p.seriesName}<br>${Math.round(p.value[0])} cases · ${Math.round(p.value[1])}%` },
          grid: { left: 12, right: 24, top: 60, bottom: 32, containLabel: true },
          xAxis: { type: "value", name: "Number of cases", nameLocation: "middle", nameGap: 28, min: 0, max: 300, splitLine: { show: false } },
          yAxis: { type: "value", name: "Pass rate", nameLocation: "end", nameTextStyle: { align: "left" }, min: 0, max: 100, axisLabel: { formatter: "{value}%" } },
          series: [ln("Edges of the likely range", edge(1), V()), ln("Edges of the likely range", edge(0), V()), ln("Your range", [[cases, low * 100], [cases, high * 100]], A(), { lineStyle: { width: 8, cap: "round" } }), dot("Your score", [[cases, (passed / cases) * 100]], A())],
        },
        says: `${passed} of ${cases} pass, which is ${pc(passed / cases)}. The true pass rate is likely to be between ${pc(low)} and ${pc(high)}.`,
      };
    },
  },
  "cost-per-task": {
    height: 320, sliders: [["medium", "Pass rate of the medium model, in %", 70, 100, 92], ["small", "Pass rate of the small model, in %", 70, 100, 80], ["fix", "Cost of fixing one failure, in dollars", 0.05, 3, 1, 0.05]],
    draw({ medium, small, fix }) {
      const names = ["Medium model", "Small model"], rates = [medium / 100, small / 100], price = [PRICES.medium, PRICES.small], all = price.map((p, i) => taskCost(p, rates[i], fix));
      const bar = (name, data, color) => ({ name, type: "bar", stack: "cost", barWidth: "48%", data, itemStyle: { color, borderColor: css("--ink-line"), borderWidth: 1 } });
      const gap = ((modelCost(price[0]) - modelCost(price[1])) / fix) * 100, [m, k] = all.map((x) => x.toFixed(3)), who = m === k ? "Both cost the same" : `The ${all[0] < all[1] ? "medium" : "small"} model is cheaper`;
      return {
        option: {
          legend: { top: 0, data: ["Model cost", "Cost of failures"] },
          tooltip: { trigger: "item", formatter: (p) => `${p.name}<br>${p.seriesName}: ${p.value.toFixed(4)} dollars` },
          grid: { left: 12, right: 24, top: 60, bottom: 12, containLabel: true },
          xAxis: { type: "category", data: names, axisTick: { show: false } },
          yAxis: { type: "value", name: "Dollars for a completed task", nameLocation: "end", nameTextStyle: { align: "left" }, min: 0 },
          series: [bar("Model cost", price.map(modelCost), V()), bar("Cost of failures", rates.map((r) => (1 - r) * fix), A())],
        },
        says: `Medium at ${medium}%: ${m} dollars. Small at ${small}%: ${k} dollars. ${who}. With ${fix.toFixed(2)} dollars for a failure, the small one wins only if it is less than ${gap.toFixed(1)} points behind.`,
      };
    },
  },
  "four-weeks": {
    height: 320, sliders: [["line", "Threshold for the weekly sample, in %", 80, 98, 90]],
    draw({ line }) {
      const below = WEEKS.flatMap((v, i) => (v < line ? [i + 1] : [])), first = below[0], names = WEEKS.map((_, i) => `Week ${i + 1}`);
      return {
        option: {
          legend: { top: 0, data: ["Sample that passes", "Below the threshold", "Threshold"] },
          tooltip: { trigger: "item", formatter: (p) => `${p.name}<br>${p.seriesName}: ${p.value}%` },
          grid: { left: 12, right: 24, top: 60, bottom: 12, containLabel: true },
          xAxis: { type: "category", data: names, axisTick: { show: false } },
          yAxis: { type: "value", name: "Share that passes", nameLocation: "end", nameTextStyle: { align: "left" }, min: 75, max: 100, axisLabel: { formatter: "{value}%" } },
          series: [ln("Sample that passes", WEEKS, V(), { showSymbol: true, symbolSize: 10, label: { show: true, position: "top", formatter: "{c}%", color: css("--text") } }), { ...dot("Below the threshold", WEEKS.map((v) => (v < line ? v : null)), css("--pr-coral")), symbol: "diamond", symbolSize: 20 }, ln("Threshold", WEEKS.map(() => line), A(), { lineStyle: { type: "dashed" } })],
        },
        says: `Invented data. With a threshold of ${line}%, ${first ? `week ${first} (${WEEKS[first - 1]}%) sets off a rollback` : "no week sets off a rollback, not even week 3 with 86%"}.${below.length > 1 ? ` ${below.length} of 4 weeks are below it.` : ""}`,
      };
    },
  },
};
