// Used by the front page only.

// Glides from the old view to the new one where the browser can. The class picks which parts move.
const latest = {}
function change(kind, update) {
  if (!document.startViewTransition || calm.matches) return update()
  root.classList.add(kind)
  const now = latest[kind] = document.startViewTransition(update)
  now.ready.catch(() => {}) // Quick clicks skip the one before. That's fine.
  now.finished.finally(() => { if (latest[kind] === now) root.classList.remove(kind) })
}

// The planner cards are already in the page. Searching, filtering and sorting only hides and reorders them.
const grid = $('#grid'), search = $('#search'), clear = $('.find button'), sort = $('.sort > button')
const unsure = $('.unsure')
const cards = new Map([...grid.querySelectorAll('article')].map(el => [products.find(p => p.id === el.dataset.id), el]))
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
  grid.append(...list.map(p => cards.get(p)), unsure)
  unsure.hidden = list.length !== products.length
  // With all 11 showing, a twelfth tile offers the free samples, so the rows end evenly.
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
document.addEventListener('saved', () => { if (group === 'Saved') {
  // Taking a heart away hides its card, so the keyboard moves to the Saved button instead of getting lost.
  const card = document.activeElement?.closest?.('#grid article')
  refresh(false)
  if (card?.hidden) $('#groups [aria-pressed=true]').focus()
} })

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

$('#picks').innerHTML = products.map(p => `<button type="button" data-id="${p.id}">${p.name}</button>`).join('')
// The planner's own first screen, with the working sample in front of it.
function pick(p) {
  $('#picks').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === p.id))
  $('.picktext p').textContent = p.line
  $('.picktext a span').textContent = `See the ${p.name}, ${price(p)}`
  $('.picktext a').href = p.page
  const panel = $('#trypanel')
  panel.className = 'panel'
  panel.dataset.id = p.id
  panel.innerHTML = `<span class="sheet"><picture><source type="image/avif" srcset="img/ui/${p.file}-tab1-small.avif 640w, img/ui/${p.file}-tab1.avif 1140w, img/ui/${p.file}-tab1-large.avif 2280w" sizes="(max-width:960px) 120vw, 70vw"><img src="img/ui/${p.file}-tab1.webp" width="1140" height="640" alt="The ${p.name}, filled in with an example" loading="lazy" decoding="async"></picture></span><div></div>`
  mountDemo(panel.lastChild, p)
}
$('#picks').onclick = e => { const p = products.find(p => p.id === e.target.dataset.id); if (p) { change('picking', () => pick(p)); count('sample/' + p.id) } }
pick(products[0])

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
document.querySelectorAll('.welcome, #planners, .trybox, footer').forEach(s => cta.observe(s))

// THE DESK. The page opens on a still picture of it (img/desk, set in shop.css). desk.js draws the same view live on top,
// and the planner names below change what the laptop shows. It's a big file, so it's only fetched when someone moves
// their mouse, uses the keyboard, or on a touch screen taps a name or the laptop.
// Devices that can't draw it well keep the picture, and there the names are links to each planner's page.
const desk = $('.desk'), names = $('.turner'), onscreen = $('.onscreen .learn')
const links = [...names.children]
const small = navigator.connection?.saveData || navigator.deviceMemory < 3 || navigator.hardwareConcurrency < 3
let asked = false, waiting = null
function begin() {
  if (asked) return
  asked = true
  const s = document.createElement('script')
  s.src = 'desk.js?v=6'
  s.onerror = asLinks
  document.body.append(s)
}
function show(p) {
  names.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === p.id))
  onscreen.firstElementChild.textContent = `Look inside the ${p.name}, ${price(p)}`
  onscreen.href = p.page
  desk.dataset.screen = p.file
  desk.dispatchEvent(new CustomEvent('planner', {detail: p.file}))
}
function asLinks() {
  const at = [...names.children].indexOf(document.activeElement)
  names.replaceChildren(...links); links[at]?.focus({preventScroll: true}); names.setAttribute('aria-label', 'Planners'); onscreen.hidden = true
  if (waiting) location.href = waiting.page
}
const named = e => { const b = e.target.closest?.('button'); return b && products.find(p => p.id === b.dataset.id) }
if (!small && location.protocol !== 'file:' && window.WebGL2RenderingContext) {
  names.replaceChildren(...links.map(a => {
    const b = document.createElement('button')
    b.type = 'button'; b.dataset.id = a.dataset.id; b.textContent = a.textContent
    return b
  }))
  names.setAttribute('aria-label', 'Show a planner on the laptop')
  onscreen.hidden = false
  show(products[0])
  names.addEventListener('click', e => {
    const p = named(e)
    if (!p) return
    if (!root.classList.contains('live')) waiting = p
    begin(); show(p)
    e.target.scrollIntoView({behavior: calm.matches ? 'instant' : 'smooth', block: 'nearest', inline: 'center'})
  })
  // Fetch the screen as the cursor or focus arrives, so it's there by the time it's pressed.
  for (const early of ['pointerover', 'focusin']) names.addEventListener(early, e => { const p = named(e); if (p) desk.dispatchEvent(new CustomEvent('planner-soon', {detail: p.file})) })
  desk.addEventListener('live', () => { waiting = null })
  desk.addEventListener('still', asLinks)
  desk.addEventListener('pointerdown', begin)
  const mouse = e => { if (e.type === 'keydown' || e.pointerType === 'mouse') { removeEventListener('pointermove', mouse); removeEventListener('keydown', mouse); document.readyState === 'complete' ? begin() : addEventListener('load', begin, {once: true}) } }
  addEventListener('pointermove', mouse, {passive: true}); addEventListener('keydown', mouse)
}
