# Verse Drop 📖

A daily Bible memory-verse game. Five verses a day, three missing words each —
drag the words into the blanks to complete the verse. Built on the
[Tap-In USA framework](../Tap-In%20USA/FRAMEWORK.md): static HTML/JS, no build
step, no backend, everything client-side, deployable straight to GitHub Pages.

## How a day plays

| Round | Source | Word bank | Decoys |
|---|---|---|---|
| 1 | Gospels & Acts | 3 words | 0 |
| 2 | Paul's Letters | 3 words | 0 |
| 3 | Letters & Revelation | 4 words | 1 |
| 4 | Psalms & Proverbs | 5 words | 2 |
| 5 | The Pentateuch | 6 words | 3 |

Every round hides exactly 3 words. Scoring is points-up (maptap.gg style, not
golf): **250 per correctly placed word**, **+100** for all three, and a **speed
bonus up to +150** on perfect rounds (full at ≤10s, fading to zero at 70s).
Max 1,000 per round, **5,000 per day**.

Translations: **NIV** (default), **ESV**, **NKJV**, **NLT** — switchable in the
☰ menu; the blanks are re-dealt per translation.

## File map

| File | What it is |
|---|---|
| `index.html` | All markup + CSS. Header, round banner, verse card + word bank, bottom sheets, modals, toast. |
| `game.js` | One IIFE: word engine (tokenize/blank-pick/decoys), drag-and-drop + tap-to-place input, scoring, daily scheduler, storage, share, sheet UI kit. Sections labeled with `── banner comments ──`. |
| `verses.js` | Content pool: `VERSE_TIERS`, 5 tiers × 24 verses of `{ref, context, text:{niv,esv,nkjv,nlt}}`. |
| `tools/fetch_verses.py` | Regenerates `verses.js` from the bolls.life API. Edit its `TIERS` list to add/swap verses, then `python3 tools/fetch_verses.py`. |
| `.claude/launch.json` | Dev server (`python3 -m http.server 8472`) for Claude's browser preview. |

## Framework conventions kept (from Tap-In USA)

- **No build step, no backend** — edit, push, done. localStorage only
  (`versedrop-*-v1` keys; bump the suffix on schema changes).
- **Date-seeded daily content**: `puzzleNumber()` is a pure function of the
  local calendar date (DST-proof); `mulberry32` + `hashStr` + seeded
  Fisher-Yates deal the verses. Same rotation design as Tap-In: each 24-verse
  tier deals every verse exactly once per 24-day cycle, repeat gap ≥ 19 days.
- **Versioned script tags** — `?v=YYYYMMDD` on `verses.js`/`game.js`; bump on
  every push or iOS serves stale JS.
- **Share text** uses a scheme-less URL so iMessage keeps it inline.
- Debug hooks in the console: `__verseSchedule(days)` previews the content
  calendar; `__verseDebug.buildRound(...)` builds any round.

## Content sourcing & the Bible APIs

The pool was fetched with `tools/fetch_verses.py` from
**bolls.life** (`https://bolls.life/get-paralel-verses/`, free JSON, no key),
which carries all four translations. (Note: bolls.life's NIV text matches the
**1984 edition** in places — e.g. 2 Tim 1:7 — not the 2011 revision. Swap in
the official NIV via API.Bible if edition accuracy matters.) The official per-publisher APIs, if you
ever want live text or more volume (all need free API keys):

- **ESV** — [api.esv.org](https://api.esv.org/) (Crossway)
- **NLT** — [api.nlt.to](https://api.nlt.to/) (Tyndale)
- **NIV / NKJV** — [scripture.api.bible](https://scripture.api.bible/)
  (API.Bible; these two translations require publisher approval on the key)

### Copyright

All four translations are copyrighted. Each publisher permits quoting up to
**500 verses** without written permission provided the copyright notice
appears; this app stores 120 verses per translation, well inside that limit.
Required notices:

> Scripture quotations marked NIV are taken from the Holy Bible, New
> International Version®, NIV®. Copyright © 1973, 1978, 1984, 2011 by Biblica,
> Inc.™ Used by permission. All rights reserved worldwide.
>
> Scripture quotations marked ESV are from the ESV® Bible (The Holy Bible,
> English Standard Version®), copyright © 2001 by Crossway. Used by
> permission. All rights reserved.
>
> Scripture quotations marked NKJV are taken from the New King James Version®.
> Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.
>
> Scripture quotations marked NLT are taken from the Holy Bible, New Living
> Translation, copyright © 1996, 2004, 2015 by Tyndale House Foundation. Used
> by permission of Tyndale House Publishers. All rights reserved.

## Deploy (GitHub Pages)

1. Create the repo (e.g. `joe-ray-sites/verse-drop`), push this folder to `main`.
2. Settings → Pages → deploy from `main`, root.
3. On every push: bump the `?v=` query on both script tags in `index.html`.
4. Check builds: `gh api repos/joe-ray-sites/verse-drop/pages/builds/latest --jq .status`
5. If the repo name differs, update `SHARE_URL` at the top of `game.js`.
