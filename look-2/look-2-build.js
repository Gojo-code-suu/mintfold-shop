// Makes the pages of look-2, ChatGPT's 3D version of the shop, kept beside the main one so the owner can compare them.
// Run it after changing look-2/products.js or this file:   node look-2/look-2-build.js
// It makes the 11 planner pages, terms and privacy, and refreshes the marked parts of look-2/index.html.
// Do not edit the made pages by hand. The next run replaces them. This version is a preview only and is never built for launch.

// The shop's own address, bought by the owner on 27 December 2026. It ends in a slash.
const ADDRESS = 'https://mintfoldnorth.co.uk/'
// Every page asks search engines to stay away.
const SITE = ''

// Counts visits without cookies, after the visitor says yes. Empty means nothing is counted.
// This is the owner's free GoatCounter account. It only starts in a --launch build, so looking at the private site never counts.
const COUNTER = process.env.COUNTER ?? 'https://mintfoldnorth.goatcounter.com/count'

// UK rules normally want an online trader's own name and a postal address shown. The owner has to decide this
// before going live. Example: 'Jo Smith, trading as Mintfold North, 1 High Street, Town AB1 2CD'
const TRADER = ''

const fs = require('fs'), path = require('path')
const out = __dirname
const write = (name, text) => fs.writeFileSync(path.join(out, name), text)
const products = new Function(fs.readFileSync(path.join(out, 'products.js'), 'utf8') + ';return products')()
// The working samples and the drawn tick come from the site's own scripts, so there is only one copy of each.
const read = name => fs.readFileSync(path.join(out, name), 'utf8')
const demoHtml = new Function(read('moves.js').match(/const drawnCheck = .*/)[0] + '\n' + read('demos.js') + ';return demoHtml')()

const contact = 'https://payhip.com/MintfoldNorth/contact'
const price = p => '£' + p.price.toFixed(2)
const buy = p => 'https://payhip.com/buy?link=' + p.key
const json = x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>\n`
const mark = '<svg viewBox="265 295 773 612" aria-hidden="true"><path fill="currentColor" d="M275 524 460 420V782L275 895ZM479 425 671 536V890L479 778ZM690 532 870 425V471H920V778L690 897ZM889 399h54v51h-54zM945 350h43v41h-43zM990 305h38v36h-38z"/></svg>'
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4C5.8 16.3 3 12.9 3 9.2A4.9 4.9 0 0 1 12 6.6 4.9 4.9 0 0 1 21 9.2C21 12.9 18.2 16.3 12 20.4Z"/></svg>'
const arrow = '<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>'
const copyIcon = '<svg class="swapicon" viewBox="0 0 24 24" aria-hidden="true"><path class="off" d="M9 9h11v11H9zM15 9V4H4v11h5"/><path class="on" d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
const mailIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12.5h-17zM4 6.5l8 6.5 8-6.5"/></svg>'

// Every picture has a small and a large AVIF file, and the older file for browsers that can't open AVIF.
// sizes tells the browser how wide the picture will be, so a phone only downloads the small one.
const picture = ({name, old, w, h, alt, small = 640, large = w, sizes, now}) => `<picture><source type="image/avif" srcset="img/${name}-small.avif ${small}w, img/${name}.avif ${large}w" sizes="${sizes}"><img src="img/${name}.${old}" width="${w}" height="${h}" alt="${alt}" ${now ? 'fetchpriority="high"' : 'loading="lazy"'}></picture>`
const laptop = (p, sizes, now) => picture({name: p.file + '-laptop', old: 'webp', w: 1100, h: 880, large: 1600, alt: `The ${p.name} open on a laptop`, sizes, now})
// The same sentences as on the main version.
const facts = {
  works: 'Best on a computer, in Chrome, Edge or Firefox. The layout changes to fit a phone.',
  saves: 'By itself, in the browser you use. Download a backup from Settings now and then, because clearing your browser’s data clears your entries.',
  move: 'In Settings, save a copy with your entries and send that file to your other device. Devices don’t update each other.',
  phone: 'On Android, open it with Chrome from the Files app. On an iPhone or iPad, Safari can’t open a saved planner, so you’d need another app that runs web page files.',
  get: 'A ZIP file with the planner and a short guide. There’s a filled-in example to look at. It works offline and it’s yours to keep.'
}
const index = fs.readFileSync(path.join(out, 'index.html'), 'utf8')
// Splits a heading so its words can rise one after another.
const words = text => text.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ')
// Hosts drop the .html ending, so addresses given to Google leave it out too.
const address = page => SITE + page.replace(/\.html$/, '')
const icons = `<link rel="icon" href="favicon.ico" sizes="32x32">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
${SITE && COUNTER ? `<meta name="visit-counter" content="${COUNTER}">\n` : ''}${COUNTER || !SITE ? '<meta name="ask-about-visits" content="yes">\n' : ''}`

const meta = ({title, description, page, image, alt, noindex}) => `<title>${title}</title>
<meta name="description" content="${description}">
${noindex || !SITE ? `<meta name="robots" content="noindex${SITE ? '' : ', nofollow'}">\n` : ''}${SITE && !noindex ? `<link rel="canonical" href="${address(page)}">\n<meta property="og:url" content="${address(page)}">\n` : ''}<meta property="og:site_name" content="Mintfold North">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE}img/share/${image}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image">
${icons}`
const home = {title: 'Mintfold North: digital planners you buy once', page: '', image: 'shop',
  description: '11 digital planners and templates from £2.99, best on a computer. Try a working sample of each one free, pay once and download. No account or subscription.',
  alt: 'A green laptop showing the Mintfold North Habit Tracker'}

const footer = `<footer data-tone="dark">
  <p class="big">Mintfold North</p>
  <nav aria-label="All planners">${products.map(p => `<a href="${p.page}">${p.name}</a>`).join('')}</nav>
  <div><a href="${contact}">Contact</a><a href="terms.html">Terms</a><a href="privacy.html">Privacy</a><button type="button" data-choices>Cookie choices</button><a href="https://www.instagram.com/mintfold.north/">Instagram</a><a href="https://www.tiktok.com/@mintfold.north">TikTok</a><p>Photos inside the planners are AI-generated. Payments are handled by Payhip and PayPal.</p></div>
