// Used by the front page only.

// Glides from the old view to the new one where the browser can. The class picks which parts move.
function change(kind, update) {
  if (!document.startViewTransition || calm.matches) return update()
  root.classList.add(kind)
  document.startViewTransition(update).finished.finally(() => root.classList.remove(kind))
}

// The planner cards are already in the page. Searching, filtering and sorting only hides and reorders them.
const grid = $('#grid'), search = $('#search'), clear = $('.find button'), sort = $('.sort > button')
const cards = new Map([...grid.children].map(el => [products.find(p => p.id === el.dataset.id), el]))
cards.forEach((el, p) => el.style.setProperty('--name', 'planner-' + p.id))
let group = 'All', order = 'featured'

const plain = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
function matches(p) {
  if (group === 'Saved' ? !saved.has(p.id) : group !== 'All' && p.group !== group) return false
  const text = plain([p.name, p.title, p.group, p.line, p.also, ...p.inside].join(' '))
  return plain(search.value).split(/\s+/).every(word => text.includes(word))
}
const sorts = {featured: () => 0, price: (a, b) => a.price - b.price, name: (a, b) => a.name.localeCompare(b.name)}
const wanted = () => [...products].sort(sorts[order]).filter(matches)

let showing = products
function draw(list) {
  showing = list
  for (const [p, el] of cards) el.hidden = !list.includes(p)
  grid.append(...list.map(p => cards.get(p)))
  // With all 11 showing, the first one is double width so the rows end evenly.
  grid.classList.toggle('all', list.length === products.length)
  $('#groups').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', nameOf(b) === group))
  $('#none').hidden = list.length > 0
  const typed = search.value.trim()
  $('#none h3').textContent = typed ? `No planner matches “${typed}”` : 'Nothing saved yet'
  $('#none p').textContent = typed ? 'Try a shorter word, like “food”, “money” or “work”.' : 'Tap the heart on a planner and it’ll wait for you here.'
  $('#found').textContent = list.length === products.length ? '' : list.length === 1 ? '1 planner' : list.length + ' planners'
}
// Nothing moves when the same planners would show in the same order.
function refresh(glides = true) {
  const list = wanted()
  if (list.length && list.length === showing.length && list.every((p, i) => p === showing[i])) return draw(list)
  glides ? change('filtering', () => draw(list)) : draw(list)
}
const nameOf = b => b.firstChild.textContent.trim()

$('#groups').onclick = e => { const b = e.target.closest('button'); if (b) { group = nameOf(b); refresh() } }
document.addEventListener('saved', () => { if (group === 'Saved') refresh() })

let typing
search.oninput = () => { clear.hidden = !search.value; clearTimeout(typing); typing = setTimeout(refresh, 140) }
search.onkeydown = e => {
  if (e.key === 'Enter') { clearTimeout(typing); refresh(); if (!wanted().length) shake($('.find')) }
  if (e.key === 'Escape' && search.value) wipe()
}
// The typed words blur away instead of vanishing.
function wipe() {
  const ghost = document.createElement('span')
  ghost.className = 'ghost'; ghost.setAttribute('aria-hidden', 'true'); ghost.textContent = search.value
  $('.find').append(ghost)
  const fade = move(ghost, [{opacity: 1}, {opacity: 0, transform: 'translateX(10px)', filter: 'blur(7px)'}], {duration: 320, easing: 'ease-out'})
  if (fade) fade.onfinish = () => ghost.remove(); else ghost.remove()
  search.value = ''; clear.hidden = true; search.focus(); refresh()
}
clear.onclick = wipe
$('#none button').onclick = () => { search.value = ''; clear.hidden = true; group = 'All'; refresh(); $('#groups button').focus() }

const sortPanel = opener(sort, $('#orders'))
$('#orders').onchange = e => { order = e.target.value; swapText($('.says'), e.target.parentElement.textContent); refresh() }
// Choosing with a finger or mouse closes the list. Arrow keys leave it open to compare.
$('#orders').onclick = e => { if (e.target.matches('input') && e.detail) sortPanel(false) }
$('#orders').addEventListener('pointerup', e => { if (e.target.closest('label')) setTimeout(() => sortPanel(false), 180) })

const picks = ['habits', 'budget', 'gym', 'trip', 'meals'].map(id => products.find(p => p.id === id))
$('#picks').innerHTML = picks.map(p => `<button type="button" data-id="${p.id}">${p.name}</button>`).join('')
// A close-up of the laptop with the working sample floating over it.
function pick(p) {
  $('#picks').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === p.id))
  $('.picktext p').textContent = p.line
  $('.picktext a span').textContent = `See the ${p.name}, ${price(p)}`
  $('.picktext a').href = p.page
  const panel = $('#trypanel')
  panel.className = 'panel'
  panel.innerHTML = `<picture><source type="image/avif" srcset="img/${p.file}-laptop-small.avif 640w, img/${p.file}-laptop.avif 1100w" sizes="(max-width:640px) 136vw, (max-width:960px) 112vw, 78vw"><img src="img/${p.file}-laptop.webp" width="1100" height="880" alt="The ${p.name} open on a laptop" loading="lazy"></picture><div></div>`
  mountDemo(panel.lastChild, p)
}
$('#picks').onclick = e => { const p = picks.find(p => p.id === e.target.dataset.id); if (p) { change('picking', () => pick(p)); count('sample/' + p.id) } }
pick(picks[0])

// The big sentence lights up word by word as it scrolls into view.
const read = $('.read')
read.innerHTML = read.textContent.split(' ').map((w, i, all) => `<span style="--at:${(i / all.length).toFixed(3)}">${w}</span>`).join(' ')

// Links such as index.html#business open the planners with that group chosen, and #saved shows the saved ones.
// Short links such as index.html#habits go to that planner's page.
function route() {
  const name = location.hash.slice(1), p = products.find(p => p.id === name)
  if (p) return location.replace(p.page)
  const wantedGroup = name === 'saved' ? 'Saved' : products.find(p => p.group.toLowerCase() === name)?.group
  if (wantedGroup) { group = wantedGroup; refresh(false); $('#planners').scrollIntoView({behavior: 'instant'}) }
}
addEventListener('hashchange', route)
document.addEventListener('click', e => { if (e.target.closest('a[href="#saved"]')) { group = 'Saved'; refresh(false) } })
route()

// On phones, a "See planners" bar stays at the bottom, except where the page already shows a way to buy.
const shown = new Set()
const cta = new IntersectionObserver(list => {
  list.forEach(x => x.isIntersecting ? shown.add(x.target) : shown.delete(x.target))
  $('.stick').classList.toggle('on', !shown.size)
})
document.querySelectorAll('.hero, #planners, footer').forEach(s => cta.observe(s))

// The live 3D laptop is a big file, so it comes last, and only where a graphics chip can draw it.
// Everyone sees the still picture first, and it stays if any of this fails.
function strongEnough() {
  const net = navigator.connection
  if (calm.matches || net?.saveData || /2g|3g/.test(net?.effectiveType) || navigator.deviceMemory < 4) return false
  const gl = document.createElement('canvas').getContext('webgl2')
  if (!gl) return false
  const info = gl.getExtension('WEBGL_debug_renderer_info'), chip = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : ''
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  return !/swiftshader|llvmpipe|software|basic render/i.test(chip)
}
const addLaptop = () => {
  if (!strongEnough()) return
  const s = document.createElement('script')
  s.src = 'laptop.js'
  document.body.append(s)
}
const idle = window.requestIdleCallback || (go => setTimeout(go, 200))
if (document.readyState === 'complete') idle(addLaptop); else addEventListener('load', () => idle(addLaptop))
