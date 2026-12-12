# Verse Drop 📖

A daily Bible memory-verse game. Five verses a day, three missing words each —
drag the words into the blanks to complete the verse. Built on the
[Tap-In USA framework](../Tap-In%20USA/FRAMEWORK.md): static HTML/JS, no build
step, no backend, everything client-side, deployable straight to GitHub Pages.

## How a day plays

Each day deals 5 verses — 3 New Testament, 1 Psalms/Proverbs, 1 Pentateuch —
then orders them **most popular → least popular**, so the rounds get harder in
two ways at once: less familiar verses *and* more decoys.

| Round | Verse | Word bank | Decoys |
|---|---|---|---|
| 1 | best-known of the day | 3 words | 0 |
| 2 | | 3 words | 0 |
| 3 | | 4 words | 1 |
| 4 | | 5 words | 2 |
| 5 | least-known of the day | 6 words | 3 |

Popularity is each verse's global "Bible Rank" on
[topverses.com](https://www.topverses.com/bible) (stored in
`tools/topverses_ranks.json`). Over a year, the median rank by round runs
roughly #63 → #232 → #460 → #1,074 → #2,561.

Every round hides exactly 3 words. Scoring is points-up (maptap.gg style, not
golf): **250 per correctly placed word**, **+100** for all three, and a **speed
bonus up to +150** on perfect rounds (full at ≤10s, fading to zero at 70s).
Max 1,000 per round, **5,000 per day**.

Translations: **ESV** (default), **NKJV**, **NLT** — switchable in the ☰ menu;
the blanks are re-dealt per translation. (NIV was dropped in December 2026 — see
Content sourcing below.)

The pool is **450 verses in 5 tiers of 90**. The 270 New Testament verses are
split by popularity into *Best Known*, *Familiar* and *Deeper Cuts* (one verse
from each per day); Psalms & Proverbs and the Pentateuch are their own tiers.
Each tier cycles through all 90 of its verses every 90 days.

## File map

| File | What it is |
|---|---|
| `index.html` | All markup + CSS. Header, round banner, verse card + word bank, bottom sheets, modals, toast. |
| `game.js` | One IIFE: word engine (tokenize/blank-pick/decoys), drag-and-drop + tap-to-place input, scoring, daily scheduler, storage, share, sheet UI kit. Sections labeled with `── banner comments ──`. |
| `verses.js` | **Generated** content pool: `VERSE_TIERS`, 5 tiers × 90 entries of `{ref, group, rank, context, text:{esv,nkjv,nlt}}`. Don't hand-edit. |
| `tools/verse_list.py` | The curated source of truth: every verse ref + its context blurb, per tier. |
| `tools/topverses_ranks.json` | Global topverses.com Bible Rank for every verse in the pool (drives difficulty). Add an entry when adding a verse. |
| `tools/fetch_verses.py` | Builds `verses.js` from `verse_list.py` via the bolls.life API (`python3 tools/fetch_verses.py`). Refuses to write if any text is missing or a tier isn't a multiple of 6. |
| `.claude/launch.json` | Dev server (`python3 -m http.server 8472`) for Claude's browser preview. |

## Framework conventions kept (from Tap-In USA)

- **No build step, no backend** — edit, push, done. localStorage only
  (`versedrop-*-v1` keys; bump the suffix on schema changes).
- **Date-seeded daily content**: `puzzleNumber()` is a pure function of the
  local calendar date (DST-proof); `mulberry32` + `hashStr` + seeded
  Fisher-Yates deal the verses. Same rotation design as Tap-In: each 90-verse
  tier deals every verse exactly once per 90-day cycle, repeat gap ≥ 85 days.
  `SCHEDULE_SEASON` in `game.js` salts the shuffle — bump it to deal a brand-new
  calendar (`s2` = December 2026 expansion, `s3` = popularity ordering).
- **Versioned script tags** — `?v=YYYYMMDD` on `verses.js`/`game.js`; bump on
  every push or iOS serves stale JS.
- **Share text** uses a scheme-less URL so iMessage keeps it inline.
- Debug hooks in the console: `__verseSchedule(days)` previews the content
  calendar; `__verseDebug.buildRound(...)` builds any round.

## Content sourcing & the Bible APIs

**Which verses:** the launch pool (24 per tier) was hand-picked. The December
2026 expansion (+66 per tier) was selected from the popularity rankings at
[topverses.com](https://www.topverses.com/bible) — the overall ranking for the
New Testament tiers, and the per-book rankings for Psalms, Proverbs and the
five books of Moses — then hand-reviewed: skipped narrative fragments,
genealogies, greetings, near-duplicates of verses already in the pool, and a
few verses that read as contentious out of context.

**Text:** fetched by `tools/fetch_verses.py` from **bolls.life**
(`https://bolls.life/get-paralel-verses/`, free JSON, no key).

**Why no NIV:** Biblica (the NIV's publisher) had bolls.life withdraw the NIV —
its API now returns a notice instead of scripture — so there's no licensed free
source, and Verse Drop removed it rather than ship unlicensed text. Players
with NIV saved are moved to ESV automatically. Bringing it back would need an
NIV-approved key from API.Bible.

The official per-publisher APIs, if you ever want live text or more volume
(all need free API keys):

- **ESV** — [api.esv.org](https://api.esv.org/) (Crossway)
- **NLT** — [api.nlt.to](https://api.nlt.to/) (Tyndale)
- **NIV / NKJV** — [scripture.api.bible](https://scripture.api.bible/)
  (API.Bible; these two translations require publisher approval on the key)

### Copyright

All three translations are copyrighted. Each publisher permits quoting up to
**500 verses** without written permission provided the copyright notice
appears; this app stores **458 verses per translation** (450 entries, some
multi-verse) — under the limit, so **keep the pool below 500 verses** when
adding more. Note the publishers' terms also cap quoted scripture as a share of
the whole work, which a scripture game can't really satisfy; if the app grows
beyond a personal project, ask Crossway, Thomas Nelson and Tyndale for
permission. Required notices:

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
