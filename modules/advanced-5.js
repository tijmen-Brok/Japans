// Advanced 5: Fluency and confidence (modules 91-100)
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Advanced 5: Fluency and confidence", "Stories, feelings, dialect, sound words and the end of your trip");

JP.add({
  id: "storytelling",
  title: "Telling a story",
  goal: "You tell a short story about something that happened, in the right order and with feeling.",
  notes: [
    "Order words: saisho ni (first), tsugi ni (next), sorekara (and then), sono ato (after that), saigo ni (finally), kekkyoku (in the end).",
    "Set the scene with time and place: 'Kinō no yoru, Shibuya de...' (last night in Shibuya...). Then the -te form strings actions together.",
    "-te iru toki = while / when (I was doing): 'Aruite iru toki, ame ga futte kimashita' = while I was walking, it started to rain.",
    "Finish with how you felt: 'Bikkuri shimashita' (I was surprised), 'Omoshirokatta desu' (it was funny)."
  ],
  tips: ["Prepare two or three short stories from your trip. People will ask 'Nani ka omoshiroi koto, arimashita ka?' (anything interesting happen?)."],
  words: [
    ["最初に", "さいしょに", "saisho ni", "first (of all)"],
    ["次に", "つぎに", "tsugi ni", "next"],
    ["その後", "そのあと", "sono ato", "after that"],
    ["最後に", "さいごに", "saigo ni", "finally / lastly"],
    ["結局", "けっきょく", "kekkyoku", "in the end"],
    ["突然", "とつぜん", "totsuzen", "suddenly"],
    ["びっくり", "びっくり", "bikkuri", "surprise / surprised"]
  ],
  phrases: [
    ["昨日の夜、面白いことがありました", "きのうのよる、おもしろいことがありました", "kinō no yoru, omoshiroi koto ga arimashita", "Something funny happened last night"],
    ["最初に、駅で道に迷いました", "さいしょに、えきでみちにまよいました", "saisho ni, eki de michi ni mayoimashita", "First, I got lost at the station"],
    ["歩いているとき、雨が降ってきました", "あるいているとき、あめがふってきました", "aruite iru toki, ame ga futte kimashita", "While I was walking, it started to rain"],
    ["突然、知らない人が傘をくれました", "とつぜん、しらないひとがかさをくれました", "totsuzen, shiranai hito ga kasa o kuremashita", "Suddenly a stranger gave me an umbrella"],
    ["本当にびっくりしました", "ほんとうにびっくりしました", "hontō ni bikkuri shimashita", "I was really surprised"],
    ["結局、ホテルまで送ってくれました", "けっきょく、ほてるまでおくってくれました", "kekkyoku, hoteru made okutte kuremashita", "In the end, they walked me to my hotel"],
    ["何か面白いこと、ありましたか", "なにかおもしろいこと、ありましたか", "nanika omoshiroi koto, arimashita ka", "Did anything interesting happen?"],
    ["それで、どうなりましたか", "それで、どうなりましたか", "sore de, dō narimashita ka", "So what happened then?"],
    ["いい思い出になりました", "いいおもいでになりました", "ii omoide ni narimashita", "It became a good memory"]
  ],
  dialogue: {
    title: "The umbrella story",
    roles: { A: "Friend", B: "You" },
    lines: [
      ["A", "何か面白いこと、ありましたか。", "なにかおもしろいこと、ありましたか", "nanika omoshiroi koto, arimashita ka.", "Did anything interesting happen?"],
      ["B", "はい！昨日の夜、渋谷を歩いているとき、雨が降ってきました。", "はい。きのうのよる、しぶやをあるいているとき、あめがふってきました", "hai! kinō no yoru, Shibuya o aruite iru toki, ame ga futte kimashita.", "Yes! Last night, while I was walking in Shibuya, it started to rain."],
      ["A", "傘はありましたか。", "かさはありましたか", "kasa wa arimashita ka.", "Did you have an umbrella?"],
      ["B", "いいえ。でも、突然、知らない人が傘をくれたんです。", "いいえ。でも、とつぜん、しらないひとがかさをくれたんです", "iie. demo, totsuzen, shiranai hito ga kasa o kureta n desu.", "No. But suddenly a stranger gave me an umbrella."],
      ["A", "へえ！それで、どうなりましたか。", "へえ。それで、どうなりましたか", "hē! sore de, dō narimashita ka.", "Wow! So what happened then?"],
      ["B", "結局、ホテルまで一緒に歩いてくれました。本当にびっくりしました。", "けっきょく、ほてるまでいっしょにあるいてくれました。ほんとうにびっくりしました", "kekkyoku, hoteru made issho ni aruite kuremashita. hontō ni bikkuri shimashita.", "In the end, they walked with me to my hotel. I was really surprised."],
      ["A", "いい思い出になりましたね。", "いいおもいでになりましたね", "ii omoide ni narimashita ne.", "That became a nice memory, didn't it."]
    ]
  }
});

