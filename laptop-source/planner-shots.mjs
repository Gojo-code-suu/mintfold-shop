// Photographs the real planners (Edition 4 and later) for the shop. Run it again whenever the downloads change:
//   node planner-shots.mjs <folder with the 11 planner .html files, any depth> <folder for the pictures> [names…]
// Every picture is the planner itself with its own built-in example. Nothing is drawn on or retouched.
// The planners sold before Edition 4 need the older version of this script, in commit 12459c3.
import {chromium} from 'playwright'
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
// The pages shown under "Look inside", in the order of tabs in products.js.
const pages = {
  Habits: ['today', 'week', 'habits'], Budget: ['month', 'money', 'bills', 'pots', 'cats'], Gym: ['train', 'history', 'lifts', 'routines'],
  Meals: ['week', 'shop', 'recipes', 'pantry'], Trip: ['trip', 'plan', 'pack', 'costs', 'todo'], Home: ['today', 'rooms', 'declutter', 'supplies'],
  Study: ['today', 'week', 'subjects', 'results', 'tasks'], Wedding: ['plan', 'guests', 'money', 'seats', 'tasks', 'theday'],
  Orders: ['orders', 'products', 'expenses', 'earnings'], Social: ['plan', 'posts', 'results'], 'Cafe-Menu': ['menu', 'design', 'allergens', 'versions']
}
const [src, out, ...only] = process.argv.slice(2)
const files = fs.readdirSync(src, {recursive: true}).filter(f => f.endsWith('.html')).map(f => [path.basename(f, '.html'), path.resolve(src, f)]).filter(([n]) => pages[n] && (!only.length || only.includes(n)))
fs.mkdirSync(out, {recursive: true})
const browser = await chromium.launch({channel: 'chrome', args: ['--no-sandbox']})
async function open(file, options, example = '#example') {
  const context = await browser.newContext({locale: 'en-GB', timezoneId: 'Europe/London', reducedMotion: 'reduce', ...options}), p = await context.newPage()
  p.on('pageerror', e => console.log(path.basename(file), 'ERROR', e.message))
  await p.goto('file://' + file + example); await p.waitForSelector('.ready'); await p.waitForTimeout(700)
  return p
}
const go = async (p, page) => { await p.evaluate(x => { location.hash = x }, page); await p.waitForTimeout(700) }
// Puts an element near the top of the window: the first match that's on the page.
const top = (p, choices, gap) => p.evaluate(([choices, gap]) => {
  const el = choices.map(c => document.querySelector('#main .page ' + c)).find(e => e?.offsetParent)
  scrollTo({top: el.getBoundingClientRect().top + scrollY - gap, behavior: 'instant'})
}, [choices, gap]).then(() => p.waitForTimeout(250))
const afterHero = ['> .hero + *', '> .banner + *']
async function one([name, file]) {
  const shot = (p, what, more) => p.screenshot({path: `${out}/${name}-${what}.png`, ...more})
  const p = await open(file, {viewport: {width: 1280, height: 813}, deviceScaleFactor: 2})
  // A little extra page, so the note about the example can scroll out of the picture.
  await p.evaluate(() => { document.querySelector('#main').style.minHeight = '1600px' })
  for (const mode of ['sunset', 'night', 'day']) {
    await p.evaluate(m => document.querySelector(`[data-mode=${m}]`).click(), mode); await p.waitForTimeout(900)
    await top(p, ['> .hero'], 20)
    await shot(p, mode === 'day' ? 'screen' : 'screen-' + mode)
  }
  if (name === 'Habits') { await go(p, 'progress'); await top(p, ['> .banner + *'], 20); await shot(p, 'charts') }
  // Wide enough for the page beside the menu to be 1140 across.
  await p.setViewportSize({width: 1400, height: 900})
  for (const [i, page] of pages[name].entries()) {
    await go(p, page); await top(p, afterHero, 14)
    await p.evaluate(() => { document.querySelector('#main').style.minHeight = '1600px' }); await top(p, afterHero, 14)
    await shot(p, 'tab' + (i + 1), {clip: {x: 246, y: 0, width: 1140, height: 640}})
  }
  await p.context().close()
  const q = await open(file, {viewport: {width: 390, height: 844}, deviceScaleFactor: 3, isMobile: true, hasTouch: true})
  await top(q, afterHero, 74)
  await shot(q, 'phone-tab')
  await q.context().close()
  // One planner in real use, to show the words "Saved" and the time.
  if (name === 'Habits') {
    const r = await open(file, {viewport: {width: 1280, height: 813}, deviceScaleFactor: 2}, '')
    await r.getByPlaceholder('Your first name').fill('Sam'); await r.getByRole('button', {name: 'Start', exact: true}).click(); await r.waitForTimeout(500)
    for (const habit of ['Read 10 minutes', 'Drink water', 'Walk outside', 'Stretch']) {
      // The first comes from the page's own suggestions. The rest are typed in.
      if (habit === 'Read 10 minutes') await r.getByRole('button', {name: habit}).first().click()
      else { await r.locator('#main').getByRole('button', {name: 'Add habit'}).first().click(); await r.locator('dialog[open] input').first().fill(habit) }
      await r.waitForTimeout(400); await r.evaluate(() => document.querySelector('dialog[open] form').requestSubmit()); await r.waitForTimeout(600)
    }
    await r.waitForTimeout(900); await r.evaluate(() => scrollTo(0, 0)); await shot(r, 'saved'); await r.context().close()
  }
}
// The web versions: AVIF for nearly every browser and WebP for the rest. Every photograph is taken at twice the size or more,
// so -large is sharp on a high-resolution screen and the smaller sizes are shrunk from it, never stretched. Pages and phones go in ui/, and screens/ holds
// what the 3D laptop shows, one for each time of day.
async function web() {
  for (const dir of ['ui', 'screens']) fs.mkdirSync(`${out}/${dir}`, {recursive: true})
  const pictures = fs.readdirSync(out).filter(f => f.endsWith('.png') && files.some(([n]) => f.startsWith(n + '-')))
  await Promise.all(pictures.map(async f => {
    const name = f.slice(0, -4), image = sharp(`${out}/${f}`)
    if (name.includes('-screen')) return image.resize({width: 1920}).webp({quality: 88, smartSubsample: true}).toFile(`${out}/screens/${name.replace('-screen', '')}.webp`)
    const phone = name.endsWith('-phone-tab'), {width} = await image.metadata(), normal = phone ? 780 : width / 2
    if (!phone) await image.clone().avif({quality: 60}).toFile(`${out}/ui/${name}-large.avif`)
    await image.clone().resize({width: normal}).avif({quality: 66}).toFile(`${out}/ui/${name}.avif`)
    await image.clone().resize({width: normal}).webp({quality: 84}).toFile(`${out}/ui/${name}.webp`)
    await image.clone().resize({width: phone ? 420 : 640}).avif({quality: 66}).toFile(`${out}/ui/${name}-small.avif`)
  }))
}
const queue = [...files]
await Promise.all([1, 2, 3].map(async () => { while (queue.length) await one(queue.shift()).catch(e => console.log('FAILED', e.message)) }))
await browser.close()
await web()
