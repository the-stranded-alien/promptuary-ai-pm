// The numbers the lessons, the slides and the practice files must agree on.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { CHARTS, wilson } from '../site/chart-list.js'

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
