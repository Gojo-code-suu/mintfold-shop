// Draws the still pictures that stand in for the 3D desk (img/desk). Run it after changing desk.src.js or the Habit Tracker screenshot:
//   node stills.mjs <address of a page that has the .desk stage and desk.js> <folder for the pictures>
import {chromium} from 'playwright'
import sharp from 'sharp'
const [page, out] = process.argv.slice(2)
const shapes = {wide: [1920, 1000, 1], mid: [1000, 1060, 1], tall: [780, 1500, 1]}
const browser = await chromium.launch({channel: 'chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']})
await Promise.all(Object.entries(shapes).map(async ([shape, [width, height]]) => {
  const p = await browser.newPage({viewport: {width, height}, deviceScaleFactor: 2})
  await p.goto(`${page}?shape=${shape}`); await p.waitForFunction(() => window.desk, null, {timeout: 60000})
  for (const time of ['day', 'sunset', 'night']) {
    const data = await p.evaluate(async time => { await desk.time(time); desk.paint(); return document.querySelector('.desk canvas').toDataURL('image/png') }, time)
    const image = sharp(Buffer.from(data.split(',')[1], 'base64')), name = `${out}/${shape}-${time}`
    // Drawn at twice the size. -2x is for high-resolution screens, and the other is shrunk from the same drawing.
    await image.clone().resize({width: width * 1.5}).avif({quality: 62}).toFile(name + '-2x.avif')
    await image.clone().resize({width}).avif({quality: 66}).toFile(name + '.avif'); await image.clone().resize({width}).webp({quality: 84}).toFile(name + '.webp')
  }
  await p.close()
}))
await browser.close()