</footer>`

// The bar at the top. On phones the links fold into the menu button.
const switcher = `<div class="sky-control">
      <div class="sky-rail" role="radiogroup" aria-label="Website theme">
        <span class="sky-orb" aria-hidden="true">
          <svg class="sky-sun" viewBox="0 0 40 40">
            <defs><radialGradient id="daylight" cx=".35" cy=".3" r=".75"><stop stop-color="#ffed82"/><stop offset="1" stop-color="#ffaf12"/></radialGradient></defs>
            <circle cx="20" cy="20" r="8" fill="url(#daylight)" stroke="#ffb121"/>
            <path class="sky-rays" d="M20 4v4m0 24v4M4 20h4m24 0h4M8.7 8.7l2.8 2.8m17 17 2.8 2.8m0-22.6-2.8 2.8m-17 17-2.8 2.8"/>
          </svg>
          <svg class="sky-dusk" viewBox="0 0 40 40">
            <defs><linearGradient id="afterglow" x2="0" y2="1"><stop stop-color="#ffe3a1"/><stop offset="1" stop-color="#ff7544"/></linearGradient><clipPath id="skyline"><path d="M0 0H40V24H0Z"/></clipPath></defs>
            <g clip-path="url(#skyline)"><circle cx="20" cy="24" r="10" fill="url(#afterglow)" stroke="none"/></g>
            <path d="M3 24h34"/><path class="sky-waves" d="M9 28h22m-16 4h10"/>
          </svg>
          <svg class="sky-moon" viewBox="0 0 40 40">
            <defs><linearGradient id="moonlight" x2=".8" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#b9a2ff"/></linearGradient></defs>
            <path fill="url(#moonlight)" stroke="none" d="M15 8a13 13 0 1 0 15 17A13 13 0 0 1 15 8Z"/>
            <g fill="currentColor" stroke="none"><path d="M29 3q.6 4.1 4 4.7Q29.6 8.3 29 12q-.6-3.7-4-4.3Q28.4 7.1 29 3"/><circle cx="34" cy="16" r="1.3"/><circle cx="23" cy="14" r="1"/><circle cx="33" cy="29" r=".9"/></g>
          </svg>
        </span>
        <button type="button" role="radio" aria-label="Day" title="Day" data-mode="day" aria-checked="true"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1m0-15.6-2.1 2.1M6.3 17.7l-2.1 2.1"/></svg></button>
        <button type="button" role="radio" aria-label="Sunset" title="Sunset" data-mode="sunset" aria-checked="false" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 16h22M6 16a6 6 0 0 1 12 0M6 20h12M12 4v2M4 8l1.5 1.5M20 8l-1.5 1.5"/></svg></button>
        <button type="button" role="radio" aria-label="Night" title="Night" data-mode="night" aria-checked="false" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3a9.5 9.5 0 1 0 13 13A10 10 0 0 1 8 3Z"/></svg></button>
      </div>
      <button type="button" class="sky-sound" aria-label="Theme sound" aria-pressed="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="muted" d="m16 10 5 5m0-5-5 5"/><path class="audible" d="M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></svg>
        <span>Sound off</span>
      </button>
    </div>`

const header = (home, tone = 'light') => `<header id="bar" class="${tone}">
  <nav aria-label="Main"><a class="brand" href="${home || 'index.html'}">${mark}Mintfold North</a>
    <div class="links" id="links"><a href="${home ? '' : 'index.html'}#planners">Planners</a><a href="${home ? '' : 'index.html'}#try">Try one</a><a href="${home ? '' : 'index.html'}#how">How it works</a><a href="${home ? '' : 'index.html'}#questions">Questions</a><a class="phone" href="${home ? '' : 'index.html'}#saved">Saved <span data-count></span></a><a class="phone" href="${contact}">Contact</a></div>
    ${switcher}
    <button class="menu" type="button" aria-expanded="false" aria-controls="links" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16"/><path d="M4 16h16"/></svg></button></nav>
  <div class="quick"><a class="savedlink" href="${home ? '' : 'index.html'}#saved">${heart}Saved <span data-count></span></a><a href="${contact}">Contact</a></div>