JP.add({
  id: "feelings-plus",
  title: "Feelings and reactions",
  goal: "You react naturally to good news, bad news and surprises.",
  notes: [
    "Good news: yokatta (I'm glad, that's great), omedetō (congratulations), yatta! (yes! I did it!).",
    "Bad news: zannen (too bad), taihen (that's tough), kawaisō (poor thing), shikata ga nai (it can't be helped).",
    "Surprise: e! (huh?), uso! (no way!, casual), maji de? (seriously?, very casual), bikkuri shita (I was surprised).",
    "Feelings with -te: 'Aete ureshii desu' (I'm happy to meet you), 'Kikete yokatta desu' (I'm glad I heard / asked)."
  ],
  tips: ["'Shikata ga nai' expresses a very Japanese attitude: accepting what you can't change. You'll hear it when trains are cancelled."],
  words: [
    ["良かった", "よかった", "yokatta", "I'm glad / that's good"],
    ["おめでとう", "おめでとう", "omedetō", "congratulations"],
    ["やった", "やった", "yatta", "Yes! / I did it!"],
    ["悔しい", "くやしい", "kuyashii", "frustrated (after a loss)"],
    ["仕方がない", "しかたがない", "shikata ga nai", "it can't be helped"],
    ["うそ", "うそ", "uso", "no way! (literally: a lie)"],
    ["心配", "しんぱい", "shinpai", "worry"],
    ["安心", "あんしん", "anshin", "relief / peace of mind"]
  ],
  phrases: [
    ["よかったですね！", "よかったですね", "yokatta desu ne!", "That's great! (I'm happy for you)"],
    ["おめでとうございます", "おめでとうございます", "omedetō gozaimasu", "Congratulations"],
    ["それは残念ですね", "それはざんねんですね", "sore wa zannen desu ne", "That's too bad"],
    ["仕方がないですね", "しかたがないですね", "shikata ga nai desu ne", "It can't be helped"],
    ["えっ、本当ですか", "えっ、ほんとうですか", "e, hontō desu ka", "Huh, really?"],
    ["心配しないでください", "しんぱいしないでください", "shinpai shinaide kudasai", "Please don't worry"],
    ["安心しました", "あんしんしました", "anshin shimashita", "I'm relieved"],
    ["会えて嬉しいです", "あえてうれしいです", "aete ureshii desu", "I'm happy to see you"],
    ["感謝しています", "かんしゃしています", "kansha shite imasu", "I'm grateful"],
    ["大変でしたね", "たいへんでしたね", "taihen deshita ne", "That must have been tough"]
  ],
  dialogue: {
    title: "Good news, bad news",
    roles: { A: "Friend", B: "You" },
    lines: [
      ["A", "富士山のチケット、取れましたか。", "ふじさんのちけっと、とれましたか", "Fujisan no chiketto, toremashita ka.", "Did you get the Mt. Fuji tickets?"],
      ["B", "はい、取れました！", "はい、とれました", "hai, toremashita!", "Yes, I got them!"],
      ["A", "よかったですね！", "よかったですね", "yokatta desu ne!", "That's great!"],
      ["B", "でも、明日は雨みたいです。", "でも、あしたはあめみたいです", "demo, ashita wa ame mitai desu.", "But it looks like rain tomorrow."],
      ["A", "それは残念ですね。でも、仕方がないですね。", "それはざんねんですね。でも、しかたがないですね", "sore wa zannen desu ne. demo, shikata ga nai desu ne.", "That's too bad. But it can't be helped."],
      ["B", "そうですね。雨でも行きます！", "そうですね。あめでもいきます", "sō desu ne. ame demo ikimasu!", "True. I'll go even if it rains!"]
    ]
  }
});

