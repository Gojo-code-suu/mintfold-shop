// Makes the pictures people see when a page is shared: node share.mjs http://localhost:8000 ../img/share
// Run it from laptop-source, with the shop folder being served at that address.
import {chromium} from 'playwright'
import {createRequire} from 'module'
import fs from 'fs'
const [base, out] = process.argv.slice(2)
const {products} = await new Function(fs.readFileSync(new URL('../products.js', import.meta.url), 'utf8') + ';return {products}')()
const css = fs.readFileSync(new URL('../shop.css', import.meta.url), 'utf8')
const colours = id => new RegExp(`\\[data-id=${id}\\]\\{--from:(#\\w+);--to:(#\\w+)`).exec(css).slice(1)
const browser = await chromium.launch({channel: 'chrome'})
const page = await browser.newPage({viewport: {width: 1200, height: 630}})
await page.goto(base + '/404.html')
const shot = async (name, html) => {
  await page.setContent(`<base href="${base}/"><link rel="stylesheet" href="shop.css"><style>
    body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;color:#0b2a20}
    h1{position:absolute;left:64px;top:64px;margin:0;font-size:104px;line-height:.96;width:6em}p{position:absolute;left:66px;bottom:56px;margin:0;font-size:30px;font-weight:600}
    .s{position:absolute;left:520px;top:150px;width:900px;border-radius:16px;box-shadow:0 30px 60px #0003}.f{position:absolute;left:390px;top:200px;width:230px;border:8px solid #0b0f0e;border-radius:34px}</style>${html}`, {waitUntil: 'networkidle'})
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({path: `${out}/${name}.jpg`, type: 'jpeg', quality: 84})
}
await shot('shop', '<img src="img/desk/wide-day.webp" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% 50%"><h1 style="font-size:88px;top:150px;width:5.4em">Planners you buy once and keep.</h1><p>Mintfold North</p>')
for (const p of products) {
  const [from, to] = colours(p.id)
  await shot(p.id, `<div style="position:absolute;inset:0;background:linear-gradient(160deg,${from},${to})"></div><img class="s" src="img/ui/${p.file}-tab1.webp"><img class="f" src="img/ui/${p.file}-phone-tab.webp"><h1 style="font-size:92px;top:48px;width:auto;white-space:nowrap">${p.name}</h1><p>Mintfold North</p>`)
}
await browser.close()