</header>`

const layout = ({head, body, tone, scripts = ''}) => `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
${head}<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#fcfaf5">
<script src="theme.js"></script>
<link rel="stylesheet" href="shop.css?v=2">
<link rel="stylesheet" href="theme.css?v=2">
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
${header('', tone)}
${body}
${footer}
${scripts}<script src="lenis.js"></script>
<script src="moves.js"></script>
<script src="shop.js"></script>
<script src="choices.js"></script>
</body>
</html>
`
const crumbs = steps => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${steps.map(([name, href]) => `<li>${href ? `<a href="${href}">${name}</a>` : `<span aria-current="page">${name}</span>`}</li>`).join('')}</ol></nav>`
const save = p => `<button class="heart" type="button" data-save="${p.id}" aria-pressed="false" aria-label="Save ${p.name}">${heart}</button>`
const card = (p, sizes, shop) => `<article data-id="${p.id}">
      <div class="shelf"><a class="tile" href="${p.page}" tabindex="-1">${laptop(p, sizes)}</a>${save(p)}</div>
      <div class="name"><h3><a href="${p.page}">${p.name}</a></h3><b>${price(p)}</b></div>
      <p>${p.line}</p>${shop ? `
      <div class="row"><a class="btn buy" href="${buy(p)}" aria-label="Buy now: ${p.name}, ${price(p)}">Buy now</a><a class="btn try" href="${p.page}" aria-label="Try it: ${p.name}, free sample">Try it</a></div>` : ''}
    </article>`

