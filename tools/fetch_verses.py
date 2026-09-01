#!/usr/bin/env python3
"""Fetch the curated memory-verse pool from bolls.life in NIV/ESV/NKJV/NLT
and emit verses.js for the Memory Verse Game.

Pool layout mirrors the Tap-In tier structure: 5 tiers x 24 refs.
  Tier 0: Gospels & Acts   (NT, round 1 - most famous)
  Tier 1: Paul's Letters   (NT, round 2)
  Tier 2: Letters & Revelation (NT, round 3)
  Tier 3: Psalms & Proverbs    (round 4)
  Tier 4: The Pentateuch       (round 5)
"""
import json, re, time, urllib.request, html

API = "https://bolls.life/get-paralel-verses/"
TRANSLATIONS = ["NIV", "ESV", "NKJV", "NLT"]

# book ids: standard Protestant order (Gen=1 ... Rev=66)
B = {"Gen":1,"Ex":2,"Lev":3,"Num":4,"Deut":5,"Ps":19,"Prov":20,
     "Matt":40,"Mark":41,"Luke":42,"John":43,"Acts":44,"Rom":45,
     "1Cor":46,"2Cor":47,"Gal":48,"Eph":49,"Phil":50,"Col":51,
     "1Thess":52,"2Tim":55,"Heb":58,"Jas":59,"1Pet":60,"1John":62,"Rev":66}

NAMES = {"Gen":"Genesis","Ex":"Exodus","Lev":"Leviticus","Num":"Numbers",
    "Deut":"Deuteronomy","Ps":"Psalm","Prov":"Proverbs","Matt":"Matthew",
    "Mark":"Mark","Luke":"Luke","John":"John","Acts":"Acts","Rom":"Romans",
    "1Cor":"1 Corinthians","2Cor":"2 Corinthians","Gal":"Galatians",
    "Eph":"Ephesians","Phil":"Philippians","Col":"Colossians",
    "1Thess":"1 Thessalonians","2Tim":"2 Timothy","Heb":"Hebrews",
    "Jas":"James","1Pet":"1 Peter","1John":"1 John","Rev":"Revelation"}

