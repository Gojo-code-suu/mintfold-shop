Mintfold North shop website (updated 28 December 2026). NOT LAUNCHED. There is a preview at
https://gojo-code-suu.github.io/mintfold-shop/ that anyone with the link can open. Search engines are asked not to list it.

Open index.html to look at it. Nothing to install.
What was done, tested and is left to do: HANDOVER.md, and in full PROJECT_LOG.md, in the Mintfold North folder on the owner's PC (not on GitHub).
This folder is the only copy to work in. Save changes to GitHub from here: github.com/Gojo-code-suu/mintfold-shop (public).
Every push to main updates the preview.

index.html          the front page. Edit by hand, except the parts marked "made by the build".
planner pages       habit-tracker.html and the other ten, terms.html, privacy.html, 404.html, robots.txt,
                    site.webmanifest and _headers. Made by mintfold-shop-build.js, so edit that file, not these.
products.js         names, prices, page names, Payhip keys, descriptions and search words. Change prices here AND on Payhip.
demos.js            the working samples
moves.js            the small animations: text swaps, numbers, shakes, messages, confetti, opening panels
shop.js, home.js    scripts for every page, and for the front page only
theme.js, theme.css browser preferences, theme control, sound and palettes. Keep theme.js in the head before styles.
choices.js          the question about visit counts, and the counting itself
desk.js             the live 3D desk on the front page, already packed. It loads only when someone uses the page. Its source is
                    laptop-source/desk.src.js. After changing it, run npm install and npm run build in laptop-source.
lenis.js            smooth mouse-wheel scrolling (Lenis, MIT License)
shop.css            the look
img                 pictures of the real planners. Each has a small and a large .avif, plus a .webp or .jpg for older browsers.
                    img/share has the link previews, made by laptop-source/share.mjs.
                    img/desk has the still pictures behind the 3D desk, made by laptop-source/stills.mjs.
                    img/ui and img/screens are photos of the real planners, made by laptop-source/planner-shots.mjs.
                    Run that again whenever the downloads change, then stills.mjs and share.mjs.
not used any more   laptop.js, showroom.css, laptop-source/laptop.src.js and the older pictures in img (names with laptop, detail, hero,
                    glow, lid or collection). Kept on purpose. Don't delete them without asking the owner.
icons, favicon.ico  the Mintfold logo as browser and phone icons, redrawn from 01-Brand
fonts               Instrument Serif and Instrument Sans, under the SIL Open Font License

After changing products.js, run this in this folder (it needs Node.js):
    node mintfold-shop-build.js

GOING LIVE at https://mintfoldnorth.co.uk, only after the owner says yes
1. In mintfold-shop-build.js set TRADER to the seller's name and address. UK rules normally want both shown.
2. Run the build with:  node mintfold-shop-build.js --launch
   Without --launch every page tells search engines to stay away. --launch also starts the visit counts.
3. In the owner's Cloudflare account make a Pages project and upload everything here except this file, HANDOVER.md, AGENTS.md,
   mintfold-shop-build.js, laptop-source, .nojekyll, .git, .gitignore and .gitattributes.
4. Add mintfoldnorth.co.uk to that project as its custom domain, and send www.mintfoldnorth.co.uk to it.
5. Check that http:// goes to https://, and try www, a wrong address, a link preview and one Buy button.

No passwords or keys belong in these files. The Payhip keys in products.js are public product addresses, not secrets.
