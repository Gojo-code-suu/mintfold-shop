// Makes the pictures of the planners on the 3D laptop, and the ones shown when a page is shared. planner-shots.mjs photographs the planners first.
//   node look-2-pictures.mjs laptops <address of a page with only laptop.js> <page folder>      puts each one on the 3D laptop
//   node look-2-pictures.mjs share <page folder> <page folder>                                  makes the pictures shown when a page is shared
//   node look-2-pictures.mjs props <address of a page with only look-2-props.src.js, bundled> <page folder>
// The page folder gets img/. Nothing on the planners' screens is drawn on or retouched.
import {chromium} from 'playwright'
import fs from 'fs'
import sharp from 'sharp'
const names = ['Mintfold-One', 'Habits', 'Budget', 'Gym', 'Meals', 'Trip', 'Home', 'Study', 'Wedding', 'Orders', 'Social', 'Cafe-Menu'], [what, from, out] = process.argv.slice(2)
const flags = ['laptops', 'props'].includes(what) ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : []
const browser = await chromium.launch({channel: 'chrome', args: ['--no-sandbox', ...flags]})
if (what === 'laptops') {
  const [w, h] = [1600, 1280], p = await browser.newPage({viewport: {width: w, height: h}})
  await p.goto(from); await p.waitForFunction(() => window.laptop, null, {timeout: 60000})
  for (const name of names) {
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
  await shot('shop', '12 digital planners', 'Pay once. Keep forever.', 'From £2.99', 'Mintfold-One')
  for (const p of products) await shot(p.id, p.name, p.line, '£' + Number(p.price).toFixed(2), p.file)
}
if (what === 'props') {
  const p = await browser.newPage(); fs.mkdirSync(`${out}/img/props`, {recursive: true})
  await p.goto(from); await p.waitForFunction(() => window.props, null, {timeout: 60000})
  for (const [name, data] of await p.evaluate(() => window.props)) await sharp(Buffer.from(data.split(',')[1], 'base64')).resize(400).webp({quality: 86}).toFile(`${out}/img/props/${name}.webp`)
}
await browser.close()
