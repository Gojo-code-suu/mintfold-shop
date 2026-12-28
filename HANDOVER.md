# Mintfold North shop: where things stand

Read this before you change anything. Update it in the same commit as every change.

**Last updated:** 28 December 2026, by Claude

## Now

- The shop is **not launched**. The owner wants the look improved first. A full rebuild of the look went in on 28 December and awaits their opinion.
- **Start from a fresh pull.** The history of `main` was rewritten on 28 December with the owner's yes, to remove a private email address. Never push a copy made before that.
- Commit with a GitHub no-reply address, never a personal one.
- There's a preview at https://gojo-code-suu.github.io/mintfold-shop/, which the owner asked for. Anyone with the link can open it. Every push to `main` updates it, so check your work before you push.
- This repository is public. Never commit private details, passwords or customer information.
- mintfoldnorth.co.uk isn't connected to anything. Every page asks search engines not to list it, and visits aren't counted.
- All code changes happen in this repository, on `main`. The owner's PC has the same folder open in VS Code.
- The full history is in `PROJECT_LOG.md` and `Mintfold-North-Project.md`. Both are on the owner's PC, one folder up, and aren't on GitHub. If you can't open them, add your notes here.

## Latest changes

| When (UK) | Who | What |
| --- | --- | --- |
| 28 Dec 2026, 14:20 | Claude | The owner asked for `look-2/` to be brought up to date. It now shows the 11 planners on sale (Edition 4) in pictures and wording, and its opening laptop is a detailed 3D model (`look-2/laptop.js`, made from `laptop-source/look-2-laptop.src.js` with esbuild). The layout, colours and scroll scenes are unchanged. The first, simpler laptop stays as the fallback when there's no graphics chip or the model runs slowly. Pages are made by `node look-2/look-2-build.js`; pictures by `laptop-source/look-2-pictures.mjs`. The main version was not changed. Not tested on a real phone or in Safari. |
| 28 Dec 2026, 14:05 | Claude | Added `look-2/`, a frozen copy of ChatGPT's 3D version (commit a79339d), so the owner can ask people which look is better. It's at https://gojo-code-suu.github.io/mintfold-shop/look-2/ and is hidden from search engines. Its Buy buttons are real. Before launch, take the folder out unless that look wins. |
| 28 Dec 2026, 09:55 | Claude | The Edition 4 planners went on Payhip at 09:45, so `edition-4` is now part of `main`. The planner files haven't changed since the photos were taken. Previous version 12459c3. |
| 28 Dec 2026, 06:00 | Claude | Made on the branch `edition-4`. New photos of all 11 planners from the Edition 4 files, and new wording to match them: names and words for each page under “Look inside”, what's inside, saving, moving to another device, phones, terms, and a question about bringing in old entries. The laptop on the desk now shows each planner's own Day, Sunset or Night look. New still pictures and share pictures. All 11 Payhip links are unchanged. Checked in Chrome only: 51 interaction checks, 162 page, size and mode combinations, axe on 15 pages, slow internet, Lighthouse. Phones were emulated. Not tested: Safari, real phones, payments. |
| 28 Dec 2026, 05:45 | Claude | On phones, the pictures under “Look inside” can now be scrolled with a keyboard, and each has a name for screen readers. axe finds no problems on all 15 pages at 390 and 1366 wide, and the 51 interaction checks still pass. |
| 28 Dec 2026, 02:55 | Claude | Rebuilt the look of the whole shop. The front page opens on a 3D desk (desk.js, three.js) whose laptop shows any of the 11 planners, with a still picture for slow devices, no WebGL and reduced motion. Day, Sunset and Night kept, with new Sunset and Night colours. All 11 free samples are on the front page. Planner pages now have photos of every tab, on computer and phone, taken from the real downloads. Wording on saving, devices and moving progress comes from one place (`facts` in the build script) and was checked against the 11 downloads. All 11 Payhip links are unchanged, and it's still hidden from search engines. Checked in Chrome only: 51 interaction checks, 6 pages at 9 widths in 3 modes, fast clicking, slow internet, no WebGL, no JavaScript. Phones were emulated. Not tested: Safari, real phones, payments. Previous version a79339d. |
| 28 Dec 2026 | Codex | Applied a glass finish in Day, Sunset and Night across the shop. The shared screen tokens and shop rules are at the end of theme.css. Frosted navigation, scroll controls, filters, product cards, editable samples, purchase bars and help pages use the existing palettes. Keep the laptop screen on its own layer to avoid a seam during rotation. Chrome and Edge passed local checks on all 15 pages at 320, 390, 768, 1024 and 1366 CSS px with each mode, plus search, mobile menu, FAQ, Budget sample edit and reset, remembered mode, laptop spin and scene changes. Phone layouts were emulated. No payments tested. Product photography, links and launch state unchanged. Private downloads have separate styling in the private workspace and remain off GitHub. No Payhip replacement. Pull main before editing the older PC checkout. Recovery point 59817d89. |
| 28 Dec 2026 | Codex | Added the Day, Sunset and Night switcher to all 15 shop pages. The generator owns the shared SVG markup, theme.js restores mintfold-theme and mintfold-theme-sound before styling and handles keyboard, tap and optional Web Audio feedback (off by default). theme.css sets palettes, animation and reduced motion. shop.css switches to menu navigation at 1100px. Updated the privacy notice and built without --launch. Tested all 3 selections on each page at 390 and 1440 in Chrome, 14 header sizes, touch emulation, keyboard, saved preferences, unavailable storage, menu, search, sample edits, scroll scenes and unchanged checkout targets. No physical device, Safari, payment or 60fps guarantee. No changes to the downloadable products, photography or Payhip. Recovery point 261c7ef6. The PC checkout is still at 9a7bff3 and read-only here. Pull main and mirror notes to the private logs when writable. |
| 27 Dec 2026, 02:21 | ChatGPT | Owner requested the original product backgrounds. Removed the catalogue photo overlays and associated sizing overrides from showroom.css. The original shop.css gradients and laptop sizing apply again to all 11 cards. Bumped index.html stylesheet version to 8. The unused collection-studio.jpg is no longer requested by the site. Spin, mobile hero, performance changes and Payhip links preserved. Recovery point 7344aa9. Local logs still read-only here. |
| 27 Dec 2026, 02:16 | ChatGPT | Owner reported lag. home.js caches geometry until resize, smooths touch progress by elapsed time, guards overlapping replays, skips unchanged scene updates and stops below the stage. showroom.css groups keys on one plane, replaces dynamic reflection and blur, and limits layer promotion to the visible stage. index.html adds a separate sunset layer and refreshes asset versions. Simulated spin, replay, drag, 500 scroll steps, resize, offscreen return and reduced motion passed at both breakpoints. Kept timing, full-height layout, photos, links and checkout. No on-device frame rate claim. Recovery f8c1099. Local logs remain read-only in this session. |
| 27 Dec 2026, 02:11 | ChatGPT | Owner reported a white bottom strip on phones and requested slower motion. index.html uses viewport-fit=cover and a matching theme colour. showroom.css uses a dark canvas, dynamic viewport height, safe-area offsets and a fixed 300svh of scroll travel across three transitions (previously 210svh on phones). home.js slows intro to 3.6s, replay to 2.7s and desktop scene jumps to 1.25s. Simulated angle, scene positions with toolbar height changes and reduced motion checks passed. No photo, checkout or domain changes. Restore point 0964e4a. Local logs still read-only here. |
| 27 Dec 2026, 02:07 | ChatGPT | Tested eda6ec3 on Pages. Drag rotated the laptop and returned it to its initial angle without vertical page movement or logged errors. Intro, drag, return and reduced motion passed simulated phone and desktop logic checks. A 360×800 capture showed a diagonal seam. Lifted the display 1px above the bezel and refreshed the CSS version. Physical phone and Safari still untested. |
| 27 Dec 2026, 02:06 | ChatGPT | Added one 2.4s opening turn after the Habit Tracker image loads, horizontal pointer drag with eased return, and clearer Spin 360° replay. Native vertical scrolling, pinch zoom and reduced motion preserved. Refined phone headline, copy, buttons, progress controls and spacing. Changed home.js, index.html and showroom.css. Owner asked to leave the photos alone. Catalogue, checkout and domain unchanged. Previous revision 0285ead. The two local logs remain outside this session's writable folder. |
| 27 Dec 2026, 02:04 | ChatGPT | Owner requested spin, phone polish and new product photography on the Pages preview. Added a scroll-driven turn into Budget, a 360° replay button, metallic lid with brand mark, phone typography and controls in index.html, home.js and showroom.css. The 11 catalogue tiles use AI-generated lifestyle imagery from img/collection-studio.jpg (~441 KB) behind existing product previews. ID-based positioning keeps images matched when filtering. No paid downloads, checkout URLs, analytics or domain settings changed. Previous version e634cd9. Checked Pages 0331aea at 1280×720: rear logo, direct 360° replay returning in place, A–Z sort and all 11 ID/photo positions, 11 Payhip links, no logged errors. Reviewed 375×812 mobile homepage capture. No real device or transaction test. Pull main before editing and mirror these notes into both local logs when writable. |
| 27 Dec 2026, 01:52 | ChatGPT | GitHub Pages rendered the new design. Found inherited picture display and nested scrolling issues at 1280×720. Set picture to block, clipped the stage, loosened heading spacing and adjusted short landscape layouts. All 11 checkout URLs preserved. Verified 56945d8 on Pages: all four scenes at 1280×720, correct laptop screens, catalogue jump, 11 buy links, no browser errors. Visually checked the opening scene at 320×568 and 390×844 via mobile captures. Physical touch, Safari and payments untested. No domain or Payhip changes. |
| 27 Dec 2026, 01:49 | ChatGPT | Owner approved the 3D preview for GitHub Pages. Replaced the homepage hero and budget intro in index.html with a scroll-driven CSS laptop, real planner images, four scenes and tap controls. Motion and navigation live in home.js and showroom.css. The previous WebGL loader is retired. choices.js only prompts when a counter is configured. Catalogue, Payhip, noindex and domain unchanged. Recovery point 9a7bff3. |
| 27 Dec 2026, 01:33 | Claude | The preview is on. Tested at its real address in Chromium at 1440 and 390 wide: all 14 pages, the page not found page, https, and the Habit Tracker's Buy button up to the checkout. No payment was made. |
| 27 Dec 2026, 01:28 | Claude | Set up the GitHub Pages preview. The page not found page now works at that address. |
| 27 Dec 2026, 01:21 | Claude | Added this file and `AGENTS.md`. The site's pages didn't change. |
| 27 Dec 2026, 01:15 | Claude | Commit 3fa92c1. Each planner card has its own colour, phones show two planners per row after the first, the menu bar is solid, and the How it works steps have pictures. |
| 27 Dec 2026, 01:10 | Claude | Commit 3889762. First copy of the code on GitHub. |

