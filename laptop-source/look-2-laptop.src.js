// The 3D laptop at the top of the look-2 front page. look-2/home.js adds this file once the page has loaded. It takes over
// from the plain CSS laptop in the same place and at the same angles, and home.js tells it how to stand on every frame.
// A device without a graphics chip, or one that can't keep up, keeps the CSS laptop.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const making = window.makingStills, root = document.documentElement
// Phones get the same laptop with simpler metal, plainer keys and no moving shadow. Working that shadow out again on every
// frame is what made scrolling stutter. The soft shadow underneath comes from the page's own CSS.
const light = !making && matchMedia('(max-width: 740px), (pointer: coarse)').matches
const Shiny = light ? T.MeshStandardMaterial : T.MeshPhysicalMaterial
const shiny = o => { if (light) for (const k of ['clearcoat', 'clearcoatRoughness', 'specularIntensity']) delete o[k]; return new Shiny(o) }
const Q = Math.PI / 2, rad = Math.PI / 180

// Everything is measured in laptop widths: the laptop is 1 wide.
const W = 1, D = .655, BASE = .03, LID = .0135, R = .034, SW = .958, SH = SW * 813 / 1280
const themes = {
  day: {key: 0xfff6e6, power: 2.7, sky: 0xffffff, ground: 0xa9d2bf, fill: .75, env: 1.05, screen: 1},
  sunset: {key: 0xffc593, power: 3.1, sky: 0xffdccb, ground: 0xa06c78, fill: .7, env: .92, screen: 1},
  night: {key: 0xb9c8ff, power: 2.2, sky: 0xa8b4ee, ground: 0x2b2f55, fill: .65, env: .8, screen: 1.08}
}

const round = (w, h, r) => {
  const s = new T.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Q, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Q)
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Q, 2 * Q); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, 2 * Q, 3 * Q)
  return s
}
// A rounded plate with soft edges, lying from z = 0 to z = t.
const plate = (w, h, t, r, b = .0045) => new T.ExtrudeGeometry(round(w - 2 * b, h - 2 * b, r - b), {depth: t - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: light ? 3 : 6, curveSegments: light ? 12 : 28}).translate(0, 0, b)
// A flat rounded shape whose picture fills it from edge to edge.
const face = (w, h, r) => {
  const g = new T.ShapeGeometry(round(w, h, r), 16), at = g.attributes.position, uv = g.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, at.getX(i) / w + .5, at.getY(i) / h + .5)
  return g
}

// The keys, row by row from the back: what's printed on each and how wide it is.
const rows = [
  [['esc', 1.5], ...Array.from({length: 12}, (_, i) => ['F' + (i + 1), 1]), ['', 1]],
  [...'`1234567890-='.split('').map(k => [k, 1]), ['delete', 1.5]],
  [['tab', 1.5], ...'QWERTYUIOP[]'.split('').map(k => [k, 1]), ['\\', 1]],
  [['caps lock', 1.75], ...'ASDFGHJKL;\''.split('').map(k => [k, 1]), ['return', 1.75]],
  [['shift', 2.25], ...'ZXCVBNM,./'.split('').map(k => [k, 1]), ['shift', 2.25]],
  [['fn', 1], ['ctrl', 1], ['alt', 1], ['cmd', 1.25], ['', 5.25], ['cmd', 1.25], ['alt', 1], ['‹', .92], ['ˆ', .92], ['›', .91]]
]
const KW = .846, KD = .29, KZ = -.142

