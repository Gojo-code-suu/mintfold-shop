// Used by the front page only.

// Glides from the old view to the new one where the browser can. The class picks which parts move.
function change(kind, update) {
  if (!document.startViewTransition || calm.matches) return update()
  root.classList.add(kind)
  document.startViewTransition(update).finished.finally(() => root.classList.remove(kind))
}

// Mintfold One is a name of its own, so it has no "the".
const called = (p, the = 'the') => p.theirs ? p.name : `${the} ${p.name}`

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
  // With all 12 showing, the first one is two wide and two tall so the rows end evenly.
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

$('#picks').innerHTML = products.map(p => `<button type="button" data-id="${p.id}">${p.name}</button>`).join('')
// A close-up of the laptop with the working sample floating over it.
function pick(p) {
  $('#picks').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === p.id))
  $('.picktext p').textContent = p.line
  $('.picktext a span').textContent = `See ${called(p)}, ${price(p)}`
  $('.picktext a').href = p.page
  const panel = $('#trypanel')
  panel.className = 'panel'
  panel.innerHTML = `<picture><source type="image/avif" srcset="img/${p.file}-laptop-small.avif 640w, img/${p.file}-laptop.avif 1600w" sizes="(max-width:640px) 136vw, (max-width:960px) 112vw, 78vw"><img src="img/${p.file}-laptop.webp" width="1100" height="880" alt="${called(p, 'The')} open on a laptop" loading="lazy"></picture><div></div>`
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
document.querySelectorAll('.showroom, #planners, .trybox, footer').forEach(s => cta.observe(s))