# (bookKey, chapter, [verses], context blurb)
TIERS = [
 ("Gospels & Acts", [
  ("John",3,[16],   "The gospel in one sentence, spoken to Nicodemus at night."),
  ("John",14,[6],   "Jesus' answer to Thomas the night before the cross."),
  ("Matt",11,[28],  "An open invitation to everyone worn out by life and religion."),
  ("Matt",6,[33],   "From the Sermon on the Mount, on where worry should rank."),
  ("Matt",5,[16],   "Jesus tells his followers what their good works are for."),
  ("Matt",22,[37],  "Jesus names the greatest commandment of them all."),
  ("Luke",6,[31],   "The Golden Rule, in Jesus' own words."),
  ("John",8,[12],   "Spoken in the temple courts during the Feast of Tabernacles."),
  ("John",10,[10],  "The Good Shepherd contrasts his mission with the thief's."),
  ("John",15,[5],   "From the upper room: the vine, the branches, and abiding."),
  ("Matt",28,[19],  "The Great Commission, given on a mountain in Galilee."),
  ("Matt",7,[7],    "Jesus on prayer: three verbs, three promises."),
  ("John",11,[25],  "Said to Martha moments before Lazarus walked out of the tomb."),
  ("John",16,[33],  "Jesus' last words of comfort before his arrest."),
  ("Acts",1,[8],    "The risen Jesus' final promise before ascending."),
  ("Acts",4,[12],   "Peter before the Sanhedrin, unable to stay quiet."),
  ("Mark",10,[45],  "Jesus defines greatness by pointing at his own mission."),
  ("John",1,[1],    "John opens his gospel where Genesis opens the Bible."),
  ("John",13,[34],  "A new command, given right after Jesus washed feet."),
  ("Matt",5,[14],   "From the Sermon on the Mount: a city on a hill."),
  ("Luke",19,[10],  "Jesus explains why he invited himself to Zacchaeus' house."),
  ("John",14,[27],  "A parting gift no army or economy can issue."),
  ("Matt",6,[34],   "The Sermon on the Mount's cure for borrowing trouble."),
  ("John",20,[29],  "Spoken to Thomas one week after the resurrection."),
 ]),
 ("Paul's Letters", [
  ("Rom",3,[23],    "Paul levels the field: every person, same diagnosis."),
  ("Rom",5,[8],     "God's love proved by its timing, not our merit."),
  ("Rom",6,[23],    "Wages versus gift - Paul's starkest contrast."),
  ("Rom",8,[28],    "A promise for those who love God, even in the mess."),
  ("Rom",10,[9],    "Paul spells out how anyone is saved."),
  ("Rom",12,[2],    "The alternative to being squeezed into the world's mold."),
  ("Rom",12,[12],   "Three short marching orders for hard seasons."),
  ("Rom",8,[1],     "The verdict for everyone who is in Christ Jesus."),
  ("1Cor",13,[13],  "The last word of the Bible's great chapter on love."),
  ("2Cor",5,[17],   "What actually happens when someone comes to Christ."),
  ("2Cor",5,[7],    "Six words that define the Christian's operating system."),
  ("Gal",5,[22,23], "The fruit of the Spirit - nine traits, one harvest."),
  ("Gal",6,[9],     "Encouragement for anyone tired of doing the right thing."),
  ("Eph",2,[8,9],   "Salvation's source, means, and the boast it rules out."),
  ("Eph",4,[32],    "Forgiveness with a reason attached: you were forgiven first."),
  ("Eph",6,[10],    "The opening bell of the armor-of-God passage."),
  ("Phil",4,[6],    "Paul's prescription for anxiety, written from prison."),
  ("Phil",4,[13],   "Contentment's secret, from a man writing in chains."),
  ("Phil",1,[21],   "Paul's ledger: both columns come out ahead."),
  ("Col",3,[23],    "Work re-aimed: same tasks, different boss."),
  ("1Thess",5,[16,17,18], "Three habits Paul calls God's will for you."),
  ("2Tim",1,[7],    "Paul steadies young Timothy with what God did give."),
  ("Rom",15,[13],   "Paul's overflow prayer for the church in Rome."),
  ("Col",3,[2],     "Where to point your mind, and where not to."),
 ]),
 ("Letters & Revelation", [
  ("Heb",11,[1],    "The Bible's definition of faith, opening its hall of fame."),
  ("Heb",13,[8],    "One sentence of stability in a changing world."),
  ("Heb",4,[16],    "An invitation to approach the throne - with confidence."),
  ("Jas",1,[5],     "What to do first when you don't know what to do."),
  ("Jas",1,[22],    "James on the mirror problem: hearing without doing."),
  ("Jas",4,[7],     "Two moves, in order: submit, then resist."),
  ("Jas",1,[17],    "Every good gift traced back to its unchanging source."),
  ("1Pet",5,[7],    "Anxiety has a forwarding address."),
  ("1Pet",4,[8],    "Peter puts love first because of what it covers."),
  ("1Pet",5,[8],    "Peter's wake-up call about a prowling enemy."),
  ("1John",1,[9],   "The promise that keeps confession from being pointless."),
  ("1John",4,[19],  "Love's origin story in seven words."),
  ("1John",4,[4],   "Why the believer's position is stronger than it looks."),
  ("1John",3,[18],  "Love measured in verbs, not vocabulary."),
  ("1John",5,[14],  "The confidence clause of answered prayer."),
  ("Rev",3,[20],    "Jesus at the door of a lukewarm church in Laodicea."),
  ("Rev",21,[4],    "The end of the story: what God wipes away for good."),
  ("Heb",10,[23],   "Hold on - because the One who promised holds on."),
  ("Jas",5,[16],    "Why honest prayer among friends actually works."),
  ("Rev",22,[13],   "The risen Jesus signs the Bible's final chapter."),
  ("1John",2,[15],  "A warning about loving the wrong kingdom."),
  ("Heb",13,[5],    "Contentment anchored to a promise of presence."),
  ("Jas",3,[17],    "What wisdom from heaven actually looks like in a room."),
  ("1John",5,[4],   "The victory that has already overcome the world."),
 ]),
 ("Psalms & Proverbs", [
  ("Ps",23,[1],     "David's shepherd psalm begins with a settled conclusion."),
  ("Ps",119,[105],  "The longest psalm's most famous line, on guidance."),
  ("Ps",46,[1],     "The psalm that inspired 'A Mighty Fortress.'"),
  ("Ps",46,[10],    "God's command to a frantic world: stand down."),
  ("Ps",27,[1],     "David's logic: if God is these things, why fear?"),
  ("Ps",34,[8],     "An invitation to test God's goodness firsthand."),
  ("Ps",37,[4],     "Delight first - desires follow."),
  ("Ps",51,[10],    "David's prayer after his darkest failure."),
  ("Ps",56,[3],     "Written when David was seized by the Philistines in Gath."),
  ("Ps",118,[24],   "The psalm sung on the way to Passover - and Palm Sunday."),
  ("Ps",121,[1,2],  "A pilgrim song: where help actually comes from."),
  ("Ps",139,[14],   "David marvels at how he was made."),
  ("Ps",19,[14],    "A prayer to end the day - or begin one."),
  ("Ps",100,[4],    "The doorway into God's presence is labeled thanksgiving."),
  ("Prov",3,[5,6],  "The best-known road sign in Proverbs."),
  ("Prov",4,[23],   "Why the heart gets a security detail."),
  ("Prov",16,[9],   "Human plans meet divine steering."),
  ("Prov",17,[17],  "The job description of a real friend."),
  ("Prov",18,[10],  "God's name pictured as a fortified tower."),
  ("Prov",22,[6],   "The long game of raising children."),
  ("Prov",27,[17],  "Why we sharpen better together."),
  ("Prov",15,[1],   "The physics of a soft answer."),
  ("Prov",16,[3],   "Commit the work first; the plans come along."),
  ("Prov",31,[25],  "The valiant woman, dressed in strength and laughing at tomorrow."),
 ]),
 ("The Pentateuch", [
  ("Gen",1,[1],     "The Bible's first sentence - everything starts here."),
  ("Gen",1,[27],    "Humanity's origin and dignity in a single verse."),
  ("Gen",28,[15],   "God's promise to Jacob at Bethel, dreaming of a stairway."),
  ("Gen",50,[20],   "Joseph's verdict on his brothers' betrayal, years later."),
  ("Ex",14,[14],    "Moses to Israel, trapped between Pharaoh and the sea."),
  ("Ex",15,[2],     "From the song Israel sang on the far shore of the Red Sea."),
  ("Ex",20,[12],    "The fifth commandment - the first with a promise."),
  ("Ex",33,[14],    "God's answer when Moses refused to travel alone."),
  ("Lev",19,[18],   "The command Jesus called the second greatest."),
  ("Num",6,[24,25,26], "The blessing Aaron's priests spoke over Israel."),
  ("Num",23,[19],   "Balaam, hired to curse Israel, explains why he can't."),
  ("Deut",6,[5],    "The heart of the Shema, recited daily in Israel."),
  ("Deut",31,[6],   "Moses' charge to Israel on the edge of the promised land."),
  ("Deut",31,[8],   "Moses hands Joshua the job - and the promise."),
  ("Deut",7,[9],    "Covenant love with a thousand-generation warranty."),
  ("Gen",2,[24],    "The Bible's founding statement on marriage."),
  ("Ex",20,[8],     "The fourth commandment: a day set apart."),
  ("Deut",8,[3],    "The wilderness lesson Jesus quoted to the tempter."),
  ("Gen",9,[13],    "The rainbow gets its job description."),
  ("Gen",12,[2],    "God's promise that started Abraham's journey."),
  ("Ex",19,[5],     "God's offer to Israel at the foot of Sinai."),
  ("Deut",32,[4],   "From the song of Moses: God as the Rock."),
  ("Gen",15,[6],    "The verse Paul built the doctrine of faith upon."),
  ("Deut",4,[29],   "A promise for seekers, even from a far country."),
 ]),
]

