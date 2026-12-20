// Basics 1: Foundations
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Basics 1: Foundations", "Sounds, greetings, numbers and your first requests");

JP.add({
  id: "klanken",
  title: "Sounds and pronunciation",
  goal: "You pronounce the five vowels, long sounds and the small pause well enough for Japanese people to understand you.",
  notes: [
    "Japanese has only five vowels: a, i, u, e, o. They always sound the same, short and pure. a as in 'father' (but short), i as in 'machine', u as in 'food' but with flat, unrounded lips, e as in 'bed', o as in 'boat' without the glide at the end.",
    "Every syllable (called a 'mora') takes the same amount of time. A long vowel (ō, ū, ā) really lasts two beats. obasan (aunt) and obāsan (grandmother) are different words.",
    "A double consonant, like in kitte (stamp), means a short silent beat before the sound: ki-[pause]-te. Without the pause you say kite (come).",
    "The Japanese r is one quick tap of the tongue behind the upper teeth, between an English r, l and d. It sounds like the 'tt' in American 'butter'.",
    "In polite sentences the final u often almost disappears: desu sounds like 'dess', -masu like 'mass'. sukiyaki sounds like 'skiyaki'.",
    "Japanese has no strong stress like English. Speak evenly, with small changes in pitch. Heavy stress on one syllable makes words harder to recognise."
  ],
  tips: [
    "Listen at slow speed first, then repeat right away (shadowing).",
    "f in fu is soft: blow air between almost closed lips, without touching your teeth to your lip."
  ],
  words: [
    ["おばさん","おばさん","obasan","aunt / middle-aged woman","Short a."],
    ["おばあさん","おばあさん","obāsan","grandmother / old woman","Long aa: two beats."],
    ["きて","きて","kite","come (please)","No pause."],
    ["切手","きって","kitte","postage stamp","Small pause before the t."],
    ["東京","とうきょう","Tōkyō","Tokyo","Two long o's: toh-kyoh."],
    ["京都","きょうと","Kyōto","Kyoto","kyo is one syllable: kyoh-to, not kee-yo-to."],
    ["富士山","ふじさん","Fujisan","Mount Fuji","Soft f. Japanese say Fujisan, not Fujiyama."],
    ["本","ほん","hon","book","The n at the end counts as its own beat."],
    ["ラーメン","らーめん","rāmen","ramen","Long aa and a tapped r."],
    ["日本","にほん","Nihon","Japan"],
    ["日本語","にほんご","nihongo","Japanese (language)"],
    ["英語","えいご","eigo","English (language)"],
    ["駅","えき","eki","station"],
    ["水","みず","mizu","water"],
    ["人","ひと","hito","person"]
  ],
  phrases: [
    ["あいうえお","あいうえお","a i u e o","the five vowels","Short and pure, never glide into another vowel."],
    ["かきくけこ","かきくけこ","ka ki ku ke ko","the k-row"],
    ["さしすせそ","さしすせそ","sa shi su se so","the s-row","shi, not si."],
    ["たちつてと","たちつてと","ta chi tsu te to","the t-row","tsu as in 'tsunami', chi as in 'cheese'."],
    ["らりるれろ","らりるれろ","ra ri ru re ro","the r-row","One quick tap of the tongue."],
    ["です","です","desu","is / am / are (polite)","Sounds like 'dess'."]
  ]
});