The 01:15 changes were tested in Chromium at phone, tablet and desktop sizes. They weren't tested in Safari or on a real phone.

## Next

1. When a planner's screens change, rerun `planner-shots.mjs`, `stills.mjs` and `share.mjs`, and check `facts` in the build script and `about` and `tabs` in products.js still match.
2. Look at the preview on a real phone and in Safari.
3. Before launch, the owner fills in the seller details (`TRADER` in `mintfold-shop-build.js`).
4. Launching at mintfoldnorth.co.uk needs the owner's clear yes. The steps are in `README.txt`.

## Rules from the owner

- Don't launch the site, spend money, or change payment accounts without their yes.
- Keep the owner's own name and personal details out of every file and commit.
- Never invent reviews, customers, sales figures or test results.
- Keep one copy of the site. Don't start a second one, and don't delete earlier work. (`look-2/` is there for now because the owner asked for a comparison link.)

## How to change things

- `README.txt` says what each file does.
- Planner pages, terms and privacy are made by `mintfold-shop-build.js`. Edit that file, then run `node mintfold-shop-build.js`. Never add `--launch` before the owner says yes.
- Pull before you start, and push when you finish.
- This file, `AGENTS.md`, `README.txt`, `mintfold-shop-build.js` and `laptop-source` must not be uploaded with the site.