function build(renderer) {
  const S = new T.Scene()
  // A photo studio for the metal to reflect: one big soft light above, strips at the sides and a dark floor.
  const studio = new T.Scene()
  studio.background = new T.Color(0x6d7a75)
  const lamp = (x, y, z, w, h, i, c = 0xffffff) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide}))
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m)
  }
  lamp(0, 7, 1, 9, 5, 3.4); lamp(-7, 2, 3, 1.6, 8, 8); lamp(7, 2.5, 2, 1.3, 7, 6); lamp(0, 2.5, -8, 11, 3, 3); lamp(-3.5, 3.2, 8, 5, 3.5, 2.6); lamp(5, 1, 8, 2, 6, 1.6); lamp(0, -7, 0, 12, 12, .12)
  const pm = new T.PMREMGenerator(renderer)
  S.environment = pm.fromScene(studio, .025).texture
  pm.dispose()

  const metal = shiny({color: 0x2b765c, metalness: .7, roughness: .37, clearcoat: .3, clearcoatRoughness: .3})
  const edge = shiny({color: 0x3d9b7c, metalness: .95, roughness: .2})
  const black = new T.MeshStandardMaterial({color: 0x060a09, roughness: .32}), well = new T.MeshStandardMaterial({color: 0x0a1a14, roughness: .7, metalness: .3})
  const add = (g, m, parent, casts = true) => { const o = new T.Mesh(g, m); o.castShadow = casts; o.receiveShadow = true; parent.add(o); return o }

  const lap = new T.Group()
  S.add(lap)
  // The keyboard half. Its back edge is the hinge, at the origin, and it reaches towards you.
  const deck = new T.Group()
  lap.add(deck)
  const slab = add(plate(W, D, BASE, R), metal, deck); slab.rotation.x = -Q; slab.position.set(0, -BASE, D / 2)
  const on = (g, m, x, y, z, casts = false) => { const o = add(g, m, deck, casts); o.rotation.x = -Q; o.position.set(x, y, z + D / 2); return o }
  const hole = (w, h, r) => { const s = round(w, h, r); return s }
  on(new T.ShapeGeometry(hole(KW + .014, KD + .014, .012), 12), well, 0, .0004, KZ)
  // The touchpad has a fine bright edge.
  on(new T.ShapeGeometry(round(.404, .254, .0145), 12), edge, 0, .0004, .1665)
  on(new T.ShapeGeometry(round(.4, .25, .013), 12), shiny({color: 0x307c62, metalness: .68, roughness: .3}), 0, .0008, .1665)

  // Keys, and one sheet with all the letters just above them.
  const boxes = [], ink = document.createElement('canvas'), pen = ink.getContext('2d'), px = light ? 1200 : 2400
  ink.width = px; ink.height = Math.round(px * KD / KW)
  pen.fillStyle = '#e9f6ef'; pen.textBaseline = 'middle'
  const deep = KD / 5.72
  let z = -KD / 2
  rows.forEach((row, r) => {
    const h = r ? deep : deep * .72, units = row.reduce((n, k) => n + k[1], 0), u = KW / units
    let x = -KW / 2
    for (const [name, w] of row) {
      const mid = [x + w * u / 2, z + h / 2], c = [(mid[0] / KW + .5) * px, (mid[1] / KD + .5) * ink.height], long = name.length > 1
      const arrow = name === 'ˆ'
      if (arrow) { boxes.push([mid[0], mid[1] - h / 4, w * u, h / 2], [mid[0], mid[1] + h / 4, w * u, h / 2]) } else boxes.push([...mid, w * u, h])
      pen.font = `500 ${(long ? (r ? 25 : 23) : 44) * px / 2400}px "Instrument Sans", system-ui, sans-serif`
      const wide = long && w > 1.2, right = wide && x > 0
      pen.textAlign = wide ? right ? 'right' : 'left' : 'center'
      if (arrow) { pen.font = `500 ${30 * px / 2400}px system-ui, sans-serif`; pen.fillText('▴', c[0], c[1] - ink.height * h / KD / 4); pen.fillText('▾', c[0], c[1] + ink.height * h / KD / 4) }
      else pen.fillText(name === '‹' ? '◂' : name === '›' ? '▸' : name, wide ? c[0] + (right ? 1 : -1) * (w * u / KW * px / 2 - 24 * px / 2400) : c[0], c[1] + (wide && r ? 22 * px / 2400 : 0))
      x += w * u
    }
    z += h
  })
  const unit = .05, gap = .0062, keyGeometry = new RoundedBoxGeometry(unit, .009, unit, light ? 1 : 3, .0036)
  const keys = new T.InstancedMesh(keyGeometry, new T.MeshStandardMaterial({color: 0x0f1a16, roughness: .55, metalness: .1}), boxes.length)
  boxes.forEach(([x, z, w, h], i) => keys.setMatrixAt(i, new T.Matrix4().makeScale((w - gap) / unit, 1, (h - gap) / unit).setPosition(x, .0028, z + KZ + D / 2)))
  keys.castShadow = keys.receiveShadow = true
  deck.add(keys)
  const letters = new T.CanvasTexture(ink); letters.colorSpace = T.SRGBColorSpace; letters.anisotropy = 16
  on(new T.PlaneGeometry(KW, KD), new T.MeshBasicMaterial({map: letters, transparent: true, opacity: .82, depthWrite: false}), 0, .0077, KZ)

  // Speaker holes on both sides of the keyboard.
  const holes = new T.InstancedMesh(new T.CircleGeometry(.0014, light ? 5 : 8), black, 2 * 5 * 46)
  let n = 0
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) for (let j = 0; j < 46; j++) holes.setMatrixAt(n++, new T.Matrix4().makeRotationX(-Q).setPosition(side * (.4475 + i * .0062), .0006, KZ - .141 + j * .00625 + D / 2))
  deck.add(holes)
  // Ports: two charging sockets on the left, one and a headphone socket on the right.
  const port = (x, z, w, t = .0095) => { const o = add(plate(w, t, .003, t / 2 - .0002, .0006), black, deck, false); o.rotation.y = Math.sign(x) * Q; o.position.set(x - Math.sign(x) * .0024, -BASE / 2, z) }
  port(-W / 2, .09, .029); port(-W / 2, .15, .029); port(W / 2, .09, .029); port(W / 2, .15, .0098)
  // A notch for your thumb, at the front.
  const notch = add(plate(.15, .008, .004, .0039, .001), new T.MeshStandardMaterial({color: 0x0f3d2e, roughness: .5, metalness: .6}), deck, false); notch.position.set(0, -.0032, D - .0036)
  // Rubber feet underneath.
  for (const x of [-.4, .4]) for (const z of [.07, D - .07]) { const f = add(new T.CylinderGeometry(.018, .018, .004, 28), black, deck, false); f.position.set(x, -BASE - .0015, z) }

  // The screen half, standing on the hinge.
  const lid = new T.Group()
  lap.add(lid)
  const rod = add(new T.CylinderGeometry(.0105, .0105, .8, 24), new T.MeshStandardMaterial({color: 0x0b1f18, roughness: .45, metalness: .5}), lap); rod.rotation.z = Q; rod.position.set(0, -.001, .002)
  const H = SH + .046, body = add(plate(W, H, LID, R), metal, lid); body.position.set(0, H / 2 + .004, -LID)
  add(face(W - .008, H - .008, R - .004), black, lid, false).position.set(0, H / 2 + .004, .0004)
  const eye = add(new T.CircleGeometry(.0034, 24), shiny({color: 0x0f2333, roughness: .1, clearcoat: 1}), lid, false); eye.position.set(0, H - .0065, .0009)
  const screens = [0, 1, 2].map(i => {
    const m = new T.Mesh(face(SW, SH, .012), new T.MeshBasicMaterial({color: 0xffffff, toneMapped: false, transparent: i > 0, opacity: i ? 0 : 1}))
    m.position.set(0, SH / 2 + .029, .001 + i * .0004); m.renderOrder = i; m.visible = !i; lid.add(m)
    return m
  })
  // Glass: only its reflections are drawn, on top of the picture.
  const glass = new T.Mesh(face(W - .008, H - .008, R - .004), shiny({color: 0, roughness: .12, metalness: 0, transparent: true, blending: T.AdditiveBlending, depthWrite: false, envMapIntensity: .55, specularIntensity: .8}))
  // However bright a reflection gets as the laptop turns, the planner behind it stays easy to read.
  glass.material.onBeforeCompile = p => { p.fragmentShader = p.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(.03));\n#include <opaque_fragment>') }
  glass.position.set(0, H / 2 + .004, .0026); glass.renderOrder = 5; lid.add(glass)
  // The Mintfold mark, set into the back in polished metal.
  const mark = new T.Group(), polished = shiny({color: 0xc9f5e1, metalness: .9, roughness: .16})
  for (const pts of [[275, 524, 460, 420, 460, 782, 275, 895], [479, 425, 671, 536, 671, 890, 479, 778], [690, 532, 870, 425, 870, 471, 920, 471, 920, 778, 690, 897], [889, 399, 943, 399, 943, 450, 889, 450], [945, 350, 988, 350, 988, 391, 945, 391], [990, 305, 1028, 305, 1028, 341, 990, 341]]) {
    const s = new T.Shape()
    for (let i = 0; i < pts.length; i += 2) s[i ? 'lineTo' : 'moveTo']((pts[i] - 650) / 4600, -(pts[i + 1] - 600) / 4600)
    mark.add(new T.Mesh(new T.ExtrudeGeometry(s, {depth: .0012, bevelSize: .0004, bevelThickness: .0004, bevelSegments: 2}), polished))
  }
  mark.rotation.y = Math.PI; mark.position.set(0, H / 2 + .01, -LID); lid.add(mark)

  const key = new T.DirectionalLight()
  key.position.set(-1.1, 2.6, 1.7); key.castShadow = true; key.shadow.mapSize.set(1536, 1536); key.shadow.radius = 5; key.shadow.blurSamples = 14; key.shadow.bias = -.0006; key.shadow.normalBias = .002
  Object.assign(key.shadow.camera, {left: -1, right: 1, top: 1, bottom: -1, near: .5, far: 6})
  const fill = new T.HemisphereLight()
  S.add(key, key.target, fill)
  return {S, lap, deck, lid, screens, key, fill, H}
}

