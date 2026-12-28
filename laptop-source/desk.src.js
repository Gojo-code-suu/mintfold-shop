// The 3D desk at the top of the front page: one laptop, lit by the same window in the morning, at sunset and at night.
// home.js adds this file when someone moves their mouse or taps a planner, and it fades in over the still picture (img/desk).
// It only draws when something moves. A device that can't draw it smoothly keeps the picture.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const root = document.documentElement
const stage = document.querySelector('.desk'), canvas = stage.querySelector('canvas')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const still = () => { root.classList.remove('live'); stage.dispatchEvent(new Event('still')) }

// What the light does at each time of day. Everything here can blend, so switching glides from one to the next.
// key: the window. from: where it shines from. fill and sky: the light bouncing round the room. glow: the laptop's own screen. lamp: a warm bulb, off to the right.
const times = {
  day:    {desk: 0xa5cdb9, key: 0xfff0d8, power: 165, from: [-6.2, 7.6, 3.2], at: .2, sky: 0xf0fff8, ground: 0x8fb8a4, fill: 1.25, env: .5, glow: 0, lamp: 0, spread: .56, screen: 1},
  sunset: {desk: 0xbb9a90, key: 0xffa45e, power: 300, from: [-7.6, 4.1, 1.5], at: 1.5, sky: 0xc79ac8, ground: 0x7d4a58, fill: .95, env: .34, glow: 1.5, lamp: 0, spread: .5, screen: .97},
  night:  {desk: 0x51697a, key: 0x9dbbf5, power: 62, from: [-5.6, 7.4, 2.2], at: .2, sky: 0x55648f, ground: 0x1b2133, fill: .6, env: .13, glow: 5, lamp: 46, spread: .54, screen: 1.12}
}

const Q = Math.PI / 2
const round = (w, h, r) => {
  const s = new T.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Q, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Q)
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Q, 2 * Q); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, 2 * Q, 3 * Q)
  return s
}

// The shadow of a window with a plant on the sill, drawn once and shone through the window light.
function windowPattern() {
  const c = document.createElement('canvas'), g = c.getContext('2d'), n = 512
  c.width = c.height = n
  g.fillStyle = '#1c1c1c'; g.fillRect(0, 0, n, n)
  g.filter = 'blur(5px)'
  g.fillStyle = '#fff'
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.fillRect(34 + i * 152, 30 + j * 154, 136, 138)
  g.filter = 'blur(4px)'
  g.fillStyle = '#2b2b2b'; g.strokeStyle = '#2b2b2b'; g.lineWidth = 5
  // Olive branches. The numbers are fixed, so every visitor gets the same plant.
  for (const [x, y, a, long] of [[-10, 330, -.55, 250], [-10, 420, -.2, 260], [40, 530, -1.05, 270], [520, 60, 2.6, 190], [150, 540, -1.3, 190]]) {
    g.save(); g.translate(x, y); g.rotate(a)
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(long / 2, -26, long, 6); g.stroke()
    for (let k = 1; k < 11; k++) {
      const t = k / 11, side = k % 2 ? 1 : -1
      g.save(); g.translate(long * t, -52 * t * (1 - t) + 6 * t); g.rotate(side * (.75 - t * .25))
      g.beginPath(); g.ellipse(27, 0, 29, 8.5, 0, 0, 7); g.fill(); g.restore()
    }
    g.restore()
  }
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  return t
}

// Fine speckle, so the desk looks like a real surface and not a flat colour.
function speckle() {
  const c = document.createElement('canvas'), g = c.getContext('2d'), n = 256
  c.width = c.height = n
  const d = g.createImageData(n, n)
  let s = 7
  for (let i = 0; i < d.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = 240 + (s % 10); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255 }
  g.putImageData(d, 0, 0)
  const t = new T.CanvasTexture(c)
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(26, 26); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4
  return t
}

