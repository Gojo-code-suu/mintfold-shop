// The small 3D objects that float past the laptop in look-2 on a phone. They are drawn once, here, and saved as pictures by
//   node look-2-pictures.mjs props <address of a page with only this file, bundled> <page folder>
// so a phone only has to slide pictures around.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const Q = Math.PI / 2, size = 480
const renderer = new T.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true})
renderer.setPixelRatio(2); renderer.setSize(size, size); renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12
const studio = new T.Scene(); studio.background = new T.Color(0x8a9691)
const panel = (x, y, z, w, h, i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color: new T.Color(0xffffff).multiplyScalar(i), side: T.DoubleSide})); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m) }
panel(0, 7, 2, 8, 5, 4); panel(-7, 2, 3, 2, 7, 7); panel(7, 2, 2, 1.5, 7, 5); panel(0, 1, 8, 5, 3, 1.6)
const env = new T.PMREMGenerator(renderer).fromScene(studio, .03).texture
const gloss = (color, more = {}) => new T.MeshPhysicalMaterial({color, roughness: .3, clearcoat: .7, clearcoatRoughness: .18, ...more})
const gold = () => new T.MeshPhysicalMaterial({color: 0xf6b73c, metalness: .92, roughness: .24})
const iron = () => new T.MeshPhysicalMaterial({color: 0x25302d, metalness: .55, roughness: .36, clearcoat: .5})
const steel = () => new T.MeshPhysicalMaterial({color: 0xdfe7e4, metalness: 1, roughness: .2})
const add = (to, g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); to.add(o); return o }
const solid = (points, depth, bevel = .03) => {
  const s = new T.Shape(); points.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y))
  return new T.ExtrudeGeometry(s, {depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5})
}
function coin(g) {
  add(g, new T.CylinderGeometry(.8, .8, .17, 72), gold()).rotation.x = Q
  for (const z of [.085, -.085]) add(g, new T.TorusGeometry(.71, .055, 16, 72), gold(), 0, 0, z)
  const c = document.createElement('canvas'), p = c.getContext('2d'); c.width = c.height = 512
  p.fillStyle = '#fff'; p.fillRect(0, 0, 512, 512); p.fillStyle = '#000'; p.font = '700 360px Arial'; p.textAlign = 'center'; p.textBaseline = 'middle'; p.fillText('£', 256, 276)
  const alpha = new T.CanvasTexture(c)
  const top = add(g, new T.CircleGeometry(.62, 64), new T.MeshPhysicalMaterial({color: 0xffd36c, metalness: .85, roughness: .32, bumpMap: alpha, bumpScale: 6}), 0, 0, .088)
  const word = add(g, new T.CircleGeometry(.62, 64), new T.MeshStandardMaterial({color: 0x9a5a08, metalness: .3, roughness: .5, alphaMap: null, transparent: true}), 0, 0, .0885)
  const ink = document.createElement('canvas'), q = ink.getContext('2d'); ink.width = ink.height = 512; q.fillStyle = '#a5650e'; q.font = '700 360px Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('£', 256, 276)
  word.material.map = new T.CanvasTexture(ink); word.material.map.colorSpace = T.SRGBColorSpace; word.material.color.set(0xffffff)
  return top
}
const things = {
  tick(g) {
    add(g, new RoundedBoxGeometry(1.35, 1.35, .42, 8, .2), gloss(0x2f9a76))
    add(g, solid([[-.42, .02], [-.27, .17], [-.09, -.01], [.3, .38], [.45, .23], [-.09, -.31]], .06), gloss(0xffffff), 0, 0, .2)
    g.rotation.set(-.3, .5, .12)
  },
  ring(g) {
    add(g, new T.TorusGeometry(.62, .17, 32, 96), gloss(0xe7f4ee))
    const part = add(g, new T.TorusGeometry(.62, .19, 32, 96, Math.PI * 1.45), gloss(0x8d74ea)); part.rotation.z = .2
    for (const a of [.2, .2 + Math.PI * 1.45]) add(g, new T.SphereGeometry(.19, 32, 24), gloss(0x8d74ea), Math.cos(a) * .62, Math.sin(a) * .62)
    g.rotation.set(.45, -.55, 0)
  },
  coin(g) { coin(g); g.rotation.set(-.15, .6, .15) },
  coins(g) {
    ;[[0, 0, 0], [.05, .2, .03], [-.05, .4, -.02], [.02, .6, .02]].forEach(([x, y, z]) => { const c = new T.Group(); coin(c); c.rotation.x = -Q; c.position.set(x, y - .3, z); g.add(c) })
    g.rotation.set(.55, .3, -.08)
  },
  dumbbell(g) {
    add(g, new T.CylinderGeometry(.085, .085, 1.5, 32), steel()).rotation.z = Q
    for (const s of [-1, 1]) for (const [x, r, w] of [[.5, .46, .19], [.7, .36, .17]]) { const c = add(g, new T.CylinderGeometry(r, r, w, 6), iron(), s * x); c.rotation.z = Q; add(g, new T.TorusGeometry(r * .62, .02, 10, 40), gloss(0xff7a45), s * (x + w / 2 + .002)).rotation.y = Q }
    g.rotation.set(.35, .62, .42)
  },
  kettle(g) {
    add(g, new T.SphereGeometry(.6, 48, 40), gloss(0xff7a45), 0, -.25).scale.y = .92
    add(g, new T.CylinderGeometry(.4, .4, .08, 48), iron(), 0, -.79)
    const h = add(g, new T.TorusGeometry(.34, .1, 24, 60, Math.PI * 1.25), iron(), 0, .4); h.rotation.z = -Math.PI * .125; h.scale.y = 1.05
    g.rotation.set(.2, -.5, -.12)
  }
}
window.props = Object.keys(things).map(name => {
  const S = new T.Scene(), g = new T.Group(), camera = new T.PerspectiveCamera(26, 1, .1, 20)
  S.environment = env; S.environmentIntensity = 1
  const key = new T.DirectionalLight(0xfff4e4, 2.2); key.position.set(-2, 4, 4); S.add(key)
  things[name](g); S.add(g); camera.position.z = 4.6
  renderer.render(S, camera)
  return [name, renderer.domElement.toDataURL('image/png')]
})
