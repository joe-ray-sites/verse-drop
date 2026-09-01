// verses.js - curated memory-verse pool for the daily game.
// 5 tiers x 24 refs. Tiers 0-2 are New Testament, tier 3 is Psalms/Proverbs,
// tier 4 is the Pentateuch. Text fetched from bolls.life (see README for
// translation copyright notices). Each entry: {ref, context, text:{niv,esv,nkjv,nlt}}.
const VERSE_TIERS = [
 {
  "label": "Gospels & Acts",
  "verses": [
   {
    "ref": "John 3:16",
    "context": "The gospel in one sentence, spoken to Nicodemus at night.",
    "text": {
     "niv": "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
     "esv": "For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.",
     "nkjv": "For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.",
     "nlt": "For this is how God loved the world: He gave his one and only Son, so that everyone who believes in him will not perish but have eternal life."
    }
   },
   {
    "ref": "John 14:6",
    "context": "Jesus' answer to Thomas the night before the cross.",
    "text": {
     "niv": "Jesus answered, I am the way and the truth and the life. No one comes to the Father except through me.",
     "esv": "Jesus said to him, I am the way, and the truth, and the life. No one comes to the Father except through me.",
     "nkjv": "Jesus said to him, I am the way, the truth, and the life. No one comes to the Father except through Me.",
     "nlt": "Jesus told him, I am the way, the truth, and the life. No one can come to the Father except through me."
    }
   },
   {
    "ref": "Matthew 11:28",
    "context": "An open invitation to everyone worn out by life and religion.",
    "text": {
     "niv": "Come to me, all you who are weary and burdened, and I will give you rest.",
     "esv": "Come to me, all who labor and are heavy laden, and I will give you rest.",
     "nkjv": "Come to Me, all you who labor and are heavy laden, and I will give you rest.",
     "nlt": "Then Jesus said, Come to me, all of you who are weary and carry heavy burdens, and I will give you rest."
    }
   },
   {
    "ref": "Matthew 6:33",
    "context": "From the Sermon on the Mount, on where worry should rank.",
    "text": {
     "niv": "But seek first his kingdom and his righteousness, and all these things will be given to you as well.",
     "esv": "But seek first the kingdom of God and his righteousness, and all these things will be added to you.",
     "nkjv": "But seek first the kingdom of God and His righteousness, and all these things shall be added to you.",
     "nlt": "Seek the Kingdom of God above all else, and live righteously, and he will give you everything you need."
    }
   },
   {
    "ref": "Matthew 5:16",
    "context": "Jesus tells his followers what their good works are for.",
    "text": {
     "niv": "In the same way, let your light shine before men, that they may see your good deeds and praise your Father in heaven.",
     "esv": "In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven.",
     "nkjv": "Let your light so shine before men, that they may see your good works and glorify your Father in heaven.",
     "nlt": "In the same way, let your good deeds shine out for all to see, so that everyone will praise your heavenly Father."
    }
   },
   {
    "ref": "Matthew 22:37",
    "context": "Jesus names the greatest commandment of them all.",
    "text": {
     "niv": "Jesus replied: ‘Love the Lord your God with all your heart and with all your soul and with all your mind.’",
     "esv": "And he said to him, You shall love the Lord your God with all your heart and with all your soul and with all your mind.",
     "nkjv": "Jesus said to him, ‘You shall love the LORD your God with all your heart, with all your soul, and with all your mind.’",
     "nlt": "Jesus replied, ‘You must love the LORD your God with all your heart, all your soul, and all your mind.’"
    }
   },
   {
    "ref": "Luke 6:31",
    "context": "The Golden Rule, in Jesus' own words.",
    "text": {
     "niv": "Do to others as you would have them do to you.",
     "esv": "And as you wish that others would do to you, do so to them.",
     "nkjv": "And just as you want men to do to you, you also do to them likewise.",
     "nlt": "Do to others as you would like them to do to you."
    }
   },
   {
    "ref": "John 8:12",
    "context": "Spoken in the temple courts during the Feast of Tabernacles.",
    "text": {
     "niv": "The Validity of Jesus’ Testimony When Jesus spoke again to the people, he said, I am the light of the world. Whoever follows me will never walk in darkness, but will have the light of life.",
     "esv": "Again Jesus spoke to them, saying, I am the light of the world. Whoever follows me will not walk in darkness, but will have the light of life.",
     "nkjv": "Then Jesus spoke to them again, saying, I am the light of the world. He who follows Me shall not walk in darkness, but have the light of life.",
     "nlt": "Jesus spoke to the people once more and said, I am the light of the world. If you follow me, you won’t have to walk in darkness, because you will have the light that leads to life."
    }
   },
   {
    "ref": "John 10:10",
    "context": "The Good Shepherd contrasts his mission with the thief's.",
    "text": {
     "niv": "The thief comes only to steal and kill and destroy; I have come that they may have life, and have it to the full.",
     "esv": "The thief comes only to steal and kill and destroy. I came that they may have life and have it abundantly.",
     "nkjv": "The thief does not come except to steal, and to kill, and to destroy. I have come that they may have life, and that they may have it more abundantly.",
     "nlt": "The thief’s purpose is to steal and kill and destroy. My purpose is to give them a rich and satisfying life."
    }
   },
   {
    "ref": "John 15:5",
    "context": "From the upper room: the vine, the branches, and abiding.",
    "text": {
     "niv": "I am the vine; you are the branches. If a man remains in me and I in him, he will bear much fruit; apart from me you can do nothing.",
     "esv": "I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing.",
     "nkjv": "I am the vine, you are the branches. He who abides in Me, and I in him, bears much fruit; for without Me you can do nothing.",
     "nlt": "Yes, I am the vine; you are the branches. Those who remain in me, and I in them, will produce much fruit. For apart from me you can do nothing."
    }
   },
   {
    "ref": "Matthew 28:19",
    "context": "The Great Commission, given on a mountain in Galilee.",
    "text": {
     "niv": "Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,",
     "esv": "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,",
     "nkjv": "Go therefore and make disciples of all the nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,",
     "nlt": "Therefore, go and make disciples of all the nations, baptizing them in the name of the Father and the Son and the Holy Spirit."
    }
   },
   {
    "ref": "Matthew 7:7",
    "context": "Jesus on prayer: three verbs, three promises.",
    "text": {
     "niv": "Ask, Seek, Knock Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.",
     "esv": "Ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you.",
     "nkjv": "Ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you.",
     "nlt": "Keep on asking, and you will receive what you ask for. Keep on seeking, and you will find. Keep on knocking, and the door will be opened to you."
    }
   },
   {
    "ref": "John 11:25",
    "context": "Said to Martha moments before Lazarus walked out of the tomb.",
    "text": {
     "niv": "Jesus said to her, I am the resurrection and the life. He who believes in me will live, even though he dies;",
     "esv": "Jesus said to her, I am the resurrection and the life. Whoever believes in me, though he die, yet shall he live,",
     "nkjv": "Jesus said to her, I am the resurrection and the life. He who believes in Me, though he may die, he shall live.",
     "nlt": "Jesus told her, I am the resurrection and the life. Anyone who believes in me will live, even after dying."
    }
   },
   {
    "ref": "John 16:33",
    "context": "Jesus' last words of comfort before his arrest.",
    "text": {
     "niv": "I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world.",
     "esv": "I have said these things to you, that in me you may have peace. In the world you will have tribulation. But take heart; I have overcome the world.",
     "nkjv": "These things I have spoken to you, that in Me you may have peace. In the world you will have tribulation; but be of good cheer, I have overcome the world.",
     "nlt": "I have told you all this so that you may have peace in me. Here on earth you will have many trials and sorrows. But take heart, because I have overcome the world."
    }
   },
   {
    "ref": "Acts 1:8",
    "context": "The risen Jesus' final promise before ascending.",
    "text": {
     "niv": "But you will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth.",
     "esv": "But you will receive power when the Holy Spirit has come upon you, and you will be my witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth.",
     "nkjv": "But you shall receive power when the Holy Spirit has come upon you; and you shall be witnesses to Me in Jerusalem, and in all Judea and Samaria, and to the end of the earth.",
     "nlt": "But you will receive power when the Holy Spirit comes upon you. And you will be my witnesses, telling people about me everywhere — in Jerusalem, throughout Judea, in Samaria, and to the ends of the earth."
    }
   },
   {
    "ref": "Acts 4:12",
    "context": "Peter before the Sanhedrin, unable to stay quiet.",
    "text": {
     "niv": "Salvation is found in no one else, for there is no other name under heaven given to men by which we must be saved.",
     "esv": "And there is salvation in no one else, for there is no other name under heaven given among men by which we must be saved.",
     "nkjv": "Nor is there salvation in any other, for there is no other name under heaven given among men by which we must be saved.",
     "nlt": "There is salvation in no one else! God has given no other name under heaven by which we must be saved."
    }
   },
   {
    "ref": "Mark 10:45",
    "context": "Jesus defines greatness by pointing at his own mission.",
    "text": {
     "niv": "For even the Son of Man did not come to be served, but to serve, and to give his life as a ransom for many.",
     "esv": "For even the Son of Man came not to be served but to serve, and to give his life as a ransom for many.",
     "nkjv": "For even the Son of Man did not come to be served, but to serve, and to give His life a ransom for many.",
     "nlt": "For even the Son of Man came not to be served but to serve others and to give his life as a ransom for many."
    }
   },
   {
    "ref": "John 1:1",
    "context": "John opens his gospel where Genesis opens the Bible.",
    "text": {
     "niv": "The Word Became Flesh In the beginning was the Word, and the Word was with God, and the Word was God.",
     "esv": "In the beginning was the Word, and the Word was with God, and the Word was God.",
     "nkjv": "In the beginning was the Word, and the Word was with God, and the Word was God.",
     "nlt": "In the beginning the Word already existed. The Word was with God, and the Word was God."
    }
   },
   {
    "ref": "John 13:34",
    "context": "A new command, given right after Jesus washed feet.",
    "text": {
     "niv": "A new command I give you: Love one another. As I have loved you, so you must love one another.",
     "esv": "A new commandment I give to you, that you love one another: just as I have loved you, you also are to love one another.",
     "nkjv": "A new commandment I give to you, that you love one another; as I have loved you, that you also love one another.",
     "nlt": "So now I am giving you a new commandment: Love each other. Just as I have loved you, you should love each other."
    }
   },
   {
    "ref": "Matthew 5:14",
    "context": "From the Sermon on the Mount: a city on a hill.",
    "text": {
     "niv": "You are the light of the world. A city on a hill cannot be hidden.",
     "esv": "You are the light of the world. A city set on a hill cannot be hidden.",
     "nkjv": "You are the light of the world. A city that is set on a hill cannot be hidden.",
     "nlt": "You are the light of the world — like a city on a hilltop that cannot be hidden."
    }
   },
   {
    "ref": "Luke 19:10",
    "context": "Jesus explains why he invited himself to Zacchaeus' house.",
    "text": {
     "niv": "For the Son of Man came to seek and to save what was lost.",
     "esv": "For the Son of Man came to seek and to save the lost.",
     "nkjv": "for the Son of Man has come to seek and to save that which was lost.",
     "nlt": "For the Son of Man came to seek and save those who are lost."
    }
   },
   {
    "ref": "John 14:27",
    "context": "A parting gift no army or economy can issue.",
    "text": {
     "niv": "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",
     "esv": "Peace I leave with you; my peace I give to you. Not as the world gives do I give to you. Let not your hearts be troubled, neither let them be afraid.",
     "nkjv": "Peace I leave with you, My peace I give to you; not as the world gives do I give to you. Let not your heart be troubled, neither let it be afraid.",
     "nlt": "I am leaving you with a gift — peace of mind and heart. And the peace I give is a gift the world cannot give. So don’t be troubled or afraid."
    }
   },
   {
    "ref": "Matthew 6:34",
    "context": "The Sermon on the Mount's cure for borrowing trouble.",
    "text": {
     "niv": "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",
     "esv": "Therefore do not be anxious about tomorrow, for tomorrow will be anxious for itself. Sufficient for the day is its own trouble.",
     "nkjv": "Therefore do not worry about tomorrow, for tomorrow will worry about its own things. Sufficient for the day is its own trouble.",
     "nlt": "So don’t worry about tomorrow, for tomorrow will bring its own worries. Today’s trouble is enough for today."
    }
   },
   {
    "ref": "John 20:29",
    "context": "Spoken to Thomas one week after the resurrection.",
    "text": {
     "niv": "Then Jesus told him, Because you have seen me, you have believed; blessed are those who have not seen and yet have believed.",
     "esv": "Jesus said to him, Have you believed because you have seen me? Blessed are those who have not seen and yet have believed.",
     "nkjv": "Jesus said to him, Thomas, because you have seen Me, you have believed. Blessed are those who have not seen and yet have believed.",
     "nlt": "Then Jesus told him, You believe because you have seen me. Blessed are those who believe without seeing me."
    }
   }
  ]
 },
 {
  "label": "Paul's Letters",
  "verses": [
   {
    "ref": "Romans 3:23",
    "context": "Paul levels the field: every person, same diagnosis.",
    "text": {
     "niv": "for all have sinned and fall short of the glory of God,",
     "esv": "for all have sinned and fall short of the glory of God,",
     "nkjv": "for all have sinned and fall short of the glory of God,",
     "nlt": "For everyone has sinned; we all fall short of God’s glorious standard."
    }
   },
   {
    "ref": "Romans 5:8",
    "context": "God's love proved by its timing, not our merit.",
    "text": {
     "niv": "But God demonstrates his own love for us in this: While we were still sinners, Christ died for us.",
     "esv": "but God shows his love for us in that while we were still sinners, Christ died for us.",
     "nkjv": "But God demonstrates His own love toward us, in that while we were still sinners, Christ died for us.",
     "nlt": "But God showed his great love for us by sending Christ to die for us while we were still sinners."
    }
   },
   {
    "ref": "Romans 6:23",
    "context": "Wages versus gift - Paul's starkest contrast.",
    "text": {
     "niv": "For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.",
     "esv": "For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord.",
     "nkjv": "For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.",
     "nlt": "For the wages of sin is death, but the free gift of God is eternal life through Christ Jesus our Lord."
    }
   },
   {
    "ref": "Romans 8:28",
    "context": "A promise for those who love God, even in the mess.",
    "text": {
     "niv": "More Than Conquerors And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
     "esv": "And we know that for those who love God all things work together for good, for those who are called according to his purpose.",
     "nkjv": "And we know that all things work together for good to those who love God, to those who are the called according to His purpose.",
     "nlt": "And we know that God causes everything to work together for the good of those who love God and are called according to his purpose for them."
    }
   },
   {
    "ref": "Romans 10:9",
    "context": "Paul spells out how anyone is saved.",
    "text": {
     "niv": "That if you confess with your mouth, Jesus is Lord, and believe in your heart that God raised him from the dead, you will be saved.",
     "esv": "because, if you confess with your mouth that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved.",
     "nkjv": "that if you confess with your mouth the Lord Jesus and believe in your heart that God has raised Him from the dead, you will be saved.",
     "nlt": "If you openly declare that Jesus is Lord and believe in your heart that God raised him from the dead, you will be saved."
    }
   },
   {
    "ref": "Romans 12:2",
    "context": "The alternative to being squeezed into the world's mold.",
    "text": {
     "niv": "Do not conform any longer to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God’s will is—his good, pleasing and perfect will.",
     "esv": "Do not be conformed to this world, but be transformed by the renewal of your mind, that by testing you may discern what is the will of God, what is good and acceptable and perfect.",
     "nkjv": "And do not be conformed to this world, but be transformed by the renewing of your mind, that you may prove what is that good and acceptable and perfect will of God.",
     "nlt": "Don’t copy the behavior and customs of this world, but let God transform you into a new person by changing the way you think. Then you will learn to know God’s will for you, which is good and pleasing and perfect."
    }
   },
   {
    "ref": "Romans 12:12",
    "context": "Three short marching orders for hard seasons.",
    "text": {
     "niv": "Be joyful in hope, patient in affliction, faithful in prayer.",
     "esv": "Rejoice in hope, be patient in tribulation, be constant in prayer.",
     "nkjv": "rejoicing in hope, patient in tribulation, continuing steadfastly in prayer;",
     "nlt": "Rejoice in our confident hope. Be patient in trouble, and keep on praying."
    }
   },
   {
    "ref": "Romans 8:1",
    "context": "The verdict for everyone who is in Christ Jesus.",
    "text": {
     "niv": "Life Through the Spirit Therefore, there is now no condemnation for those who are in Christ Jesus,",
     "esv": "There is therefore now no condemnation for those who are in Christ Jesus.",
     "nkjv": "There is therefore now no condemnation to those who are in Christ Jesus, who do not walk according to the flesh, but according to the Spirit.",
     "nlt": "So now there is no condemnation for those who belong to Christ Jesus."
    }
   },
   {
    "ref": "1 Corinthians 13:13",
    "context": "The last word of the Bible's great chapter on love.",
    "text": {
     "niv": "And now these three remain: faith, hope and love. But the greatest of these is love.",
     "esv": "So now faith, hope, and love abide, these three; but the greatest of these is love.",
     "nkjv": "And now abide faith, hope, love, these three; but the greatest of these is love.",
     "nlt": "Three things will last forever — faith, hope, and love — and the greatest of these is love."
    }
   },
   {
    "ref": "2 Corinthians 5:17",
    "context": "What actually happens when someone comes to Christ.",
    "text": {
     "niv": "Therefore, if anyone is in Christ, he is a new creation; the old has gone, the new has come!",
     "esv": "Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.",
     "nkjv": "Therefore, if anyone is in Christ, he is a new creation; old things have passed away; behold, all things have become new.",
     "nlt": "This means that anyone who belongs to Christ has become a new person. The old life is gone; a new life has begun!"
    }
   },
   {
    "ref": "2 Corinthians 5:7",
    "context": "Six words that define the Christian's operating system.",
    "text": {
     "niv": "We live by faith, not by sight.",
     "esv": "for we walk by faith, not by sight.",
     "nkjv": "For we walk by faith, not by sight.",
     "nlt": "For we live by believing and not by seeing."
    }
   },
   {
    "ref": "Galatians 5:22-23",
    "context": "The fruit of the Spirit - nine traits, one harvest.",
    "text": {
     "niv": "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control. Against such things there is no law.",
     "esv": "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control; against such things there is no law.",
     "nkjv": "But the fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness, faithfulness, gentleness, self-control. Against such there is no law.",
     "nlt": "But the Holy Spirit produces this kind of fruit in our lives: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control. There is no law against these things!"
    }
   },
   {
    "ref": "Galatians 6:9",
    "context": "Encouragement for anyone tired of doing the right thing.",
    "text": {
     "niv": "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",
     "esv": "And let us not grow weary of doing good, for in due season we will reap, if we do not give up.",
     "nkjv": "And let us not grow weary while doing good, for in due season we shall reap if we do not lose heart.",
     "nlt": "So let’s not get tired of doing what is good. At just the right time we will reap a harvest of blessing if we don’t give up."
    }
   },
   {
    "ref": "Ephesians 2:8-9",
    "context": "Salvation's source, means, and the boast it rules out.",
    "text": {
     "niv": "For it is by grace you have been saved, through faith—and this not from yourselves, it is the gift of God— not by works, so that no one can boast.",
     "esv": "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast.",
     "nkjv": "For by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, lest anyone should boast.",
     "nlt": "God saved you by his grace when you believed. And you can’t take credit for this; it is a gift from God. Salvation is not a reward for the good things we have done, so none of us can boast about it."
    }
   },
   {
    "ref": "Ephesians 4:32",
    "context": "Forgiveness with a reason attached: you were forgiven first.",
    "text": {
     "niv": "Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you.",
     "esv": "Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you.",
     "nkjv": "And be kind to one another, tenderhearted, forgiving one another, even as God in Christ forgave you.",
     "nlt": "Instead, be kind to each other, tenderhearted, forgiving one another, just as God through Christ has forgiven you."
    }
   },
   {
    "ref": "Ephesians 6:10",
    "context": "The opening bell of the armor-of-God passage.",
    "text": {
     "niv": "The Armor of God Finally, be strong in the Lord and in his mighty power.",
     "esv": "Finally, be strong in the Lord and in the strength of his might.",
     "nkjv": "Finally, my brethren, be strong in the Lord and in the power of His might.",
     "nlt": "A final word: Be strong in the Lord and in his mighty power."
    }
   },
   {
    "ref": "Philippians 4:6",
    "context": "Paul's prescription for anxiety, written from prison.",
    "text": {
     "niv": "Do not be anxious about anything, but in everything, by prayer and petition, with thanksgiving, present your requests to God.",
     "esv": "do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God.",
     "nkjv": "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God;",
     "nlt": "Don’t worry about anything; instead, pray about everything. Tell God what you need, and thank him for all he has done."
    }
   },
   {
    "ref": "Philippians 4:13",
    "context": "Contentment's secret, from a man writing in chains.",
    "text": {
     "niv": "I can do everything through him who gives me strength.",
     "esv": "I can do all things through him who strengthens me.",
     "nkjv": "I can do all things through Christ who strengthens me.",
     "nlt": "For I can do everything through Christ, who gives me strength."
    }
   },
   {
    "ref": "Philippians 1:21",
    "context": "Paul's ledger: both columns come out ahead.",
    "text": {
     "niv": "For to me, to live is Christ and to die is gain.",
     "esv": "For to me to live is Christ, and to die is gain.",
     "nkjv": "For to me, to live is Christ, and to die is gain.",
     "nlt": "For to me, living means living for Christ, and dying is even better."
    }
   },
   {
    "ref": "Colossians 3:23",
    "context": "Work re-aimed: same tasks, different boss.",
    "text": {
     "niv": "Whatever you do, work at it with all your heart, as working for the Lord, not for men,",
     "esv": "Whatever you do, work heartily, as for the Lord and not for men,",
     "nkjv": "And whatever you do, do it heartily, as to the Lord and not to men,",
     "nlt": "Work willingly at whatever you do, as though you were working for the Lord rather than for people."
    }
   },
   {
    "ref": "1 Thessalonians 5:16-18",
    "context": "Three habits Paul calls God's will for you.",
    "text": {
     "niv": "Be joyful always; pray continually; give thanks in all circumstances, for this is God’s will for you in Christ Jesus.",
     "esv": "Rejoice always, pray without ceasing, give thanks in all circumstances; for this is the will of God in Christ Jesus for you.",
     "nkjv": "Rejoice always, pray without ceasing, in everything give thanks; for this is the will of God in Christ Jesus for you.",
     "nlt": "Always be joyful. Never stop praying. Be thankful in all circumstances, for this is God’s will for you who belong to Christ Jesus."
    }
   },
   {
    "ref": "2 Timothy 1:7",
    "context": "Paul steadies young Timothy with what God did give.",
    "text": {
     "niv": "For God did not give us a spirit of timidity, but a spirit of power, of love and of self-discipline.",
     "esv": "for God gave us a spirit not of fear but of power and love and self-control.",
     "nkjv": "For God has not given us a spirit of fear, but of power and of love and of a sound mind.",
     "nlt": "For God has not given us a spirit of fear and timidity, but of power, love, and self-discipline."
    }
   },
   {
    "ref": "Romans 15:13",
    "context": "Paul's overflow prayer for the church in Rome.",
    "text": {
     "niv": "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",
     "esv": "May the God of hope fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope.",
     "nkjv": "Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope by the power of the Holy Spirit.",
     "nlt": "I pray that God, the source of hope, will fill you completely with joy and peace because you trust in him. Then you will overflow with confident hope through the power of the Holy Spirit."
    }
   },
   {
    "ref": "Colossians 3:2",
    "context": "Where to point your mind, and where not to.",
    "text": {
     "niv": "Set your minds on things above, not on earthly things.",
     "esv": "Set your minds on things that are above, not on things that are on earth.",
     "nkjv": "Set your mind on things above, not on things on the earth.",
     "nlt": "Think about the things of heaven, not the things of earth."
    }
   }
  ]
 },
 {
  "label": "Letters & Revelation",
  "verses": [
   {
    "ref": "Hebrews 11:1",
    "context": "The Bible's definition of faith, opening its hall of fame.",
    "text": {
     "niv": "By Faith Now faith is being sure of what we hope for and certain of what we do not see.",
     "esv": "Now faith is the assurance of things hoped for, the conviction of things not seen.",
     "nkjv": "Now faith is the substance of things hoped for, the evidence of things not seen.",
     "nlt": "Faith shows the reality of what we hope for; it is the evidence of things we cannot see."
    }
   },
   {
    "ref": "Hebrews 13:8",
    "context": "One sentence of stability in a changing world.",
    "text": {
     "niv": "Jesus Christ is the same yesterday and today and forever.",
     "esv": "Jesus Christ is the same yesterday and today and forever.",
     "nkjv": "Jesus Christ is the same yesterday, today, and forever.",
     "nlt": "Jesus Christ is the same yesterday, today, and forever."
    }
   },
   {
    "ref": "Hebrews 4:16",
    "context": "An invitation to approach the throne - with confidence.",
    "text": {
     "niv": "Let us then approach the throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need.",
     "esv": "Let us then with confidence draw near to the throne of grace, that we may receive mercy and find grace to help in time of need.",
     "nkjv": "Let us therefore come boldly to the throne of grace, that we may obtain mercy and find grace to help in time of need.",
     "nlt": "So let us come boldly to the throne of our gracious God. There we will receive his mercy, and we will find grace to help us when we need it most."
    }
   },
   {
    "ref": "James 1:5",
    "context": "What to do first when you don't know what to do.",
    "text": {
     "niv": "If any of you lacks wisdom, he should ask God, who gives generously to all without finding fault, and it will be given to him.",
     "esv": "If any of you lacks wisdom, let him ask God, who gives generously to all without reproach, and it will be given him.",
     "nkjv": "If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.",
     "nlt": "If you need wisdom, ask our generous God, and he will give it to you. He will not rebuke you for asking."
    }
   },
   {
    "ref": "James 1:22",
    "context": "James on the mirror problem: hearing without doing.",
    "text": {
     "niv": "Do not merely listen to the word, and so deceive yourselves. Do what it says.",
     "esv": "But be doers of the word, and not hearers only, deceiving yourselves.",
     "nkjv": "But be doers of the word, and not hearers only, deceiving yourselves.",
     "nlt": "But don’t just listen to God’s word. You must do what it says. Otherwise, you are only fooling yourselves."
    }
   },
   {
    "ref": "James 4:7",
    "context": "Two moves, in order: submit, then resist.",
    "text": {
     "niv": "Submit yourselves, then, to God. Resist the devil, and he will flee from you.",
     "esv": "Submit yourselves therefore to God. Resist the devil, and he will flee from you.",
     "nkjv": "Therefore submit to God. Resist the devil and he will flee from you.",
     "nlt": "So humble yourselves before God. Resist the devil, and he will flee from you."
    }
   },
   {
    "ref": "James 1:17",
    "context": "Every good gift traced back to its unchanging source.",
    "text": {
     "niv": "Every good and perfect gift is from above, coming down from the Father of the heavenly lights, who does not change like shifting shadows.",
     "esv": "Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom there is no variation or shadow due to change.",
     "nkjv": "Every good gift and every perfect gift is from above, and comes down from the Father of lights, with whom there is no variation or shadow of turning.",
     "nlt": "Whatever is good and perfect is a gift coming down to us from God our Father, who created all the lights in the heavens. He never changes or casts a shifting shadow."
    }
   },
   {
    "ref": "1 Peter 5:7",
    "context": "Anxiety has a forwarding address.",
    "text": {
     "niv": "Cast all your anxiety on him because he cares for you.",
     "esv": "casting all your anxieties on him, because he cares for you.",
     "nkjv": "casting all your care upon Him, for He cares for you.",
     "nlt": "Give all your worries and cares to God, for he cares about you."
    }
   },
   {
    "ref": "1 Peter 4:8",
    "context": "Peter puts love first because of what it covers.",
    "text": {
     "niv": "Above all, love each other deeply, because love covers over a multitude of sins.",
     "esv": "Above all, keep loving one another earnestly, since love covers a multitude of sins.",
     "nkjv": "And above all things have fervent love for one another, for love will cover a multitude of sins.",
     "nlt": "Most important of all, continue to show deep love for each other, for love covers a multitude of sins."
    }
   },
   {
    "ref": "1 Peter 5:8",
    "context": "Peter's wake-up call about a prowling enemy.",
    "text": {
     "niv": "Be self-controlled and alert. Your enemy the devil prowls around like a roaring lion looking for someone to devour.",
     "esv": "Be sober-minded; be watchful. Your adversary the devil prowls around like a roaring lion, seeking someone to devour.",
     "nkjv": "Be sober, be vigilant; because your adversary the devil walks about like a roaring lion, seeking whom he may devour.",
     "nlt": "Stay alert! Watch out for your great enemy, the devil. He prowls around like a roaring lion, looking for someone to devour."
    }
   },
   {
    "ref": "1 John 1:9",
    "context": "The promise that keeps confession from being pointless.",
    "text": {
     "niv": "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",
     "esv": "If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.",
     "nkjv": "If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.",
     "nlt": "But if we confess our sins to him, he is faithful and just to forgive us our sins and to cleanse us from all wickedness."
    }
   },
   {
    "ref": "1 John 4:19",
    "context": "Love's origin story in seven words.",
    "text": {
     "niv": "We love because he first loved us.",
     "esv": "We love because he first loved us.",
     "nkjv": "We love Him because He first loved us.",
     "nlt": "We love each other because he loved us first."
    }
   },
   {
    "ref": "1 John 4:4",
    "context": "Why the believer's position is stronger than it looks.",
    "text": {
     "niv": "You, dear children, are from God and have overcome them, because the one who is in you is greater than the one who is in the world.",
     "esv": "Little children, you are from God and have overcome them, for he who is in you is greater than he who is in the world.",
     "nkjv": "You are of God, little children, and have overcome them, because He who is in you is greater than he who is in the world.",
     "nlt": "But you belong to God, my dear children. You have already won a victory over those people, because the Spirit who lives in you is greater than the spirit who lives in the world."
    }
   },
   {
    "ref": "1 John 3:18",
    "context": "Love measured in verbs, not vocabulary.",
    "text": {
     "niv": "Dear children, let us not love with words or tongue but with actions and in truth.",
     "esv": "Little children, let us not love in word or talk but in deed and in truth.",
     "nkjv": "My little children, let us not love in word or in tongue, but in deed and in truth.",
     "nlt": "Dear children, let’s not merely say that we love each other; let us show the truth by our actions."
    }
   },
   {
    "ref": "1 John 5:14",
    "context": "The confidence clause of answered prayer.",
    "text": {
     "niv": "This is the confidence we have in approaching God: that if we ask anything according to his will, he hears us.",
     "esv": "And this is the confidence that we have toward him, that if we ask anything according to his will he hears us.",
     "nkjv": "Now this is the confidence that we have in Him, that if we ask anything according to His will, He hears us.",
     "nlt": "And we are confident that he hears us whenever we ask for anything that pleases him."
    }
   },
   {
    "ref": "Revelation 3:20",
    "context": "Jesus at the door of a lukewarm church in Laodicea.",
    "text": {
     "niv": "Here I am! I stand at the door and knock. If anyone hears my voice and opens the door, I will come in and eat with him, and he with me.",
     "esv": "Behold, I stand at the door and knock. If anyone hears my voice and opens the door, I will come in to him and eat with him, and he with me.",
     "nkjv": "Behold, I stand at the door and knock. If anyone hears My voice and opens the door, I will come in to him and dine with him, and he with Me.",
     "nlt": "Look! I stand at the door and knock. If you hear my voice and open the door, I will come in, and we will share a meal together as friends."
    }
   },
   {
    "ref": "Revelation 21:4",
    "context": "The end of the story: what God wipes away for good.",
    "text": {
     "niv": "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away.",
     "esv": "He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away.",
     "nkjv": "And God will wipe away every tear from their eyes; there shall be no more death, nor sorrow, nor crying. There shall be no more pain, for the former things have passed away.",
     "nlt": "He will wipe every tear from their eyes, and there will be no more death or sorrow or crying or pain. All these things are gone forever."
    }
   },
   {
    "ref": "Hebrews 10:23",
    "context": "Hold on - because the One who promised holds on.",
    "text": {
     "niv": "Let us hold unswervingly to the hope we profess, for he who promised is faithful.",
     "esv": "Let us hold fast the confession of our hope without wavering, for he who promised is faithful.",
     "nkjv": "Let us hold fast the confession of our hope without wavering, for He who promised is faithful.",
     "nlt": "Let us hold tightly without wavering to the hope we affirm, for God can be trusted to keep his promise."
    }
   },
   {
    "ref": "James 5:16",
    "context": "Why honest prayer among friends actually works.",
    "text": {
     "niv": "Therefore confess your sins to each other and pray for each other so that you may be healed. The prayer of a righteous man is powerful and effective.",
     "esv": "Therefore, confess your sins to one another and pray for one another, that you may be healed. The prayer of a righteous person has great power as it is working.",
     "nkjv": "Confess your trespasses to one another, and pray for one another, that you may be healed. The effective, fervent prayer of a righteous man avails much.",
     "nlt": "Confess your sins to each other and pray for each other so that you may be healed. The earnest prayer of a righteous person has great power and produces wonderful results."
    }
   },
   {
    "ref": "Revelation 22:13",
    "context": "The risen Jesus signs the Bible's final chapter.",
    "text": {
     "niv": "I am the Alpha and the Omega, the First and the Last, the Beginning and the End.",
     "esv": "I am the Alpha and the Omega, the first and the last, the beginning and the end.",
     "nkjv": "I am the Alpha and the Omega, the Beginning and the End, the First and the Last.",
     "nlt": "I am the Alpha and the Omega, the First and the Last, the Beginning and the End."
    }
   },
   {
    "ref": "1 John 2:15",
    "context": "A warning about loving the wrong kingdom.",
    "text": {
     "niv": "Do Not Love the World Do not love the world or anything in the world. If anyone loves the world, the love of the Father is not in him.",
     "esv": "Do not love the world or the things in the world. If anyone loves the world, the love of the Father is not in him.",
     "nkjv": "Do not love the world or the things in the world. If anyone loves the world, the love of the Father is not in him.",
     "nlt": "Do not love this world nor the things it offers you, for when you love the world, you do not have the love of the Father in you."
    }
   },
   {
    "ref": "Hebrews 13:5",
    "context": "Contentment anchored to a promise of presence.",
    "text": {
     "niv": "Keep your lives free from the love of money and be content with what you have, because God has said, Never will I leave you; never will I forsake you.",
     "esv": "Keep your life free from love of money, and be content with what you have, for he has said, I will never leave you nor forsake you.",
     "nkjv": "Let your conduct be without covetousness; be content with such things as you have. For He Himself has said, I will never leave you nor forsake you.",
     "nlt": "Don’t love money; be satisfied with what you have. For God has said, I will never fail you. I will never abandon you."
    }
   },
   {
    "ref": "James 3:17",
    "context": "What wisdom from heaven actually looks like in a room.",
    "text": {
     "niv": "But the wisdom that comes from heaven is first of all pure; then peace-loving, considerate, submissive, full of mercy and good fruit, impartial and sincere.",
     "esv": "But the wisdom from above is first pure, then peaceable, gentle, open to reason, full of mercy and good fruits, impartial and sincere.",
     "nkjv": "But the wisdom that is from above is first pure, then peaceable, gentle, willing to yield, full of mercy and good fruits, without partiality and without hypocrisy.",
     "nlt": "But the wisdom from above is first of all pure. It is also peace loving, gentle at all times, and willing to yield to others. It is full of mercy and the fruit of good deeds. It shows no favoritism and is always sincere."
    }
   },
   {
    "ref": "1 John 5:4",
    "context": "The victory that has already overcome the world.",
    "text": {
     "niv": "for everyone born of God overcomes the world. This is the victory that has overcome the world, even our faith.",
     "esv": "For everyone who has been born of God overcomes the world. And this is the victory that has overcome the world — our faith.",
     "nkjv": "For whatever is born of God overcomes the world. And this is the victory that has overcome the world—our faith.",
     "nlt": "For every child of God defeats this evil world, and we achieve this victory through our faith."
    }
   }
  ]
 },
 {
  "label": "Psalms & Proverbs",
  "verses": [
   {
    "ref": "Psalm 23:1",
    "context": "David's shepherd psalm begins with a settled conclusion.",
    "text": {
     "niv": "Psalm 23 A psalm of David. The Lord is my shepherd, I shall not be in want.",
     "esv": "The LORD is my shepherd; I shall not want.",
     "nkjv": "A Psalm of David. The LORD is my shepherd; I shall not want.",
     "nlt": "The LORD is my shepherd; I have all that I need."
    }
   },
   {
    "ref": "Psalm 119:105",
    "context": "The longest psalm's most famous line, on guidance.",
    "text": {
     "niv": "נ Nun Your word is a lamp to my feet and a light for my path.",
     "esv": "Your word is a lamp to my feet and a light to my path.",
     "nkjv": "Your word is a lamp to my feet And a light to my path.",
     "nlt": "Your word is a lamp to guide my feet and a light for my path."
    }
   },
   {
    "ref": "Psalm 46:1",
    "context": "The psalm that inspired 'A Mighty Fortress.'",
    "text": {
     "niv": "Psalm 46 For the director of music. Of the Sons of Korah. According to alamoth. A song. God is our refuge and strength, an ever-present help in trouble.",
     "esv": "God is our refuge and strength, a very present help in trouble.",
     "nkjv": "To the Chief Musician. A Psalm of the sons of Korah. A Song for Alamoth. God is our refuge and strength, A very present help in trouble.",
     "nlt": "God is our refuge and strength, always ready to help in times of trouble."
    }
   },
   {
    "ref": "Psalm 46:10",
    "context": "God's command to a frantic world: stand down.",
    "text": {
     "niv": "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth.",
     "esv": "Be still, and know that I am God. I will be exalted among the nations, I will be exalted in the earth!",
     "nkjv": "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth!",
     "nlt": "Be still, and know that I am God! I will be honored by every nation. I will be honored throughout the world."
    }
   },
   {
    "ref": "Psalm 27:1",
    "context": "David's logic: if God is these things, why fear?",
    "text": {
     "niv": "Psalm 27 Of David. The Lord is my light and my salvation— whom shall I fear? The Lord is the stronghold of my life— of whom shall I be afraid?",
     "esv": "The LORD is my light and my salvation; whom shall I fear? The LORD is the stronghold of my life; of whom shall I be afraid?",
     "nkjv": "A Psalm of David. The LORD is my light and my salvation; Whom shall I fear? The LORD is the strength of my life; Of whom shall I be afraid?",
     "nlt": "The LORD is my light and my salvation — so why should I be afraid? The LORD is my fortress, protecting me from danger, so why should I tremble?"
    }
   },
   {
    "ref": "Psalm 34:8",
    "context": "An invitation to test God's goodness firsthand.",
    "text": {
     "niv": "Taste and see that the Lord is good; blessed is the man who takes refuge in him.",
     "esv": "Oh, taste and see that the LORD is good! Blessed is the man who takes refuge in him!",
     "nkjv": "Oh, taste and see that the LORD is good; Blessed is the man who trusts in Him!",
     "nlt": "Taste and see that the LORD is good. Oh, the joys of those who take refuge in him!"
    }
   },
   {
    "ref": "Psalm 37:4",
    "context": "Delight first - desires follow.",
    "text": {
     "niv": "Delight yourself in the Lord and he will give you the desires of your heart.",
     "esv": "Delight yourself in the LORD, and he will give you the desires of your heart.",
     "nkjv": "Delight yourself also in the LORD, And He shall give you the desires of your heart.",
     "nlt": "Take delight in the LORD, and he will give you your heart’s desires."
    }
   },
   {
    "ref": "Psalm 51:10",
    "context": "David's prayer after his darkest failure.",
    "text": {
     "niv": "Create in me a pure heart, O God, and renew a steadfast spirit within me.",
     "esv": "Create in me a clean heart, O God, and renew a right spirit within me.",
     "nkjv": "Create in me a clean heart, O God, And renew a steadfast spirit within me.",
     "nlt": "Create in me a clean heart, O God. Renew a loyal spirit within me."
    }
   },
   {
    "ref": "Psalm 56:3",
    "context": "Written when David was seized by the Philistines in Gath.",
    "text": {
     "niv": "When I am afraid, I will trust in you.",
     "esv": "When I am afraid, I put my trust in you.",
     "nkjv": "Whenever I am afraid, I will trust in You.",
     "nlt": "But when I am afraid, I will put my trust in you."
    }
   },
   {
    "ref": "Psalm 118:24",
    "context": "The psalm sung on the way to Passover - and Palm Sunday.",
    "text": {
     "niv": "This is the day the Lord has made; let us rejoice and be glad in it.",
     "esv": "This is the day that the LORD has made; let us rejoice and be glad in it.",
     "nkjv": "This is the day the LORD has made; We will rejoice and be glad in it.",
     "nlt": "This is the day the LORD has made. We will rejoice and be glad in it."
    }
   },
   {
    "ref": "Psalm 121:1-2",
    "context": "A pilgrim song: where help actually comes from.",
    "text": {
     "niv": "Psalm 121 A song of ascents. I lift up my eyes to the hills— where does my help come from? My help comes from the Lord, the Maker of heaven and earth.",
     "esv": "I lift up my eyes to the hills. From where does my help come? My help comes from the LORD, who made heaven and earth.",
     "nkjv": "A Song of Ascents. I will lift up my eyes to the hills— From whence comes my help? My help comes from the LORD, Who made heaven and earth.",
     "nlt": "I look up to the mountains — does my help come from there? My help comes from the LORD, who made heaven and earth!"
    }
   },
   {
    "ref": "Psalm 139:14",
    "context": "David marvels at how he was made.",
    "text": {
     "niv": "I praise you because I am fearfully and wonderfully made; your works are wonderful, I know that full well.",
     "esv": "I praise you, for I am fearfully and wonderfully made. Wonderful are your works; my soul knows it very well.",
     "nkjv": "I will praise You, for I am fearfully and wonderfully made; Marvelous are Your works, And that my soul knows very well.",
     "nlt": "Thank you for making me so wonderfully complex! Your workmanship is marvelous — how well I know it."
    }
   },
   {
    "ref": "Psalm 19:14",
    "context": "A prayer to end the day - or begin one.",
    "text": {
     "niv": "May the words of my mouth and the meditation of my heart be pleasing in your sight, O Lord, my Rock and my Redeemer.",
     "esv": "Let the words of my mouth and the meditation of my heart be acceptable in your sight, O LORD, my rock and my redeemer.",
     "nkjv": "Let the words of my mouth and the meditation of my heart Be acceptable in Your sight, O LORD, my strength and my Redeemer.",
     "nlt": "May the words of my mouth and the meditation of my heart be pleasing to you, O LORD, my rock and my redeemer."
    }
   },
   {
    "ref": "Psalm 100:4",
    "context": "The doorway into God's presence is labeled thanksgiving.",
    "text": {
     "niv": "Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name.",
     "esv": "Enter his gates with thanksgiving, and his courts with praise! Give thanks to him; bless his name!",
     "nkjv": "Enter into His gates with thanksgiving, And into His courts with praise. Be thankful to Him, and bless His name.",
     "nlt": "Enter his gates with thanksgiving; go into his courts with praise. Give thanks to him and praise his name."
    }
   },
   {
    "ref": "Proverbs 3:5-6",
    "context": "The best-known road sign in Proverbs.",
    "text": {
     "niv": "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways acknowledge him, and he will make your paths straight.",
     "esv": "Trust in the LORD with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths.",
     "nkjv": "Trust in the LORD with all your heart, And lean not on your own understanding; In all your ways acknowledge Him, And He shall direct your paths.",
     "nlt": "Trust in the LORD with all your heart; do not depend on your own understanding. Seek his will in all you do, and he will show you which path to take."
    }
   },
   {
    "ref": "Proverbs 4:23",
    "context": "Why the heart gets a security detail.",
    "text": {
     "niv": "Above all else, guard your heart, for it is the wellspring of life.",
     "esv": "Keep your heart with all vigilance, for from it flow the springs of life.",
     "nkjv": "Keep your heart with all diligence, For out of it spring the issues of life.",
     "nlt": "Guard your heart above all else, for it determines the course of your life."
    }
   },
   {
    "ref": "Proverbs 16:9",
    "context": "Human plans meet divine steering.",
    "text": {
     "niv": "In his heart a man plans his course, but the Lord determines his steps.",
     "esv": "The heart of man plans his way, but the LORD establishes his steps.",
     "nkjv": "A man’s heart plans his way, But the LORD directs his steps.",
     "nlt": "We can make our plans, but the LORD determines our steps."
    }
   },
   {
    "ref": "Proverbs 17:17",
    "context": "The job description of a real friend.",
    "text": {
     "niv": "A friend loves at all times, and a brother is born for adversity.",
     "esv": "A friend loves at all times, and a brother is born for adversity.",
     "nkjv": "A friend loves at all times, And a brother is born for adversity.",
     "nlt": "A friend is always loyal, and a brother is born to help in time of need."
    }
   },
   {
    "ref": "Proverbs 18:10",
    "context": "God's name pictured as a fortified tower.",
    "text": {
     "niv": "The name of the Lord is a strong tower; the righteous run to it and are safe.",
     "esv": "The name of the LORD is a strong tower; the righteous man runs into it and is safe.",
     "nkjv": "The name of the LORD is a strong tower; The righteous run to it and are safe.",
     "nlt": "The name of the LORD is a strong fortress; the godly run to him and are safe."
    }
   },
   {
    "ref": "Proverbs 22:6",
    "context": "The long game of raising children.",
    "text": {
     "niv": "Train a child in the way he should go, and when he is old he will not turn from it.",
     "esv": "Train up a child in the way he should go; even when he is old he will not depart from it.",
     "nkjv": "Train up a child in the way he should go, And when he is old he will not depart from it.",
     "nlt": "Direct your children onto the right path, and when they are older, they will not leave it."
    }
   },
   {
    "ref": "Proverbs 27:17",
    "context": "Why we sharpen better together.",
    "text": {
     "niv": "As iron sharpens iron, so one man sharpens another.",
     "esv": "Iron sharpens iron, and one man sharpens another.",
     "nkjv": "As iron sharpens iron, So a man sharpens the countenance of his friend.",
     "nlt": "As iron sharpens iron, so a friend sharpens a friend."
    }
   },
   {
    "ref": "Proverbs 15:1",
    "context": "The physics of a soft answer.",
    "text": {
     "niv": "A gentle answer turns away wrath, but a harsh word stirs up anger.",
     "esv": "A soft answer turns away wrath, but a harsh word stirs up anger.",
     "nkjv": "A soft answer turns away wrath, But a harsh word stirs up anger.",
     "nlt": "A gentle answer deflects anger, but harsh words make tempers flare."
    }
   },
   {
    "ref": "Proverbs 16:3",
    "context": "Commit the work first; the plans come along.",
    "text": {
     "niv": "Commit to the Lord whatever you do, and your plans will succeed.",
     "esv": "Commit your work to the LORD, and your plans will be established.",
     "nkjv": "Commit your works to the LORD, And your thoughts will be established.",
     "nlt": "Commit your actions to the LORD, and your plans will succeed."
    }
   },
   {
    "ref": "Proverbs 31:25",
    "context": "The valiant woman, dressed in strength and laughing at tomorrow.",
    "text": {
     "niv": "She is clothed with strength and dignity; she can laugh at the days to come.",
     "esv": "Strength and dignity are her clothing, and she laughs at the time to come.",
     "nkjv": "Strength and honor are her clothing; She shall rejoice in time to come.",
     "nlt": "She is clothed with strength and dignity, and she laughs without fear of the future."
    }
   }
  ]
 },
 {
  "label": "The Pentateuch",
  "verses": [
   {
    "ref": "Genesis 1:1",
    "context": "The Bible's first sentence - everything starts here.",
    "text": {
     "niv": "The Beginning In the beginning God created the heavens and the earth.",
     "esv": "In the beginning, God created the heavens and the earth.",
     "nkjv": "In the beginning God created the heavens and the earth.",
     "nlt": "In the beginning God created the heavens and the earth."
    }
   },
   {
    "ref": "Genesis 1:27",
    "context": "Humanity's origin and dignity in a single verse.",
    "text": {
     "niv": "So God created man in his own image, in the image of God he created him; male and female he created them.",
     "esv": "So God created man in his own image, in the image of God he created him; male and female he created them.",
     "nkjv": "So God created man in His own image; in the image of God He created him; male and female He created them.",
     "nlt": "So God created human beings in his own image. In the image of God he created them; male and female he created them."
    }
   },
   {
    "ref": "Genesis 28:15",
    "context": "God's promise to Jacob at Bethel, dreaming of a stairway.",
    "text": {
     "niv": "I am with you and will watch over you wherever you go, and I will bring you back to this land. I will not leave you until I have done what I have promised you.",
     "esv": "Behold, I am with you and will keep you wherever you go, and will bring you back to this land. For I will not leave you until I have done what I have promised you.",
     "nkjv": "Behold, I am with you and will keep you wherever you go, and will bring you back to this land; for I will not leave you until I have done what I have spoken to you.",
     "nlt": "What’s more, I am with you, and I will protect you wherever you go. One day I will bring you back to this land. I will not leave you until I have finished giving you everything I have promised you."
    }
   },
   {
    "ref": "Genesis 50:20",
    "context": "Joseph's verdict on his brothers' betrayal, years later.",
    "text": {
     "niv": "You intended to harm me, but God intended it for good to accomplish what is now being done, the saving of many lives.",
     "esv": "As for you, you meant evil against me, but God meant it for good, to bring it about that many people should be kept alive, as they are today.",
     "nkjv": "But as for you, you meant evil against me; but God meant it for good, in order to bring it about as it is this day, to save many people alive.",
     "nlt": "You intended to harm me, but God intended it all for good. He brought me to this position so I could save the lives of many people."
    }
   },
   {
    "ref": "Exodus 14:14",
    "context": "Moses to Israel, trapped between Pharaoh and the sea.",
    "text": {
     "niv": "The Lord will fight for you; you need only to be still.",
     "esv": "The LORD will fight for you, and you have only to be silent.",
     "nkjv": "The LORD will fight for you, and you shall hold your peace.",
     "nlt": "The LORD himself will fight for you. Just stay calm."
    }
   },
   {
    "ref": "Exodus 15:2",
    "context": "From the song Israel sang on the far shore of the Red Sea.",
    "text": {
     "niv": "The Lord is my strength and my song; he has become my salvation. He is my God, and I will praise him, my father’s God, and I will exalt him.",
     "esv": "The LORD is my strength and my song, and he has become my salvation; this is my God, and I will praise him, my father's God, and I will exalt him.",
     "nkjv": "The LORD is my strength and song, And He has become my salvation; He is my God, and I will praise Him; My father’s God, and I will exalt Him.",
     "nlt": "The LORD is my strength and my song; he has given me victory. This is my God, and I will praise him — my father’s God, and I will exalt him!"
    }
   },
   {
    "ref": "Exodus 20:12",
    "context": "The fifth commandment - the first with a promise.",
    "text": {
     "niv": "Honor your father and your mother, so that you may live long in the land the Lord your God is giving you.",
     "esv": "Honor your father and your mother, that your days may be long in the land that the LORD your God is giving you.",
     "nkjv": "Honor your father and your mother, that your days may be long upon the land which the LORD your God is giving you.",
     "nlt": "Honor your father and mother. Then you will live a long, full life in the land the LORD your God is giving you."
    }
   },
   {
    "ref": "Exodus 33:14",
    "context": "God's answer when Moses refused to travel alone.",
    "text": {
     "niv": "The Lord replied, My Presence will go with you, and I will give you rest.",
     "esv": "And he said, My presence will go with you, and I will give you rest.",
     "nkjv": "And He said, My Presence will go with you, and I will give you rest.",
     "nlt": "The LORD replied, I will personally go with you, Moses, and I will give you rest — everything will be fine for you."
    }
   },
   {
    "ref": "Leviticus 19:18",
    "context": "The command Jesus called the second greatest.",
    "text": {
     "niv": "‘Do not seek revenge or bear a grudge against one of your people, but love your neighbor as yourself. I am the Lord.",
     "esv": "You shall not take vengeance or bear a grudge against the sons of your own people, but you shall love your neighbor as yourself: I am the LORD.",
     "nkjv": "You shall not take vengeance, nor bear any grudge against the children of your people, but you shall love your neighbor as yourself: I am the LORD.",
     "nlt": "Do not seek revenge or bear a grudge against a fellow Israelite, but love your neighbor as yourself. I am the LORD."
    }
   },
   {
    "ref": "Numbers 6:24-26",
    "context": "The blessing Aaron's priests spoke over Israel.",
    "text": {
     "niv": "‘The Lord bless you and keep you; the Lord make his face shine upon you and be gracious to you; the Lord turn his face toward you and give you peace.’",
     "esv": "The LORD bless you and keep you; the LORD make his face to shine upon you and be gracious to you; the LORD lift up his countenance upon you and give you peace.",
     "nkjv": "The LORD bless you and keep you; The LORD make His face shine upon you, And be gracious to you; The LORD lift up His countenance upon you, And give you peace. ’",
     "nlt": "‘May the LORD bless you and protect you. May the LORD smile on you and be gracious to you. May the LORD show you his favor and give you his peace.’"
    }
   },
   {
    "ref": "Numbers 23:19",
    "context": "Balaam, hired to curse Israel, explains why he can't.",
    "text": {
     "niv": "God is not a man, that he should lie, nor a son of man, that he should change his mind. Does he speak and then not act? Does he promise and not fulfill?",
     "esv": "God is not man, that he should lie, or a son of man, that he should change his mind. Has he said, and will he not do it? Or has he spoken, and will he not fulfill it?",
     "nkjv": "God is not a man, that He should lie, Nor a son of man, that He should repent. Has He said, and will He not do? Or has He spoken, and will He not make it good?",
     "nlt": "God is not a man, so he does not lie. He is not human, so he does not change his mind. Has he ever spoken and failed to act? Has he ever promised and not carried it through?"
    }
   },
   {
    "ref": "Deuteronomy 6:5",
    "context": "The heart of the Shema, recited daily in Israel.",
    "text": {
     "niv": "Love the Lord your God with all your heart and with all your soul and with all your strength.",
     "esv": "You shall love the LORD your God with all your heart and with all your soul and with all your might.",
     "nkjv": "You shall love the LORD your God with all your heart, with all your soul, and with all your strength.",
     "nlt": "And you must love the LORD your God with all your heart, all your soul, and all your strength."
    }
   },
   {
    "ref": "Deuteronomy 31:6",
    "context": "Moses' charge to Israel on the edge of the promised land.",
    "text": {
     "niv": "Be strong and courageous. Do not be afraid or terrified because of them, for the Lord your God goes with you; he will never leave you nor forsake you.",
     "esv": "Be strong and courageous. Do not fear or be in dread of them, for it is the LORD your God who goes with you. He will not leave you or forsake you.",
     "nkjv": "Be strong and of good courage, do not fear nor be afraid of them; for the LORD your God, He is the One who goes with you. He will not leave you nor forsake you.",
     "nlt": "So be strong and courageous! Do not be afraid and do not panic before them. For the LORD your God will personally go ahead of you. He will neither fail you nor abandon you."
    }
   },
   {
    "ref": "Deuteronomy 31:8",
    "context": "Moses hands Joshua the job - and the promise.",
    "text": {
     "niv": "The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged.",
     "esv": "It is the LORD who goes before you. He will be with you; he will not leave you or forsake you. Do not fear or be dismayed.",
     "nkjv": "And the LORD, He is the One who goes before you. He will be with you, He will not leave you nor forsake you; do not fear nor be dismayed.",
     "nlt": "Do not be afraid or discouraged, for the LORD will personally go ahead of you. He will be with you; he will neither fail you nor abandon you."
    }
   },
   {
    "ref": "Deuteronomy 7:9",
    "context": "Covenant love with a thousand-generation warranty.",
    "text": {
     "niv": "Know therefore that the Lord your God is God; he is the faithful God, keeping his covenant of love to a thousand generations of those who love him and keep his commands.",
     "esv": "Know therefore that the LORD your God is God, the faithful God who keeps covenant and steadfast love with those who love him and keep his commandments, to a thousand generations,",
     "nkjv": "Therefore know that the LORD your God, He is God, the faithful God who keeps covenant and mercy for a thousand generations with those who love Him and keep His commandments;",
     "nlt": "Understand, therefore, that the LORD your God is indeed God. He is the faithful God who keeps his covenant for a thousand generations and lavishes his unfailing love on those who love him and obey his commands."
    }
   },
   {
    "ref": "Genesis 2:24",
    "context": "The Bible's founding statement on marriage.",
    "text": {
     "niv": "For this reason a man will leave his father and mother and be united to his wife, and they will become one flesh.",
     "esv": "Therefore a man shall leave his father and his mother and hold fast to his wife, and they shall become one flesh.",
     "nkjv": "Therefore a man shall leave his father and mother and be joined to his wife, and they shall become one flesh.",
     "nlt": "This explains why a man leaves his father and mother and is joined to his wife, and the two are united into one."
    }
   },
   {
    "ref": "Exodus 20:8",
    "context": "The fourth commandment: a day set apart.",
    "text": {
     "niv": "Remember the Sabbath day by keeping it holy.",
     "esv": "Remember the Sabbath day, to keep it holy.",
     "nkjv": "Remember the Sabbath day, to keep it holy.",
     "nlt": "Remember to observe the Sabbath day by keeping it holy."
    }
   },
   {
    "ref": "Deuteronomy 8:3",
    "context": "The wilderness lesson Jesus quoted to the tempter.",
    "text": {
     "niv": "He humbled you, causing you to hunger and then feeding you with manna, which neither you nor your fathers had known, to teach you that man does not live on bread alone but on every word that comes from the mouth of the Lord.",
     "esv": "And he humbled you and let you hunger and fed you with manna, which you did not know, nor did your fathers know, that he might make you know that man does not live by bread alone, but man lives by every word that comes from the mouth of the LORD.",
     "nkjv": "So He humbled you, allowed you to hunger, and fed you with manna which you did not know nor did your fathers know, that He might make you know that man shall not live by bread alone; but man lives by every word that proceeds from the mouth of the LORD.",
     "nlt": "Yes, he humbled you by letting you go hungry and then feeding you with manna, a food previously unknown to you and your ancestors. He did it to teach you that people do not live by bread alone; rather, we live by every word that comes from the mouth of the LORD."
    }
   },
   {
    "ref": "Genesis 9:13",
    "context": "The rainbow gets its job description.",
    "text": {
     "niv": "I have set my rainbow in the clouds, and it will be the sign of the covenant between me and the earth.",
     "esv": "I have set my bow in the cloud, and it shall be a sign of the covenant between me and the earth.",
     "nkjv": "I set My rainbow in the cloud, and it shall be for the sign of the covenant between Me and the earth.",
     "nlt": "I have placed my rainbow in the clouds. It is the sign of my covenant with you and with all the earth."
    }
   },
   {
    "ref": "Genesis 12:2",
    "context": "God's promise that started Abraham's journey.",
    "text": {
     "niv": "I will make you into a great nation and I will bless you; I will make your name great, and you will be a blessing.",
     "esv": "And I will make of you a great nation, and I will bless you and make your name great, so that you will be a blessing.",
     "nkjv": "I will make you a great nation; I will bless you And make your name great; And you shall be a blessing.",
     "nlt": "I will make you into a great nation. I will bless you and make you famous, and you will be a blessing to others."
    }
   },
   {
    "ref": "Exodus 19:5",
    "context": "God's offer to Israel at the foot of Sinai.",
    "text": {
     "niv": "Now if you obey me fully and keep my covenant, then out of all nations you will be my treasured possession. Although the whole earth is mine,",
     "esv": "Now therefore, if you will indeed obey my voice and keep my covenant, you shall be my treasured possession among all peoples, for all the earth is mine;",
     "nkjv": "Now therefore, if you will indeed obey My voice and keep My covenant, then you shall be a special treasure to Me above all people; for all the earth is Mine.",
     "nlt": "Now if you will obey me and keep my covenant, you will be my own special treasure from among all the peoples on earth; for all the earth belongs to me."
    }
   },
   {
    "ref": "Deuteronomy 32:4",
    "context": "From the song of Moses: God as the Rock.",
    "text": {
     "niv": "He is the Rock, his works are perfect, and all his ways are just. A faithful God who does no wrong, upright and just is he.",
     "esv": "The Rock, his work is perfect, for all his ways are justice. A God of faithfulness and without iniquity, just and upright is he.",
     "nkjv": "He is the Rock, His work is perfect; For all His ways are justice, A God of truth and without injustice; Righteous and upright is He.",
     "nlt": "He is the Rock; his deeds are perfect. Everything he does is just and fair. He is a faithful God who does no wrong; how just and upright he is!"
    }
   },
   {
    "ref": "Genesis 15:6",
    "context": "The verse Paul built the doctrine of faith upon.",
    "text": {
     "niv": "Abram believed the Lord, and he credited it to him as righteousness.",
     "esv": "And he believed the LORD, and he counted it to him as righteousness.",
     "nkjv": "And he believed in the LORD, and He accounted it to him for righteousness.",
     "nlt": "And Abram believed the LORD, and the LORD counted him as righteous because of his faith."
    }
   },
   {
    "ref": "Deuteronomy 4:29",
    "context": "A promise for seekers, even from a far country.",
    "text": {
     "niv": "But if from there you seek the Lord your God, you will find him if you look for him with all your heart and with all your soul.",
     "esv": "But from there you will seek the LORD your God and you will find him, if you search after him with all your heart and with all your soul.",
     "nkjv": "But from there you will seek the LORD your God, and you will find Him if you seek Him with all your heart and with all your soul.",
     "nlt": "But from there you will search again for the LORD your God. And if you search for him with all your heart and soul, you will find him."
    }
   }
  ]
 }
];
