# Mintfold North shop: where things stand

Read this before you change anything. Update it in the same commit as every change.

**Last updated:** 27 December 2026, 01:21 UK time, by Claude

## Now

- The shop is **private**. The owner hasn't approved going live, and wants the look improved first.
- All code changes happen in this repository, on `main`. The owner's PC has the same folder open in VS Code.
- The full history is in `PROJECT_LOG.md` and `Mintfold-North-Project.md`. Both are on the owner's PC, one folder up, and aren't on GitHub. If you can't open them, add your notes here.

## Latest changes

| When (UK) | Who | What |
| --- | --- | --- |
| 27 Dec 2026, 01:21 | Claude | Added this file and `AGENTS.md`. The site's pages didn't change. |
| 27 Dec 2026, 01:15 | Claude | Commit 3fa92c1. Each planner card has its own colour, phones show two planners per row after the first, the menu bar is solid, and the How it works steps have pictures. |
| 27 Dec 2026, 01:10 | Claude | Commit 3889762. First copy of the code on GitHub. |

The 01:15 changes were tested in Chromium at phone, tablet and desktop sizes. They weren't tested in Safari or on a real phone.

## Next

1. The owner says what they like or dislike about the look. Make those changes first.
2. Before going live, the owner decides what seller name and address the shop shows. UK rules normally want both. `TRADER` in `mintfold-shop-build.js` is empty until then.
3. Going live needs the owner's clear yes. The steps are in `README.txt`.

## Rules from the owner

- Don't put the site online, spend money, or change payment accounts without their yes.
- Keep the owner's own name and personal details out of every file and commit.
- Never invent reviews, customers, sales figures or test results.
- Keep one copy of the site. Don't start a second one, and don't delete earlier work.

## How to change things

- `README.txt` says what each file does.
- Planner pages, terms and privacy are made by `mintfold-shop-build.js`. Edit that file, then run `node mintfold-shop-build.js`. Never add `--launch` before the owner says yes.
- Pull before you start, and push when you finish.
- This file, `AGENTS.md`, `README.txt`, `mintfold-shop-build.js` and `laptop-source` must not be uploaded with the site.
