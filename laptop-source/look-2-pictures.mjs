// Makes the planner pictures for look-2 from the planners on sale.
//   node look-2-pictures.mjs screens <folder with the 11 planner .html files> <page folder>    photographs the planners
//   node look-2-pictures.mjs laptops <address of a page with only laptop.js> <page folder>      puts each one on the 3D laptop
//   node look-2-pictures.mjs share <page folder> <page folder>                                  makes the pictures shown when a page is shared
//   node look-2-pictures.mjs props <address of a page with only look-2-props.src.js, bundled> <page folder>
// The page folder gets img/. Nothing on the planners' screens is drawn on or retouched.
import {chromium} from 'playwright'
import fs from 'fs'
import sharp from 'sharp'
// The page shown large under "What's inside" on each planner's own page.
const second = {Habits: 'habits', Budget: 'bills', Gym: 'history', Meals: 'shop', Trip: 'costs', Home: 'rooms', Study: 'subjects', Wedding: 'guests', Orders: 'products', Social: 'results', 'Cafe-Menu': 'design'}
const front = ['Habits', 'Budget', 'Gym'], [what, from, out] = process.argv.slice(2)
const flags = ['laptops', 'props'].includes(what) ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : []
const browser = await chromium.launch({channel: 'chrome', args: ['--no-sandbox', ...flags]})
if (what === 'screens') {
  fs.mkdirSync(`${out}/img/screens`, {recursive: true})
  const queue = Object.entries(second)
  await Promise.all([1, 2, 3].map(async () => { while (queue.length) {
    const [name, page] = queue.shift()
    const p = await browser.newPage({viewport: {width: 1280, height: 813}, deviceScaleFactor: 1.5, reducedMotion: 'reduce', locale: 'en-GB', timezoneId: 'Europe/London'})
    await p.goto(`file://${from}/${name}.html#example`); await p.waitForSelector('.ready'); await p.waitForTimeout(700)
    const top = (choices, gap) => p.evaluate(([choices, gap]) => {
      document.querySelector('#main').style.minHeight = '1900px'
      const el = choices.map(c => document.querySelector('#main .page ' + c)).find(e => e?.offsetParent)
      scrollTo({top: el.getBoundingClientRect().top + scrollY - gap, behavior: 'instant'})
    }, [choices, gap]).then(() => p.waitForTimeout(300))
    for (const mode of front.includes(name) ? ['sunset', 'night', 'day'] : ['day']) {
      await p.evaluate(m => document.querySelector(`[data-mode=${m}]`).click(), mode); await p.waitForTimeout(900)
      await top(['> .hero'], 20)
      await sharp(await p.screenshot()).webp({quality: 84}).toFile(`${out}/img/screens/${name}${mode === 'day' ? '' : '-' + mode}.webp`)
    }
    // A square, close enough to read.
    await p.setViewportSize({width: 1000, height: 1000}); await p.evaluate(x => { location.hash = x }, page); await p.waitForTimeout(700)
    await top(['> .hero + *', '> .banner + *'], 24)
    const shot = sharp(await p.screenshot()).resize(1100, 1100)
    await shot.clone().avif({quality: 56}).toFile(`${out}/img/${name}-detail.avif`); await shot.clone().jpeg({quality: 82}).toFile(`${out}/img/${name}-detail.jpg`)
    await shot.clone().resize(640).avif({quality: 56}).toFile(`${out}/img/${name}-detail-small.avif`)
    await p.close()
  } }))
} else if (what === 'laptops') {
  const [w, h] = [1600, 1280], p = await browser.newPage({viewport: {width: w, height: h}})
  await p.goto(from); await p.waitForFunction(() => window.laptop, null, {timeout: 60000})
  for (const name of Object.keys(second)) {
    const data = await p.evaluate(async ([name, w, h]) => {
      const l = window.laptop, r = Math.PI / 180
      await l.dress([name], 'day'); l.relight('day')
      l.renderer.setPixelRatio(1); l.renderer.setSize(w, h); l.camera.aspect = w / h; l.camera.fov = 26.5
      l.camera.position.set(0, 0, 3); l.camera.updateProjectionMatrix()
      l.lap.rotation.set(17 * r, -24 * r, 0); l.lap.position.set(.035, -.185, -.02); l.lid.rotation.x = -13 * r
      l.renderer.render(l.S, l.camera)
      return l.renderer.domElement.toDataURL('image/png')
    }, [name, w, h])
    const image = sharp(Buffer.from(data.split(',')[1], 'base64')), file = `${out}/img/${name}-laptop`
    await image.clone().avif({quality: 60}).toFile(file + '.avif'); await image.clone().resize(1100).webp({quality: 84}).toFile(file + '.webp')
    await image.clone().resize(640).avif({quality: 60}).toFile(file + '-small.avif')
  }
}
if (what === 'share') {
  const products = new Function(fs.readFileSync(`${from}/products.js`, 'utf8') + ';return products')(), url = `file://${fs.realpathSync(from)}/`
  const page = await browser.newPage({viewport: {width: 1200, height: 630}})
  const shot = async (id, name, line, price, file) => {
    await page.goto(url + 'icons/icon.svg'); await page.goto(url + 'terms.html')
    await page.setContent(`<base href="${url}"><link rel="stylesheet" href="shop.css"><style>
      body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;color:#fff;background:radial-gradient(circle at 62% 45%,#17624c,#0b3a2d 60%,#07261e)}
      body>*{position:absolute;margin:0;left:60px}.l{width:830px;left:440px;top:-18px}h1{top:170px;width:440px;font:400 92px/1 "Instrument Serif"}
      b{top:46px;left:120px;font:600 25px/32px "Instrument Sans"}.i{top:42px;width:44px;border-radius:10px}
      p{bottom:46px;font:400 54px/1 "Instrument Serif"}p span{display:block;width:430px;margin-bottom:34px;font:400 29px/1.35 "Instrument Sans";color:#cfe6dc}</style>
      <img class="l" src="img/${file}-laptop.webp"><img class="i" src="icons/icon.svg"><b>Mintfold North</b><h1>${name}</h1><p><span>${line}</span>${price}</p>`, {waitUntil: 'networkidle'})
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({path: `${out}/img/share/${id}.jpg`, type: 'jpeg', quality: 86})
  }
  await shot('shop', '11 digital planners', 'Pay once. Keep forever.', 'From £2.99', 'Habits')
  for (const p of products) await shot(p.id, p.name, p.line, '£' + Number(p.price).toFixed(2), p.file)
}
if (what === 'props') {
  const p = await browser.newPage(); fs.mkdirSync(`${out}/img/props`, {recursive: true})
  await p.goto(from); await p.waitForFunction(() => window.props, null, {timeout: 60000})
  for (const [name, data] of await p.evaluate(() => window.props)) await sharp(Buffer.from(data.split(',')[1], 'base64')).resize(400).webp({quality: 86}).toFile(`${out}/img/props/${name}.webp`)
}
await browser.close()
