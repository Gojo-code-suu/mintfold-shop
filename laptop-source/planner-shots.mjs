// Photographs the real planners (Edition 9 and Mintfold One) for the shop. Run it again whenever the downloads change:
//   node planner-shots.mjs <folder with the 12 planner .html files, any depth> <folder for the pictures> [names…]
// Every picture is the planner itself with its own built-in example. Nothing is drawn on or retouched.
// Editions 4 to 8 need the older version of this script, in commit 9581138.
import {chromium} from 'playwright'
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
// The pages shown under "Look inside", in the order of tabs in products.js.
const pages = {
  Habits: ['today', 'plan', 'habits', 'balloons', 'life', 'themes'], Budget: ['month', 'bills', 'pots', 'cats', 'reports', 'themes'],
  Gym: ['train', 'history', 'lifts', 'routines', 'themes'], Meals: ['week', 'shop', 'recipes', 'pantry', 'themes'],
  Trip: ['trip', 'plan', 'pack', 'costs', 'todo', 'themes'], Home: ['today', 'rooms', 'declutter', 'supplies', 'themes'],
  Study: ['today', 'week', 'subjects', 'cards', 'results', 'themes'], Wedding: ['plan', 'guests', 'money', 'seats', 'theday', 'themes'],
  Orders: ['orders', 'people', 'products', 'earnings', 'themes'], Social: ['plan', 'posts', 'library', 'results', 'themes'],
  'Cafe-Menu': ['menu', 'service', 'design', 'allergens', 'versions', 'themes'],
  'Mintfold-One': ['home', 'calendar', 'habits', 'fitness', 'money', 'meals', 'travel', 'study', 'themes', 'sanctuary']
}
// The planners name four times of day. The shop's pictures use three of them.
const when = {day: 'afternoon', sunset: 'sunset', night: 'night'}
const [src, out, ...only] = process.argv.slice(2)
const files = fs.readdirSync(src, {recursive: true}).filter(f => f.endsWith('.html')).map(f => [path.basename(f, '.html'), path.resolve(src, f)]).filter(([n]) => pages[n] && (!only.length || only.includes(n)))
fs.mkdirSync(out, {recursive: true})
const browser = await chromium.launch({channel: 'chrome', args: ['--no-sandbox']})
async function open(file, options, example = '#example') {
  const context = await browser.newContext({locale: 'en-GB', timezoneId: 'Europe/London', reducedMotion: 'reduce', ...options}), p = await context.newPage()
  // The middle of a month, so the built-in example has a fortnight of entries to show.
  await p.clock.install({time: new Date('2027-01-15T14:00:00Z')})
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
const afterHero = ['> .banner + *', '> .hero + *']
async function one([name, file]) {
  const shot = (p, what, more) => p.screenshot({path: `${out}/${name}-${what}.png`, ...more})
  const p = await open(file, {viewport: {width: 1280, height: 813}, deviceScaleFactor: 2})
  // A little extra page, so the note about the example can scroll out of the picture.
  await p.evaluate(() => { document.querySelector('#main').style.minHeight = '1600px' })
  for (const mode of ['sunset', 'night', 'day']) {
    await p.evaluate(m => document.querySelector(`[data-when=${m}]`).click(), when[mode]); await p.waitForTimeout(1600)
    await top(p, ['> .hero'], 20)
    await shot(p, mode === 'day' ? 'screen' : 'screen-' + mode)
  }
  // Wide enough for the page beside the menu to be 1140 across.
  await p.setViewportSize({width: 1400, height: 900})
  for (const [i, page] of pages[name].entries()) {
    // The Theme Centre opens over the page. Mintfold One has a page for it instead.
    if (page === 'themes' && name !== 'Mintfold-One') {
      await go(p, 'settings'); await p.getByRole('button', {name: 'Open the Theme Centre'}).first().click(); await p.waitForTimeout(1500)
      const box = await p.locator('dialog[open]').boundingBox(), y = Math.max(0, box.y)
      await sharp(await p.screenshot({clip: {x: box.x, y, width: box.width, height: Math.min(box.width * 640 / 1140, 900 - y)}})).resize(2280, 1280).png().toFile(`${out}/${name}-tab${i + 1}.png`)
      continue
    }
    // The scenery is the point of the Sanctuary page, so its picture shows that instead of what's under it.
    const at = page === 'sanctuary' ? [['> .sanct'], 40] : [afterHero, 14]
    await go(p, page); await top(p, ...at)
    await p.evaluate(() => { document.querySelector('#main').style.minHeight = '1600px' }); await top(p, ...at)
    await shot(p, 'tab' + (i + 1), {clip: {x: 246, y: 0, width: 1140, height: 640}})
  }
  await p.context().close()
  const q = await open(file, {viewport: {width: 390, height: 844}, deviceScaleFactor: 3, isMobile: true, hasTouch: true})
  await q.evaluate(() => document.querySelector('[data-when=afternoon]').click()); await q.waitForTimeout(1600)
  await q.evaluate(() => scrollTo({top: 0, behavior: 'instant'})); await q.waitForTimeout(300)
  await shot(q, 'phone-tab')
  await q.context().close()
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
    // The phones beside the laptop in the last scene of the opening. Put them in img/props.
    if (phone && /^(Meals|Trip|Study|Wedding)-/.test(name)) await image.clone().resize({width: 300}).webp({quality: 84}).toFile(`${out}/ui/prop-${name.replace('-phone-tab', '')}.webp`)
    await image.clone().resize({width: phone ? 420 : 640}).avif({quality: 66}).toFile(`${out}/ui/${name}-small.avif`)
  }))
}
const queue = [...files]
await Promise.all([1, 2, 3].map(async () => { while (queue.length) await one(queue.shift()).catch(e => console.log('FAILED', e.message)) }))
await browser.close()
await web()
