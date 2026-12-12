// Verse Drop — a daily Bible memory-verse game.
// Built on the Tap-In USA framework: static site, no build step, no backend,
// localStorage persistence, date-seeded daily content, GitHub Pages deploy.
(() => {
  // ───────────────────────── Config ─────────────────────────
  const BLANKS = 3;                       // every round hides exactly 3 words
  const CHOICES = [3, 3, 4, 5, 6];        // word-bank size per round (extras are decoys)
  const PTS_WORD = 250;                   // per correctly placed word
  const PTS_PERFECT = 100;                // all-3 bonus
  const PTS_SPEED_MAX = 150;              // full speed bonus at <=10s, fades to 0 at 70s
  const MAX_ROUND = PTS_WORD * BLANKS + PTS_PERFECT + PTS_SPEED_MAX;   // 1000
  const MAX_GAME = MAX_ROUND * 5;                                      // 5000
  const EPOCH = [2026, 8, 1];             // Sep 1 2026 = Verse Drop No. 1
  const SHARE_URL = 'joe-ray-sites.github.io/verse-drop';

  const TRANSLATIONS = [
    { key: 'esv',  tag: 'ESV',  name: 'English Standard Version' },
    { key: 'nkjv', tag: 'NKJV', name: 'New King James Version' },
    { key: 'nlt',  tag: 'NLT',  name: 'New Living Translation' },
  ];

  // Words too small / structural to hide behind a blank.
  const STOPWORDS = new Set(('a an the and or but nor of in on to for with is are was were be been being not no yes '
    + 'he his him she her hers you your yours i my me mine we our ours us they them their theirs it its '
    + 'that this these those who whom whose which what when where why how will shall would should may might must '
    + 'do does did done have has had having so as at by from into unto upon over under out up down off '
    + 'all any each both few more most other some such than too very just there here then now if because while '
    + 'about against between through during before after above below again once am can could o thee thou thy thine ye '
    + 'let lets us also even ever never always whoever whatever anyone everyone').split(/\s+/));
  // Fine words, but hiding the divine name is either trivial or strange — skip
  // them while better candidates exist.
  const DIVINE = new Set(['god', 'lord', 'jesus', 'christ', "god's", "lord's"]);

  // Decoy pool for rounds 3-5: plausible scripture vocabulary. A decoy is never
  // used if the word (or its lowercase form) already appears in the verse.
  const DECOYS = ('mercy glory wisdom strength righteousness holy grace peace truth light faithful rejoice salvation '
    + 'eternal heaven spirit temple prayer shepherd kingdom covenant blessing forgive praise mighty refuge harvest '
    + 'vineyard prophet disciple gentle humble patient courage comfort promise treasure wonder fortress redeem '
    + 'worship offering altar garden river mountain valley desert fire cloud bread water wine lamb lion dove eagle '
    + 'sword shield crown robe gate path rock cornerstone foundation abide behold believe deliver endure exalt '
    + 'follow glorify inherit obey overcome proclaim restore seek serve trust anchor banner joyful risen mercy-seat '
    + 'kindness goodness meek pure clean walk stand run rest peaceful everlasting wondrous throne scepter feast '
    + 'shelter tower lamp scroll seed root branch fruit flock grain honey oil silver gold pearl jewel voice song').split(/\s+/);

  const LOADING_PUNS = [
    'Unrolling the scrolls…',
    'Sharpening the quills…',
    'Counting the jots and tittles…',
    'Trimming the lamp wicks…',
    'Numbering the words…',
  ];

  const ROUND_TERMS = {
    fast:    { t: '⚡ LIGHTNING SCRIBE', subs: ['Word-perfect and quick about it.', 'The ink was still wet and you were done.', 'Recited like you wrote it yourself.'] },
    perfect: { t: '📖 WORD PERFECT', subs: ['Every word right where it belongs.', 'Not one word out of place.', 'The scribes nod in approval.'] },
    two:     { t: '🕯️ SO CLOSE', subs: ['Two of three — one word wandered off.', 'Almost letter-perfect. Almost.', 'One word short of the full verse.'] },
    one:     { t: '🌱 A SEED PLANTED', subs: ['One took root. Water the others.', 'One word found home. Keep at it.', 'A start — the verse will keep.'] },
    zero:    { t: '🌪️ SCRAMBLED SCROLL', subs: ['The words scattered like Babel.', 'Not this time — read it once more and move on.', 'Even the decoys looked confused.'] },
  };

  const RATINGS = [
    { min: 5000, title: 'PERFECT SCROLL', quip: 'All 5,000. Every word, first try, at speed. Selah.' },
    { min: 4500, title: 'SCRIBE OF SCRIBES', quip: 'Barely a stroke of the pen out of place.' },
    { min: 4000, title: 'WORD KEEPER', quip: 'Hidden in your heart, most of it exactly right.' },
    { min: 3250, title: 'FAITHFUL STUDENT', quip: 'Solid work — a few words still wandering the wilderness.' },
    { min: 2500, title: 'STEADY SOJOURNER', quip: 'Halfway up the mountain. The view improves from here.' },
    { min: 1500, title: 'SEED PLANTER', quip: 'Some fell on good soil. Tomorrow, more harvest.' },
    { min: 0,    title: 'STILL IN THE WILDERNESS', quip: 'Forty years is optional. Come back tomorrow.' },
  ];

  // ───────────────────────── Utilities ─────────────────────────
  const $ = (id) => document.getElementById(id);

  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  // Pure function of the local calendar date (no DST/timezone-offset drift), so
  // every player sees the identical verses on a given date.
  function puzzleNumber() {
    const d = new Date();
    const days = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(...EPOCH)) / 86400000;
    return Math.max(1, days + 1);
  }
  function fmtPts(n) { return n.toLocaleString('en-US'); }
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._h);
    toast._h = setTimeout(() => t.classList.remove('show'), 2200);
  }

  // ───────────────────────── Daily content scheduler ─────────────────────────
  // Deterministic from the date alone — same rotation design as Tap-In USA.
  // Each tier's verses are dealt through seeded shuffle-cycles: every verse
  // appears exactly ONCE per cycle (cycle = tier size, 90 days with the current
  // pool), each cycle reshuffles, and the 6-verse block windows guarantee a
  // repeat gap of (tier size - 5) days or more, even across cycle seams.
  // Bump SCHEDULE_SEASON to deal a brand-new calendar (e.g. after a pool change).
  // s1 = launch pool (24/tier); s2 = Dec 2026 expansion (90/tier);
  // s3 = popularity tiers (NT split into best known / familiar / deeper cuts)
  const SCHEDULE_SEASON = 's3';
  function seededOrder(n, seedStr) {
    const idx = Array.from({ length: n }, (_, i) => i);
    const rand = mulberry32(hashStr(seedStr));
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
  }
  function frontVerseIndex(tier, dayNum) {
    const len = VERSE_TIERS[tier].verses.length;
    const b = len % 6 === 0 ? 6 : (len % 2 === 0 ? len >> 1 : len);   // block size
    const base = seededOrder(len, `${SCHEDULE_SEASON}-rot-${tier}-base`);
    const cycle = Math.floor(dayNum / len), pos = dayNum % len;
    const block = Math.floor(pos / b);
    return base[block * b + seededOrder(b, `${SCHEDULE_SEASON}-rot-${tier}-${cycle}-${block}`)[pos % b]];
  }
  // Difficulty follows popularity: one verse is dealt from each tier, then the
  // day's five are ordered most-popular first (lowest topverses rank), so round 1
  // is the best-known verse and round 5 the least known. Ties keep tier order.
  function byPopularity(picks) {
    return picks.map((v, t) => ({ v, t }))
      .sort((a, b) => (a.v.rank - b.v.rank) || (a.t - b.t))
      .map(x => x.v);
  }
  function buildDaily(dayNum) {
    return byPopularity(VERSE_TIERS.map((tier, t) => tier.verses[frontVerseIndex(t, dayNum)]));
  }
  // Practice: a spare verse per tier, reshuffled daily, never today's real verse.
  function buildPractice(dayNum) {
    return byPopularity(VERSE_TIERS.map((tier, t) => {
      const today = frontVerseIndex(t, dayNum);
      const ord = seededOrder(tier.verses.length, `${SCHEDULE_SEASON}-practice-${t}-${dayNum}`);
      return tier.verses[ord.find(i => i !== today)];
    }));
  }

  // ───────────────────────── Word engine ─────────────────────────
  const norm = (s) => s.toLowerCase().replace(/’/g, "'");

  // Split verse text into tokens of {raw, pre, core, post}. `core` is the
  // playable word; pre/post are attached punctuation rendered around a blank.
  function tokenize(text) {
    return text.split(/\s+/).filter(Boolean).map(raw => {
      const m = raw.match(/^([^A-Za-z0-9]*)([A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*)?([^]*)$/);
      return { raw, pre: m[1] || '', core: m[2] || '', post: m[3] || '' };
    });
  }

  // Pick 3 blank positions: prefer meaty words (4+ letters, not stopwords, not
  // the divine name), distinct answers, spread at least 2 tokens apart. Relax
  // pass-by-pass for very short verses.
  function pickBlanks(tokens, rng) {
    const idxs = tokens.map((t, i) => i).filter(i => tokens[i].core);
    const order = idxs.slice();
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const passes = [
      { min: 4, stop: true,  divine: true,  gap: 2 },
      { min: 4, stop: true,  divine: false, gap: 1 },
      { min: 3, stop: false, divine: false, gap: 1 },
      { min: 1, stop: false, divine: false, gap: 0 },
    ];
    const chosen = [];
    for (const p of passes) {
      for (const i of order) {
        if (chosen.length >= BLANKS) break;
        const n = norm(tokens[i].core);
        if (tokens[i].core.length < p.min) continue;
        if (p.stop && STOPWORDS.has(n)) continue;
        if (p.divine && DIVINE.has(n)) continue;
        if (chosen.some(c => norm(tokens[c].core) === n)) continue;
        if (chosen.some(c => Math.abs(c - i) <= p.gap)) continue;
        chosen.push(i);
      }
      if (chosen.length >= BLANKS) break;
    }
    return chosen.sort((a, b) => a - b);
  }

  // Build one playable round: tokens, blank slots, and a shuffled word bank
  // (answers + seeded decoys that don't appear anywhere in the verse).
  function buildRound(verse, r, transKey, seedTag) {
    const text = verse.text[transKey];
    const tokens = tokenize(text);
    const rng = mulberry32(hashStr(`${seedTag}-r${r}-${transKey}`));
    const blankIdxs = pickBlanks(tokens, rng);
    const answers = blankIdxs.map(i => ({
      tokenIdx: i,
      norm: norm(tokens[i].core),
      display: norm(tokens[i].core),
      cap: /^[A-Z]/.test(tokens[i].core),
    }));
    const verseNorms = new Set(tokens.filter(t => t.core).map(t => norm(t.core)));
    const pool = DECOYS.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const decoys = pool.filter(w => !verseNorms.has(w)).slice(0, CHOICES[r] - BLANKS);
    const bank = answers.map(a => a.display).concat(decoys);
    for (let i = bank.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [bank[i], bank[j]] = [bank[j], bank[i]];
    }
    return { verse, tokens, blankIdxs, answers, bank, decoyCount: decoys.length };
  }

  // ───────────────────────── Game state ─────────────────────────
  const state = {
    phase: 'loading',        // play | reveal | done
    round: 0,
    total: 0,
    results: [],             // {ref, correct, pts, squares, fast}
    course: [],              // today's 5 verse entries
    practice: false,
    cur: null,               // active buildRound() output
    startAt: 0,
    rng: null,               // flavor-text rng
  };
  // ESV default. Anyone with a retired choice saved (NIV, dropped Dec 2026) falls back to ESV.
  let transKey = localStorage.getItem('versedrop-trans') || 'esv';
  if (!TRANSLATIONS.some(t => t.key === transKey)) {
    transKey = 'esv';
    localStorage.setItem('versedrop-trans', transKey);
  }
  const transOf = (k) => TRANSLATIONS.find(t => t.key === k);
  const seedTag = () => (state.practice ? 'p' : 'd') + puzzleNumber();

  // ───────────────────────── Board rendering ─────────────────────────
  const slotFills = [null, null, null];    // chip element occupying each slot

  function renderRound() {
    const { tokens, blankIdxs, answers, bank, decoyCount, verse } = state.cur;
    const blankAt = new Map(blankIdxs.map((t, k) => [t, k]));
    $('verse-card').innerHTML = tokens.map((t, i) => {
      if (blankAt.has(i)) {
        // uniform width on purpose — a sized blank would leak the answer's length
        const k = blankAt.get(i);
        return `<span class="vw">${esc(t.pre)}<span class="slot${answers[k].cap ? ' cap' : ''}" data-slot="${k}"></span>${esc(t.post)}</span>`;
      }
      return esc(t.raw);
    }).join(' ');
    $('bank').innerHTML = bank.map((w, i) =>
      `<button class="chip" data-norm="${esc(w)}" data-chip="${i}">${esc(w)}</button>`).join('');
    $('bank-label').textContent = decoyCount === 0
      ? 'DRAG THE WORDS INTO PLACE'
      : `DRAG THE WORDS INTO PLACE — ${decoyCount} ${decoyCount === 1 ? 'DECOY' : 'DECOYS'} IN THE PILE`;
    slotFills.fill(null);
    updateConfirm();

    const roundNo = state.round + 1;
    $('round-label').textContent = `ROUND ${roundNo} OF 5${state.practice ? ' · PRACTICE' : ''}`;
    $('round-tier').textContent = verse.group.toUpperCase();   // rounds are ordered by popularity, so show the verse's own book group
    $('round-prompt').innerHTML =
      `<span class="trans-tag">${transOf(transKey).tag}</span>Complete <b>${esc(verse.ref)}</b> — 3 words missing`;
    gsap.fromTo('#round-banner', { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
    gsap.fromTo('#verse-card', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
    // clearProps: GSAP's inline opacity would otherwise override .chip.used
    gsap.fromTo('#bank .chip', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.04, ease: 'power2.out', clearProps: 'opacity,transform' });
    $('board').scrollTop = 0;
  }

  function slotEl(k) { return $('verse-card').querySelector(`.slot[data-slot="${k}"]`); }
  function firstEmptySlot() {
    for (let k = 0; k < BLANKS; k++) if (!slotFills[k]) return k;
    return -1;
  }
  function placeChip(chip, k) {
    if (slotFills[k]) unplaceSlot(k);
    slotFills[k] = chip;
    gsap.killTweensOf(chip);
    gsap.set(chip, { clearProps: 'opacity,transform' });
    chip.classList.add('used');
    const s = slotEl(k);
    s.classList.add('filled');
    s.textContent = chip.dataset.norm;
    gsap.fromTo(s, { scale: 0.7 }, { scale: 1, duration: 0.25, ease: 'back.out(2.5)' });
    updateConfirm();
  }
  function unplaceSlot(k) {
    const chip = slotFills[k];
    if (!chip) return;
    slotFills[k] = null;
    chip.classList.remove('used');
    gsap.fromTo(chip, { scale: 0.7 }, { scale: 1, duration: 0.25, ease: 'back.out(2)' });
    const s = slotEl(k);
    s.classList.remove('filled');
    s.textContent = '';
    updateConfirm();
  }
  function updateConfirm() {
    const full = slotFills.every(Boolean);
    $('btn-confirm').disabled = !full;
    $('confirm-bar').classList.toggle('show', state.phase === 'play');
  }

  // ── Input: tap a chip to fill the next blank, or drag it onto a blank.
  //    A placed word can be tapped back to the bank, or dragged — off to the
  //    bank, or straight onto another blank. ──
  // Magnet drop zones: a blank catches the word from well outside its visible
  // box, so a near-miss snaps in instead of bouncing back to the bank.
  const MAGNET_PX = 56;
  function nearestSlot(x, y) {
    let best = null, bestD = Infinity;
    document.querySelectorAll('.slot').forEach(s => {
      const r = s.getBoundingClientRect();
      const dx = Math.max(r.left - x, 0, x - r.right);
      const dy = Math.max(r.top - y, 0, y - r.bottom);
      const d = Math.hypot(dx, dy);   // 0 when inside the box
      if (d < bestD) { bestD = d; best = s; }
    });
    return bestD <= MAGNET_PX ? best : null;
  }

  let drag = null;   // {chip, startX, startY, moved, hover, fromSlot}
  function beginDrag(chip, e, fromSlot = null) {
    drag = { chip, startX: e.clientX, startY: e.clientY, moved: false, hover: null, fromSlot };
    try { e.target.setPointerCapture(e.pointerId); } catch {}
  }
  $('bank').addEventListener('pointerdown', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip || state.phase !== 'play' || chip.classList.contains('used')) return;
    beginDrag(chip, e);
  });
  $('verse-card').addEventListener('pointerdown', (e) => {
    if (state.phase !== 'play') return;
    const s = e.target.closest('.slot');
    if (s && s.classList.contains('filled')) beginDrag(slotFills[+s.dataset.slot], e, +s.dataset.slot);
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 8) {
      drag.moved = true;
      if (drag.fromSlot !== null) unplaceSlot(drag.fromSlot);   // lift the word out of its blank
      gsap.killTweensOf(drag.chip);
      gsap.set(drag.chip, { clearProps: 'opacity,transform' });
      const r = drag.chip.getBoundingClientRect();
      drag.w = r.width; drag.h = r.height;
      drag.chip.classList.add('dragging');
    }
    if (drag.moved) {
      drag.chip.style.left = (e.clientX - drag.w / 2) + 'px';
      drag.chip.style.top = (e.clientY - drag.h - 14) + 'px';   // above the finger
      const slot = nearestSlot(e.clientX, e.clientY - drag.h / 2 - 14);
      if (drag.hover && drag.hover !== slot) drag.hover.classList.remove('hover');
      drag.hover = slot;
      if (slot) slot.classList.add('hover');
    }
  });
  const endDrag = (e) => {
    if (!drag) return;
    const { chip, moved, hover, fromSlot } = drag;
    if (hover) hover.classList.remove('hover');
    chip.classList.remove('dragging');
    chip.style.left = chip.style.top = '';
    if (state.phase === 'play') {
      if (moved && hover) placeChip(chip, +hover.dataset.slot);
      else if (!moved) {
        if (fromSlot !== null) unplaceSlot(fromSlot);           // tap a filled blank → back to the bank
        else {
          const k = firstEmptySlot();
          if (k >= 0) placeChip(chip, k);
          else toast('All blanks are full — tap one to swap it out');
        }
      }
      // moved && !hover: dropped in the open — the word is already back in the bank
    }
    drag = null;
  };
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);

  // ───────────────────────── Round flow ─────────────────────────
  function startRound() {
    state.phase = 'play';
    hidePeeks();
    state.cur = buildRound(state.course[state.round], state.round, transKey, seedTag());
    renderRound();
    state.startAt = Date.now();
  }

  function speedBonus(secs) {
    return Math.round(PTS_SPEED_MAX * Math.min(1, Math.max(0, (70 - secs) / 60)));
  }

  function sealVerse() {
    if (state.phase !== 'play' || !slotFills.every(Boolean)) return;
    state.phase = 'reveal';
    $('confirm-bar').classList.remove('show');
    const secs = (Date.now() - state.startAt) / 1000;
    const { answers, verse } = state.cur;

    let correct = 0;
    const squares = [];
    answers.forEach((a, k) => {
      const s = slotEl(k);
      const ok = slotFills[k].dataset.norm === a.norm;
      s.classList.add(ok ? 'ok' : 'bad');
      squares.push(ok ? '🟩' : '🟥');
      if (ok) correct++;
      else gsap.delayedCall(0.9, () => {   // flip wrong slots to the real word
        s.textContent = a.display;
        s.classList.remove('bad');
        s.classList.add('fixed');
        gsap.fromTo(s, { scale: 0.7 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
      });
    });

    const perfect = correct === BLANKS;
    const bonus = perfect ? PTS_PERFECT + speedBonus(secs) : 0;
    const pts = PTS_WORD * correct + bonus;
    const fast = perfect && speedBonus(secs) >= 100;
    const prevTotal = state.total;
    state.total += pts;
    state.results.push({ ref: verse.ref, correct, pts, squares: squares.join(''), fast });

    const term = fast ? ROUND_TERMS.fast
      : perfect ? ROUND_TERMS.perfect
      : correct === 2 ? ROUND_TERMS.two
      : correct === 1 ? ROUND_TERMS.one
      : ROUND_TERMS.zero;
    $('res-term').textContent = term.t;
    $('res-term').classList.toggle('bad', correct <= 1);
    $('res-sub').textContent = term.subs[Math.floor(state.rng() * term.subs.length)];
    $('res-placed').textContent = `${correct} / ${BLANKS}`;
    $('res-bonus').textContent = bonus ? `+${bonus}` : '—';
    $('res-pts').textContent = fmtPts(pts);
    $('res-verse').textContent = verse.text[transKey];
    $('res-ref').textContent = `${verse.ref} (${transOf(transKey).tag})`;
    $('res-context').textContent = `💡 ${verse.context}`;
    const nextLabel = state.round === 4 ? 'See the Scorecard 🏆' : 'Next Verse →';
    $('btn-next').textContent = nextLabel;
    $('btn-next-mini').textContent = nextLabel;
    $('result-peek-info').textContent = `${squares.join('')} · ${fmtPts(pts)}`;
    resultMin = false;
    gsap.set('#result-peek', { y: '110%' });
    gsap.to('#result-sheet', { y: '0%', duration: 0.55, delay: 1.1, ease: 'power3.out' });
    animateScore(prevTotal, state.total);
  }

  function animateScore(from, to) {
    const obj = { v: from };
    gsap.to(obj, {
      v: to, duration: 0.8, delay: 1.2, ease: 'power1.out',
      onUpdate: () => { $('total-score').textContent = fmtPts(Math.round(obj.v)); },
    });
  }

  function nextRound() {
    gsap.to('#result-sheet', { y: '110%', duration: 0.4, ease: 'power2.in' });
    gsap.to('#result-peek', { y: '110%', duration: 0.25, ease: 'power2.in' });
    resultMin = false;
    state.round++;
    if (state.round >= 5) { finishGame(); return; }
    setTimeout(startRound, 350);
  }

  function finishGame() {
    state.phase = 'done';
    if (!state.practice) saveDailyResult();
    renderFinal();
    $('round-label').textContent = state.practice ? 'PRACTICE COMPLETE' : 'GAME COMPLETE';
    $('round-tier').textContent = '📖 WELL DONE';
    $('round-prompt').innerHTML = state.practice
      ? 'Practice is free — the daily game is the one that counts.'
      : 'Today’s verses are sealed. New set at <b>midnight</b> — practice (☰) is always open.';
    finalMin = false;
    gsap.set('#final-peek', { y: '110%' });
    gsap.to('#final-sheet', { y: '0%', duration: 0.6, delay: 0.5, ease: 'power3.out' });
  }

  function renderFinal() {
    const rating = RATINGS.find(r => state.total >= r.min);
    $('final-title').textContent = `${rating.title} — ${fmtPts(state.total)}`;
    $('final-quip').textContent = rating.quip;
    $('final-peek-info').textContent = `📖 ${rating.title} · ${fmtPts(state.total)}`;

    let rows = `<tr><th>RD</th><th>VERSE</th><th>WORDS</th><th style="text-align:right">PTS</th></tr>`;
    state.results.forEach((r, i) => {
      rows += `<tr><td>${i + 1}</td><td>${esc(r.ref)}</td><td class="sq">${r.squares}${r.fast ? '⚡' : '🐌'}</td><td class="pts">${fmtPts(r.pts)}</td></tr>`;
    });
    rows += `<tr class="total"><td colspan="3">TOTAL${state.practice ? ' (practice)' : ''}</td><td class="pts">${fmtPts(state.total)} / ${fmtPts(MAX_GAME)}</td></tr>`;
    $('final-table').innerHTML = rows;

    if (state.practice) {
      $('streak-line').textContent = 'Practice games don’t count. But the verses still do.';
    } else {
      const stats = loadStats();
      $('streak-line').innerHTML =
        `🔥 Streak: ${stats.streak || 1} day${(stats.streak || 1) === 1 ? '' : 's'} · 🏆 Best: ${fmtPts(stats.best || state.total)}` +
        `<br><span id="countdown"></span>`;
      tickCountdown();
    }
  }

  function tickCountdown() {
    const el = $('countdown');
    if (!el) return;
    const now = new Date();
    const mid = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const mins = Math.max(0, Math.round((mid - now) / 60000));
    el.textContent = `⏳ Verse Drop No. ${puzzleNumber() + 1} in ${Math.floor(mins / 60)}h ${mins % 60}m`;
    clearTimeout(tickCountdown._h);
    tickCountdown._h = setTimeout(tickCountdown, 30000);
  }

  // ───────────────────────── Storage ─────────────────────────
  const KEY_STATS = 'versedrop-stats-v1';
  const KEY_TODAY = 'versedrop-today-v1';
  function loadStats() {
    try { return JSON.parse(localStorage.getItem(KEY_STATS)) || {}; } catch { return {}; }
  }
  function saveDailyResult() {
    const stats = loadStats();
    const today = todayKey();
    if (stats.lastDate !== today) {
      const yest = new Date(); yest.setDate(yest.getDate() - 1);
      const yKey = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, '0')}-${String(yest.getDate()).padStart(2, '0')}`;
      stats.streak = (stats.lastDate === yKey) ? (stats.streak || 0) + 1 : 1;
      stats.maxStreak = Math.max(stats.maxStreak || 0, stats.streak);
      stats.lastDate = today;
      stats.played = (stats.played || 0) + 1;
      stats.sum = (stats.sum || 0) + state.total;
      stats.perfect = (stats.perfect || 0) + state.results.filter(r => r.correct === BLANKS).length;
      stats.best = Math.max(stats.best || 0, state.total);
    }
    localStorage.setItem(KEY_STATS, JSON.stringify(stats));
    localStorage.setItem(KEY_TODAY, JSON.stringify({ date: today, results: state.results, total: state.total, trans: transKey }));
  }

  // ───────────────────────── Share ─────────────────────────
  function shareCard() {
    // scheme-less on purpose: messaging apps keep it inline-clickable text
    // instead of expanding it into a rich link-preview card
    const lines = [
      `📖 Verse Drop No. ${puzzleNumber()}${state.practice ? ' (practice)' : ''} · ${transOf(transKey).tag}`,
      ...state.results.map(r => `${r.squares}${r.fast ? '⚡' : '🐌'} ${fmtPts(r.pts)}`),
      `TOTAL ${fmtPts(state.total)} / ${fmtPts(MAX_GAME)}`,
      SHARE_URL,
    ];
    const text = lines.join('\n');
    if (navigator.share) {
      navigator.share({ text }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(text).then(
        () => toast('Score copied — go encourage the group chat 📖'),
        () => toast('Could not copy — screenshot it like it’s 2009')
      );
    }
  }

  // ───────────────────────── Bottom sheets (Tap-In kit) ─────────────────────────
  let resultMin = false, finalMin = false;
  function minimizeResult() {
    if (state.phase !== 'reveal' || resultMin) return;
    resultMin = true;
    gsap.killTweensOf('#result-sheet');
    gsap.to('#result-sheet', { y: '110%', duration: 0.35, ease: 'power2.in' });
    gsap.fromTo('#result-peek', { y: '110%' }, { y: '0%', duration: 0.3, delay: 0.15, ease: 'power2.out' });
  }
  function restoreResult() {
    if (!resultMin) return;
    resultMin = false;
    gsap.to('#result-peek', { y: '110%', duration: 0.25, ease: 'power2.in' });
    gsap.to('#result-sheet', { y: '0%', duration: 0.4, ease: 'power3.out' });
  }
  function minimizeFinal() {
    if (state.phase !== 'done' || finalMin) return;
    finalMin = true;
    gsap.killTweensOf('#final-sheet');
    gsap.to('#final-sheet', { y: '110%', duration: 0.35, ease: 'power2.in' });
    gsap.fromTo('#final-peek', { y: '110%' }, { y: '0%', duration: 0.3, delay: 0.15, ease: 'power2.out' });
  }
  function restoreFinal() {
    if (!finalMin) return;
    finalMin = false;
    gsap.to('#final-peek', { y: '110%', duration: 0.25, ease: 'power2.in' });
    gsap.to('#final-sheet', { y: '0%', duration: 0.4, ease: 'power3.out' });
  }
  function hidePeeks() {
    resultMin = false; finalMin = false;
    gsap.set('#result-peek', { y: '110%' });
    gsap.set('#final-peek', { y: '110%' });
  }
  function enableSheetDrag(sheetId, onDismiss) {
    const sheet = $(sheetId);
    const zone = sheet.querySelector('.grip-zone');
    let startY = null, dy = 0, dragging = false;
    zone.addEventListener('pointerdown', (e) => {
      dragging = true; startY = e.clientY; dy = 0;
      try { zone.setPointerCapture(e.pointerId); } catch {}
    });
    zone.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dy = Math.max(0, e.clientY - startY);
      gsap.set(sheet, { y: dy });
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      if (dy > 60) onDismiss();
      else gsap.to(sheet, { y: 0, duration: 0.25, ease: 'power2.out' });
      dy = 0;
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
  }

  // ───────────────────────── Translation & stats UI ─────────────────────────
  function renderTransList() {
    $('trans-list').innerHTML = TRANSLATIONS.map(t =>
      `<div class="trans-row${t.key === transKey ? ' sel' : ''}" data-trans="${t.key}">
        <span>${t.tag}<span class="sub">${t.name}</span></span><span class="tick">✓</span>
      </div>`).join('');
    $('mi-trans-sub').textContent = `${transOf(transKey).tag} — ${transOf(transKey).name}`;
  }
  $('trans-list').addEventListener('click', (e) => {
    const row = e.target.closest('.trans-row');
    if (!row || row.dataset.trans === transKey) return;
    transKey = row.dataset.trans;
    localStorage.setItem('versedrop-trans', transKey);
    renderTransList();
    if (state.phase === 'play') {   // rebuild the live round in the new translation
      startRound();
      toast(`Switched to the ${transOf(transKey).tag}`);
    }
  });

  function openStats() {
    const s = loadStats();
    $('st-played').textContent = s.played || 0;
    $('st-streak').textContent = s.streak || 0;
    $('st-max').textContent = s.maxStreak || 0;
    $('st-best').textContent = s.best ? fmtPts(s.best) : '—';
    $('st-avg').textContent = s.played ? fmtPts(Math.round(s.sum / s.played)) : '—';
    $('st-perfect').textContent = s.perfect || 0;
    $('stats-overlay').classList.add('show');
  }

  // ───────────────────────── Practice ─────────────────────────
  function startPractice() {
    gsap.to('#final-sheet', { y: '110%', duration: 0.4, ease: 'power2.in' });
    hidePeeks();
    state.practice = true;
    state.course = buildPractice(puzzleNumber());
    state.round = 0; state.total = 0; state.results = [];
    $('total-score').textContent = '0';
    setTimeout(startRound, 400);
  }

  // ───────────────────────── Boot ─────────────────────────
  function startGame() {
    $('loading').style.display = 'none';
    clearInterval(startGame._punTimer);

    const today = todayKey();
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY_TODAY)); } catch {}

    state.course = buildDaily(puzzleNumber());
    state.rng = mulberry32(hashStr('flavor-' + today));

    if (saved && saved.date === today) {
      // already played today — show the scorecard
      state.results = saved.results; state.total = saved.total; state.phase = 'done';
      if (saved.trans && TRANSLATIONS.some(t => t.key === saved.trans)) transKey = saved.trans;
      $('total-score').textContent = fmtPts(state.total);
      renderTransList();
      finishGameFromSave();
      return;
    }

    if (!localStorage.getItem('versedrop-seen-help')) {
      $('help-overlay').classList.add('show');
      localStorage.setItem('versedrop-seen-help', '1');
    }
    startRound();
  }
  function finishGameFromSave() {
    renderFinal();
    $('round-label').textContent = 'GAME COMPLETE';
    $('round-tier').textContent = '📖 SEE YOU TOMORROW';
    $('round-prompt').innerHTML =
      'Today’s verses are sealed. New set at <b>midnight</b> — practice (☰) is always open.';
    $('verse-card').innerHTML = state.results.map(r =>
      `<div style="font-size:15px;line-height:1.8">${r.squares}${r.fast ? '⚡' : ''} <b>${esc(r.ref)}</b> — ${fmtPts(r.pts)}</div>`).join('');
    $('bank-label').textContent = '';
    $('bank').innerHTML = '';
    gsap.to('#final-sheet', { y: '0%', duration: 0.6, delay: 0.4, ease: 'power3.out' });
  }

  // header date + puzzle number
  $('hdr-date').textContent =
    `No. ${puzzleNumber()} · ` +
    new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  // loading puns
  (function cyclePuns() {
    let i = 0;
    startGame._punTimer = setInterval(() => {
      i = (i + 1) % LOADING_PUNS.length;
      $('loading-pun').textContent = LOADING_PUNS[i];
    }, 1400);
  })();

  // buttons
  $('btn-confirm').addEventListener('click', sealVerse);
  $('btn-next').addEventListener('click', nextRound);
  $('btn-share').addEventListener('click', shareCard);
  $('btn-practice').addEventListener('click', startPractice);
  $('btn-help').addEventListener('click', () => $('help-overlay').classList.add('show'));
  $('btn-help-close').addEventListener('click', () => $('help-overlay').classList.remove('show'));

  // sheet minimize / restore wiring
  enableSheetDrag('result-sheet', minimizeResult);
  enableSheetDrag('final-sheet', minimizeFinal);
  $('btn-next-mini').addEventListener('click', (e) => { e.stopPropagation(); nextRound(); });
  $('result-peek').addEventListener('click', restoreResult);
  $('final-peek').addEventListener('click', restoreFinal);

  // ☰ menu
  const closeMenu = () => $('menu-overlay').classList.remove('show');
  $('btn-menu').addEventListener('click', () => { renderTransList(); $('menu-overlay').classList.add('show'); });
  $('btn-menu-close').addEventListener('click', closeMenu);
  $('mi-trans').addEventListener('click', () => { closeMenu(); renderTransList(); $('trans-overlay').classList.add('show'); });
  $('trans-close').addEventListener('click', () => $('trans-overlay').classList.remove('show'));
  $('mi-stats').addEventListener('click', () => { closeMenu(); openStats(); });
  $('stats-close').addEventListener('click', () => $('stats-overlay').classList.remove('show'));
  $('mi-practice').addEventListener('click', () => {
    if (state.phase === 'done') { closeMenu(); startPractice(); }
    else toast('Finish today’s game first');
  });
  $('mi-help').addEventListener('click', () => { closeMenu(); $('help-overlay').classList.add('show'); });

  renderTransList();

  // debug hooks: preview the content calendar / round builder in the console
  window.__verseSchedule = (days = 30) =>
    Array.from({ length: days }, (_, i) => {
      const dn = puzzleNumber() + i;
      return { day: dn, verses: buildDaily(dn).map(v => v.ref) };
    });
  window.__verseDebug = { buildRound, buildDaily, buildPractice, tokenize, pickBlanks };

  // brief branded pause, then deal today's verses
  setTimeout(startGame, 900);
})();
