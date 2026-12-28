// A small blocking script restores the palette before the first stylesheet paints.
(() => {
  const html = document.documentElement
  const modes = ['day', 'sunset', 'night']
  const colors = ['#f3f8f3', '#35242b', '#0a1826']
  const meta = document.querySelector('meta[name="theme-color"]')
  const read = key => { try { return localStorage.getItem('mintfold-' + key) } catch { return null } }
  const write = (key, value) => { try { localStorage.setItem('mintfold-' + key, value) } catch {} }
  function paint(mode) {
    const index = Math.max(0, modes.indexOf(mode))
    html.dataset.theme = modes[index]
    meta.content = colors[index]
  }
  paint(read('theme'))
  // On the front page, ask for the right picture of the desk before the stylesheet does. Same shapes as in shop.css.
  const desk = document.querySelector('meta[name=desk]')
  if (desk) {
    const link = document.createElement('link')
    const shape = matchMedia('(max-aspect-ratio:13/20)').matches ? 'tall' : matchMedia('(max-aspect-ratio:6/5)').matches ? 'mid' : 'wide'
    Object.assign(link, {rel: 'preload', as: 'image', type: 'image/avif', href: `${desk.content}${shape}-${html.dataset.theme}.avif`, fetchPriority: 'high'})
    document.head.append(link)
  }

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('.sky-control')
    const rail = control.querySelector('.sky-rail')
    const orb = rail.querySelector('.sky-orb')
    const stops = [...rail.querySelectorAll('[role=radio]')]
    const sound = control.querySelector('.sky-sound')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let audio, stretch, hideTimer
    function update() {
      for (const button of stops) {
        const active = button.dataset.mode === html.dataset.theme
        button.setAttribute('aria-checked', String(active))
        button.tabIndex = active ? 0 : -1
      }
    }
    function setSound(on) {
      sound.setAttribute('aria-pressed', String(on))
      sound.querySelector('span').textContent = on ? 'Sound on' : 'Sound off'
    }
    // A short, quiet mechanical tap. Never instantiate audio before a user gesture.
    function tap() {
      if (sound.getAttribute('aria-pressed') !== 'true') return
      try {
        audio ||= new (window.AudioContext || window.webkitAudioContext)()
        if (audio.state !== 'running') audio.resume().catch(() => setSound(false))
        const osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime
        osc.frequency.setValueAtTime(920 - 125 * modes.indexOf(html.dataset.theme), now)
        osc.frequency.exponentialRampToValueAtTime(145, now + .055)
        gain.gain.setValueAtTime(.0001, now)
        gain.gain.exponentialRampToValueAtTime(.075, now + .004)
        gain.gain.exponentialRampToValueAtTime(.0001, now + .095)
        osc.connect(gain).connect(audio.destination)
        osc.start(now)
        osc.stop(now + .1)
      } catch { setSound(false) }
    }
    function reveal() {
      control.classList.add('engaged')
      clearTimeout(hideTimer)
      hideTimer = setTimeout(() => control.classList.remove('engaged'), 4000)
    }
    function select(button) {
      reveal()
      const mode = button.dataset.mode
      if (mode === html.dataset.theme) return
      paint(mode)
      update()
      write('theme', mode)
      tap()
      stretch?.cancel()
      if (!reduced.matches && orb.animate) {
        // Scale independently so a second tap can redirect the CSS glide mid-flight.
        stretch = orb.animate([
          {scale:'1'}, {scale:'1.17 .89',offset:.2}, {scale:'.94 1.05',offset:.49},
          {scale:'1.02 .985',offset:.69}, {scale:'1'}
        ], {duration:650,easing:'ease-out'})
      }
    }
    rail.addEventListener('click', event => {
      const button = event.target.closest('[data-mode]')
      if (button) select(button)
    })
    rail.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      const i = stops.indexOf(event.target)
      const keys = {Home:0, End:2, ArrowLeft:i+2, ArrowUp:i+2, ArrowRight:i+1, ArrowDown:i+1}
      if (i < 0 || !Object.hasOwn(keys,event.key)) return
      event.preventDefault()
      const next = stops[keys[event.key] % stops.length]
      select(next)
      next.focus({preventScroll:true})
    })
    sound.addEventListener('click', () => {
      reveal()
      setSound(sound.getAttribute('aria-pressed') !== 'true')
      tap()
      write('theme-sound',sound.getAttribute('aria-pressed'))
    })
    function restore() {
      paint(read('theme'))
      setSound(read('theme-sound') === 'true')
      update()
    }
    window.addEventListener('storage', e => {
      if (!e.key || e.key === 'mintfold-theme' || e.key === 'mintfold-theme-sound') restore()
    })
    window.addEventListener('pageshow', e => { if (e.persisted) restore() })
    restore()
    html.classList.add('sky-ready')
  }, {once:true})
})()
