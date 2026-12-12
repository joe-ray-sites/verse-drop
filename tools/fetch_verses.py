#!/usr/bin/env python3
"""Build verses.js for Verse Drop from the curated list in tools/verse_list.py.

Fetches ESV, NKJV and NLT text from the bolls.life API (free, no key) and
writes verses.js. Run from the repo root:

    python3 tools/fetch_verses.py

To add or swap verses, edit tools/verse_list.py, add each new verse's global
"Bible Rank" from topverses.com to tools/topverses_ranks.json, and rerun.

Difficulty follows popularity: the New Testament entries (curated tiers 0-2)
are re-split by topverses rank into three equal bands - best known, familiar,
deeper cuts - and the game deals each day's 5 verses into rounds most-popular
first. Psalms & Proverbs and the Pentateuch keep their own tiers so every day
still has 3 NT + 1 Psalms/Proverbs + 1 Pentateuch. Band and tier sizes must
stay multiples of 6 (the scheduler's rotation blocks).

NIV is deliberately absent: its publisher, Biblica, had bolls.life withdraw
it, and Verse Drop has no NIV license (see README).
"""
import html, json, os, re, sys, time, urllib.request
from collections import OrderedDict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from verse_list import VERSE_LIST

API = "https://bolls.life/get-paralel-verses/"
TRANSLATIONS = ["ESV", "NKJV", "NLT"]
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), "verses.js")
RANKS = os.path.join(HERE, "topverses_ranks.json")   # "Book/ch/v" -> topverses Bible Rank (1 = most popular)
NT_BANDS = ["New Testament - Best Known", "New Testament - Familiar", "New Testament - Deeper Cuts"]

BOOKS = ["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth",
 "1Samuel","2Samuel","1Kings","2Kings","1Chronicles","2Chronicles","Ezra","Nehemiah","Esther",
 "Job","Psalms","Proverbs","Ecclesiastes","SongofSolomon","Isaiah","Jeremiah","Lamentations",
 "Ezekiel","Daniel","Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk",
 "Zephaniah","Haggai","Zechariah","Malachi","Matthew","Mark","Luke","John","Acts","Romans",
 "1Corinthians","2Corinthians","Galatians","Ephesians","Philippians","Colossians",
 "1Thessalonians","2Thessalonians","1Timothy","2Timothy","Titus","Philemon","Hebrews","James",
 "1Peter","2Peter","1John","2John","3John","Jude","Revelation"]
BOOK_ID = {b: i + 1 for i, b in enumerate(BOOKS)}          # bolls uses canonical order 1-66
DISPLAY = {b: re.sub(r"^(\d)", r"\1 ", b) for b in BOOKS}
DISPLAY.update({"Psalms": "Psalm", "SongofSolomon": "Song of Solomon"})


# NKJV on bolls.life prefixes a psalm's superscription to verse 1
# ("To the Chief Musician. A Psalm of David. The LORD is..."). Strip it.
PSALM_HEADING = re.compile(
    r"^(?:(?:To the Chief Musician|Set to [^.]+|For the director of music[^.]*"
    r"|(?:A|An) (?:Psalm|Song|Contemplation|Michtam|Maskil|Prayer|Shiggaion)[^.]*"
    r"|Of (?:David|Solomon|Asaph|Moses|the sons of Korah)[^.]*)\.\s*)+")


def strip_psalm_heading(t):
    return PSALM_HEADING.sub("", t)


def clean(t):
    t = html.unescape(t)
    t = re.sub(r"<br\s*/?>", " ", t)
    t = re.sub(r"<[^>]+>", "", t)                              # footnote/markup tags
    t = t.replace("“", "").replace("”", "").replace('"', "")
    return re.sub(r"\s+", " ", t).strip()


