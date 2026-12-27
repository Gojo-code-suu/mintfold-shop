// The live 3D laptop at the top of the front page. It follows the cursor, turns under a finger and moves
// as the page scrolls. home.js adds this file last, after the still picture img/hero.webp is already showing.
// It fades in over that picture in the same position. If a device can't draw it smoothly, the picture stays.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import screen from './screen.webp'

const root = document.documentElement, hero = document.querySelector('.hero'), canvas = document.querySelector('.lap canvas')
const still = () => root.classList.remove('live')

function build(R) {
  const S = new T.Scene(), studio = new T.Scene()
  studio.background = new T.Color(0x06100d)
  const box = (x, y, z, w, h, i, c = 0xffffff) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide}))
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m)
  }
  box(0, 7, 1, 9, 4, 2.6); box(-7, 2.5, 2, 2.2, 6, 7, 0xdffbe9); box(7, 3, 1, 1.6, 6, 5); box(0, 2, 8, 8, 2, 1.2); box(0, 3, -8, 10, 3, 2.5, 0xbfe8d0)
  const pm = new T.PMREMGenerator(R)
  S.environment = pm.fromScene(studio, .02).texture
  pm.dispose()
  const key = new T.DirectionalLight(0xffffff, 2.2)
  key.position.set(-.8, 8, 2.2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 7; key.shadow.blurSamples = 16; key.shadow.bias = -.0005
  Object.assign(key.shadow.camera, {left: -2.4, right: 2.4, top: 2.4, bottom: -2.4})
  S.add(key)

  const body = new T.MeshPhysicalMaterial({color: 0x0d4a37, metalness: .5, roughness: .46, clearcoat: .25, clearcoatRoughness: .5})
  const dark = new T.MeshStandardMaterial({color: 0x07140f, roughness: .35, metalness: .2})
  const W = 3.3, D = 2.2, top = .0862
  const round = (w, h, r) => {
    const s = new T.Shape(), x = -w / 2, y = -h / 2, q = Math.PI / 2
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -q, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, q)
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, q, 2 * q); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, 2 * q, 3 * q)
    return s
  }
  const slab = (w, h, t, r) => {
    const b = .014, g = new T.ExtrudeGeometry(round(w - 2 * b, h - 2 * b, r), {depth: t - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 20})
    return g.translate(0, 0, b)
  }
  const add = (g, m, parent, casts = true) => { const o = new T.Mesh(g, m); o.castShadow = casts; o.receiveShadow = true; parent.add(o); return o }
  const flat = (g, m, y, z) => { const o = add(g, m, S, false); o.rotation.x = -Math.PI / 2; o.position.set(0, y, z); return o }
  add(slab(W, D, .085, .13), body, S).rotation.x = -Math.PI / 2
  flat(new T.ShapeGeometry(round(2.86, 1.06, .04)), dark, top, -.36)
  flat(new T.ShapeGeometry(round(1.16, .66, .05)), new T.MeshPhysicalMaterial({color: 0x0b3f2f, metalness: .5, roughness: .3}), top, .62)

  const spots = []
  ;[14, 14, 14, 13, 12].forEach((n, r) => { const p = 2.8 / n; for (let i = 0; i < n; i++) spots.push([-1.4 + p * (i + .5), -.76 + r * .172, p]) })
  let x = -1.4
  for (const w of [.2, .2, .2, .26, 1.08, .26, .2, .2, .2]) { spots.push([x + w / 2, .1, w]); x += w }
  const keys = new T.InstancedMesh(new RoundedBoxGeometry(.176, .03, .15, 2, .012), new T.MeshStandardMaterial({color: 0x061a13, roughness: .7}), spots.length)
  spots.forEach(([kx, kz, w], i) => keys.setMatrixAt(i, new T.Matrix4().makeScale((w - .024) / .176, 1, 1).setPosition(kx, top + .006, kz)))
  keys.receiveShadow = true
  S.add(keys)

  const hinge = new T.Group(), lid = new T.Group()
  hinge.position.set(0, .085, -D / 2 + .03); lid.position.y = D / 2 * .985
  S.add(hinge); hinge.add(lid)
  add(slab(W, D, .05, .13), body, lid).position.z = -.05
  add(new T.ShapeGeometry(round(W - .05, D - .05, .11)), dark, lid, false).position.z = .001
  const sw = W - .2, sh = sw * 750 / 1180, g = new T.ShapeGeometry(round(sw, sh, .045)), uv = g.attributes.uv, at = g.attributes.position
  for (let i = 0; i < at.count; i++) uv.setXY(i, at.getX(i) / sw + .5, at.getY(i) / sh + .5)
  const glass = new T.Mesh(g, new T.MeshBasicMaterial({toneMapped: false}))
  glass.position.set(0, .02, .003)
  lid.add(glass)
  return {S, hinge, glass}
}