// Keep the product grid and shop usable without motion or accelerated graphics.
function setupShowroom() {
  const reel = $('.showroom')
  const stage = reel.querySelector('.showframe')
  const rig = reel.querySelector('.rig')
  const machine = reel.querySelector('.machine')
  const shadow = reel.querySelector('.floor-shadow')
  const lid = reel.querySelector('.display-lid')
  const progress = reel.querySelector('.scene-progress')
  const titles = [...reel.querySelector('.chapter-title').children]
  const captions = [...reel.querySelector('.captions').children]
  const screens = [...reel.querySelectorAll('.display-glass picture')]
  const nav = reel.querySelector('.scene-nav')
  const next = nav.querySelector('.scene-next')
  const dots = [...nav.querySelectorAll('.scene-dots button')]
  const phone = matchMedia('(max-width:740px) and (orientation:portrait)')
  const keys = reel.querySelector('.keyboard')
  for (let k=0; k<79; k++) keys.append(document.createElement('i'))
  let step=-1, frame=0, x=0, y=0, aimX=0, aimY=0
  const clamp = n => Math.min(1,Math.max(0,n))
  const smooth = n => n*n*(3-2*n)
  const blue = reel.querySelector('.aura'), orange = reel.querySelector('.sunset')
  const widePhone = matchMedia('(orientation:landscape) and (max-height:430px)')
  let topY=0, travel=1, bottomY=0, width=1, middle={}, dirty=true, visible=false
  let position=null, lastTime=0, lastPaint=-1
  // Batch reads on resize. A moving laptop does not change its layout width.
  function measure(){
    topY = reel.getBoundingClientRect().top + scrollY
    const height = reel.offsetHeight
    travel = Math.max(1,height-stage.offsetHeight)
    bottomY = topY+height
    width = machine.offsetWidth
    middle = {x:machine.offsetLeft,y:machine.offsetTop,w:rig.clientWidth,h:rig.clientHeight}
    dress()
    dirty=false
    lastPaint=-1
  }
  // THE WHOLE SCREEN changes with each scene, not only the laptop. A new colour spreads out from behind it, the words turn
  // over, and 3D objects that belong to the planner float past. They're all pictures and plain layers that only move or
  // fade, so the browser never has to paint them again while you scroll. A phone on its side has no room for them.
  // Each object: its picture, its scene, how fast it goes past, how much it turns, whether it's in front of the laptop, then
  // where it rests (across and down, in % of the screen) and its size, first on a tall screen (% of the width) and then on a
  // wide one (% of the height).
  const objects = [
    ['tick',0,1.5,-26,1, 13,28,21, 27,45,15],['ring',0,1.15,40,1, 86,57,27, 73,65,18],['tick',0,.6,50,0, 88,25,12, 77,34,8],['ring',0,.7,-60,0, 8,54,13, 20,70,9],
    ['coin',1,1.6,70,1, 14,29,25, 49,36,15],['coins',1,1.1,-14,1, 86,56,30, 90,72,20],['coin',1,.6,-90,0, 87,25,13, 91,34,9],['coin',1,.75,120,0, 8,55,14, 47,76,9],
    ['dumbbell',2,1.5,-38,1, 82,28,36, 51,34,24],['kettle',2,1.15,24,1, 12,55,29, 10,70,20],['dumbbell',2,.6,60,0, 13,25,18, 9,32,12],['kettle',2,.7,-30,0, 92,55,14, 52,76,9],
    ['Meals',3,1.35,-12,1, 12,33,21, 27,44,16],['Trip',3,1.6,12,1, 89,35,20, 73,46,16],['Study',3,.75,9,0, 7,54,16, 17,60,12],['Wedding',3,.8,-9,0, 94,55,16, 83,62,12]
  ]
  let washes=null, floats=[], tall=null
  function dress(){
    if(!lively()){ if(washes) undress(); return }
    if(!washes){
      washes=[1,2,3].map(n=>{
        const el=document.createElement('div')
        el.className='wash wash-'+n; el.setAttribute('aria-hidden','true')
        stage.insertBefore(el,reel.querySelector('.orbitals'))
        return el
      })
      const layers=[0,1].map(front=>{
        const el=document.createElement('div')
        el.className='floats'; el.setAttribute('aria-hidden','true')
        if(front) rig.after(el); else rig.before(el)
        return el
      })
      floats=objects.map(([name,scene,speed,turn,front,...places])=>{
        const el=document.createElement('img')
        el.alt=''; el.decoding='async'; el.fetchPriority='low'; el.src='img/props/'+name+'.webp'
        if(/^[A-Z]/.test(name)) el.className='planner'
        el.style.visibility='hidden'
        layers[front].append(el)
        return {el,scene,speed,turn,places,on:false}
      })
    }
    stage.classList.add('dressed')
    if(tall===phone.matches) return
    tall=phone.matches
    for(const f of floats){
      const [left,down,size]=f.places.slice(tall?0:3), unit=tall?'vw':'svh'
      Object.assign(f.el.style,{left:left+'%',top:down+'%',width:size+unit,marginLeft:-size/2+unit})
      f.out=left<50?-1:1
    }
  }
  const lively = () => !calm.matches && !widePhone.matches && innerHeight>500
  function undress(){
    stage.classList.remove('dressed')
    for(const el of [...titles,...captions]) el.style.transform=el.style.translate=''
  }
  function paintScene(p,i,t){
    const full=t>=1?i+1:i
    washes.forEach((el,k)=>{
      const grown=k+1<=i?1:k===i?t:0
      el.style.visibility=grown>0&&(k+1>=full)?'visible':'hidden'
      el.style.transform='translate(-50%,-50%) scale('+(.02+grown*2.1)+')'
    })
    // The old words tip away over the top, and the new ones come up from underneath.
    const half=t*2-1, gone=half<0?1+half:1-half, way=half<0?-1:1
    titles[step].style.transform='perspective(700px) translateY('+way*gone*46+'%) rotateX('+(-way*gone*74)+'deg)'
    titles[step].style.opacity=String(1-gone*gone)
    captions[step].style.translate='0 '+way*gone*34+'px'
    // On a wide screen the laptop crosses to the other side, so the words beside it leave early and arrive late.
    captions[step].style.opacity=String(tall?1-gone*gone:clamp((.62-gone)/.5))
    const height=middle.h
    for(const f of floats){
      const far=p-f.scene, near=Math.abs(far), on=near<.8
      if(on!==f.on){f.on=on;f.el.style.visibility=on?'visible':'hidden'}
      if(!on) continue
      f.el.style.opacity=String(clamp((.78-near)/.3))
      f.el.style.transform='translate3d('+f.out*near*near*70+'px,'+(-far*f.speed*height*.62)+'px,0) rotate('+far*f.turn+'deg) scale('+(1-near*.25)+')'
    }
  }
  function resize(){dirty=true; schedule()}
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(resize)
    for(const el of [machine,stage,reel]) observer.observe(el)
  }
  function jump(i) {
    if(dirty) measure()
    const top = topY + travel*i/3
    if (glide && !calm.matches) glide.scrollTo(top,{duration:1.25})
    else window.scrollTo({top,behavior:calm.matches?'instant':'smooth'})
  }
  dots.forEach((dot,i)=>dot.onclick=()=>jump(i))
  next.onclick=()=>{
    if(step<3) jump(step+1)
    else reel.querySelector('.caption:last-child a').click()
  }
  // One introductory turn, replay and horizontal scrubbing share a single angle.
  // Vertical gestures stay native, including on touchscreens.
  const replay = nav.querySelector('.turn-button')
  let motion = null, drag = null, degrees = 0, introPending = true
  function animateTo(to, duration) {
    motion = {from:degrees, to, duration, start:performance.now(), top:scrollY}
    schedule()
  }
  function settle() {
    const target = Math.round(degrees/360)*360
    animateTo(target, 420+Math.abs(target-degrees)*2.6)
    motion.settling=true
  }
  function spinOnce(intro=false) {
    if(calm.matches || drag || (motion && !motion.settling)) return
    introPending=false
    animateTo((Math.floor((degrees+25)/360)+1)*360, intro?3600:2700)
  }
  replay.onclick=()=>spinOnce()
  // The detailed laptop (laptop.js) is a big file, so it waits until the page has loaded. The opening turn waits for it, but not for long.
  let model = null, posed = false
  const afterModel = new Promise(done=>{
    document.addEventListener('laptop',()=>{
      if(window.laptop){model=window.laptop;schedule();requestAnimationFrame(()=>root.classList.add('model'))}
      done()
    },{once:true})
    setTimeout(done,3500)
  })
  function fetchModel(){
    if(navigator.connection?.saveData || !window.WebGL2RenderingContext) return document.dispatchEvent(new Event('laptop'))
    const file=document.createElement('script')
    file.src='laptop.js?v=3d3'
    file.onerror=()=>document.dispatchEvent(new Event('laptop'))
    document.body.append(file)
  }
  if(document.readyState==='complete') fetchModel()
  else addEventListener('load',()=>setTimeout(fetchModel,200),{once:true})
  const firstScreen = screens[0].querySelector('img')
  const ready = () => afterModel.then(()=>setTimeout(()=>{
    if(introPending && !document.hidden && scrollY<4 && !location.hash) spinOnce(true)
  },450))
  if(firstScreen.complete) ready()
  else firstScreen.addEventListener('load',ready,{once:true})
  machine.addEventListener('pointerdown',e=>{
    if(calm.matches || !e.isPrimary || e.button!==0) return
    introPending=false
    drag={id:e.pointerId, x:e.clientX, from:degrees, width}
    machine.setPointerCapture(e.pointerId)
    motion=null
    aimX=aimY=0
  })
  machine.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId) return
    degrees=drag.from+(e.clientX-drag.x)*280/drag.width
    schedule()
  })
  function release(e) {
    if(drag?.id!==e.pointerId) return
    drag=null
    settle()
  }
  for(const event of ['pointercancel','pointerup','lostpointercapture']) machine.addEventListener(event,release)
  function drawScene(now=performance.now()) {
    frame=0
    if(dirty) measure()
    const offset=scrollY
    const onStage=offset<bottomY
    if(onStage!==visible){visible=onStage;reel.classList.toggle('in-view',visible)}
    if(!visible){motion=null;degrees=0;position=null;lastTime=0;return}
    const dt=lastTime ? Math.min(48, Math.max(1,now-lastTime)) : 16.67
    lastTime=now
    const target=calm.matches ? 0 : 3*clamp((offset-topY)/travel)
    // Touch scroll can arrive in uneven bursts. Smooth the model, never the page.
    if(position===null || glide || calm.matches || Math.abs(target-position)>.85) position=target
    else position+=(target-position)*(1-Math.exp(-dt/52))
    if(Math.abs(target-position)<.0006) position=target
    if(motion && Math.abs(offset-motion.top)>6 && !motion.settling){
      settle()
    }
    if(motion){
      const time=clamp((performance.now()-motion.start)/motion.duration)
      degrees=motion.from+(motion.to-motion.from)*smooth(time)
      if(time>=1){motion=null;degrees=0}
    }
    const spin=degrees/360
    const p = position
    const i=Math.min(2,Math.floor(p)), t=smooth(clamp((p-i-.10)/.80))
    const blend = a=>a[i]+(a[i+1]-a[i])*t
    const current=i+(t>=.5?1:0)
    const lift=Math.sin(t*Math.PI)
    if(step!==current) {
      step=current
      stage.dataset.step=String(step)
      titles.forEach((el,k)=>el.hidden=k!==step)
      captions.forEach((el,k)=>el.hidden=k!==step)
      dots.forEach((el,k)=>el.setAttribute('aria-pressed',String(step===k)))
      next.firstChild.textContent=step===3?'See all planners':'Scroll to look around'
    }
    if(p!==lastPaint){
      lastPaint=p
      const fade = Math.min(1,.55+Math.abs(2*t-1)*2.4)
      if(stage.classList.contains('dressed')) paintScene(p,i,t)
      else titles[step].style.opacity=captions[step].style.opacity=String(fade)
      screens[1].style.opacity=String(blend([0,1,0,0]))
      screens[2].style.opacity=String(blend([0,0,1,0]))
      blue.style.opacity=String(blend([0,1,1,0]))
      orange.style.opacity=String(blend([0,0,1,0]))
      progress.style.transform='scaleX('+p/3+')'
    }
    const response=1-Math.exp(-dt/105)
    x+=(aimX-x)*response
    y+=(aimY-y)*response
    const shift=phone.matches?0:widePhone.matches?blend([18,19,-19,18]):blend([0,19,-19,0])
    const rotation = 360*(i===0?t:1)+degrees
    const turn = rotation+blend([-14,-27,26,1])*(phone.matches ? .73 : 1)
    const side = Math.abs(Math.sin(turn*Math.PI/180))
    const roll = Math.abs(Math.sin(spin*Math.PI))
    const retreat = lift*70 + roll*80 + side*side*65
    const pivot=width*.21
    const size=phone.matches?1:blend([1,.88,.88,1])
    const tip=-5+y-4*lift-6*roll, tilt=blend([-3,3,-3,0])
    machine.style.transform='translate(-50%,-50%) translate3d('+shift+'vw,0,'+(pivot-retreat)+'px) rotateX('+tip+'deg) rotateY('+(turn+x)+'deg) rotateZ('+tilt+'deg) translateZ('+(-pivot)+'px) scale('+size+')'
    lid.style.transform='rotateX('+(lift*8+roll*6)+'deg)'
    shadow.style.transform='translateX(-50%) translateX('+shift+'vw) scale('+(size-.2*lift-.16*roll)+')'
    if(model && root.classList.contains('model') || model && !posed){posed=true;model.pose({...middle,x:middle.x+shift*innerWidth/100,width,z:pivot-retreat,rx:tip,ry:turn+x,rz:tilt,pivot,size,lid:lift*8+roll*6,fade:[blend([0,1,0,0]),blend([0,0,1,0])]})}
    if(motion || position!==target || Math.abs(aimX-x)+Math.abs(aimY-y)>.02) schedule()
    else lastTime=0
  }
  function schedule(){if(!frame) frame=requestAnimationFrame(drawScene)}
  function mode(){
    reel.classList.toggle('animating',!calm.matches)
    nav.hidden=calm.matches
    dirty=true;position=null
    motion=drag=null
    degrees=0
    aimX=aimY=x=y=0
    schedule()
  }
  stage.addEventListener('pointermove',e=>{
    if(drag || calm.matches || e.pointerType!=='mouse') return
    aimX=(e.clientX/innerWidth-.5)*10
    aimY=(e.clientY/innerHeight-.5)*5
    schedule()
  },{passive:true})
  stage.addEventListener('pointerleave',()=>{aimX=aimY=0;schedule()})
  addEventListener('scroll',schedule,{passive:true})
  addEventListener('resize',resize)
  addEventListener('pageshow',resize)
  calm.addEventListener('change',mode)
  mode()
}
setupShowroom()