JP.add({
  id: "kansai",
  title: "Kansai dialect",
  goal: "You recognise the most common Kansai-ben words you'll hear in Osaka, Kyoto and Kobe.",
  notes: [
    "Kansai-ben is the dialect of the Osaka-Kyoto-Kobe region. Everyone there understands standard Japanese, so keep speaking it, but recognising a few words helps a lot.",
    "Big ones: ōkini (thank you), akan (no good, can't), honma (really), meccha (very), nandeyanen (why on earth?! the classic comedy retort), ya instead of da (sō ya = sō da).",
    "Negatives often end in -hen: wakarahen = wakaranai (don't understand), ikehen = ikenai.",
    "Prices in Osaka markets: 'nanbo?' = how much? (standard: ikura?)."
  ],
  tips: ["Using one Kansai word, like a cheerful 'ōkini!' when leaving a shop in Osaka, often gets a big smile."],
  words: [
    ["おおきに", "おおきに", "ōkini", "thank you (Kansai)"],
    ["あかん", "あかん", "akan", "no good / can't (Kansai)"],
    ["ほんま", "ほんま", "honma", "really / true (Kansai)"],
    ["めっちゃ", "めっちゃ", "meccha", "very (Kansai, now common everywhere)"],
    ["なんぼ", "なんぼ", "nanbo", "how much (Kansai)"],
    ["ちゃう", "ちゃう", "chau", "it's not / wrong (Kansai)"],
    ["かまへん", "かまへん", "kamahen", "no problem / don't mind (Kansai)"],
    ["しんどい", "しんどい", "shindoi", "tiring / exhausting"]
  ],
  phrases: [
    ["ほんまに？", "ほんまに", "honma ni?", "Really? (Kansai)"],
    ["めっちゃおいしい！", "めっちゃおいしい", "meccha oishii!", "Super tasty!"],
    ["これ、なんぼ？", "これ、なんぼ", "kore, nanbo?", "How much is this? (Kansai)"],
    ["あかんで", "あかんで", "akan de", "You can't do that (Kansai)"],
    ["そうやな", "そうやな", "sō ya na", "That's right (Kansai, = sō da ne)"],
    ["分からへん", "わからへん", "wakarahen", "I don't understand (Kansai)"],
    ["かまへんよ", "かまへんよ", "kamahen yo", "No problem (Kansai)"],
    ["なんでやねん！", "なんでやねん", "nande ya nen!", "Why on earth?! (Kansai comedy retort)"],
    ["おおきに！", "おおきに", "ōkini!", "Thanks! (Kansai)"]
  ],
  dialogue: {
    title: "At an Osaka market",
    roles: { A: "Stall owner", B: "You" },
    lines: [
      ["A", "らっしゃい！このたこ焼き、めっちゃうまいで！", "らっしゃい。このたこやき、めっちゃうまいで", "rasshai! kono takoyaki, meccha umai de!", "Welcome! This takoyaki is super tasty!"],
      ["B", "これ、なんぼですか。", "これ、なんぼですか", "kore, nanbo desu ka.", "How much is this?"],
      ["A", "おっ、関西弁やな！六個で五百円や。", "おっ、かんさいべんやな。ろっこでごひゃくえんや", "o, Kansai-ben ya na! rokko de gohyaku en ya.", "Oh, Kansai dialect! Six for 500 yen."],
      ["B", "じゃあ、六個ください。", "じゃあ、ろっこください", "jā, rokko kudasai.", "Then six, please."],
      ["A", "はい、熱いから気いつけてや。", "はい、あついからきいつけてや", "hai, atsui kara kī tsukete ya.", "Here you go. They're hot, so be careful."],
      ["B", "ほんまにおいしい！おおきに！", "ほんまにおいしい。おおきに", "honma ni oishii! ōkini!", "Really delicious! Thanks!"]
    ]
  }
});

JP.add({
  id: "sound-words",
  title: "Sound and feeling words",
  goal: "You understand and use common onomatopoeia that describe sounds, textures and feelings.",
  notes: [
    "Japanese has hundreds of sound-symbolic words (giongo and gitaigo). They describe sounds, but also textures, states and feelings, and they're everywhere: in menus, ads, manga and conversation.",
    "Food: fuwafuwa (fluffy), mochimochi (chewy), sakusaku (crispy, light), paripari (crunchy), tsurutsuru (smooth, slurpable noodles).",
    "Feelings: wakuwaku (excited), dokidoki (heart pounding, nervous), iraira (irritated), nikoniko (smiling).",
    "Others: perapera (fluent), pikapika (sparkling clean), guruguru (round and round), gorogoro (lazing around). Many take suru or to: 'wakuwaku shimasu' (I'm excited)."
  ],
  tips: ["Read the menu descriptions in cafés: 'fuwafuwa pankēki' (fluffy pancakes) is a classic."],
  words: [
    ["ふわふわ", "ふわふわ", "fuwafuwa", "fluffy / soft"],
    ["もちもち", "もちもち", "mochimochi", "chewy / springy"],
    ["さくさく", "さくさく", "sakusaku", "crispy / light"],
    ["ぱりぱり", "ぱりぱり", "paripari", "crunchy"],
    ["わくわく", "わくわく", "wakuwaku", "excited"],
    ["どきどき", "どきどき", "dokidoki", "heart pounding / nervous"],
    ["ぺらぺら", "ぺらぺら", "perapera", "fluent"],
    ["ぴかぴか", "ぴかぴか", "pikapika", "sparkling / shiny"],
    ["ぐっすり", "ぐっすり", "gussuri", "(sleep) soundly"],
    ["ぺこぺこ", "ぺこぺこ", "pekopeko", "starving (stomach)"]
  ],
  phrases: [
    ["このパンケーキ、ふわふわですね", "このぱんけーき、ふわふわですね", "kono pankēki, fuwafuwa desu ne", "These pancakes are so fluffy"],
    ["天ぷらがさくさくです", "てんぷらがさくさくです", "tenpura ga sakusaku desu", "The tempura is light and crispy"],
    ["わくわくしています", "わくわくしています", "wakuwaku shite imasu", "I'm excited"],
    ["どきどきしました", "どきどきしました", "dokidoki shimashita", "My heart was pounding"],
    ["お腹がぺこぺこです", "おなかがぺこぺこです", "onaka ga pekopeko desu", "I'm starving"],
    ["ぐっすり寝ました", "ぐっすりねました", "gussuri nemashita", "I slept like a log"],
    ["日本語がぺらぺらになりたいです", "にほんごがぺらぺらになりたいです", "nihongo ga perapera ni naritai desu", "I want to become fluent in Japanese"],
    ["部屋がぴかぴかです", "へやがぴかぴかです", "heya ga pikapika desu", "The room is sparkling clean"],
    ["もちもちしておいしい", "もちもちしておいしい", "mochimochi shite oishii", "Chewy and tasty"]
  ],
  dialogue: {
    title: "Breakfast at a café",
    roles: { A: "Friend", B: "You" },
    lines: [
      ["A", "昨日はよく寝ましたか。", "きのうはよくねましたか", "kinō wa yoku nemashita ka.", "Did you sleep well last night?"],
      ["B", "はい、ぐっすり寝ました。でも、お腹がぺこぺこです。", "はい、ぐっすりねました。でも、おなかがぺこぺこです", "hai, gussuri nemashita. demo, onaka ga pekopeko desu.", "Yes, I slept like a log. But I'm starving."],
      ["A", "ここのパンケーキはふわふわで有名ですよ。", "ここのぱんけーきはふわふわでゆうめいですよ", "koko no pankēki wa fuwafuwa de yūmei desu yo.", "The pancakes here are famous for being fluffy."],
      ["B", "わくわくします！", "わくわくします", "wakuwaku shimasu!", "I'm so excited!"],
      ["A", "どうですか。", "どうですか", "dō desu ka.", "How is it?"],
      ["B", "本当にふわふわ！最高です。", "ほんとうにふわふわ。さいこうです", "hontō ni fuwafuwa! saikō desu.", "Really fluffy! It's the best."]
    ]
  }
});