JP.add({
  id: "begroeten",
  title: "Greetings and politeness",
  goal: "You can greet people, say thank you, apologise and ask for things politely.",
  notes: [
    "Sumimasen is the most important word of your trip. It means 'excuse me' (to get attention, for example from a waiter), 'sorry', and even 'thank you for the trouble'.",
    "Onegai shimasu goes after something you want: 'mizu, onegai shimasu' (water, please). Kudasai does the same: 'mizu o kudasai'.",
    "Daijōbu desu means 'it's okay', but is also used as a polite 'no, thank you' (for example when you don't need a bag).",
    "You don't need to bow deeply. A small nod of the head when you thank or greet someone is already very polite.",
    "Always use the polite -masu/desu forms with people you don't know. That is exactly what this course teaches."
  ],
  tips: [
    "Staff say 'irasshaimase' (welcome) when you walk in. You don't need to answer; a nod is enough.",
    "Say 'gochisōsama deshita' when you leave a restaurant. Staff really appreciate it."
  ],
  words: [
    ["こんにちは","こんにちは","konnichiwa","Hello / Good afternoon"],
    ["こんばんは","こんばんは","konbanwa","Good evening"],
    ["どうも","どうも","dōmo","Thanks (casual)","Short thanks, for example at the till."],
    ["はい","はい","hai","Yes","Also means 'I'm listening'."],
    ["いいえ","いいえ","iie","No","Can sound blunt; people often prefer 'daijōbu desu'."],
    ["さようなら","さようなら","sayōnara","Goodbye","Rather final, like 'farewell'. For 'see you' say じゃあ、また."],
    ["お客さん","おきゃくさん","okyakusan","customer / guest"],
    ["店","みせ","mise","shop"],
    ["朝","あさ","asa","morning"],
    ["夜","よる","yoru","night / evening"],
    ["名前","なまえ","namae","name"]
  ],
  phrases: [
    ["おはようございます","おはようございます","ohayō gozaimasu","Good morning","Until about 10 a.m."],
    ["ありがとうございます","ありがとうございます","arigatō gozaimasu","Thank you very much","The polite form, always safe."],
    ["すみません","すみません","sumimasen","Excuse me / Sorry","To get attention or to apologise."],
    ["ごめんなさい","ごめんなさい","gomen nasai","I'm sorry","More personal than sumimasen."],
    ["お願いします","おねがいします","onegai shimasu","Please (when asking for something)"],
    ["大丈夫です","だいじょうぶです","daijōbu desu","I'm fine / It's okay / No, thanks"],
    ["いただきます","いただきます","itadakimasu","(said before eating)","Said before you start eating, like 'let's eat'."],
    ["ごちそうさまでした","ごちそうさまでした","gochisōsama deshita","Thank you for the meal","After eating, or when leaving a restaurant."],
    ["おやすみなさい","おやすみなさい","oyasumi nasai","Good night"],
    ["失礼します","しつれいします","shitsurei shimasu","Excuse me (entering or leaving)","When entering or leaving a room or office."],
    ["じゃあ、また","じゃあ、また","jā, mata","See you (later)","Casual and friendly."]
  ],
  dialogue: {
    title: "In a small shop",
    roles: {"A":"Shopkeeper","B":"You"},
    lines: [
      ["A","いらっしゃいませ。","いらっしゃいませ","irasshaimase.","Welcome!"],
      ["B","こんにちは。","こんにちは","konnichiwa.","Hello."],
      ["A","こんにちは。","こんにちは","konnichiwa.","Hello."],
      ["B","すみません、これをお願いします。","すみません、これをおねがいします","sumimasen, kore o onegai shimasu.","Excuse me, this one please."],
      ["A","はい、ありがとうございます。","はい、ありがとうございます","hai, arigatō gozaimasu.","Yes, thank you very much."],
      ["B","どうも。","どうも","dōmo.","Thanks."]
    ]
  }
});