async function start() {
  // A device that would have to draw 3D without its graphics chip gets the still picture.
  const R = new T.WebGLRenderer({canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: true, powerPreference: 'high-performance'})
  R.toneMapping = T.ACESFilmicToneMapping
  R.setClearColor(0, 0)
  R.shadowMap.enabled = true; R.shadowMap.type = T.VSMShadowMap; R.shadowMap.autoUpdate = false
  const {S, hinge, glass} = build(R)
  const map = await new T.TextureLoader().loadAsync(screen)
  map.colorSpace = T.SRGBColorSpace; map.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy())
  glass.material.map = map

  // The canvas is 24% larger than the picture it replaces, so the laptop can turn without being cut off.
  const camera = new T.PerspectiveCamera(2 * Math.atan(Math.tan(17.5 / 2 * Math.PI / 180) * 1.24) * 180 / Math.PI, 1, .1, 60)
  const aim = new T.Vector3(0, 1.03, 0), away = new T.Vector3(0, .72, 8.8), reach = away.length(), rise = Math.asin(away.y / reach)
  let ratio = Math.min(devicePixelRatio, 2), wide = 0
  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || w === wide) return
    wide = w
    R.setPixelRatio(ratio); R.setSize(w, h, false)
    camera.aspect = w / h; camera.updateProjectionMatrix()
  }

  // now is what is drawn, want is where it is heading. Each frame closes part of the gap.
  const now = {turn: 0, tilt: 0, scroll: 0}, want = {turn: 0, tilt: 0, scroll: 0}
  let ready = false, last = 0, running = false, visible = true, lidAt = -1, slow = 0, seen = 0
  const draw = time => {
    const gap = last ? time - last : 16, dt = Math.min(gap, 50) / 1000
    last = time
    // Slow devices first get fewer pixels, then the still picture.
    if (seen++ > 3) slow = gap > 26 && gap < 250 ? slow + 1 : Math.max(0, slow - .5)
    if (slow > 14) {
      if (ratio <= 1) { R.dispose(); visible = running = false; return still() }
      ratio = Math.max(1, ratio * .7); wide = slow = 0; fit()
    }
    let moving = false
    for (const k in now) {
      now[k] += (want[k] - now[k]) * (1 - Math.exp(-dt * (k === 'scroll' ? 12 : 4)))
      if (Math.abs(want[k] - now[k]) > .0004) moving = true
    }
    const open = 108 - 26 * now.scroll
    if (Math.abs(open - lidAt) > .05) { hinge.rotation.x = (90 - open) * Math.PI / 180; lidAt = open; R.shadowMap.needsUpdate = true }
    const up = rise + now.tilt + now.scroll * .3
    camera.position.set(Math.sin(now.turn) * Math.cos(up), Math.sin(up), Math.cos(now.turn) * Math.cos(up)).multiplyScalar(reach).add(aim)
    camera.lookAt(aim)
    S.environmentRotation.y = now.turn * -1.6
    R.render(S, camera)
    running = moving && visible
    if (running) requestAnimationFrame(draw); else last = 0
  }
  const wake = () => { if (!running && visible) { running = true; seen = 0; requestAnimationFrame(draw) } }

  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && ready) { want.turn = -(e.clientX / innerWidth - .5) * .62; want.tilt = (e.clientY / innerHeight - .5) * .2; wake() }
  })
  const rest = () => { want.turn = want.tilt = 0; wake() }
  hero.addEventListener('pointerleave', rest)
  // On a touch screen, dragging sideways turns the laptop. Up and down still scrolls the page.
  let from = null
  canvas.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') from = e.clientX })
  addEventListener('pointermove', e => { if (from !== null) { want.turn = Math.max(-.5, Math.min(.5, (from - e.clientX) / innerWidth * 1.3)); wake() } })
  for (const end of ['pointerup', 'pointercancel']) addEventListener(end, () => { if (from !== null) { from = null; rest() } })
  addEventListener('scroll', () => { want.scroll = Math.min(1, scrollY / hero.offsetHeight); wake() }, {passive: true})
  addEventListener('resize', () => { fit(); wake() })
  new IntersectionObserver(([x]) => { visible = x.isIntersecting; wake() }).observe(hero)
  canvas.addEventListener('webglcontextlost', () => { visible = false; still() })

  fit()
  await R.compileAsync(S, camera)
  want.scroll = now.scroll = Math.min(1, scrollY / hero.offsetHeight)
  R.shadowMap.needsUpdate = true
  R.render(S, camera)
  root.classList.add('live')
  // A small turn to one side and back shows that it moves. The cursor takes over at any point.
  // It holds still until it has finished fading in over the picture.
  setTimeout(() => { ready = true; if (!want.turn && !want.scroll) { want.turn = -.3; want.tilt = .05; wake(); setTimeout(() => { if (want.turn === -.3) rest() }, 750) } }, 900)
}
start().catch(still)
