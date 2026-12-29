// The numbers the lessons, the slides and the practice files must agree on.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { CHARTS, PRICES, taskCost, WEEKS, wilson } from '../site/chart-list.js'

const lesson = readFileSync(join(import.meta.dirname, '../content/04-module-3.md'), 'utf8'), pc = (v) => `${Math.round(v * 100)}%`
const RANGES = [[22, 30, '56%', '86%'], [27, 30, '74%', '97%'], [30, 30, '89%', '100%'], [90, 100, '83%', '94%']]
test('the ranges in the text, the chart and the sheet formula are the same', () => {
  for (const [k, n, low, high] of RANGES) {
    assert.deepEqual(wilson(k, n).map(pc), [low, high])
    const side = 1.96 * Math.sqrt((k * (n - k)) / n + 0.96); assert.deepEqual([(k + 1.92 - side) / (n + 3.84), (k + 1.92 + side) / (n + 3.84)].map(pc), [low, high])
    assert.match(lesson, new RegExp(`${k} of ${n}.*${low} to ${high}`))
    assert.ok(CHARTS['pass-rate-interval'].draw({ cases: n, rate: Math.round((k / n) * 100) }).says.startsWith(`${k} of ${n} pass`))
  }
})
test('the three scores in the drawing come from a simulation of an assistant that is right 75% of the time', () => {
  let a = 1
  const dice = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  assert.deepEqual([1, 2, 3].map(() => Array.from({ length: 30 }, dice).filter((x) => x < 0.75).length), [25, 21, 20])
})

const read = (f) => readFileSync(join(import.meta.dirname, '..', f), 'utf8'), sheets = JSON.parse(read('tools/practice/values.json')), { cases } = JSON.parse(read('tools/practice/cases.json'))
const module = (n) => read(`content/0${n + 1}-module-${n}.md`), cell = (sheet, name, column = 1) => sheets[sheet].find((r) => r[0]?.startsWith(name))[column]
const says = (text, ...parts) => { for (const p of parts) assert.ok(text.includes(p), `“${p}” is not in the lesson`) }
test('the cases: 30 in four groups, 8 failures in five groups, and the judge', () => {
  const count = (list, key) => list.reduce((o, c) => ({ ...o, [c[key]]: (o[c[key]] ?? 0) + 1 }), {}), fails = cases.filter((c) => c.agreed === 'fail')
  assert.deepEqual(Object.values(count(cases, 'kind')), [12, 8, 5, 5]); assert.deepEqual(Object.values(count(fails, 'category')).sort(), [1, 1, 2, 2, 2])
  assert.deepEqual([fails.filter((c) => c.judge === 'fail').length, cases.filter((c) => c.agreed === 'pass' && c.judge === 'pass').length, cases.filter((c) => c.a === c.b).length], [6, 20, 27])
  assert.deepEqual(['mid', 'small', 'large'].map((m) => cases.filter((c) => c[m].verdict === 'pass').length), [27, 24, 28]); assert.equal(cases.find((c) => c.id === 'H28').small.verdict, 'fail')
  for (const c of fails) says(module(3), `| ${c.id} |`)
  const [low, high] = wilson(6, 8).map(pc); assert.deepEqual([low, high], [pc(cell('eval-set/Judge', 'Failures caught: lower')), pc(cell('eval-set/Judge', 'Failures caught: upper'))]); says(module(3), `${low} to ${high}`)
})
test('the baseline in module 1 comes from the ticket log', () => {
  assert.deepEqual(['Median', 'Average minutes', 'Share of wrong', 'Average cost'].map((n) => cell('ticket-log/Baseline', n)), [6, 8.5, 0.12, 34]); assert.equal(pc(cell('ticket-log/Baseline', 'Longest 20')), '35%')
  for (const row of sheets['backlog/Backlog'].slice(1, 7)) assert.equal(row[7], row.slice(3, 7).reduce((a, b) => a + b))
})
test('the cost of a completed task is the same in the text, the chart and both sheets', () => {
  const round = (x) => x.toFixed(3), chart = CHARTS['cost-per-task'].draw({ medium: 92, small: 80, fix: 1 }).says, cost = (n) => sheets['cost-per-task/Cost sheet'].find((r) => r[0] === 'Cost of a completed task')[n]
  assert.deepEqual([taskCost(PRICES.medium, 0.92, 1), taskCost(PRICES.small, 0.8, 1), cost(1), cost(2)].map(round), ['0.097', '0.201', '0.097', '0.201']); says(chart, '0.097', '0.201', '1.6 points'); says(module(4), '**0.097 dollars**', '**0.201 dollars**', '**1.6 points**')
  assert.deepEqual([[PRICES.medium, 27], [PRICES.small, 24], [PRICES.large, 28]].map(([p, k], i) => { const x = round(taskCost(p, k / 30, 1)); assert.equal(round(cell('three-models/Compare', 'Cost of a completed', i + 1)), x); return x }), ['0.117', '0.201', '0.101'])
  assert.equal(round(taskCost(PRICES.large, 27 / 30, 1)), '0.134'); assert.deepEqual([wilson(24, 30), wilson(28, 30)].map((r) => r.map(pc)), [['63%', '90%'], ['79%', '98%']])
  assert.deepEqual(['Typical', 'Slow'].map((n) => [1, 2, 3].map((i) => cell('three-models/Compare', n, i))), [[3.2, 1.4, 5.8], [6.5, 3, 12]])
})
test('the four weeks are the same in the text, the chart and the sheet, and the points of the two packs add up', () => {
  assert.deepEqual(sheets['launch-dashboard/Weeks'].slice(1, 5).map((r) => Math.round(r[1] * 100)), WEEKS); WEEKS.forEach((v, i) => assert.match(module(5), new RegExp(`\\| \\*{0,2}${i + 1}\\*{0,2} \\| \\*{0,2}${v}%`))); assert.equal(sheets['launch-dashboard/Weeks'][3][7], 'ROLL BACK')
  says(CHARTS['four-weeks'].draw({ line: 90 }).says, 'week 3 (86%) sets off a rollback'); assert.deepEqual(wilson(86, 100).map(pc), ['78%', '91%']); says(module(5), '78% to 91%')
  const rows = [...read('content/07-capstone.md').matchAll(/^\| [^|]+ \| (\d+) \| (\d+) \| (\d+) \|$/gm)].slice(0, 7).map((r) => r.slice(1).map(Number)); assert.deepEqual([0, 1, 2].map((i) => rows.reduce((n, r) => n + r[i], 0)), [100, 23, 86])
})