JP.add({
  id: "voorstellen",
  title: "Introducing yourself",
  goal: "You can say who you are, where you are from and that you are travelling.",
  notes: [
    "The basic pattern is 'X wa Y desu': X is Y. 'Watashi wa Tijmen desu' means 'I am Tijmen'. The particle wa is written with the kana は (normally 'ha').",
    "In conversation you usually leave out 'watashi wa' when it's clear you are talking about yourself. Just 'Tijmen desu' is perfectly natural.",
    "The Netherlands is Oranda (オランダ) in Japanese; a Dutch person is Oranda-jin. -jin after a country means a person from that country.",
    "Yoroshiku onegai shimasu has no exact translation. It means roughly 'nice to meet you, I look forward to getting along'. You say it at the end of your introduction."
  ],
  tips: [
    "Practise your own introduction until you can say it without thinking. It gives you confidence in every conversation."
  ],
  words: [
    ["はじめまして","はじめまして","hajimemashite","Nice to meet you","Only when you meet someone for the first time."],
    ["私","わたし","watashi","I / me"],
    ["オランダ","おらんだ","Oranda","the Netherlands"],
    ["国","くに","kuni","country"],
    ["旅行","りょこう","ryokō","travel / trip"],
    ["学生","がくせい","gakusei","student"],
    ["仕事","しごと","shigoto","work / job"]
  ],
  phrases: [
    ["テイメンです","ていめんです","Teimen desu","I'm Tijmen","Your name + desu. Tijmen in katakana is テイメン (tei-men); foreign names are written in katakana."],
    ["私は","わたしは","watashi wa","As for me / I"],
    ["オランダから来ました","おらんだからきました","Oranda kara kimashita","I'm from the Netherlands","Literally: I came from the Netherlands."],
    ["オランダ人です","おらんだじんです","Oranda-jin desu","I'm Dutch"],
    ["よろしくお願いします","よろしくおねがいします","yoroshiku onegai shimasu","Pleased to meet you"],
    ["日本は初めてです","にほんははじめてです","Nihon wa hajimete desu","It's my first time in Japan"],
    ["旅行で来ました","りょこうできました","ryokō de kimashita","I came here for travel"],
    ["お名前は？","おなまえは","o-namae wa?","What's your name?","With a rising tone, as a question."],
    ["どこから来ましたか","どこからきましたか","doko kara kimashita ka","Where are you from?","ka at the end turns a sentence into a question."],
    ["学生です","がくせいです","gakusei desu","I'm a student"],
    ["会社員です","かいしゃいんです","kaishain desu","I'm an office worker"]
  ],
  dialogue: {
    title: "Meeting someone in a hostel",
    roles: {"A":"Yuki","B":"You"},
    lines: [
      ["A","はじめまして。ゆきです。","はじめまして。ゆきです","hajimemashite. Yuki desu.","Nice to meet you. I'm Yuki."],
      ["B","はじめまして。テイメンです。","はじめまして。ていめんです","hajimemashite. Teimen desu.","Nice to meet you. I'm Tijmen."],
      ["A","どこから来ましたか。","どこからきましたか","doko kara kimashita ka.","Where are you from?"],
      ["B","オランダから来ました。","おらんだからきました","Oranda kara kimashita.","I'm from the Netherlands."],
      ["A","日本は初めてですか。","にほんははじめてですか","Nihon wa hajimete desu ka.","Is this your first time in Japan?"],
      ["B","はい、初めてです。よろしくお願いします。","はい、はじめてです。よろしくおねがいします","hai, hajimete desu. yoroshiku onegai shimasu.","Yes, it's my first time. Pleased to meet you."]
    ]
  }
});

