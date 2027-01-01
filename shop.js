// Used by every page. moves.js has the small animations.
const price = p => '£' + p.price.toFixed(2)
// Skips the Payhip product page and opens the payment page with the product already in it.
const buyLink = p => 'https://payhip.com/buy?link=' + p.key

// Mouse wheels move a page in steps. Lenis turns those steps into one glide. Touch screens already glide.
let glide = null
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm.matches) glide = new Lenis({autoRaf: true, lerp: .11})
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]:not(.skip)'), to = link && document.getElementById(link.hash.slice(1))
  if (to && glide && !e.ctrlKey && !e.metaKey) { e.preventDefault(); glide.scrollTo(to.id === 'top' ? 0 : to, {duration: 1.1}) }
})

// Pictures lean towards the cursor. Each frame closes part of the gap, so they never jump.
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm.matches) {
  const moving = new Map()
  let running = false, last = 0
  const step = time => {
    const part = 1 - Math.exp(-Math.min(time - (last || time - 16), 50) / 1000 * 9)
    last = time
    for (const [el, m] of moving) {
      m.x += (m.toX - m.x) * part; m.y += (m.toY - m.y) * part
      const done = !m.toX && !m.toY && Math.abs(m.x) + Math.abs(m.y) < .002
      el.style.setProperty('--x', done ? 0 : m.x.toFixed(4)); el.style.setProperty('--y', done ? 0 : m.y.toFixed(4))
      if (done) moving.delete(el)
      else if (Math.abs(m.toX - m.x) + Math.abs(m.toY - m.y) < .0005) m.still = true
    }
    running = [...moving.values()].some(m => !m.still)
    if (running) requestAnimationFrame(step); else last = 0
  }
  const aim = (el, x, y) => {
    const m = moving.get(el) || {x: 0, y: 0}
    moving.set(el, Object.assign(m, {toX: x, toY: y, still: false}))
    if (!running) { running = true; requestAnimationFrame(step) }
  }
  const leans = '.tile, .panel, .lookbox, .lost'
  document.addEventListener('pointermove', e => {
    const el = e.target.closest?.(leans)
    for (const other of moving.keys()) if (other !== el) aim(other, 0, 0)
    if (!el) return
    const box = el.getBoundingClientRect()
    aim(el, (e.clientX - box.left) / box.width * 2 - 1, (e.clientY - box.top) / box.height * 2 - 1)
  }, {passive: true})
  root.addEventListener('pointerleave', () => { for (const el of moving.keys()) aim(el, 0, 0) })
}

// Opening a planner grows its picture into the one on the next page, in browsers that can.
document.addEventListener('click', e => {
  const link = e.target.closest('article a'), tile = link && !link.matches('.buy') && link.closest('article').querySelector('.tile')
  if (!tile) return
  document.querySelectorAll('.tile, #stage').forEach(x => x.style.viewTransitionName = 'none')
  tile.style.viewTransitionName = 'stage'
})

// The top bar swaps between light and dark text as sections pass under it.
const tones = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) { $('#bar').classList.toggle('light', x.target.dataset.tone === 'light'); $('#bar').classList.toggle('dark', x.target.dataset.tone === 'dark') }
}), {rootMargin: '-40px 0px -94% 0px'})
document.querySelectorAll('[data-tone]').forEach(s => tones.observe(s))

// On phones the links live behind the menu button.
const menu = opener($('.menu'), $('#links'), open => $('.menu').setAttribute('aria-label', open ? 'Close menu' : 'Menu'))
$('#links').addEventListener('click', e => { if (e.target.closest('a')) menu(false) })

// Pictures that are still on their way show a soft shimmer, then fade in. Ones already here are left alone.
document.querySelectorAll('.tile img, .panel > picture img, .look .sheet img').forEach(img => {
  if (img.complete) return
  const box = img.closest('.tile, .panel, .sheet')
  box.classList.add('wait')
  for (const end of ['load', 'error']) img.addEventListener(end, () => box.classList.remove('wait'), {once: true})
})