async function start() {
  const canvas = document.querySelector('.rig canvas') || document.createElement('canvas')
  const renderer = new T.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !making, preserveDrawingBuffer: !!making})
  const gl = renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info')
  if (!making && info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))) { renderer.dispose(); throw Error('No graphics chip') }
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = !light; renderer.shadowMap.type = T.VSMShadowMap
  await Promise.all([document.fonts.load('500 40px "Instrument Sans"')]).catch(() => {})
  const {S, lap, deck, lid, screens, key, fill, H} = build(renderer)
  const camera = new T.PerspectiveCamera(30, 1, .1, 20)

  // One picture of each planner for each time of day, fetched when it's first needed.
  const loader = new T.TextureLoader(), pictures = new Map()
  // A phone unpacks each picture away from the page's own work, and at the size it needs.
  const small = async url => {
    const t = new T.Texture(await createImageBitmap(await (await fetch(url)).blob(), {imageOrientation: 'flipY', resizeWidth: 1280, resizeHeight: 813, resizeQuality: 'high'}))
    t.flipY = false; t.needsUpdate = true
    return t
  }
  const fetched = url => light && window.createImageBitmap ? small(url).catch(() => loader.loadAsync(url)) : loader.loadAsync(url)
  let theme = root.dataset.theme in themes ? root.dataset.theme : 'day'
  const load = (name, time) => {
    const id = time === 'day' ? name : `${name}-${time}`
    if (!pictures.has(id)) pictures.set(id, fetched(`img/screens/${id}.webp`).then(t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy()); renderer.initTexture(t); return t }).catch(e => { pictures.delete(id); throw e }))
    return pictures.get(id)
  }
  const dress = async (names, time) => {
    const maps = await Promise.all(names.map(n => load(n, time)))
    screens.forEach((s, i) => { if (maps[i]) { s.material.map = maps[i]; s.material.needsUpdate = true } })
  }
  const relight = time => {
    const t = themes[time]
    key.color.setHex(t.key); key.intensity = t.power; fill.color.setHex(t.sky); fill.groundColor.setHex(t.ground); fill.intensity = t.fill
    S.environmentIntensity = t.env; screens.forEach(s => s.material.color.setScalar(t.screen))
  }
  const compile = () => renderer.compileAsync(S, camera)
  if (making) return Object.assign(window, {laptop: {T, renderer, S, lap, deck, lid, camera, screens, dress, relight, compile, H}})

  const names = ['Habits', 'Budget', 'Gym']
  relight(theme); await dress(names, theme)
  let ratio = Math.min(light ? 2.5 : 2, Math.max(devicePixelRatio, 1.5)), box = '', last = 0, slow = 0, latest = null, gone = false
  const fit = o => {
    const id = [o.w, o.h, o.width, ratio, o.y].join()
    if (id === box) return
    box = id
    // Very large windows are drawn at no more than about 6 million dots.
    // A phone draws only the band the laptop moves in.
    const top = light ? Math.max(0, Math.round(o.y - o.width * .72)) : 0, h = light ? Math.min(o.h - top, Math.round(o.width * 1.36)) : o.h
    renderer.setPixelRatio(Math.min(ratio, Math.sqrt((light ? 1.3e6 : 6e6) / (o.w * h)))); renderer.setSize(o.w, h, false)
    if (light) { canvas.style.top = top + 'px'; canvas.style.height = h + 'px'; camera.setViewOffset(o.w, o.h, 0, top, o.w, h) }
    // The CSS laptop is seen from 1450px away. Seen from the same place, both line up.
    camera.fov = 2 * Math.atan(o.h / 2 / 1450) / rad; camera.aspect = o.w / o.h
    camera.position.z = 1450 / o.width; camera.near = camera.position.z * .2; camera.far = camera.position.z * 3
    camera.updateProjectionMatrix()
  }
  const matrix = new T.Matrix4(), part = new T.Matrix4()
  lap.matrixAutoUpdate = false
  const pose = o => {
    if (gone) return
    latest = o; fit(o)
    const u = 1 / o.width
    matrix.makeTranslation((o.x - o.w / 2) * u, (o.h / 2 - o.y) * u, o.z * u)
    for (const m of [part.makeRotationX((9 - o.rx) * rad)]) matrix.multiply(m)
    matrix.multiply(part.makeRotationY(o.ry * rad)).multiply(part.makeRotationZ(-o.rz * rad))
    matrix.multiply(part.makeTranslation(0, 0, -o.pivot * u)).multiply(part.makeScale(o.size * .93, o.size * .93, o.size * .93))
    // The hinge sits at the bottom edge of the CSS screen.
    matrix.multiply(part.makeTranslation(0, -.3, 0))
    lap.matrix.copy(matrix); lap.matrixWorldNeedsUpdate = true
    lid.rotation.x = -(9 + o.lid) * rad; deck.rotation.x = 3 * rad
    screens.forEach((s, i) => { if (i) { s.material.opacity = o.fade[i - 1]; s.visible = o.fade[i - 1] > .002 } })
    renderer.render(S, camera)
    // Slow devices first get fewer pixels, then the CSS laptop.
    const now = performance.now(), wait = now - last
    last = now
    slow = wait > (light ? 30 : 45) && wait < 250 ? slow + 1 : Math.max(0, slow - .5)
    if (slow > (light ? 9 : 16)) {
      slow = 0
      if (ratio > 1) ratio = Math.max(1, ratio * .7)
      else { gone = true; root.classList.remove('model'); renderer.dispose() }
    }
  }
  canvas.addEventListener('webglcontextlost', () => { gone = true; root.classList.remove('model') })
  new MutationObserver(async () => {
    theme = root.dataset.theme in themes ? root.dataset.theme : 'day'
    const wanted = theme
    await dress(names, wanted).catch(() => {})
    if (wanted === theme) { relight(theme); if (latest) pose(latest) }
  }).observe(root, {attributeFilter: ['data-theme']})
  canvas.setAttribute('aria-hidden', 'true')
  document.querySelector('.rig').append(canvas)
  await compile()
  window.laptop = {pose}
}
start().then(() => document.dispatchEvent(new Event('laptop')), e => { if (making) throw e; document.dispatchEvent(new Event('laptop')) })