JP.add({
  id: "getallen1",
  title: "Numbers 1 to 10 and counting",
  goal: "You count to ten, say how many people you are and order a number of things.",
  notes: [
    "Japanese has two counting systems. The Chinese-origin one (ichi, ni, san...) is used for prices, time and numbers. The native Japanese one (hitotsu, futatsu, mittsu...) counts loose things, like 'two coffees'.",
    "4 and 7 each have two pronunciations. Use 'yon' and 'nana'; 'shi' (4) sounds like the word for death and is often avoided.",
    "People are counted separately: hitori (1 person), futari (2 people), and then number + nin: sannin, yonin.",
    "When in doubt, say the number and show it with your fingers."
  ],
  tips: [
    "At a restaurant they ask 'nanmei-sama desu ka' (how many people?). Answer 'futari desu' and hold up two fingers."
  ],
  words: [
    ["一","いち","ichi","one"],
    ["二","に","ni","two"],
    ["三","さん","san","three"],
    ["四","よん","yon","four","Also 'shi', but yon is safer."],
    ["五","ご","go","five"],
    ["六","ろく","roku","six"],
    ["七","なな","nana","seven","Also 'shichi'."],
    ["八","はち","hachi","eight"],
    ["九","きゅう","kyū","nine"],
    ["十","じゅう","jū","ten"],
    ["一つ","ひとつ","hitotsu","one (thing)"],
    ["二つ","ふたつ","futatsu","two (things)"],
    ["三つ","みっつ","mittsu","three (things)","Mind the small pause: mit-tsu."],
    ["零","れい","rei","zero (also ゼロ zero)"],
    ["何人","なんにん","nannin","how many people"],
    ["いくつ","いくつ","ikutsu","how many (things)"],
    ["四人","よにん","yonin","four people"],
    ["五人","ごにん","gonin","five people"]
  ],
  phrases: [
    ["一人です","ひとりです","hitori desu","Just one person"],
    ["二人です","ふたりです","futari desu","Two people"],
    ["三人です","さんにんです","sannin desu","Three people"]
  ],
  dialogue: {
    title: "Arriving at a restaurant",
    roles: {"A":"Waiter","B":"You"},
    lines: [
      ["A","いらっしゃいませ。何名様ですか。","いらっしゃいませ。なんめいさまですか","irasshaimase. nanmei-sama desu ka.","Welcome. How many people?"],
      ["B","二人です。","ふたりです","futari desu.","Two people."],
      ["A","はい、こちらへどうぞ。","はい、こちらへどうぞ","hai, kochira e dōzo.","Yes, this way please."],
      ["B","ありがとうございます。","ありがとうございます","arigatō gozaimasu.","Thank you."]
    ]
  }
});

JP.add({
  id: "hulpvragen",
  title: "Asking for help with Japanese",
  goal: "You can say you don't understand and ask for repetition, slower speech or a translation.",
  notes: [
    "These are your lifebuoys. With these phrases you can keep any conversation going in Japanese, even when you understand only half.",
    "'X wa nihongo de nan desu ka' (what is X in Japanese?) is the best learning tool you have: you learn words from real Japanese people.",
    "-te kudasai means 'please do...'. Yukkuri hanashite kudasai = please speak slowly. You'll learn this form properly in module 34."
  ],
  tips: [
    "Rather say 'mō ichido onegai shimasu' than nod as if you understood. People are happy to help when they see you're trying."
  ],
  words: [
    ["えっと","えっと","etto","Um... / Let me see","To buy time while you think."],
    ["意味","いみ","imi","meaning"],
    ["言葉","ことば","kotoba","word / language"],
    ["少し","すこし","sukoshi","a little"],
    ["もう一度","もういちど","mō ichido","once more"],
    ["ゆっくり","ゆっくり","yukkuri","slowly"]
  ],
  phrases: [
    ["わかりません","わかりません","wakarimasen","I don't understand"],
    ["わかりました","わかりました","wakarimashita","I understand / Got it","Past form of wakarimasu: 'I've understood / got it'. Learn it as a set phrase for now; the -mashita past is explained in module 32."],
    ["もう一度お願いします","もういちどおねがいします","mō ichido onegai shimasu","Once more, please"],
    ["ゆっくり話してください","ゆっくりはなしてください","yukkuri hanashite kudasai","Please speak slowly","-te kudasai = please do... Use it as a set phrase for now; module 34 shows how to make it from any verb."],
    ["英語を話せますか","えいごをはなせますか","eigo o hanasemasu ka","Can you speak English?"],
    ["日本語が少しだけ話せます","にほんごがすこしだけはなせます","nihongo ga sukoshi dake hanasemasu","I can speak only a little Japanese"],
    ["これは日本語で何ですか","これはにほんごでなんですか","kore wa nihongo de nan desu ka","What is this in Japanese?"],
    ["どういう意味ですか","どういういみですか","dō iu imi desu ka","What does it mean?"],
    ["書いてください","かいてください","kaite kudasai","Please write it down"],
    ["ちょっと待ってください","ちょっとまってください","chotto matte kudasai","Please wait a moment"],
    ["大丈夫です、わかります","だいじょうぶです、わかります","daijōbu desu, wakarimasu","It's okay, I understand"]
  ],
  dialogue: {
    title: "Someone speaks too fast",
    roles: {"A":"Passer-by","B":"You"},
    lines: [
      ["A","すみません、この近くにコンビニはありますか。","すみません、このちかくにこんびにはありますか","sumimasen, kono chikaku ni konbini wa arimasu ka.","Excuse me, is there a convenience store near here?"],
      ["B","すみません、ゆっくり話してください。","すみません、ゆっくりはなしてください","sumimasen, yukkuri hanashite kudasai.","Sorry, please speak slowly."],
      ["A","コンビニ、ありますか。","こんびに、ありますか","konbini, arimasu ka.","A convenience store, is there one?"],
      ["B","ああ、わかりました。あそこです。","ああ、わかりました。あそこです","ā, wakarimashita. asoko desu.","Ah, I understand. It's over there."],
      ["A","ありがとうございます。","ありがとうございます","arigatō gozaimasu.","Thank you."]
    ]
  }
});