// Saved planners. Only this browser knows them.
const saved = new Set(store.get('saved', []))
function showSaved() {
  document.querySelectorAll('[data-save]').forEach(b => b.setAttribute('aria-pressed', saved.has(b.dataset.save)))
  document.querySelectorAll('[data-count]').forEach(n => popNumber(n, saved.size ? String(saved.size) : ''))
  $('#bar').classList.toggle('has-saved', saved.size > 0)
  document.dispatchEvent(new Event('saved'))
}
function save(id, on, quiet) {
  const name = $(`[data-save="${id}"]`).getAttribute('aria-label').slice(5)
  on ? saved.add(id) : saved.delete(id)
  const kept = store.set('saved', [...saved])
  showSaved()
  if (quiet) return
  if (on) { toast(kept ? name + ' saved in this browser' : name + ' saved until you close this page'); count('save/' + id) }
  else toast(name + ' removed', {good: false, button: ['Undo', () => save(id, true, true)]})
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-save]')
  if (!b) return
  const on = !saved.has(b.dataset.save)
  save(b.dataset.save, on)
  if (on) move(b.querySelector('svg'), [{transform: 'scale(.5)'}, {transform: 'none'}], {duration: 520, easing: spring})
  if (on) move(b, [{boxShadow: '0 0 0 0 #1d6b5399'}, {boxShadow: '0 0 0 14px #1d6b5300'}], {duration: 500, easing: 'ease-out'})
})
// Another tab may have changed them.
addEventListener('storage', e => { if (e.key === 'mintfold-saved') { saved.clear(); store.get('saved', []).forEach(x => saved.add(x)); showSaved() } })
showSaved()

// Buy buttons say what is happening while the payment page loads, and go back to normal if you return.
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="https://payhip.com/buy"]')
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return
  count('buy/' + link.href.split('=')[1])
  swapText(link, 'Opening…')
  setTimeout(() => swapText(link, 'Buy now'), 8000)
})
addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('a.buy[href*="payhip.com/buy"]').forEach(a => a.textContent = 'Buy now') })

// On a planner's own page: start its working sample, and let people send the page to themselves.
const page = $('[data-product]')
if (page) {
  mountDemo($('#stage .demo'), products.find(p => p.id === page.dataset.product))
  // The page's own address is only known once the site is live. Until then, use the Payhip listing.
  const live = $('link[rel=canonical]'), url = live ? live.href : $('.plus').dataset.fallback
  const plus = opener($('.opens'), $('.plus'), open => $('.opens').setAttribute('aria-label', open ? 'Hide ways to send it' : 'Show ways to send it'))
  $('.mail').href = 'mailto:?subject=' + encodeURIComponent(document.title) + '&body=' + encodeURIComponent('Open this on my computer:\n' + url)
  $('.mail').onclick = () => count('email/' + page.dataset.product)
  $('.copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(url)
      $('.copy').classList.add('done')
      setTimeout(() => $('.copy').classList.remove('done'), 2500)
      toast('Link copied. Paste it into a message to yourself.')
      count('copy/' + page.dataset.product)
    } catch { toast('Open this on your computer: ' + url, {good: false}) }
  }
}

// The photo strip scrolls by itself. On computers two buttons move it one photo at a time.
const strip = $('#strip')
if (strip) {
  const turn = [...document.querySelectorAll('.turn button')]
  const ends = () => { turn[0].disabled = strip.scrollLeft < 8; turn[1].disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8 }
  turn.forEach((b, i) => { b.onclick = () => strip.scrollBy({left: (i ? 1 : -1) * (strip.children[1].offsetLeft - strip.children[0].offsetLeft), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}) })
  strip.addEventListener('scroll', ends, {passive: true})
  new ResizeObserver(ends).observe(strip)
}

// Look inside: one picture per tab of the planner. Arrow keys move along the tabs.
const tabs = [...document.querySelectorAll('.looktabs button')]
if (tabs.length) {
  const views = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')))
  const look = i => {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1 })
    views.forEach((v, k) => v.toggleAttribute('data-off', k !== i))
    move(views[i].firstElementChild, [{opacity: 0, transform: 'perspective(1200px) rotateY(-14deg) translateX(5%)'}, {opacity: 1, transform: 'none'}], {duration: 480, easing: ease})
  }
  // On phones the pictures scroll sideways, so the keyboard can reach them there.
  const sheets = views.map(v => v.firstElementChild)
  const reach = () => sheets.forEach(s => s.toggleAttribute('tabindex', false) || (s.scrollWidth > s.clientWidth + 1 && getComputedStyle(s).overflowX === 'auto' && (s.tabIndex = 0)))
  new ResizeObserver(reach).observe(sheets[0])
  tabs.forEach((t, i) => {
    t.onclick = () => { if (t.tabIndex) look(i) }
    t.onkeydown = e => {
      const to = {ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1}[e.key]
      if (to === undefined) return
      e.preventDefault()
      const n = (to + tabs.length) % tabs.length
      look(n); tabs[n].focus()
    }
  })
}
