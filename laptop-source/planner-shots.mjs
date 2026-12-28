// Photographs the real planners for the shop. Run it again whenever the downloads change:
//   node planner-shots.mjs <folder with the 11 planner .html files, any depth> <folder for the pictures>
// Every picture is the planner itself with its own example loaded. Nothing is drawn on or retouched.
import {chromium} from 'playwright'
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
const [src, out, ...only] = process.argv.slice(2)
const files = fs.readdirSync(src, {recursive: true}).filter(f => f.endsWith('.html')).map(f => [path.basename(f, '.html'), path.resolve(src, f)]).filter(([n]) => !only.length || only.includes(n))
fs.mkdirSync(out, {recursive: true})
const browser = await chromium.launch({channel: 'chrome', args: ['--no-sandbox', '--lang=en-GB'], env: {...process.env, LANG: 'en_GB.UTF-8', LANGUAGE: 'en_GB'}})
// Playwright looks inside the planner's own components, so a button is found wherever it sits.
const press = async (p, name) => { const b = p.getByRole('button', {name, exact: true}).locator('visible=true').first(); if (await b.count()) await b.click({timeout: 3000}).catch(() => {}) }
async function ready(file, options) {
  const context = await browser.newContext({locale: 'en-GB', reducedMotion: 'reduce', ...options}), p = await context.newPage()
  p.on('dialog', d => d.accept())
  p.on('pageerror', e => console.log(path.basename(file), 'ERROR', e.message))
  await p.goto('file://' + file); await p.waitForTimeout(500)
  // On a phone this button is inside the options menu, so it is pressed directly.
  await p.evaluate(() => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Load example')?.click()); await p.waitForTimeout(300); await press(p, 'Skip introduction'); await p.waitForTimeout(900)
  return p
}
const tabs = p => p.$$eval('nav button', x => x.filter(b => !b.closest('[class*=dock],[class*=rail]') && !b.dataset.act).map(b => b.textContent.trim()))
async function one([name, file]) {
  const shot = (p, what, more) => p.screenshot({path: `${out}/${name}-${what}.png`, ...more})
  const p = await ready(file, {viewport: {width: 1280, height: 813}})
  await shot(p, 'screen')
  const list = await tabs(p)
  console.log(name, JSON.stringify(list))
  if (name === 'Cafe-Menu') list.length = 0
  await p.setViewportSize({width: 1280, height: 712})
  const content = {clip: {x: 112, y: 0, width: 1140, height: 640}}
  // The café menu has no tabs. It has two styles instead.
  for (const [i, tab] of (list.length ? list : ['', '']).entries()) {
    if (tab) await press(p, tab); else if (i) await press(p, 'Switch style')
    // Bring the tab's own content to the top of the window.
    await p.evaluate(tab => { const b = tab && [...document.querySelectorAll('nav button')].find(b => b.textContent.trim() === tab), photo = [...document.images].find(x => x.width > 200); const y = (b ? b.closest('nav') : photo).getBoundingClientRect().top + scrollY - (b ? 14 : 60); scrollTo({top: y, behavior: 'instant'}) }, tab)
    await p.waitForTimeout(250)
    await shot(p, 'tab' + (i + 1), content)
  }
  // The habit tracker also shows the dashboard. It ignores the example until something is ticked, so tick some days.
  if (name === 'Habits') {
    await press(p, 'Weekly habits')
    const days = p.locator('td input[type=checkbox]')
    for (let i = 0; i < await days.count(); i++) if (i % 5 !== 3) await days.nth(i).click()
    await p.setViewportSize({width: 1280, height: 813}); await p.waitForTimeout(900)
    for (const view of ['Progress', 'Charts']) { await press(p, view); await p.waitForTimeout(900); await shot(p, view.toLowerCase()) }
  }
  await p.context().close()
  const q = await ready(file, {viewport: {width: 390, height: 844}, deviceScaleFactor: 2, isMobile: true, hasTouch: true})
  await shot(q, 'phone')
  await q.evaluate(() => { const n = [...document.querySelectorAll('nav')].find(n => !n.querySelector('[data-act]') && n.querySelector('button')); if (n) scrollTo({top: n.getBoundingClientRect().top + scrollY - 138, behavior: 'instant'}) })
  await q.waitForTimeout(250)
  await shot(q, 'phone-tab')
  await q.context().close()
}
// The web versions: AVIF for nearly every browser and WebP for the rest. The tabs and phone pictures go in ui/,
// and screens/ holds what the 3D laptop shows.
async function web() {
  for (const dir of ['ui', 'screens']) fs.mkdirSync(`${out}/${dir}`, {recursive: true})
  const pictures = fs.readdirSync(out).filter(f => f.endsWith('.png') && (!only.length || only.some(n => f.startsWith(n + '-'))))
  await Promise.all(pictures.map(async f => {
    const name = f.slice(0, -4), image = sharp(`${out}/${f}`)
    if (name.endsWith('-screen')) return image.webp({quality: 84}).toFile(`${out}/screens/${name.slice(0, -7)}.webp`)
    if (name.endsWith('-phone')) return
    await image.clone().avif({quality: 56}).toFile(`${out}/ui/${name}.avif`)
    await image.clone().webp({quality: 78}).toFile(`${out}/ui/${name}.webp`)
    await image.clone().resize({width: name.endsWith('-phone-tab') ? 420 : 640}).avif({quality: 56}).toFile(`${out}/ui/${name}-small.avif`)
  }))
}
const queue = [...files]
await Promise.all([1, 2, 3, 4].map(async () => { while (queue.length) await one(queue.shift()) }))
await browser.close()
await web()