function build(R) {
  const S = new T.Scene(), studio = new T.Scene()
  // A few bright panels for the metal and the mug to reflect.
  studio.background = new T.Color(0x26332e)
  const panel = (x, y, z, w, h, i, c = 0xffffff) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide}))
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m)
  }
  panel(0, 8, 0, 10, 5, 2.4); panel(-8, 4, 2, 3, 7, 6); panel(8, 3, 1, 2, 6, 3); panel(0, 3, -8, 12, 4, 2)
  const pm = new T.PMREMGenerator(R)
  S.environment = pm.fromScene(studio, .03).texture
  pm.dispose()

  const mat = (color, roughness, metalness = 0, more = {}) => new T.MeshPhysicalMaterial({color, roughness, metalness, ...more})
  const body = mat(0x14604a, .42, .55, {clearcoat: .2, clearcoatRoughness: .5}), dark = mat(0x0a1814, .5, .1)
  const add = (g, m, parent, casts = true) => { const o = new T.Mesh(g, m); o.castShadow = casts; o.receiveShadow = true; parent.add(o); return o }

  const desk = add(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({roughness: .82, map: speckle(), envMapIntensity: .5}), S, false)
  desk.rotation.x = -Q

  // The laptop
  const W = 3.3, D = 2.2, top = .0982, lap = new T.Group()
  S.add(lap)
  const slab = (w, h, t, r) => {
    const b = .014
    return new T.ExtrudeGeometry(round(w - 2 * b, h - 2 * b, r), {depth: t - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 18}).translate(0, 0, b)
  }
  const flat = (g, m, y, z) => { const o = add(g, m, lap, false); o.rotation.x = -Q; o.position.set(0, y, z); return o }
  const base = add(slab(W, D, .085, .13), body, lap); base.rotation.x = -Q; base.position.y = .012
  flat(new T.ShapeGeometry(round(2.86, 1.06, .04)), dark, top, -.36)
  flat(new T.ShapeGeometry(round(1.16, .66, .05)), mat(0x175b46, .3, .5), top, .62)
  const spots = []
  ;[14, 14, 14, 13, 12].forEach((n, r) => { const p = 2.8 / n; for (let i = 0; i < n; i++) spots.push([-1.4 + p * (i + .5), -.76 + r * .172, p]) })
  let x = -1.4
  for (const w of [.2, .2, .2, .26, 1.08, .26, .2, .2, .2]) { spots.push([x + w / 2, .1, w]); x += w }
  const keys = new T.InstancedMesh(new RoundedBoxGeometry(.176, .03, .15, 2, .012), mat(0x0c1613, .7), spots.length)
  spots.forEach(([kx, kz, w], i) => keys.setMatrixAt(i, new T.Matrix4().makeScale((w - .024) / .176, 1, 1).setPosition(kx, top + .006, kz)))
  keys.receiveShadow = true
  lap.add(keys)
  const hinge = new T.Group(), lid = new T.Group()
  hinge.position.set(0, .097, -D / 2 + .03); lid.position.y = D / 2 * .985
  lap.add(hinge); hinge.add(lid)
  add(slab(W, D, .05, .13), body, lid).position.z = -.05
  add(new T.ShapeGeometry(round(W - .05, D - .05, .11)), dark, lid, false).position.z = .001
  // The Mintfold mark on the back of the lid, for when it's turned round.
  const mark = new T.Group(), pale = mat(0xb9efd3, .35, .3)
  for (const pts of [[275, 524, 460, 420, 460, 782, 275, 895], [479, 425, 671, 536, 671, 890, 479, 778], [690, 532, 870, 425, 870, 778, 690, 897], [889, 399, 943, 399, 943, 450, 889, 450], [945, 350, 988, 350, 988, 391, 945, 391], [990, 305, 1028, 305, 1028, 341, 990, 341]]) {
    const s = new T.Shape()
    for (let i = 0; i < pts.length; i += 2) s[i ? 'lineTo' : 'moveTo']((pts[i] - 650) / 1500, -(pts[i + 1] - 600) / 1500)
    mark.add(new T.Mesh(new T.ShapeGeometry(s), pale))
  }
  mark.rotation.y = Math.PI; mark.position.z = -.0515; lid.add(mark)

  // The screen is three panels, like the three folds of the logo. A new planner turns them over one after another.
  const sw = W - .2, sh = sw * 813 / 1280, third = sw / 3
  const black = add(new T.PlaneGeometry(sw, sh), new T.MeshBasicMaterial({color: 0x050807}), lid, false)
  black.position.set(0, .02, .002)
  const folds = [0, 1, 2].map(i => {
    const g = new T.PlaneGeometry(third, sh), uv = g.attributes.uv, pivot = new T.Group()
    for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / 3)
    const faces = [0, 1].map(k => { const m = new T.Mesh(g, new T.MeshBasicMaterial({toneMapped: false})); m.rotation.y = k * Math.PI; pivot.add(m); return m })
    pivot.position.set((i - 1) * third, .02, .004)
    lid.add(pivot)
    return {pivot, faces}
  })
  hinge.rotation.x = (90 - 107) * Math.PI / 180

  // Things on the desk: a mug, a pencil and a folded sheet of mint paper.
  const cup = new T.Group(), glaze = mat(0xf6f3ea, .28, 0, {clearcoat: .6, clearcoatRoughness: .2, side: T.DoubleSide})
  add(new T.LatheGeometry([[0, .02], [.3, .02], [.36, .06], [.385, .2], [.39, .74], [.375, .755], [.35, .74], [.345, .2], [.3, .1], [0, .1]].map(p => new T.Vector2(...p)), 56), glaze, cup)
  const coffee = add(new T.CircleGeometry(.347, 40), mat(0x3a1d0e, .12), cup, false); coffee.rotation.x = -Q; coffee.position.y = .62
  const ear = add(new T.TorusGeometry(.19, .042, 14, 36, Math.PI * 1.15), glaze, cup); ear.position.set(.37, .4, 0); ear.rotation.z = -Q * 1.15
  cup.position.set(2.45, 0, .95); cup.rotation.y = -.7
  S.add(cup)
  const pencil = new T.Group()
  const rod = add(new T.CylinderGeometry(.045, .045, 1.75, 6), mat(0xf2b544, .45), pencil), tip = add(new T.CylinderGeometry(.012, .045, .17, 6), mat(0xe9c79b, .8), pencil), lead = add(new T.ConeGeometry(.012, .04, 6), mat(0x222222, .5), pencil), rub = add(new T.CylinderGeometry(.046, .046, .13, 16), mat(0x14604a, .6), pencil)
  rod.position.y = 0; tip.position.y = .96; lead.position.y = 1.065; rub.position.y = -.94
  pencil.rotation.set(Q, 0, .62); pencil.position.set(-1.35, .045, 2.05)
  S.add(pencil)
  const sheet = new T.Group(), paper = mat(0xd9f5e6, .9, 0, {side: T.DoubleSide})
  ;[-1, 0, 1].forEach(i => { const p = add(new T.PlaneGeometry(.62, 1.02), i ? paper : mat(0xb4e6cc, .9, 0, {side: T.DoubleSide}), sheet); p.position.set(i * .52, .51, 0); p.rotation.y = i ? .56 : -.56 })
  sheet.position.set(2.75, 0, -.75); sheet.rotation.y = -.35
  S.add(sheet)

  const key = new T.SpotLight(0xffffff, 1, 0, .5, .35, 1.1)
  key.map = windowPattern(); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.blurSamples = 25; key.shadow.bias = -.0004; key.shadow.camera.near = 3; key.shadow.camera.far = 24
  key.target.position.set(.2, 0, .3)
  const fill = new T.HemisphereLight(), glow = new T.SpotLight(0xf3fff9, 0, 7, 1.15, 1, 1.4), lamp = new T.SpotLight(0xffb873, 0, 0, .5, 1, 1.4)
  glow.position.set(0, 1.9, .5); glow.target.position.set(0, 0, .9); lap.add(glow, glow.target)
  lamp.position.set(5.2, 5, -1.6); lamp.target.position.set(2.7, 0, .1)
  S.add(key, key.target, fill, lamp, lamp.target)
  return {S, lap, folds, desk, key, fill, glow, lamp}
}