JP.add({
  id: "polite-plus",
  title: "Extra-polite requests",
  goal: "You make very polite requests for bigger favours, in hotels, offices and with older people.",
  notes: [
    "Politeness ladder: -te kudasai (please do) → -te moraemasu ka (could you?) → -te itadakemasu ka (could you kindly?) → -te itadakemasen ka (would you be so kind as to?).",
    "-sasete itadakemasen ka = would you kindly let me...? 'Koko de matasete itadakemasen ka' = may I please wait here?",
    "Opening phrases make big requests softer: 'osoreirimasu ga' (I'm sorry to trouble you, but), 'otesū desu ga' (sorry for the trouble, but), 'moshi yoroshikereba' (if it's all right with you).",
    "Use these for real favours: changing a booking, asking someone to call for you, special requests at a ryokan."
  ],
  tips: ["You don't need these for everyday shopping. Save them for when you're asking someone to go out of their way."],
  words: [
    ["いただく", "いただく", "itadaku", "to receive (humble)"],
    ["恐れ入りますが", "おそれいりますが", "osoreirimasu ga", "I'm sorry to trouble you, but"],
    ["お手数ですが", "おてすうですが", "otesū desu ga", "sorry for the trouble, but"],
    ["よろしければ", "よろしければ", "yoroshikereba", "if it's all right"],
    ["お願い", "おねがい", "onegai", "request / favour"]
  ],
  phrases: [
    ["電話していただけますか", "でんわしていただけますか", "denwa shite itadakemasu ka", "Could you kindly make a call for me?"],
    ["恐れ入りますが、写真を撮っていただけませんか", "おそれいりますが、しゃしんをとっていただけませんか", "osoreirimasu ga, shashin o totte itadakemasen ka", "Sorry to trouble you, but would you kindly take a photo?"],
    ["お手数ですが、タクシーを呼んでいただけますか", "おてすうですが、たくしーをよんでいただけますか", "otesū desu ga, takushī o yonde itadakemasu ka", "Sorry for the trouble, but could you call a taxi?"],
    ["ここで待たせていただけませんか", "ここでまたせていただけませんか", "koko de matasete itadakemasen ka", "May I please wait here?"],
    ["もし、よろしければ", "もし、よろしければ", "moshi, yoroshikereba", "If it's all right with you"],
    ["一つお願いがあるんですが", "ひとつおねがいがあるんですが", "hitotsu onegai ga aru n desu ga", "I have a favour to ask..."],
    ["教えていただき、ありがとうございました", "おしえていただき、ありがとうございました", "oshiete itadaki, arigatō gozaimashita", "Thank you very much for telling me"],
    ["ご迷惑をおかけしました", "ごめいわくをおかけしました", "go-meiwaku o okake shimashita", "I'm sorry for the trouble I caused"]
  ],
  dialogue: {
    title: "A special request at the ryokan",
    roles: { A: "Ryokan host", B: "You" },
    lines: [
      ["B", "すみません、一つお願いがあるんですが。", "すみません、ひとつおねがいがあるんですが", "sumimasen, hitotsu onegai ga aru n desu ga.", "Excuse me, I have a favour to ask."],
      ["A", "はい、何でしょうか。", "はい、なんでしょうか", "hai, nan deshō ka.", "Yes, what can I do for you?"],
      ["B", "お手数ですが、明日のレストランの予約を電話でしていただけませんか。", "おてすうですが、あしたのれすとらんのよやくをでんわでしていただけませんか", "otesū desu ga, ashita no resutoran no yoyaku o denwa de shite itadakemasen ka.", "Sorry for the trouble, but could you kindly book a restaurant by phone for tomorrow?"],
      ["A", "かしこまりました。何時に、何名様ですか。", "かしこまりました。なんじに、なんめいさまですか", "kashikomarimashita. nanji ni, nanmei-sama desu ka.", "Certainly. What time, and for how many people?"],
      ["B", "七時に二人でお願いします。", "しちじにふたりでおねがいします", "shichiji ni futari de onegai shimasu.", "Seven o'clock for two, please."],
      ["A", "予約が取れました。", "よやくがとれました", "yoyaku ga toremashita.", "The reservation is made."],
      ["B", "ありがとうございます。ご迷惑をおかけしました。", "ありがとうございます。ごめいわくをおかけしました", "arigatō gozaimasu. go-meiwaku o okake shimashita.", "Thank you. Sorry for the trouble."]
    ]
  }
});

