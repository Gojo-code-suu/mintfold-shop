// The small moving parts every page shares: text swaps, popping numbers, shakes, messages and confetti.
// Each one checks "calm", so people who ask their device for less motion get the change without the movement.
const $ = s => document.querySelector(s)
const root = document.documentElement
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const spring = 'linear(0, .22 6%, .78 17%, 1.06 27%, 1.13 34%, 1.07 45%, .99 58%, .98 68%, 1)'
const ease = 'cubic-bezier(.2,.7,.2,1)'
const move = (el, frames, options) => calm.matches ? null : el.animate(frames, options)

// Remembers things in this browser only. If the browser refuses, they last until the page closes.
const store = {
  now: {},
  get(key, other) {
    try { return JSON.parse(localStorage.getItem('mintfold-' + key)) ?? this.now[key] ?? other } catch { return this.now[key] ?? other }
  },
  set(key, value) {
    this.now[key] = value
    try { localStorage.setItem('mintfold-' + key, JSON.stringify(value)); return true } catch { return false }
  }
}

// Old words blur up and out, new words come in from below. The button keeps its width so nothing jumps.
function swapText(el, text) {
  if (el.textContent === text) return
  el.style.minWidth = el.offsetWidth + 'px'
  const out = move(el, [{opacity: 1}, {opacity: 0, transform: 'translateY(-6px)', filter: 'blur(3px)'}], {duration: 130, easing: 'ease-in'})
  const go = () => {
    el.textContent = text
    move(el, [{opacity: 0, transform: 'translateY(7px)', filter: 'blur(3px)'}, {opacity: 1}], {duration: 220, easing: ease})
  }
  if (out) out.onfinish = go; else go()
}

// Only the characters that changed spring in, one after another. Screen readers get the whole number once.
function popNumber(el, text) {
  const old = el.dataset.text
  if (old === text) return
  el.dataset.text = text
  el.innerHTML = '<span class="hear"></span><span aria-hidden="true"></span>'
  el.firstChild.textContent = text
  let late = 0
  el.lastChild.append(...text.split(/(\s+)/).filter(Boolean).map(word => {
    if (!word.trim()) return word
    const box = document.createElement('span')
    box.className = 'num'
    box.append(...[...word].map(c => { const s = document.createElement('span'); s.textContent = c; return s }))
    return box
  }))
  if (old === undefined) return
  const marks = [...el.querySelectorAll('.num span')], before = old.replace(/\s/g, '')
  marks.forEach((s, i) => {
    if (s.textContent === before[i]) return
    move(s, [{opacity: 0, transform: 'translateY(.55em) scale(.6)'}, {opacity: 1, transform: 'none'}], {duration: 420, delay: 35 * late++, easing: spring, fill: 'backwards'})
  })
}

const shake = el => move(el, [0, -7, 6, -4, 3, 0].map(x => ({transform: `translateX(${x}px)`})), {duration: 340, easing: 'ease-out'})

const drawnCheck = '<svg class="check" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>'

// A short message at the bottom of the screen. button is an optional [label, what it does].
let messages
function toast(text, {button, good = true} = {}) {
  if (!messages) {
    messages = document.createElement('div')
    messages.className = 'toasts'; messages.setAttribute('role', 'status')
    document.body.append(messages)
  }
  for (const old of messages.children) dismiss(old)
  const el = document.createElement('div')
  el.className = 'toast'
  el.innerHTML = `${good ? drawnCheck : ''}<span></span>${button ? '<button type="button"></button>' : ''}`
  el.querySelector('span').textContent = text
  let timer
  const wait = () => { clearTimeout(timer); timer = setTimeout(() => dismiss(el), button ? 8000 : 4500) }
  if (button) {
    el.lastChild.textContent = button[0]
    el.lastChild.onclick = () => { dismiss(el); button[1]() }
  }
  // It stays while someone is pointing at it or has the button selected.
  for (const stop of ['pointerenter', 'focusin']) el.addEventListener(stop, () => clearTimeout(timer))
  for (const start of ['pointerleave', 'focusout']) el.addEventListener(start, wait)
  messages.append(el)
  move(el, [{opacity: 0, transform: 'translateY(24px) scale(.94)'}, {opacity: 1, transform: 'none'}], {duration: 460, easing: spring})
  wait()
}
function dismiss(el) {
  if (el.closing) return
  el.closing = true
  const out = move(el, [{opacity: 1}, {opacity: 0, transform: 'translateY(12px) scale(.96)'}], {duration: 180, easing: 'ease-in', fill: 'forwards'})
  if (out) out.onfinish = () => el.remove(); else el.remove()
}

// Brand-coloured paper, thrown once from an element when someone finishes something.
function confetti(from) {
  if (calm.matches) return
  const c = document.createElement('canvas'), x = c.getContext('2d'), box = from.getBoundingClientRect()
  const size = Math.min(devicePixelRatio, 2), start = performance.now()
  c.className = 'confetti'; c.width = innerWidth * size; c.height = innerHeight * size
  document.body.append(c)
  const bits = Array.from({length: innerWidth < 700 ? 44 : 72}, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - .5) * 1.9, speed = 420 + Math.random() * 560
    return {x: box.left + box.width / 2, y: box.top + box.height / 3, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, turn: Math.random() * 6, spin: (Math.random() - .5) * 14, w: 5 + Math.random() * 6, h: 8 + Math.random() * 7, c: ['#74fac5', '#a9e5c5', '#1d6b53', '#ffffff', '#0c3b2e'][i % 5]}
  })
  const frame = now => {
    const t = (now - start) / 1000
    if (t > 1.7) return c.remove()
    x.setTransform(size, 0, 0, size, 0, 0); x.clearRect(0, 0, innerWidth, innerHeight)
    x.globalAlpha = Math.min(1, (1.7 - t) * 2)
    const drag = (1 - Math.exp(-1.7 * t)) / 1.7
    for (const b of bits) {
      x.save()
      x.translate(b.x + b.vx * drag, b.y + b.vy * drag + 430 * t * t)
      x.rotate(b.turn + b.spin * t); x.scale(1, Math.cos(b.turn + b.spin * t * 1.3))
      x.fillStyle = b.c; x.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); x.restore()
    }
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

// A button that opens a panel next to it. Escape, a click outside or tabbing away closes it.
function opener(button, panel, changed = () => {}) {
  const set = open => {
    if (open === (button.getAttribute('aria-expanded') === 'true')) return
    button.setAttribute('aria-expanded', open); panel.classList.toggle('open', open); changed(open)
  }
  const inside = el => button.contains(el) || panel.contains(el)
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { if (panel.contains(document.activeElement)) button.focus(); set(false) }
  })
  document.addEventListener('pointerdown', e => { if (!inside(e.target)) set(false) })
  panel.addEventListener('focusout', e => { if (e.relatedTarget && !inside(e.relatedTarget)) set(false) })
  return set
}
