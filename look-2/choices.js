// Asks before counting visits, remembers the answer, and does the counting.
// Nothing is sent unless the visitor accepts AND the site was built for its live address (SITE in mintfold-shop-build.js).
// Opened as a file, nothing is counted either, because the file's address would show the computer's folder names.
const counter = location.protocol !== 'file:' && $('meta[name=visit-counter]')?.content
const mayCount = () => store.get('visits', null) === 'yes' && !navigator.globalPrivacyControl

function count(what, isPage) {
  if (!counter || !mayCount()) return
  const q = new URLSearchParams({p: what, t: isPage ? document.title : what, s: `${screen.width},${screen.height},${devicePixelRatio}`, rnd: Math.random().toString(36).slice(2)})
  if (!isPage) q.set('e', 'true')
  // Only the other site's name, never the full address someone came from.
  else if (document.referrer && new URL(document.referrer).host !== location.host) q.set('r', new URL(document.referrer).origin)
  fetch(counter + '?' + q, {mode: 'no-cors', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer'}).catch(() => {})
}
const countPage = () => count(location.pathname, true)

function choose(answer) {
  const before = mayCount()
  store.set('visits', answer)
  if (!before) countPage()
  const ask = $('.ask-visits')
  if (!ask) return
  root.classList.remove('asking')
  const out = move(ask, [{opacity: 1}, {opacity: 0, transform: 'translateY(-14px) scale(.97)'}], {duration: 220, easing: 'ease-in', fill: 'forwards'})
  if (out) out.onfinish = () => ask.remove(); else ask.remove()
}

// The first question. Accept and Reject are the same size and one press each.
if (counter && $('meta[name=ask-about-visits]') && store.get('visits', null) === null && !navigator.globalPrivacyControl) {
  const ask = document.createElement('section')
  ask.className = 'ask-visits'; ask.setAttribute('aria-label', 'Cookie and visit choices')
  ask.innerHTML = `<h2>May we count visits?</h2>
    <p>It shows us which planners people look at. No adverts, no profiles. Nothing is counted unless you accept. <a href="privacy.html#browser">Privacy</a></p>
    <div><button class="btn" type="button" data-answer="yes">Accept</button><button class="btn" type="button" data-answer="no">Reject</button><button class="plain" type="button" data-choices>Manage choices</button></div>`
  ask.onclick = e => { const answer = e.target.dataset.answer; if (answer) { choose(answer); toast(answer === 'yes' ? 'Thanks. You can change this at the bottom of any page.' : 'Fine, we won’t count your visits.') } }
  $('#bar').after(ask)
  root.classList.add('asking')
  move(ask, [{opacity: 0, transform: 'translateY(-22px) scale(.96)'}, {opacity: 1, transform: 'none'}], {duration: 560, delay: 500, easing: spring, fill: 'backwards'})
}

// Manage choices, from the question, the footer or the privacy page.
let panel
document.addEventListener('click', e => {
  if (!e.target.closest('[data-choices]')) return
  if (!panel) {
    panel = document.createElement('dialog')
    panel.className = 'choices'; panel.setAttribute('aria-labelledby', 'choices-title')
    panel.innerHTML = `<form method="dialog"><h2 id="choices-title">Cookie choices</h2>
      <p>This website sets no cookies. These are the only things it remembers or counts.</p>
      <label class="tick"><span><b>Needed</b>Remembers the planners you save and what you choose here, in this browser only.</span><input type="checkbox" checked disabled></label>
      <label class="tick"><span><b>Visit counts</b>Counts pages opened and buttons pressed. No adverts and no profile of you.</span><input type="checkbox" name="visits"></label>
      <div><button class="btn buy" type="submit" value="save">Save choices</button><button class="btn try" type="submit" value="close" formnovalidate>Cancel</button></div></form>`
    panel.onclose = () => {
      if (panel.returnValue !== 'save') return
      const yes = panel.querySelector('[name=visits]').checked
      choose(yes ? 'yes' : 'no')
      toast(yes ? 'Choices saved. Thanks.' : 'Choices saved. We won’t count your visits.')
    }
    panel.onclick = e => { if (e.target === panel) panel.close('close') }
    document.body.append(panel)
  }
  panel.returnValue = ''
  panel.querySelector('[name=visits]').checked = store.get('visits', null) === 'yes'
  panel.showModal()
})

countPage()