JP.add({
  id: "oops",
  title: "Oops: things that went wrong",
  goal: "You explain small accidents and mistakes and apologise appropriately.",
  notes: [
    "-te shimaimashita = I (accidentally / regrettably) did: 'Saifu o otoshite shimaimashita' = I dropped my wallet (unfortunately). Casual: -chatta: 'otoshichatta'.",
    "It also shows something is completely done: 'Zenbu tabete shimaimashita' = I ate it all up.",
    "shimatta! = oh no! (realising a mistake). 'Machigaemashita' = I made a mistake.",
    "Apologies by strength: sumimasen < mōshiwake arimasen (very sorry). For your own small mistake, 'sumimasen, machigaemashita' is perfect."
  ],
  tips: ["Japanese people value a clear, quick apology. 'Sumimasen' with a small bow solves most small mishaps."],
  words: [
    ["しまった", "しまった", "shimatta", "Oh no! / Darn!"],
    ["落とす", "おとす", "otosu", "to drop"],
    ["間違える", "まちがえる", "machigaeru", "to make a mistake"],
    ["こぼす", "こぼす", "kobosu", "to spill"],
    ["乗り過ごす", "のりすごす", "norisugosu", "to miss your stop"],
    ["割る", "わる", "waru", "to break (glass, dishes)"]
  ],
  phrases: [
    ["しまった！", "しまった", "shimatta!", "Oh no!"],
    ["財布を落としてしまいました", "さいふをおとしてしまいました", "saifu o otoshite shimaimashita", "I dropped my wallet"],
    ["電車を間違えてしまいました", "でんしゃをまちがえてしまいました", "densha o machigaete shimaimashita", "I took the wrong train"],
    ["駅を乗り過ごしてしまいました", "えきをのりすごしてしまいました", "eki o norisugoshite shimaimashita", "I missed my stop"],
    ["水をこぼしてしまいました。すみません", "みずをこぼしてしまいました。すみません", "mizu o koboshite shimaimashita. sumimasen", "I spilled some water. Sorry"],
    ["コップを割ってしまいました", "こっぷをわってしまいました", "koppu o watte shimaimashita", "I broke a glass"],
    ["全部食べてしまいました", "ぜんぶたべてしまいました", "zenbu tabete shimaimashita", "I ate it all up"],
    ["申し訳ありません", "もうしわけありません", "mōshiwake arimasen", "I'm very sorry"],
    ["気にしないでください", "きにしないでください", "ki ni shinaide kudasai", "Please don't worry about it"]
  ],
  dialogue: {
    title: "Missed your stop",
    roles: { A: "Station staff", B: "You" },
    lines: [
      ["B", "すみません、寝てしまって、駅を乗り過ごしてしまいました。", "すみません、ねてしまって、えきをのりすごしてしまいました", "sumimasen, nete shimatte, eki o norisugoshite shimaimashita.", "Excuse me, I fell asleep and missed my stop."],
      ["A", "どちらで降りる予定でしたか。", "どちらでおりるよていでしたか", "dochira de oriru yotei deshita ka.", "Where were you supposed to get off?"],
      ["B", "上野です。", "うえのです", "Ueno desu.", "Ueno."],
      ["A", "反対側のホームから戻れますよ。この切符のままで大丈夫です。", "はんたいがわのほーむからもどれますよ。このきっぷのままでだいじょうぶです", "hantaigawa no hōmu kara modoremasu yo. kono kippu no mama de daijōbu desu.", "You can go back from the platform on the other side. Your ticket is still fine."],
      ["B", "よかった。ありがとうございます。", "よかった。ありがとうございます", "yokatta. arigatō gozaimasu.", "Phew. Thank you."],
      ["A", "気にしないでください。よくあることですよ。", "きにしないでください。よくあることですよ", "ki ni shinaide kudasai. yoku aru koto desu yo.", "Don't worry about it. It happens a lot."]
    ]
  }
});

