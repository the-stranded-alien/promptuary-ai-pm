#!/usr/bin/env node
// Draws this course's logo, its icons and the picture for shared links into site/. Needs Chrome.   npm run logo
// The hexagon and the amber shades are those of every Promptuary course. The symbol, a target, is its own.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const SITE = join(import.meta.dirname, '../site'), INK = '#13111F', NAME = 'AI Product Management'
const HEX = [[511.5, 163], [809.5, 338], [809.5, 685.5], [511.5, 861], [215, 685.5], [215, 338]], SHADES = ['#FFC04A', '#F08C00', '#DB7A00', '#F79A00', '#FEAA02', '#FFD27D']
const TARGET = `<g fill="none" stroke="${INK}"><circle cx="512" cy="512" r="158" stroke-width="44"/><circle cx="512" cy="512" r="82" stroke-width="40"/></g><circle cx="512" cy="512" r="30" fill="${INK}"/>`

function mark({ background = '', inset = 0 } = {}) {
  const faces = SHADES.map((c, i) => `<path fill="${c}" d="M511.5 511.5 ${HEX[i].join(' ')} ${HEX[(i + 1) % 6].join(' ')}Z"/>`).join(''), box = 740 + inset * 2, from = 142 - inset
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="${from} ${from} ${box} ${box}" role="img" aria-label="${NAME}">${background && `<path fill="${background}" d="M${from} ${from}h${box}v${box}h-${box}Z"/>`}<path fill="${SHADES[1]}" d="M${HEX.map((p) => p.join(' ')).join('L')}Z"/>${faces}${TARGET}</svg>\n`
}
writeFileSync(join(SITE, 'favicon.svg'), mark())

const browser = await chromium.launch({ channel: 'chrome' }), page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const icon = async (svg, size, file) => {
  const url = await page.evaluate(async ([source, px]) => {
    const image = new Image(); image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`; await image.decode()
    const canvas = Object.assign(document.createElement('canvas'), { width: px, height: px }); canvas.getContext('2d').drawImage(image, 0, 0, px, px)
    return canvas.toDataURL('image/png')
  }, [svg, size])
  writeFileSync(join(SITE, file), Buffer.from(url.split(',')[1], 'base64'))
}
await icon(mark(), 192, 'icon-192.png'); await icon(mark(), 512, 'icon-512.png')
await icon(mark({ background: '#FFFFFF', inset: 150 }), 512, 'icon-512-maskable.png'); await icon(mark({ background: '#FFFFFF', inset: 70 }), 180, 'apple-touch-icon.png') // phones crop these

const inter = readFileSync(join(SITE, 'fonts/inter.woff2')).toString('base64')
await page.setContent(`<!doctype html><style>@font-face{font-family:Inter;src:url(data:font/woff2;base64,${inter}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;padding:72px;background:#FEAA02;color:${INK};font-family:Inter;display:grid;grid-template-columns:1fr 320px;gap:56px;align-items:center}
small{font-size:32px;font-weight:700}h1{font-size:88px;line-height:1;font-weight:850;letter-spacing:-.045em;margin:20px 0 26px}p{font-size:40px;line-height:1.25;font-weight:550;text-wrap:balance}
b{display:inline-block;margin-top:40px;padding:12px 22px;border:4px solid ${INK};border-radius:16px;background:#fff;font-size:28px;font-weight:700}div{width:320px;height:320px;padding:40px;border:5px solid ${INK};border-radius:40px;background:#fff;box-shadow:14px 14px 0 ${INK}}svg{width:100%;height:100%}</style>
<main><small>Promptuary</small><h1>AI Product Management</h1><p>Choose, test, price and launch an AI feature</p><b>ai-pm.promptuary.in</b></main><div>${mark()}</div>`)
await page.evaluate(() => document.fonts.ready); await page.screenshot({ path: join(SITE, 'share.png') })
await browser.close(); console.log('Logo, icons and share picture written to site/')