JP.add({
  id: "koresore",
  title: "This, that and over there",
  goal: "You point out things and places with kore/sore/are and koko/soko/asoko.",
  notes: [
    "Japanese has three distances. ko- = near me, so- = near you, a- = far from both of us. Question words start with do-.",
    "Things: kore (this), sore (that), are (that over there), dore (which one).",
    "Places: koko (here), soko (there, near you), asoko (over there), doko (where).",
    "With pointing and 'kore' you can order in any shop, even without knowing the word."
  ],
  tips: [
    "Point with an open hand rather than one finger; it's more polite in Japan."
  ],
  words: [
    ["これ","これ","kore","this (near me)"],
    ["それ","それ","sore","that (near you)"],
    ["あれ","あれ","are","that (over there)"],
    ["どれ","どれ","dore","which one"],
    ["ここ","ここ","koko","here"],
    ["そこ","そこ","soko","there (near you)"],
    ["あそこ","あそこ","asoko","over there"],
    ["どこ","どこ","doko","where"],
    ["何","なに / なん","nani / nan","what"],
    ["食べ物","たべもの","tabemono","food"],
    ["飲み物","のみもの","nomimono","drink"],
    ["たこ焼き","たこやき","takoyaki","octopus balls"],
    ["焼きそば","やきそば","yakisoba","fried noodles"]
  ],
  phrases: [
    ["これは何ですか","これはなんですか","kore wa nan desu ka","What is this?"],
    ["それは何ですか","それはなんですか","sore wa nan desu ka","What is that?"],
    ["あれは何ですか","あれはなんですか","are wa nan desu ka","What is that over there?"],
    ["あそこです","あそこです","asoko desu","It's over there"],
    ["これは水です","これはみずです","kore wa mizu desu","This is water","Pattern: X wa Y desu."],
    ["どれですか","どれですか","dore desu ka","Which one is it?"]
  ],
  dialogue: {
    title: "At a food market",
    roles: {"A":"Vendor","B":"You"},
    lines: [
      ["B","すみません、これは何ですか。","すみません、これはなんですか","sumimasen, kore wa nan desu ka.","Excuse me, what is this?"],
      ["A","それはたこ焼きです。","それはたこやきです","sore wa takoyaki desu.","That's takoyaki."],
      ["B","あれは何ですか。","あれはなんですか","are wa nan desu ka.","What is that over there?"],
      ["A","あれは焼きそばです。","あれはやきそばです","are wa yakisoba desu.","That's yakisoba."],
      ["B","じゃあ、これをお願いします。","じゃあ、これをおねがいします","jā, kore o onegai shimasu.","Well then, this one please."]
    ]
  }
});