def clean(t):
    t = html.unescape(t)
    t = re.sub(r"<br\s*/?>", " ", t)
    t = re.sub(r"<[^>]+>", "", t)          # any other markup/footnote tags
    t = t.replace("“", "").replace("”", "").replace('"', "")
    t = re.sub(r"\s+", " ", t).strip()
    return t

def fetch(book, chapter, verses):
    body = json.dumps({"translations": TRANSLATIONS, "book": book,
                       "chapter": chapter, "verses": verses}).encode()
    req = urllib.request.Request(API, data=body,
        headers={"Content-Type": "application/json",
                 "User-Agent": "memory-verse-game-builder"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())

out_tiers = []
total = sum(len(refs) for _, refs in TIERS)
done = 0
for label, refs in TIERS:
    entries = []
    for (bk, ch, vv, ctx) in refs:
        data = fetch(B[bk], ch, vv)
        texts = {}
        for tr_rows in data:
            tr = tr_rows[0]["translation"].lower()
            joined = " ".join(clean(row["text"]) for row in sorted(tr_rows, key=lambda r: r["verse"]))
            texts[tr] = joined
        missing = [t for t in ("niv","esv","nkjv","nlt") if not texts.get(t)]
        if missing:
            raise SystemExit(f"MISSING {missing} for {bk} {ch}:{vv}")
        vs = str(vv[0]) if len(vv) == 1 else f"{vv[0]}-{vv[-1]}"
        entries.append({"ref": f"{NAMES[bk]} {ch}:{vs}", "context": ctx, "text": texts})
        done += 1
        print(f"[{done}/{total}] {NAMES[bk]} {ch}:{vs}  ({len(texts['niv'].split())} words NIV)")
        time.sleep(0.35)
    out_tiers.append({"label": label, "verses": entries})

lines = []
lines.append("// verses.js - curated memory-verse pool for the daily game.")
lines.append("// 5 tiers x 24 refs. Tiers 0-2 are New Testament, tier 3 is Psalms/Proverbs,")
lines.append("// tier 4 is the Pentateuch. Text fetched from bolls.life (see README for")
lines.append("// translation copyright notices). Each entry: {ref, context, text:{niv,esv,nkjv,nlt}}.")
lines.append("const VERSE_TIERS = " + json.dumps(out_tiers, indent=1, ensure_ascii=False) + ";")
with open("/Users/joeray/AI Main/Memory Verse Game/verses.js", "w") as f:
    f.write("\n".join(lines) + "\n")
print("wrote verses.js")