JP.add({
  id: "dreams",
  title: "Dreams and future plans",
  goal: "You talk about your hopes, goals and what you want to do in the future.",
  notes: [
    "-tai to omotte imasu = I've been thinking I'd like to: 'Mata Nihon ni kitai to omotte imasu' = I'm hoping to come to Japan again.",
    "-ru yō ni naritai desu = I want to become able to: 'Nihongo ga hanaseru yō ni naritai desu' = I want to be able to speak Japanese.",
    "yume = dream: 'Watashi no yume wa ... koto desu' = my dream is to...",
    "shōrai = the future: 'Shōrai, nani o shitai desu ka' = what do you want to do in the future?"
  ],
  tips: ["Telling people you want to keep learning Japanese is a lovely way to end a conversation."],
  words: [
    ["留学", "りゅうがく", "ryūgaku", "studying abroad"],
    ["将来", "しょうらい", "shōrai", "the future"],
    ["目標", "もくひょう", "mokuhyō", "goal"],
    ["続ける", "つづける", "tsuzukeru", "to continue"],
    ["いつか", "いつか", "itsuka", "someday"],
    ["夢", "ゆめ", "yume", "dream"]
  ],
  phrases: [
    ["また日本に来たいと思っています", "またにほんにきたいとおもっています", "mata Nihon ni kitai to omotte imasu", "I'm hoping to come to Japan again"],
    ["日本語が話せるようになりたいです", "にほんごがはなせるようになりたいです", "nihongo ga hanaseru yō ni naritai desu", "I want to be able to speak Japanese"],
    ["日本語の勉強を続けます", "にほんごのべんきょうをつづけます", "nihongo no benkyō o tsuzukemasu", "I'll keep studying Japanese"],
    ["私の夢は日本中を旅行することです", "わたしのゆめはにほんじゅうをりょこうすることです", "watashi no yume wa Nihon-jū o ryokō suru koto desu", "My dream is to travel all over Japan"],
    ["将来、何をしたいですか", "しょうらい、なにをしたいですか", "shōrai, nani o shitai desu ka", "What do you want to do in the future?"],
    ["いつか北海道に行きたいです", "いつかほっかいどうにいきたいです", "itsuka Hokkaidō ni ikitai desu", "Someday I want to go to Hokkaido"],
    ["今年の目標は何ですか", "ことしのもくひょうはなんですか", "kotoshi no mokuhyō wa nan desu ka", "What's your goal this year?"],
    ["次は桜の季節に来たいです", "つぎはさくらのきせつにきたいです", "tsugi wa sakura no kisetsu ni kitai desu", "Next time I'd like to come in cherry-blossom season"]
  ],
  dialogue: {
    title: "Talking about the future",
    roles: { A: "Host", B: "You" },
    lines: [
      ["A", "日本語、本当に上手になりましたね。", "にほんご、ほんとうにじょうずになりましたね", "nihongo, hontō ni jōzu ni narimashita ne.", "Your Japanese has really improved."],
      ["B", "ありがとうございます。もっと話せるようになりたいです。", "ありがとうございます。もっとはなせるようになりたいです", "arigatō gozaimasu. motto hanaseru yō ni naritai desu.", "Thank you. I want to be able to speak more."],
      ["A", "また日本に来ますか。", "またにほんにきますか", "mata Nihon ni kimasu ka.", "Will you come to Japan again?"],
      ["B", "はい、次は桜の季節に来たいと思っています。", "はい、つぎはさくらのきせつにきたいとおもっています", "hai, tsugi wa sakura no kisetsu ni kitai to omotte imasu.", "Yes, I'm hoping to come in cherry-blossom season next time."],
      ["A", "いいですね。夢は何ですか。", "いいですね。ゆめはなんですか", "ii desu ne. yume wa nan desu ka.", "Lovely. What's your dream?"],
      ["B", "私の夢は日本中を旅行することです。", "わたしのゆめはにほんじゅうをりょこうすることです", "watashi no yume wa Nihon-jū o ryokō suru koto desu.", "My dream is to travel all over Japan."]
    ]
  }
});

JP.add({
  id: "homevisit",
  title: "Visiting a Japanese home",
  goal: "You know the manners and phrases for visiting someone's home or staying with a family.",
  notes: [
    "At the door: 'Ojama shimasu' (literally: I'll intrude) when you enter, and 'Ojama shimashita' when you leave. Take off your shoes in the genkan (entrance) and turn them to face the door.",
    "Bring a small gift (temiyage). Hand it over with both hands.",
    "At the table: 'itadakimasu' before eating and 'gochisōsama deshita' after. It's polite to try everything; saying 'oishii desu' often makes your host happy.",
    "In the bath at a home, the water is shared: wash outside the tub first and don't drain the water when you're done."
  ],
  tips: ["If you're staying several nights, offer to help: 'Nanika tetsudaimashō ka' (shall I help with something?)."],
  words: [
    ["お邪魔します", "おじゃまします", "ojama shimasu", "Excuse me for intruding (entering a home)"],
    ["玄関", "げんかん", "genkan", "entrance hall (where shoes come off)"],
    ["手土産", "てみやげ", "temiyage", "small gift for your host"],
    ["家", "いえ", "ie", "house / home"],
    ["座布団", "ざぶとん", "zabuton", "floor cushion"],
    ["お祝い", "おいわい", "oiwai", "celebration / congratulatory gift"]
  ],
  phrases: [
    ["お邪魔します", "おじゃまします", "ojama shimasu", "Excuse me for intruding (when entering)"],
    ["お邪魔しました", "おじゃましました", "ojama shimashita", "Thank you for having me (when leaving)"],
    ["これ、よかったら皆さんでどうぞ", "これ、よかったらみなさんでどうぞ", "kore, yokattara minasan de dōzo", "Here, please share this with everyone"],
    ["素敵なお家ですね", "すてきなおうちですね", "suteki na o-uchi desu ne", "What a lovely home"],
    ["何か手伝いましょうか", "なにかてつだいましょうか", "nanika tetsudaimashō ka", "Shall I help with something?"],
    ["とてもおいしいです。何という料理ですか", "とてもおいしいです。なんというりょうりですか", "totemo oishii desu. nan to iu ryōri desu ka", "It's delicious. What's this dish called?"],
    ["お風呂、お先にいただきます", "おふろ、おさきにいただきます", "o-furo, o-saki ni itadakimasu", "I'll take the bath first, thank you"],
    ["泊めてくださって、ありがとうございます", "とめてくださって、ありがとうございます", "tomete kudasatte, arigatō gozaimasu", "Thank you for letting me stay"]
  ],
  dialogue: {
    title: "Dinner at a friend's home",
    roles: { A: "Friend's mother", B: "You" },
    lines: [
      ["A", "いらっしゃい。どうぞ、上がってください。", "いらっしゃい。どうぞ、あがってください", "irasshai. dōzo, agatte kudasai.", "Welcome. Please come in."],
      ["B", "お邪魔します。これ、よかったら皆さんでどうぞ。", "おじゃまします。これ、よかったらみなさんでどうぞ", "ojama shimasu. kore, yokattara minasan de dōzo.", "Thank you for having me. Here, please share this with everyone."],
      ["A", "まあ、ありがとう。さあ、ご飯にしましょう。", "まあ、ありがとう。さあ、ごはんにしましょう", "mā, arigatō. sā, gohan ni shimashō.", "Oh, thank you. Now, let's eat."],
      ["B", "いただきます。とてもおいしいです。何という料理ですか。", "いただきます。とてもおいしいです。なんというりょうりですか", "itadakimasu. totemo oishii desu. nan to iu ryōri desu ka.", "Let's eat. This is delicious. What's this dish called?"],
      ["A", "肉じゃがです。家庭料理ですよ。", "にくじゃがです。かていりょうりですよ", "nikujaga desu. katei ryōri desu yo.", "It's nikujaga. Home cooking."],
      ["B", "ごちそうさまでした。何か手伝いましょうか。", "ごちそうさまでした。なにかてつだいましょうか", "gochisōsama deshita. nanika tetsudaimashō ka.", "Thank you for the meal. Shall I help with something?"],
      ["A", "大丈夫よ。ゆっくりしてね。", "だいじょうぶよ。ゆっくりしてね", "daijōbu yo. yukkuri shite ne.", "It's fine. Just relax."]
    ]
  }
});