JP.add({
  id: "kudasai",
  title: "Asking for things with kudasai",
  goal: "You ask for things with 'X o kudasai' and 'X o onegai shimasu', including amounts.",
  notes: [
    "Pattern: [thing] o kudasai = please give me [thing]. The particle o (written を) marks the thing you want.",
    "With an amount: [thing] o [number] kudasai. 'Kōhī o futatsu kudasai' = two coffees, please. The number comes after the thing.",
    "Onegai shimasu is a little softer and more polite than kudasai. Both are fine."
  ],
  tips: [
    "In practice people often say just the thing + onegai shimasu: 'kore, onegai shimasu'."
  ],
  words: [
    ["コーヒー","こーひー","kōhī","coffee"],
    ["お茶","おちゃ","ocha","(green) tea"],
    ["ビール","びーる","bīru","beer"],
    ["箸","はし","hashi","chopsticks"],
    ["地図","ちず","chizu","map"],
    ["注文","ちゅうもん","chūmon","order"]
  ],
  phrases: [
    ["水をください","みずをください","mizu o kudasai","Water, please"],
    ["コーヒーをください","こーひーをください","kōhī o kudasai","Coffee, please"],
    ["お茶をください","おちゃをください","ocha o kudasai","Green tea, please"],
    ["これをください","これをください","kore o kudasai","This one, please"],
    ["それを二つください","それをふたつください","sore o futatsu kudasai","Two of those, please"],
    ["ビールを一つお願いします","びーるをひとつおねがいします","bīru o hitotsu onegai shimasu","One beer, please"],
    ["メニューをください","めにゅーをください","menyū o kudasai","The menu, please"],
    ["レシートをください","れしーとをください","reshīto o kudasai","Receipt, please"],
    ["箸をください","はしをください","hashi o kudasai","Chopsticks, please"],
    ["フォークはありますか","ふぉーくはありますか","fōku wa arimasu ka","Do you have a fork?"],
    ["地図をください","ちずをください","chizu o kudasai","A map, please"],
    ["もう一つください","もうひとつください","mō hitotsu kudasai","One more, please"]
  ],
  dialogue: {
    title: "Ordering coffee",
    roles: {"A":"Barista","B":"You"},
    lines: [
      ["A","いらっしゃいませ。ご注文は？","いらっしゃいませ。ごちゅうもんは","irasshaimase. go-chūmon wa?","Welcome. Your order?"],
      ["B","コーヒーを二つください。","こーひーをふたつください","kōhī o futatsu kudasai.","Two coffees, please."],
      ["A","ホットですか、アイスですか。","ほっとですか、あいすですか","hotto desu ka, aisu desu ka.","Hot or iced?"],
      ["B","ホットでお願いします。","ほっとでおねがいします","hotto de onegai shimasu.","Hot, please."],
      ["A","かしこまりました。","かしこまりました","kashikomarimashita.","Certainly."]
    ]
  }
});

