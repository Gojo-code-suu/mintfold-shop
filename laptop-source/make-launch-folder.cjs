// Makes the folder to upload to the host, outside this repository:   node laptop-source/make-launch-folder.cjs <new empty folder>
// It copies the site, builds the copy with --launch and keeps only the files the pages use. This repository itself stays private.
const fs = require('fs'), path = require('path'), os = require('os'), {execFileSync} = require('child_process')
const site = path.join(__dirname, '..'), out = path.resolve(process.argv[2] || '')
if (!process.argv[2] || out.startsWith(site)) throw Error('Give a folder outside the repository.')
if (fs.existsSync(out) && fs.readdirSync(out).length) throw Error('That folder is not empty.')
const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'shop-'))
const top = f => path.relative(site, f).split(path.sep)[0]
fs.cpSync(site, copy, {recursive: true, filter: f => !['.git', 'laptop-source', 'node_modules'].includes(top(f))})
console.log(execFileSync(process.execPath, ['mintfold-shop-build.js', '--launch'], {cwd: copy, encoding: 'utf8'}))
const files = fs.readdirSync(copy, {recursive: true, withFileTypes: true}).filter(f => f.isFile()).map(f => path.relative(copy, path.join(f.parentPath || f.path, f.name)).split(path.sep).join('/'))
const site_ = f => /^[\w-]+\.(html|css|js)$/.test(f) && !['desk.js', 'mintfold-shop-build.js'].includes(f) || /^(look-2|fonts|icons)\//.test(f) || ['_headers', 'robots.txt', 'sitemap.xml', 'site.webmanifest', 'favicon.ico'].includes(f)
const text = files.filter(f => site_(f) && /\.(html|css|js|webmanifest)$/.test(f)).map(f => fs.readFileSync(path.join(copy, f), 'utf8')).join('')
// The scripts put these names together themselves, so they aren't written out in any page.
const made = f => /^img\/props\//.test(f) || /^img\/screens\/(Habits|Budget|Gym)(-sunset|-night|-small)?\.(webp|avif)$/.test(f)
const keep = files.filter(f => site_(f) || f.startsWith('img/') && (text.includes(f) || made(f)))
for (const f of keep) { fs.mkdirSync(path.dirname(path.join(out, f)), {recursive: true}); fs.copyFileSync(path.join(copy, f), path.join(out, f)) }
fs.rmSync(copy, {recursive: true})
console.log(`${keep.length} files in ${out}`)