JP.add({
  id: "farewell",
  title: "Saying goodbye at the end of the trip",
  goal: "You say goodbye warmly, thank people for everything and promise to stay in touch.",
  notes: [
    "Goodbye phrases by situation: 'Sayōnara' (formal, final), 'Mata ne' / 'Jā ne' (casual, see you), 'Mata aimashō' (let's meet again), 'O-genki de' (take care, for a long goodbye).",
    "Thanks for everything: 'Iroiro osewa ni narimashita' = thank you for all your help (literally: I received a lot of care). It's the classic phrase when you leave a place you stayed.",
    "'Ki o tsukete kaette ne' = get home safely, which people will say to you.",
    "A follow-up message after the trip, with a photo, is a lovely gesture."
  ],
  tips: ["'Osewa ni narimashita' to the staff of a ryokan or guesthouse where you stayed several nights will be warmly appreciated."],
  words: [
    ["お世話になりました", "おせわになりました", "osewa ni narimashita", "thank you for all your help"],
    ["思い出", "おもいで", "omoide", "memory"],
    ["寂しい", "さびしい", "sabishii", "sad / lonely (to leave)"],
    ["最後", "さいご", "saigo", "last"],
    ["見送り", "みおくり", "miokuri", "seeing someone off"],
    ["手紙", "てがみ", "tegami", "letter"]
  ],
  phrases: [
    ["いろいろお世話になりました", "いろいろおせわになりました", "iroiro osewa ni narimashita", "Thank you for everything"],
    ["本当に楽しかったです", "ほんとうにたのしかったです", "hontō ni tanoshikatta desu", "I really had a great time"],
    ["帰るのが寂しいです", "かえるのがさびしいです", "kaeru no ga sabishii desu", "I'm sad to go home"],
    ["一生の思い出です", "いっしょうのおもいでです", "isshō no omoide desu", "It's a memory for life"],
    ["また会いましょう", "またあいましょう", "mata aimashō", "Let's meet again"],
    ["お元気で", "おげんきで", "o-genki de", "Take care (farewell)"],
    ["連絡しますね", "れんらくしますね", "renraku shimasu ne", "I'll be in touch"],
    ["気をつけて帰ってね", "きをつけてかえってね", "ki o tsukete kaette ne", "Get home safely"],
    ["オランダに来たら、案内します", "おらんだにきたら、あんないします", "Oranda ni kitara, annai shimasu", "If you come to the Netherlands, I'll show you around"]
  ],
  dialogue: {
    title: "Last morning at the guesthouse",
    roles: { A: "Guesthouse owner", B: "You" },
    lines: [
      ["A", "今日で最後ですね。", "きょうでさいごですね", "kyō de saigo desu ne.", "Today's your last day, isn't it."],
      ["B", "はい。いろいろお世話になりました。", "はい。いろいろおせわになりました", "hai. iroiro osewa ni narimashita.", "Yes. Thank you for everything."],
      ["A", "こちらこそ。日本はどうでしたか。", "こちらこそ。にほんはどうでしたか", "kochira koso. Nihon wa dō deshita ka.", "The pleasure was ours. How was Japan?"],
      ["B", "本当に楽しかったです。一生の思い出です。帰るのが寂しいです。", "ほんとうにたのしかったです。いっしょうのおもいでです。かえるのがさびしいです", "hontō ni tanoshikatta desu. isshō no omoide desu. kaeru no ga sabishii desu.", "I really had a great time. It's a memory for life. I'm sad to go home."],
      ["A", "また来てくださいね。気をつけて帰ってね。", "またきてくださいね。きをつけてかえってね", "mata kite kudasai ne. ki o tsukete kaette ne.", "Please come again. Get home safely."],
      ["B", "はい、また来ます。お元気で！", "はい、またきます。おげんきで", "hai, mata kimasu. o-genki de!", "Yes, I'll be back. Take care!"]
    ]
  }
});