JP.add({
  id: "doko",
  title: "Where is...?",
  goal: "You ask where something is and understand simple answers.",
  notes: [
    "Pattern: [place] wa doko desu ka = where is [place]? Start with 'sumimasen' to get someone's attention.",
    "Answers you'll often hear: asoko desu (over there), migi (right), hidari (left), massugu (straight on), mō sukoshi saki (a bit further).",
    "You don't need to understand everything: watch the pointing hand and listen for key words like migi and hidari."
  ],
  tips: [
    "Toilets are called toire or o-tearai. In stations they are almost always signposted with pictograms."
  ],
  words: [
    ["入口","いりぐち","iriguchi","entrance"],
    ["右","みぎ","migi","right"],
    ["左","ひだり","hidari","left"],
    ["まっすぐ","まっすぐ","massugu","straight ahead"],
    ["トイレ","といれ","toire","toilet"],
    ["出口","でぐち","deguchi","exit"],
    ["コンビニ","こんびに","konbini","convenience store"],
    ["近く","ちかく","chikaku","nearby"],
    ["道","みち","michi","road / way"]
  ],
  phrases: [
    ["トイレはどこですか","といれはどこですか","toire wa doko desu ka","Where is the toilet?"],
    ["駅はどこですか","えきはどこですか","eki wa doko desu ka","Where is the station?"],
    ["出口はどこですか","でぐちはどこですか","deguchi wa doko desu ka","Where is the exit?"],
    ["コンビニはどこですか","こんびにはどこですか","konbini wa doko desu ka","Where is a convenience store?"],
    ["近いですか","ちかいですか","chikai desu ka","Is it near?"],
    ["遠いですか","とおいですか","tōi desu ka","Is it far?"],
    ["この近くに","このちかくに","kono chikaku ni","near here"],
    ["あっちです","あっちです","atchi desu","It's that way","Casual way to say 'that way'."]
  ],
  dialogue: {
    title: "Looking for the toilet",
    roles: {"A":"Staff member","B":"You"},
    lines: [
      ["B","すみません、トイレはどこですか。","すみません、といれはどこですか","sumimasen, toire wa doko desu ka.","Excuse me, where is the toilet?"],
      ["A","まっすぐ行って、左です。","まっすぐいって、ひだりです","massugu itte, hidari desu.","Go straight, then it's on the left."],
      ["B","左ですね。ありがとうございます。","ひだりですね。ありがとうございます","hidari desu ne. arigatō gozaimasu.","On the left, right? Thank you."]
    ]
  }
});

JP.add({
  id: "geld",
  title: "Big numbers and money",
  goal: "You understand prices up to 10,000 yen and ask how you can pay.",
  notes: [
    "After ten you build numbers: 11 = jū-ichi, 20 = ni-jū, 35 = san-jū-go. 100 = hyaku, 1,000 = sen, 10,000 = man.",
    "Watch the sound changes: 300 = sanbyaku, 600 = roppyaku, 800 = happyaku, 3,000 = sanzen, 8,000 = hassen.",
    "Japanese counts in ten-thousands: 10,000 yen = ichiman en, 50,000 yen = goman en.",
    "Yen is pronounced 'en'. Prices are nearly always on a screen or receipt, so focus on hearing the first numbers."
  ],
  tips: [
    "Many tills turn a screen towards you with the amount. Put your money in the small tray on the counter, not in the cashier's hand."
  ],
  words: [
    ["百","ひゃく","hyaku","one hundred"],
    ["三百","さんびゃく","sanbyaku","three hundred","Sound change: hyaku becomes byaku."],
    ["円","えん","en","yen"],
    ["お金","おかね","okane","money"],
    ["現金","げんきん","genkin","cash"],
    ["カード","かーど","kādo","card"],
    ["全部で","ぜんぶで","zenbu de","in total"],
    ["六百","ろっぴゃく","roppyaku","six hundred"],
    ["八千","はっせん","hassen","eight thousand"]
  ],
  phrases: [
    ["五百円","ごひゃくえん","gohyaku en","500 yen"],
    ["千円","せんえん","sen en","1,000 yen"],
    ["三千円","さんぜんえん","sanzen en","3,000 yen","Sound change: sen becomes zen."],
    ["一万円","いちまんえん","ichiman en","10,000 yen"],
    ["いくらですか","いくらですか","ikura desu ka","How much is it?"],
    ["全部でいくらですか","ぜんぶでいくらですか","zenbu de ikura desu ka","How much is it altogether?"],
    ["カードで払えますか","かーどではらえますか","kādo de haraemasu ka","Can I pay by card?"],
    ["現金で払います","げんきんではらいます","genkin de haraimasu","I'll pay in cash"],
    ["高いですね","たかいですね","takai desu ne","That's expensive, isn't it"],
    ["安いですね","やすいですね","yasui desu ne","That's cheap, isn't it"],
    ["千五百円です","せんごひゃくえんです","sen gohyaku en desu","It's 1,500 yen"]
  ],
  dialogue: {
    title: "Paying",
    roles: {"A":"Cashier","B":"You"},
    lines: [
      ["A","全部で二千三百円です。","ぜんぶでにせんさんびゃくえんです","zenbu de nisen sanbyaku en desu.","That's 2,300 yen altogether."],
      ["B","カードで払えますか。","かーどではらえますか","kādo de haraemasu ka.","Can I pay by card?"],
      ["A","はい、大丈夫です。","はい、だいじょうぶです","hai, daijōbu desu.","Yes, that's fine."],
      ["B","じゃあ、カードでお願いします。","じゃあ、かーどでおねがいします","jā, kādo de onegai shimasu.","Then by card, please."]
    ]
  }
});