def fetch(book, chapter, verses):
    body = json.dumps({"translations": TRANSLATIONS, "book": BOOK_ID[book],
                       "chapter": chapter, "verses": verses}).encode()
    req = urllib.request.Request(API, data=body, headers={
        "Content-Type": "application/json", "User-Agent": "memory-verse-game-builder"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.loads(r.read().decode())
        except Exception:
            time.sleep(2 + 3 * attempt)
    raise SystemExit(f"fetch failed: {book} {chapter} {verses}")


def main():
    # one request per chapter, covering every curated verse in it
    by_chapter = OrderedDict()
    for _, rows in VERSE_LIST:
        for book, ch, vs, _ in rows:
            by_chapter.setdefault((book, ch), set()).update(vs)
    texts = {}
    for i, ((book, ch), vs) in enumerate(by_chapter.items(), 1):
        for tr_rows in fetch(book, ch, sorted(vs)):
            for row in tr_rows:
                if "verse" in row and "translation" in row:
                    t = clean(row.get("text", ""))
                    if book == "Psalms" and row["verse"] == 1:
                        t = strip_psalm_heading(t)
                    texts[(row["translation"].lower(), book, ch, row["verse"])] = t
        if i % 50 == 0 or i == len(by_chapter):
            print(f"  fetched {i}/{len(by_chapter)} chapters", flush=True)
        time.sleep(0.3)

    ranks = json.load(open(RANKS))
    problems = []
    curated = []   # (curated tier index, group label, entry)
    for ti, (label, rows) in enumerate(VERSE_LIST):
        for book, ch, vs, ctx in rows:
            vs_s = str(vs[0]) if len(vs) == 1 else f"{vs[0]}-{vs[-1]}"
            ref = f"{DISPLAY[book]} {ch}:{vs_s}"
            text = {}
            for tr in (t.lower() for t in TRANSLATIONS):
                parts = [texts.get((tr, book, ch, v), "") for v in vs]
                if not all(parts):
                    problems.append(f"{ref}: missing {tr.upper()} text")
                text[tr] = " ".join(parts)
                if re.search(r"[<>\[\]]|&\w+;", text[tr]):
                    problems.append(f"{ref}: leftover markup in {tr.upper()}")
                if PSALM_HEADING.match(text[tr]):
                    problems.append(f"{ref}: psalm heading left in {tr.upper()}")
            vr = [ranks.get(f"{book}/{ch}/{v}") for v in vs]
            if None in vr:
                problems.append(f"{ref}: no topverses rank in {os.path.basename(RANKS)}")
                continue
            # a passage is as popular as its best-known verse
            curated.append((ti, label, {"ref": ref, "group": label, "rank": min(vr), "context": ctx, "text": text}))

    nt = sorted((c for c in curated if c[0] <= 2), key=lambda c: c[2]["rank"])
    band = len(nt) // len(NT_BANDS)
    tiers = [{"label": NT_BANDS[i], "verses": [c[2] for c in nt[i * band:(i + 1) * band]]}
             for i in range(len(NT_BANDS))]
    if band * len(NT_BANDS) != len(nt):
        problems.append(f"{len(nt)} NT entries don't split evenly into {len(NT_BANDS)} bands")
    for ti in (3, 4):
        tiers.append({"label": VERSE_LIST[ti][0], "verses": [c[2] for c in curated if c[0] == ti]})
    for t in tiers:
        if len(t["verses"]) % 6:
            problems.append(f"{t['label']}: {len(t['verses'])} entries is not a multiple of 6")
    if problems:
        raise SystemExit("Refusing to write verses.js:\n  " + "\n  ".join(problems))
    for t in tiers:
        rk = sorted(v["rank"] for v in t["verses"])
        print(f"  {t['label']:<30} {len(rk)} entries, rank {rk[0]}-{rk[-1]}, median {rk[len(rk) // 2]}")

    total = sum(len(t["verses"]) for t in tiers)
    with open(OUT, "w") as f:
        f.write("// verses.js - curated memory-verse pool for the daily game. GENERATED by\n")
        f.write("// tools/fetch_verses.py from tools/verse_list.py; edit those, not this file.\n")
        f.write(f"// {len(tiers)} tiers x {total // len(tiers)} entries. Tiers 0-2 are New Testament split by\n")
        f.write("// topverses.com popularity (best known -> deeper cuts), tier 3 is Psalms/Proverbs,\n")
        f.write("// tier 4 is the Pentateuch. Text from bolls.life (see README for copyright\n")
        f.write("// notices). Entry: {ref, group, rank, context, text:{esv,nkjv,nlt}};\n")
        f.write("// rank = topverses Bible Rank of the entry's best-known verse (1 = most popular).\n")
        f.write("const VERSE_TIERS = " + json.dumps(tiers, indent=1, ensure_ascii=False) + ";\n")
    print(f"wrote {OUT}: {total} entries")


if __name__ == "__main__":
    main()