JP.add({
  id: "grand-review",
  review: true,
  title: "Grand review: a week in Japan",
  goal: "You live through a whole week in Japan in Japanese, from arrival to goodbye, using all 100 modules.",
  notes: [
    "This is the final module. The exercises draw on all 99 earlier modules, with the most focus on what you still find hard.",
    "The conversation follows a week: arrival, a problem, a new friend, a festival and the goodbye. Take it in parts and switch roles.",
    "If you've reached this point with silver or gold medals, you can handle almost every travel situation in Japanese. Keep the Daily review going until you leave, and use the narrator on the way."
  ],
  tips: ["After the trip, keep going with NHK Easy Japanese, Irodori and the JLPT N5 and N4 levels. You'll be surprised how much you already know."],
  words: [
    ["一週間", "いっしゅうかん", "isshūkan", "one week"],
    ["練習", "れんしゅう", "renshū", "practice"],
    ["上達", "じょうたつ", "jōtatsu", "improvement / progress"]
  ],
  phrases: [
    ["一週間、日本にいました", "いっしゅうかん、にほんにいました", "isshūkan, Nihon ni imashita", "I was in Japan for a week"],
    ["毎日日本語を使いました", "まいにちにほんごをつかいました", "mainichi nihongo o tsukaimashita", "I used Japanese every day"],
    ["日本語が上達しました", "にほんごがじょうたつしました", "nihongo ga jōtatsu shimashita", "My Japanese improved"],
    ["日本語で話せて、嬉しかったです", "にほんごではなせて、うれしかったです", "nihongo de hanasete, ureshikatta desu", "I was happy I could talk in Japanese"]
  ],
  dialogue: {
    title: "A week in Japan",
    roles: { A: "People you meet", B: "You" },
    lines: [
      ["A", "入国の目的は何ですか。", "にゅうこくのもくてきはなんですか", "nyūkoku no mokuteki wa nan desu ka.", "What is the purpose of your visit?"],
      ["B", "観光です。一週間滞在します。", "かんこうです。いっしゅうかんたいざいします", "kankō desu. isshūkan taizai shimasu.", "Sightseeing. I'm staying one week."],
      ["A", "いらっしゃいませ。チェックインですか。", "いらっしゃいませ。ちぇっくいんですか", "irasshaimase. chekku-in desu ka.", "Welcome. Checking in?"],
      ["B", "はい、予約しています。荷物を預かってもらえますか。", "はい、よやくしています。にもつをあずかってもらえますか", "hai, yoyaku shite imasu. nimotsu o azukatte moraemasu ka.", "Yes, I have a reservation. Could you keep my luggage?"],
      ["A", "どうしたんですか。", "どうしたんですか", "dō shita n desu ka.", "What's wrong?"],
      ["B", "電車に傘を忘れてしまったんです。", "でんしゃにかさをわすれてしまったんです", "densha ni kasa o wasurete shimatta n desu.", "I left my umbrella on the train."],
      ["A", "忘れ物センターに聞いてみましょう。", "わすれものせんたーにきいてみましょう", "wasuremono sentā ni kiite mimashō.", "Let's ask the lost and found centre."],
      ["A", "今晩、一緒にお祭りに行きませんか。", "こんばん、いっしょにおまつりにいきませんか", "konban, issho ni o-matsuri ni ikimasen ka.", "Would you like to go to the festival together tonight?"],
      ["B", "ぜひ！浴衣を着てみたいと思っています。", "ぜひ。ゆかたをきてみたいとおもっています", "zehi! yukata o kite mitai to omotte imasu.", "I'd love to! I've been wanting to try wearing a yukata."],
      ["A", "日本はどうでしたか。", "にほんはどうでしたか", "Nihon wa dō deshita ka.", "How was Japan?"],
      ["B", "毎日日本語を使って、本当に楽しかったです。いろいろお世話になりました。", "まいにちにほんごをつかって、ほんとうにたのしかったです。いろいろおせわになりました", "mainichi nihongo o tsukatte, hontō ni tanoshikatta desu. iroiro osewa ni narimashita.", "I used Japanese every day and had a great time. Thank you for everything."],
      ["A", "また来てくださいね。お元気で。", "またきてくださいね。おげんきで", "mata kite kudasai ne. o-genki de.", "Please come again. Take care."],
      ["B", "はい、また会いましょう！", "はい、またあいましょう", "hai, mata aimashō!", "Yes, let's meet again!"]
    ]
  }
});