JP.add({
  id: "herhaling1",
  review: true,
  title: "Review: Basics 1",
  goal: "You combine everything from part 1 in one conversation: greeting, ordering, asking and paying.",
  notes: [
    "This is a review module. The exercises draw mostly on modules 1 to 9, with extra focus on what you still find hard.",
    "The conversation combines everything. Try it without hints first. If it works, you're ready for part 2: getting around.",
    "New in this module are a few small linking words that make conversations sound more natural."
  ],
  tips: [
    "Do the conversation three times: with romaji, without romaji, and then by ear only."
  ],
  words: [
    ["じゃあ","じゃあ","jā","Well then / In that case"],
    ["あの","あの","ano","Um, excuse me... (to get attention softly)"],
    ["あと","あと","ato","and also / after"],
    ["親子丼","おやこどん","oyakodon","chicken and egg rice bowl"],
    ["ご飯","ごはん","gohan","rice / meal"]
  ],
  phrases: [
    ["そうです","そうです","sō desu","That's right"],
    ["ちがいます","ちがいます","chigaimasu","That's wrong / No, that's not it"],
    ["これでいいですか","これでいいですか","kore de ii desu ka","Is this okay?"],
    ["はい、どうぞ","はい、どうぞ","hai, dōzo","Here you are / Go ahead"]
  ],
  dialogue: {
    title: "Your first lunch in Japan",
    roles: {"A":"Waiter","B":"You"},
    lines: [
      ["A","いらっしゃいませ。何名様ですか。","いらっしゃいませ。なんめいさまですか","irasshaimase. nanmei-sama desu ka.","Welcome. How many people?"],
      ["B","一人です。","ひとりです","hitori desu.","Just one."],
      ["A","こちらへどうぞ。","こちらへどうぞ","kochira e dōzo.","This way please."],
      ["B","すみません、これは何ですか。","すみません、これはなんですか","sumimasen, kore wa nan desu ka.","Excuse me, what is this?"],
      ["A","それは親子丼です。","それはおやこどんです","sore wa oyakodon desu.","That's oyakodon (chicken and egg rice bowl)."],
      ["B","じゃあ、これをください。あと、水をお願いします。","じゃあ、これをください。あと、みずをおねがいします","jā, kore o kudasai. ato, mizu o onegai shimasu.","Then this one please. And water, please."],
      ["A","かしこまりました。","かしこまりました","kashikomarimashita.","Certainly."],
      ["B","すみません、いくらですか。","すみません、いくらですか","sumimasen, ikura desu ka.","Excuse me, how much is it?"],
      ["A","九百八十円です。","きゅうひゃくはちじゅうえんです","kyūhyaku hachijū en desu.","It's 980 yen."],
      ["B","はい、どうぞ。ごちそうさまでした。","はい、どうぞ。ごちそうさまでした","hai, dōzo. gochisōsama deshita.","Here you go. Thank you for the meal."]
    ]
  }
});