async function start() {
  // A device that would have to draw 3D without its graphics chip keeps the picture. The build's own renderer turns that off.
  const making = window.makingStills
  const R = new T.WebGLRenderer({canvas, antialias: true, failIfMajorPerformanceCaveat: !making, powerPreference: 'high-performance', preserveDrawingBuffer: !!making})
  // Some browsers don't admit to drawing without a graphics chip, so read the chip's name too.
  const info = R.getContext().getExtension('WEBGL_debug_renderer_info')
  if (!making && info && /swiftshader|llvmpipe|software|basic render/i.test(R.getContext().getParameter(info.UNMASKED_RENDERER_WEBGL))) throw Error('No graphics chip')
  R.toneMapping = T.NeutralToneMapping
  R.shadowMap.enabled = true; R.shadowMap.type = T.VSMShadowMap; R.shadowMap.autoUpdate = false
  const {S, lap, folds, desk, key, fill, glow, lamp} = build(R)
  const camera = new T.PerspectiveCamera(24, 1, .1, 80)

  // Screens are fetched the first time they are wanted.
  const loader = new T.TextureLoader(), screens = new Map()
  // One picture of each planner for each time of day.
  let theme = root.dataset.theme in times ? root.dataset.theme : 'day'
  const screen = (name, time = theme) => {
    const id = time === 'day' ? name : `${name}-${time}`
    if (!screens.has(id)) screens.set(id, loader.loadAsync(`img/screens/${id}.webp`).then(t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(16, R.capabilities.getMaxAnisotropy()); R.initTexture(t); return t }).catch(e => { screens.delete(id); throw e }))
    return screens.get(id)
  }
  let shown = stage.dataset.screen || 'Habits'
  const first = await screen(shown)
  folds.forEach(f => f.faces.forEach(m => { m.material.map = first }))

  // The live drawing lands exactly on the still picture. Each still has a fixed shape, and CSS crops it to fill the stage
  // (background-size: cover). This crops the camera the same way. pos matches background-position in shop.css.
  // reach: how far back the camera is. x, y: how far the laptop sits from the middle, as a part of the picture.
  const stills = {
    wide: {w: 1920, h: 1000, pos: [.72, .5], reach: 12, x: .205, y: -.05},
    mid: {w: 1000, h: 1060, pos: [.5, 1], reach: 17.4, x: -.01, y: -.225},
    tall: {w: 780, h: 1500, pos: [.5, 1], reach: 20.4, x: .005, y: -.245}
  }
  const wide = matchMedia('(min-aspect-ratio: 6/5)'), tall = matchMedia('(max-aspect-ratio: 13/20)')
  // A phone gets a smaller shadow, which costs far less to draw.
  if (matchMedia('(pointer: coarse)').matches && !making) { key.shadow.mapSize.set(1024, 1024); key.shadow.blurSamples = 8 }
  // Drawn a little larger than the screen needs, so the writing on the laptop stays crisp.
  let ratio = Math.min(devicePixelRatio * 1.5, 2), size = '', shot = stills.wide
  const fit = () => {
    const w = stage.clientWidth, h = stage.clientHeight
    const s = stills[making || (wide.matches ? 'wide' : tall.matches ? 'tall' : 'mid')]
    if (!w || size === [w, h, ratio, s.w].join()) return
    size = [w, h, ratio, s.w].join(); shot = s
    R.setPixelRatio(ratio); R.setSize(w, h, false)
    const k = Math.max(w / s.w, h / s.h), W = s.w * k, H = s.h * k
    camera.aspect = W / H
    camera.setViewOffset(W, H, (W - w) * s.pos[0] - s.x * W, (H - h) * s.pos[1] + s.y * H, w, h)
    camera.updateProjectionMatrix()
  }

  const blank = () => ({turn: 0, tilt: 0, scroll: 0, spin: 0})
  const now = blank(), want = blank()
  let light = {...times[root.dataset.theme] || times.day}, blend = null, flip = null, queue = null
  const color = new T.Color(), other = new T.Color()
  const mix = (a, b, t) => {
    const o = {}
    for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => v + (b[k][i] - v) * t)
      : ['desk', 'key', 'sky', 'ground'].includes(k) ? color.setHex(a[k]).lerp(other.setHex(b[k]), t).getHex() : a[k] + (b[k] - a[k]) * t
    return o
  }
  const relight = () => {
    desk.material.color.setHex(light.desk)
    key.color.setHex(light.key); key.intensity = light.power; key.position.set(...light.from); key.angle = light.spread; key.target.position.x = light.at
    fill.color.setHex(light.sky); fill.groundColor.setHex(light.ground); fill.intensity = light.fill
    S.environmentIntensity = light.env; glow.intensity = light.glow; lamp.intensity = light.lamp
    folds.forEach(f => f.faces.forEach(m => m.material.color.setScalar(light.screen)))
    R.shadowMap.needsUpdate = true
  }

  let ready = false, last = 0, running = false, visible = true, dead = false, slow = 0, seen = 0
  const soft = t => t * t * (3 - 2 * t)
  const paint = () => {
    const up = .56 + now.tilt + now.scroll * .22, side = -.2 + now.turn, reach = shot.reach * (1 - now.scroll * .16)
    camera.position.set(Math.sin(side) * Math.cos(up), Math.sin(up), Math.cos(side) * Math.cos(up)).multiplyScalar(reach).add(new T.Vector3(0, .62, .1))
    camera.lookAt(0, .62, .1)
    if (lap.rotation.y !== now.spin) { lap.rotation.y = now.spin; R.shadowMap.needsUpdate = true }
    R.render(S, camera)
  }
  const draw = time => {
    const gap = last ? time - last : 16, dt = Math.min(gap, 50) / 1000
    last = time
    // Slow devices first get fewer pixels, then the picture. 30 frames a second is fine: phones saving battery are held to that.
    if (seen++ > 3) slow = gap > 40 && gap < 250 ? slow + 1 : Math.max(0, slow - .5)
    if (slow > 16) {
      if (ratio <= 1) { dead = true; running = false; still(); return R.dispose() }
      ratio = Math.max(1, ratio * .7); slow = 0; fit()
    }
    let moving = false
    for (const k in now) {
      now[k] += (want[k] - now[k]) * (1 - Math.exp(-dt * (k === 'scroll' ? 12 : k === 'spin' ? 9 : 4)))
      if (Math.abs(want[k] - now[k]) > .0004) moving = true; else now[k] = want[k]
    }
    if (blend) {
      blend.t = Math.min(1, blend.t + dt / 1.1)
      light = mix(blend.from, blend.to, soft(blend.t)); relight()
      if (blend.t === 1) { light = {...blend.to}; relight(); blend = null }
      moving = true
    }
    if (flip) {
      flip.t += dt
      folds.forEach((f, i) => {
        const t = soft(Math.max(0, Math.min(1, (flip.t - i * .11) / .62))), a = t * Math.PI
        f.pivot.rotation.y = a; f.pivot.position.z = .004 + Math.sin(a) * third()
        // A panel gets darker as it turns away from you.
        f.faces.forEach(m => m.material.color.setScalar(light.screen * (1 - .55 * Math.sin(a))))
      })
      if (flip.t > .84) {
        folds.forEach(f => { f.faces.forEach(m => { m.material.map = flip.map; m.material.color.setScalar(light.screen) }); f.pivot.rotation.y = 0; f.pivot.position.z = .004 })
        flip = null
        if (queue) { const id = queue; queue = null; if (id === shown) shown = ''; show(id) }
      }
      moving = true
    }
    paint()
    running = moving && visible && !dead
    if (running) requestAnimationFrame(draw); else last = 0
  }
  const third = () => 3.1 / 6
  const wake = () => { if (!running && visible && !dead) { running = true; seen = 0; requestAnimationFrame(draw) } }

  async function show(id) {
    if (flip) { queue = id === shown ? null : id; return }
    if (id === shown) return
    shown = id
    const map = await screen(id).catch(() => null)
    if (!map || shown !== id) return
    if (calm.matches || !visible) { folds.forEach(f => f.faces.forEach(m => { m.material.map = map })); return wake() }
    folds.forEach(f => { f.faces[1].material.map = map })
    flip = {t: 0, map}
    wake()
  }
  stage.addEventListener('planner', e => show(e.detail))
  stage.addEventListener('planner-soon', e => screen(e.detail).catch(() => {}))
  new MutationObserver(() => {
    theme = root.dataset.theme
    const to = times[theme], id = shown
    if (flip) queue = id
    screen(id).then(map => {
      if (shown !== id || theme !== root.dataset.theme || flip) return
      folds.forEach(f => f.faces.forEach(m => { m.material.map = map })); wake()
    }).catch(() => {})
    if (calm.matches) { light = {...to}; relight(); return wake() }
    blend = {from: light, to, t: 0}; wake()
  }).observe(root, {attributeFilter: ['data-theme']})

  const hero = stage.parentElement
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && ready && !calm.matches && from === null) { want.turn = -(e.clientX / innerWidth - .5) * .3; want.tilt = (e.clientY / innerHeight - .5) * .12; wake() }
  })
  hero.addEventListener('pointerleave', () => { want.turn = want.tilt = 0; wake() })
  // Dragging the desk turns the laptop, all the way round if you like. Up and down still scrolls the page.
  let from = null
  canvas.addEventListener('pointerdown', e => { if (e.isPrimary && e.button === 0 && !calm.matches) { from = {x: e.clientX, spin: want.spin}; canvas.setPointerCapture(e.pointerId) } })
  canvas.addEventListener('pointermove', e => { if (from) { want.spin = from.spin + (e.clientX - from.x) / Math.min(innerWidth, 900) * 5; wake() } })
  for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, () => { if (from) { from = null; want.spin = Math.round(want.spin / (2 * Math.PI)) * 2 * Math.PI; wake() } })
  const scrolled = () => { want.scroll = calm.matches ? 0 : Math.max(0, Math.min(1, scrollY / hero.offsetHeight)); wake() }
  addEventListener('scroll', scrolled, {passive: true})
  new ResizeObserver(() => { fit(); wake() }).observe(stage)
  new IntersectionObserver(([x]) => { visible = x.isIntersecting; if (visible) wake() }).observe(stage)
  canvas.addEventListener('webglcontextlost', () => { if (!dead) { dead = true; still() } })

  fit(); relight()
  if (making) return Object.assign(window, {desk: {paint, now, times, show: async id => { const m = await screen(id); folds.forEach(f => f.faces.forEach(x => { x.material.map = m })) }, time: async t => { theme = t; const m = await screen(shown); folds.forEach(f => f.faces.forEach(x => { x.material.map = m })); light = {...times[t]}; relight() }, flipTo: (id, t) => screen(id).then(map => { folds.forEach((f, i) => { f.faces[1].material.map = map; const a = soft(Math.max(0, Math.min(1, (t - i * .11) / .62))) * Math.PI; f.pivot.rotation.y = a; f.pivot.position.z = .004 + Math.sin(a) * third() }) }), fit}})
  await R.compileAsync(S, camera)
  want.scroll = now.scroll = calm.matches ? 0 : Math.min(1, scrollY / hero.offsetHeight)
  light = {...times[root.dataset.theme] || times.day}; relight(); paint()
  root.classList.add('live'); stage.dispatchEvent(new Event('live'))
  setTimeout(() => { ready = true }, 700)
  const chosen = stage.dataset.screen
  if (chosen && chosen !== shown) show(chosen)
}
start().catch(still)
