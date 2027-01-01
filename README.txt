Mintfold North shop website (updated 1 January 2027). Live at https://mintfoldnorth.co.uk since 1 January 2027. The preview is at
https://gojo-code-suu.github.io/mintfold-shop/ that anyone with the link can open. Search engines are asked not to list it.

Open index.html to look at it. Nothing to install.
What was done, tested and is left to do: HANDOVER.md, and in full PROJECT_LOG.md, in the Mintfold North folder on the owner's PC (not on GitHub).
This folder is the only copy to work in. Save changes to GitHub from here: github.com/Gojo-code-suu/mintfold-shop (public).
Every push to main updates the preview.

index.html          the front page. Edit by hand, except the parts marked "made by the build".
planner pages       mintfold-one.html and the other eleven, terms.html, privacy.html, 404.html, robots.txt,
                    site.webmanifest and _headers. Made by mintfold-shop-build.js, so edit that file, not these.
products.js         names, prices, page names, Payhip keys, descriptions and search words. Change prices here AND on Payhip.
demos.js            the working samples
moves.js            the small animations: text swaps, numbers, shakes, messages, confetti, opening panels
shop.js, home.js    scripts for every page, and for the front page only
theme.js, theme.css browser preferences, theme control, sound and palettes. Keep theme.js in the head before styles.
choices.js          the question about visit counts, and the counting itself
laptop.js           the detailed 3D laptop on the front page, already packed. home.js adds it once the page has loaded. Its source is
                    laptop-source/look-2-laptop.src.js. After changing it, run npm install and npm run build in laptop-source.
showroom.css        the look of the big 3D opening
lenis.js            smooth mouse-wheel scrolling (Lenis, MIT License)
shop.css            the look
img                 pictures of the planners on the 3D laptop (names with laptop or detail), img/screens for the laptop's screen,
                    img/props for the small 3D objects on phones and img/share for link previews.
                    img/ui has photos of the real planners. Whenever the downloads change, run laptop-source/planner-shots.mjs first
                    (it makes img/ui, img/screens and the phones in img/props), then laptop-source/look-2-pictures.mjs.
                    img/shop has the same five photos as each Payhip page, made by laptop-source/shop-photos.py.
look-2              only sends people on to the same page of the shop. The owner shared links to it, so keep it. Made by the build.
not used any more   desk.js, img/desk, stills.mjs, share.mjs and desk.src.js (the 3D desk of the version before), laptop-source/laptop.src.js,
                    and the older pictures in img (names with hero, glow, lid or collection). Kept on purpose.
                    Don't delete them without asking the owner. The whole earlier version is on the branch claude-version.
icons, favicon.ico  the Mintfold logo as browser and phone icons, redrawn from 01-Brand
fonts               Instrument Serif and Instrument Sans, under the SIL Open Font License

After changing products.js, run this in this folder (it needs Node.js):
    node mintfold-shop-build.js

GOING LIVE at https://mintfoldnorth.co.uk, or updating it, only after the owner says yes
1. In mintfold-shop-build.js set TRADER to the seller's name and address. UK rules normally want both shown.
2. Make the folder to upload, outside this one:  node laptop-source/make-launch-folder.cjs <new empty folder>
   It builds a copy with --launch, which lets search engines in and starts the visit counts, and leaves out what the site doesn't use.
3. In the owner's Cloudflare account, upload that folder to a Pages project. The project is mintfold-north: for an update, open it and choose Create deployment.
4. The address is already connected to it (both mintfoldnorth.co.uk and www, done 1 January 2027).
5. Check that http:// goes to https://, and try www, a wrong address, a link preview and one Buy button.

No passwords or keys belong in these files. The Payhip keys in products.js are public product addresses, not secrets.