for (const p of products) {
  const group = p.group.toLowerCase()
  // Three others to look at: the same group first, then the ones that follow in the list.
  const next = [...products.slice(products.indexOf(p) + 1), ...products.slice(0, products.indexOf(p))]
  const more = [...next.filter(x => x.group === p.group), ...next.filter(x => x.group !== p.group)].slice(0, 3)
  const description = `${p.line} Try a working sample free, then download it for ${price(p)}. Best on a computer.`
  const alt = `The ${p.name} open on a laptop`
  write(p.page, layout({
    head: meta({title: `${p.title} | Mintfold North`, description, page: p.page, image: p.id, alt}) + json({
      '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.line, sku: p.key,
      image: `${SITE}img/share/${p.id}.jpg`, brand: {'@type': 'Brand', name: 'Mintfold North'},
      offers: {'@type': 'Offer', price: p.price.toFixed(2), priceCurrency: 'GBP', availability: 'https://schema.org/InStock', url: address(p.page)}
    }) + (SITE ? json({'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement:
      [['Home', ''], [p.group, 'index.html#' + group], [p.name, p.page]].map(([name, x], i) => ({'@type': 'ListItem', position: i + 1, name, item: address(x)}))}) : ''),
    body: `<main id="main" class="product" data-tone="light" data-product="${p.id}">
  ${crumbs([['Home', 'index.html'], [p.group, 'index.html#' + group], [p.name]])}
  <section class="top">
    <div id="stage" class="panel">${laptop(p, '(max-width:640px) 136vw, (max-width:960px) 112vw, 70vw', true)}${save(p)}<div class="demo demo-${p.id}">${demoHtml(p)}</div></div>
    <div class="intro"><h1 class="rise">${words(p.name)}</h1><p>${p.about}</p></div>
    <div class="about">
      <p class="needs"><b>Best on a computer,</b> in Chrome, Edge or Firefox. The layout fits a phone too, but an iPhone needs another app to open the file. On your phone now? Buy here, then open the download link from your receipt email on your computer.</p>
<div class="later"><span id="later">Not ready? Send it to my computer</span>
        <div class="plus" data-fallback="https://payhip.com/b/${p.key}"><div class="goo" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="more-ways" id="ways"><a class="mail" href="#" aria-label="Email this page to myself">${mailIcon}</a><button class="copy" type="button" aria-label="Copy the link">${copyIcon}</button></div>
          <button class="opens" type="button" aria-expanded="false" aria-controls="ways" aria-describedby="later" aria-label="Show ways to send it"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div></div>
    </div>
    <div class="paybar"><b>${price(p)}</b><span>Pay once with PayPal or card.<span class="wide"> No account needed. <a href="terms.html#cancel">Refunds</a></span></span><a class="btn buy" href="${buy(p)}" aria-label="Buy now: ${p.name}, ${price(p)}">Buy now</a></div>
  </section>
  <section class="inside">
    ${picture({name: p.file + '-detail', old: 'jpg', w: 1100, h: 1100, sizes: '(max-width:960px) 100vw, 50vw', alt: `Another page of the ${p.name}, filled in with an example`})}
    <div>
      <h2>What’s inside</h2>
      <ul>${p.tabs.map(([name]) => `<li>${name}</li>`).join('')}<li>My Progress</li></ul>
      <p>You get a ZIP file to keep. It works offline and there’s no subscription. The planner saves by itself in your browser, so download a backup from Settings now and then. <a href="index.html#questions">Questions before you buy</a></p>
    </div>
  </section>
  <section class="more">
    <div class="head"><h2>You might also like</h2></div>
    <div class="cards">${more.map(x => card(x, '(max-width:640px) 100vw, (max-width:960px) 50vw, 33vw')).join('')}</div>
    <a class="seeall" href="index.html#planners"><span class="stack" aria-hidden="true">${more.map(x => `<i>${laptop(x, '310px').replace(/alt="[^"]*"/, 'alt=""')}</i>`).join('')}</span><b>See all 11 planners</b>${arrow}</a>
  </section>
</main>`,
    scripts: '<script src="products.js"></script>\n<script src="demos.js"></script>\n'
  }))
}

const legal = ({page, title, description, body, updated = '28 December 2026'}) => write(page, layout({
  head: meta({title: `${title} | Mintfold North`, description, page, image: 'shop', alt: home.alt}),
  body: `<main id="main" class="words" data-tone="light">
  ${crumbs([['Home', 'index.html'], [title]])}
  <h1 class="rise">${words(title)}</h1>
${body}
  <p class="date">Last updated ${updated}</p>
</main>`
}))
const counting = COUNTER || !SITE

// These two pages must match what the shop really does. Change them whenever that changes.
legal({page: 'terms.html', title: 'Terms',
  description: 'What you agree to when you buy a Mintfold North planner: delivery, how you can use it, refunds, and what happens if a file is faulty.',
  body: `  <p class="lead">You pay once, download a file and keep it. We don’t give refunds for a change of mind once your download has started. If a file is faulty, we put it right.</p>
  <h2>Who you’re buying from</h2>
  <p>${TRADER ? TRADER + '. ' : ''}Mintfold North is a small UK shop selling digital planners and templates. The quickest way to reach us is to <a href="${contact}">send a message</a>. We reply within 2 working days.</p>
  <h2>What you get</h2>
  <p>A ZIP file to download. Nothing is posted to you. Ten of the products are planners and one is a menu maker, and they all open in a web browser. They need an up-to-date Chrome, Edge or Firefox that runs downloaded web pages and allows downloads. They’re best on a computer. The layout fits a phone too, but Safari on an iPhone or iPad can’t open a saved planner. Each product’s page lists what’s inside, and you can try a sample before you buy.</p>
  <p>Photos inside the planners are AI-generated. The names, figures and bookings in our pictures and samples are examples.</p>
  <h2>Price and payment</h2>
  <p>Prices are in pounds and you pay once. There’s no subscription. Payhip runs the payment page, and it shows the full total, including any tax, before you pay. Your order is agreed when Payhip confirms your payment.</p>
  <h2>Delivery</h2>
  <p>You can download your file as soon as your payment goes through, and Payhip emails you the link. If it hasn’t arrived within an hour, look in your junk folder, then <a href="${contact}">tell us</a> and we’ll sort it out.</p>
  <h2 id="cancel">If you change your mind</h2>
  <p>These are files you can keep as soon as you’ve paid, so we don’t give refunds for a change of mind once your download has started. The payment page asks you to tick a box to agree to this before you pay. You can try a free sample of every product first.</p>
  <p>If you haven’t started your download, you can still cancel within 14 days of buying, for any reason. <a href="${contact}">Send us a message</a> with the product’s name and the email you paid with. We’ll refund the full price to the way you paid within 14 days of hearing from you.</p>
  <p>You can use these words if you like: “I want to cancel my order for [planner name], bought on [date] with the email [your email]. [Your name], [today’s date].”</p>
  <h2>If something is wrong with the file</h2>
  <p>What you buy must match its description, be of satisfactory quality and be fit for its purpose. If it isn’t, we’ll repair or replace it for free. If we can’t do that within a reasonable time, you can have some or all of your money back. You have these rights even after you’ve downloaded the file, and nothing on this page takes away your legal rights.</p>
  <h2>How you can use it</h2>
  <p>Use it as often as you like, for yourself or your own business, on any phone or computer you own. You can print it and change what’s in it. Please don’t share, resell or give away the files, or sell anything made from the planner itself. Menus you make with the Café Menu are yours to print and use.</p>
  <h2>Looking after your files</h2>
  <p>The planners save by themselves in the browser you use, on that device only. There’s no cloud backup. Clearing your browser’s data, or using a private window, can lose what you typed, so download a backup or save a copy with your entries now and then and keep it somewhere safe.</p>
  <h2>What the planners are not</h2>
  <p>They help you keep track of things. They don’t give financial, medical or legal advice, so check anything important before you rely on it.</p>
  <h2>If things go wrong</h2>
  <p>We’re responsible for losses you could reasonably expect us to cause by breaking these terms or not taking reasonable care, including damage our files cause to your device. We aren’t responsible for losses neither of us could have expected. Nothing here limits our responsibility where the law doesn’t allow it.</p>
  <h2>Complaints and the law</h2>
  <p><a href="${contact}">Tell us</a> first and we’ll try to put it right. These terms follow the law of England and Wales. If you live in Scotland or Northern Ireland, you can also use the courts there. If you live in another country, you keep the consumer rights you have there.</p>
  <p>If we change this page, the version you bought under is the one that counts for that order.</p>`})

legal({page: 'privacy.html', title: 'Privacy', updated: '28 December 2026',
  description: 'What Mintfold North knows about you when you visit this shop, buy a planner or send a message, and how to ask for it to be deleted.',
  body: `  <p class="lead">This website sets no cookies and shows no adverts. We see your details only if you buy something or write to us.</p>
  <h2>Who we are</h2>
  <p>${TRADER || 'Mintfold North, a small UK shop selling digital planners'}. We decide how the details below are used. <a href="${contact}">Send us a message</a> about anything on this page.</p>
  <h2>When you visit</h2>
  <p>The samples run in your own browser, and nothing you type in them or in the search box is sent to us. The company that hosts this website may record basic technical details, such as your IP address, to keep it running and secure.</p>
  <h2 id="browser">What stays in your browser</h2>
  <p>If you save a planner with the heart, your browser remembers it on this device. It also remembers your theme, sound preference and answer about visit counts. We can’t see those choices. They stay until you clear this website’s data in your browser settings.</p>
  <h2>Counting visits</h2>
  ${counting ? `<p>We count visits only if you accept. Then we record which pages are opened and when someone presses Buy, Save, Copy or Email, along with the website you came from and your screen size. The count is kept by GoatCounter, which also works out your country, browser and type of device. It holds your IP address in memory for up to eight hours to do that, and never saves it. It sets no cookies. <a href="https://www.goatcounter.com/help/privacy">Read GoatCounter’s policy</a>.</p>
  <p>The law calls this reason “consent”, and you can take it back at any time. <button class="link" type="button" data-choices>Change your choice</button></p>` : `<p>We don’t count visits at the moment. If we start, we’ll ask you first.</p>`}
  <h2>When you buy</h2>
  <p>Payhip runs the payment page and sends your receipt and download. PayPal takes the payment. We can see your email address, your country, what you bought, what you paid and any name you gave. We never see your full card number. Payhip and PayPal set their own cookies on their pages.</p>
  <p>We use this to deliver your order, help if something goes wrong and keep tax records. The law calls these reasons “contract” and “legal obligation”. Payhip and PayPal also handle your details under their own policies: <a href="https://payhip.com/privacy">Payhip’s</a> and <a href="https://www.paypal.com/uk/legalhub/paypal/privacy-full">PayPal’s</a>. They may use companies outside the UK, and their policies explain how your details are protected there.</p>
  <h2>When you write to us</h2>
  <p>We use your email address and message to reply. The law calls this “legitimate interests”: you asked, and we need your details to answer.</p>
  <h2>What you type in a planner</h2>
  <p>It stays in your own browser and in any copies or backups you save. We can’t see it.</p>
  <h2>How long we keep things</h2>
  <p>Order records are kept for as long as UK tax rules ask, which is at least five years after the 31 January deadline for that tax year. Messages are deleted within a year of being sorted out.</p>
  <h2>Your rights</h2>
  <p>You can ask for a copy of your details, or ask us to correct them, delete them, limit how we use them or pass them on. You can also object to how we use them. It’s free, and we’ll answer within a month. Tax rules may mean we have to keep an order record.</p>
  <p>If you’re unhappy with how we’ve handled your details, tell us first so we can put it right. You can also complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.</p>`})

const swap = (text, name, made) => {
  const parts = text.split(new RegExp(`<!-- ${name} made by the build -->[^]*?<!-- end ${name} -->`))
  if (parts.length !== 2) throw Error(`index.html needs one "${name}" block`)
  return parts.join(`<!-- ${name} made by the build -->\n${made.trim()}\n<!-- end ${name} -->`)
}
const sizes = '(max-width:640px) 100vw, (max-width:960px) 50vw, 33vw'
const grid = products.map((p, i) => card(p, i ? sizes : '(max-width:640px) 100vw, (max-width:960px) 100vw, 66vw', true)).join('\n    ')
let front = index
for (const [name, made] of [['head', meta(home)], ['bar', header('#top', 'dark')], ['planners', grid], ['footer', footer]]) front = swap(front, name, made)
write('index.html', front)
console.log(`Made look-2: ${products.length} planner pages, terms and privacy.`)
