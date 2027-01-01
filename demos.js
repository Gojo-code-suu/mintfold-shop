// The small working samples. Each entry: title, hint, fields, and the sum it does.
const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100
const num = n => n.toLocaleString('en-GB', {maximumFractionDigits: 2})
const cash = n => n.toLocaleString('en-GB', {style: 'currency', currency: 'GBP'})

const demos = {
  'mintfold-one': ['One linked day', 'Change one thing and the other parts follow.',
    [['Workout (minutes)', 20, 0, 600, 1], ['Food shop (£)', 24.5], ['Saved for a trip (£)', 30], ['Revision session done', true]],
    ([move, shop, trip, done]) => ['Movement today', num(move) + ' of 30 min', (shop > 60 ? cash(shop - 60) + ' over your £60 food budget' : cash(60 - shop) + ' left of your £60 food budget') + ' · Trip jar ' + cash(200 + trip) + ' · Study habit ' + (done ? 'ticked' : 'to do'), move / 30, shop > 60]],
  habits: ['Three runs a week', 'Tap the days you went. Missing one is fine.',
    [['Weekly target', 3, 1, 7, 1], ...['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d, i) => [d, i === 0 || i === 3])],
    ([goal, ...days]) => { const n = days.filter(Boolean).length; return ['Days done', n + ' of ' + goal, n >= goal ? 'Weekly target reached' : (goal - n) + ' more to reach your target', n / goal] }],
  budget: ['Monthly spending', 'Change a cost to see what’s left.',
    [['Take-home pay (£)', 2200], ['Rent and bills (£)', 980], ['Food (£)', 275], ['Other spending (£)', 190]],
    ([pay, rent, food, other]) => { const spent = rent + food + other; return [pay < spent ? 'Over budget' : 'Money left', cash(Math.abs(pay - spent)), cash(spent) + ' spent this month', pay ? spent / pay : spent ? 1 : 0, pay < spent] }],
  gym: ['Squat session', 'Last week was 3 × 8 at 80 kg. Try 85 kg.',
    [['Sets', 3, 1, 30, 1], ['Reps per set', 8, 1, 100, 1], ['Weight (kg)', 80, 0, 999, .5]],
    ([s, r, k]) => { const v = round2(s * r * k), diff = round2(v - 1920); return ['Training volume', num(v) + ' kg', s * r + ' reps · ' + (diff === 0 ? 'Same as last week' : num(Math.abs(diff)) + ' kg ' + (diff > 0 ? 'above' : 'below') + ' last week'), v / 1920] }],
  meals: ['Pasta night', 'Adjust the packs in your grocery basket.',
    [['Pasta · £1.20', 1, 0, 20, 1], ['Tomatoes · £0.85', 2, 0, 20, 1], ['Basil · £1.10', 1, 0, 20, 1], ['Parmesan · £2.50', 1, 0, 20, 1]],
    v => { const cost = round2(v.reduce((s, n, i) => s + n * [1.2, .85, 1.1, 2.5][i], 0)); return ['Grocery total', cash(cost), cash(Math.abs(10 - cost)) + (cost > 10 ? ' over' : ' left from') + ' your £10 budget', cost / 10, cost > 10] }],
  trip: ['Weekend away', 'Split one shared booking between friends.',
    [['Booking cost (£)', 360], ['People sharing', 4, 1, 30, 1]],
    ([v, n]) => ['Share per person', cash(v / n), cash(v) + ' split ' + (n === 1 ? 'one way' : n + ' ways') + ', rounded to pennies', 1 / n]],
  home: ['Kitchen reset', 'Tick off a task to update the time left.',
    [['Clear surfaces · 5 min', true], ['Wash dishes · 15 min', false], ['Wipe counters · 5 min', false], ['Mop floor · 10 min', false]],
    v => { const left = v.reduce((a, x, i) => a + (x ? 0 : [5, 15, 5, 10][i]), 0); return ['Time left', left + ' min', left ? v.filter(Boolean).length + ' of 4 tasks done' : 'Kitchen reset complete', 1 - left / 35] }],
  study: ['Practice paper', 'Enter a mark and the maximum score.',
    [['Marks earned', 27], ['Out of', 32, 1, 100000, .01]],
    ([n, total]) => n > total ? ['Check your marks', '—', 'Marks cannot be more than the total.', 0, true] : ['Practice score', num(round2(100 * n / total)) + '%', num(round2(total - n)) + ' marks missed', n / total]],
  wedding: ['Guest list', 'Update an RSVP to check your headcount.',
    [['Alex', 'Yes'], ['Harper', 'Pending'], ['Sam', 'Yes'], ['Jordan', 'No']],
    v => { const n = x => v.filter(y => y === x).length; return ['Confirmed guests', n('Yes') + ' of 4', n('Pending') + ' awaiting reply · ' + n('No') + ' declined', n('Yes') / 4] }],
  orders: ['Craft fair order', 'Enter a sale and its direct costs.',
    [['Sale price (£)', 42], ['Direct costs (£)', 16.5], ['Payment received', true], ['Order sent', false]],
    ([s, c, paid, sent]) => ['Margin after costs', cash(s - c), (paid ? 'Paid' : 'Awaiting payment') + ' · ' + (sent ? 'Sent' : 'Not sent'), s ? (s - c) / s : 0, c > s]],
  content: ['Post performance', 'See how interactions compare with views.',
    [['Views', 1250, 1, 99999999, 1], ['Likes', 60, 0, 99999999, 1], ['Comments', 8, 0, 99999999, 1], ['Shares', 7, 0, 99999999, 1]],
    ([v, l, c, s]) => ['Engagement rate', num(round2((l + c + s) / v * 100)) + '%', num(l + c + s) + ' interactions on ' + num(v) + ' views', (l + c + s) / v]],
  'cafe-menu': ['Coffee and bakery', 'Rename the café and set your prices.',
    [['Café name', 'North Street', 24], ['Flat white (£)', 3.2], ['Croissant (£)', 2.75]],
    ([name, a, b]) => ['Menu preview', name.trim() || 'Your café', 'Flat white ' + cash(a) + ' · Croissant ' + cash(b), null]]
}

// The sample as text. The build writes it into each planner's page, so nothing jumps when the page opens.
function demoHtml(p) {
  const [title, hint, fields, calc] = demos[p.id]
  const field = ([label, v, min = 0, max = 100000, step = .01]) => {
    const input = typeof v === 'boolean' ? `<input type="checkbox" ${v ? 'checked' : ''}>`
      : typeof v === 'number' ? `<input required type="number" inputmode="${step === 1 ? 'numeric' : 'decimal'}" value="${v}" min="${min}" max="${max}" step="${step}">`
      : p.id === 'wedding' ? `<select>${['Pending', 'Yes', 'No'].map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('')}</select>`
      : `<input type="text" maxlength="${min}" value="${v}">`
    return `<label class="${typeof v === 'boolean' ? 'tick' : ''}"><span>${label}</span>${input}</label>`
      + (typeof v === 'number' ? '<p class="wrong" hidden></p>' : '')
  }
  const [label, total, line, ratio] = calc(fields.map(f => f[1]))
  return `<div class="demohead"><b>${title}</b><span class="live-sample">Live sample</span></div>
    <p class="hint">${hint}</p><form>${fields.map(field).join('')}</form>
    <div class="answer" role="status"><span>${label}</span><strong>${total}</strong><small>${line}</small><div class="bar" ${ratio === null ? 'hidden' : ''}><i></i></div>${drawnCheck}</div>
    <p class="fine">Changes here aren’t saved. <button type="button">Start again</button></p>`
}

// Makes the sample for product p work inside root, adding it first if the page does not have it yet.
function mountDemo(root, p) {
  const calc = demos[p.id][3]
  if (!root.children.length) { root.className = 'demo demo-' + p.id; root.innerHTML = demoHtml(p) }
  const form = root.querySelector('form'), out = root.querySelector('.answer'), bar = root.querySelector('.bar')
  form.querySelectorAll('.wrong').forEach((x, i) => { x.id = `wrong-${p.id}-${i}` })
  let finished = null
  // Plain words for what is wrong with a number.
  const problem = el => {
    const v = el.validity
    return v.valid ? '' : v.valueMissing || v.badInput ? 'Type a number here.'
      : v.rangeUnderflow ? `Use ${num(+el.min)} or more.` : v.rangeOverflow ? `Use ${num(+el.max)} or less.`
      : el.step === '1' ? 'Use a whole number.' : el.step === '0.5' ? 'Use steps of 0.5.' : 'Use up to two decimal places.'
  }
  const update = () => {
    const all = [...form.elements], bad = all.find(el => !el.validity.valid)
    for (const el of all) {
      const note = el.closest('label').nextElementSibling, text = problem(el)
      if (!note?.matches('.wrong')) continue
      note.textContent = text; note.hidden = !text
      if (text) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', note.id) }
      else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby') }
    }
    const [label, total, line, ratio, warning] = bad ? ['Check your entry', '—', 'One of the numbers above needs a change.', 0, true]
      : calc(all.map(el => el.type === 'checkbox' ? el.checked : el.type === 'number' ? el.valueAsNumber : el.value))
    out.children[0].textContent = label
    popNumber(out.children[1], total)
    out.children[2].textContent = line
    // The jump into an error shakes once. Typing on while it is still wrong doesn't.
    if (warning && !out.classList.contains('warning') && finished !== null) shake(out)
    out.classList.toggle('warning', !!warning)
    bar.hidden = ratio === null
    bar.firstChild.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`
    // Reaching the weekly target or finishing the chores earns some confetti, once until it is undone.
    const done = (p.id === 'habits' || p.id === 'home') && ratio >= 1
    if (done && finished === false) confetti(out)
    out.classList.toggle('done', done)
    finished = done
  }
  form.oninput = () => { root.classList.add('touched'); update() }
  form.onsubmit = e => e.preventDefault()
  root.querySelector('.fine button').onclick = () => { form.reset(); update() }
  update()
}
