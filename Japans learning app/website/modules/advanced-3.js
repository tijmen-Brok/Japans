// Advanced 3: Deeper conversations (modules 71-80)
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Advanced 3: Deeper conversations", "Opinions, guesses, plans, advice, obligations and saying no politely");

JP.add({
  id: "opinions",
  title: "Giving your opinion: to omoimasu",
  goal: "You say what you think and ask other people's opinions.",
  notes: [
    "Plain form + to omoimasu = I think that... 'Oishii to omoimasu' = I think it's tasty. With nouns and na-adjectives add da: 'Kirei da to omoimasu'.",
    "Asking: 'Dō omoimasu ka' = what do you think? '... ni tsuite dō omoimasu ka' = what do you think about...?",
    "Japanese people often soften opinions: 'to omoimasu' is already softer than a plain statement. Add 'chotto' or 'tabun' for more softness.",
    "Agreeing and disagreeing: 'sō omoimasu' (I think so), 'watashi mo sō omoimasu' (I think so too), 'sō desu ka ne...' (hmm, I'm not sure), which is a polite way to disagree."
  ],
  tips: ["Open disagreement can feel harsh in Japanese. 'Sō desu ne... demo...' (true... but...) is a gentle way to give a different view."],
  words: [
    ["思う", "おもう", "omou", "to think"],
    ["意見", "いけん", "iken", "opinion"],
    ["について", "について", "ni tsuite", "about / concerning"],
    ["本当に", "ほんとうに", "hontō ni", "really / truly"],
    ["絶対", "ぜったい", "zettai", "definitely / absolutely"],
    ["面白い", "おもしろい", "omoshiroi", "interesting / funny"]
  ],
  phrases: [
    ["おいしいと思います", "おいしいとおもいます", "oishii to omoimasu", "I think it's tasty"],
    ["日本はきれいだと思います", "にほんはきれいだとおもいます", "Nihon wa kirei da to omoimasu", "I think Japan is beautiful"],
    ["どう思いますか", "どうおもいますか", "dō omoimasu ka", "What do you think?"],
    ["私もそう思います", "わたしもそうおもいます", "watashi mo sō omoimasu", "I think so too"],
    ["そうですかね…", "そうですかね", "sō desu ka ne...", "Hmm, I'm not so sure... (polite disagreement)"],
    ["明日は雨が降ると思います", "あしたはあめがふるとおもいます", "ashita wa ame ga furu to omoimasu", "I think it will rain tomorrow"],
    ["東京について、どう思いますか", "とうきょうについて、どうおもいますか", "Tōkyō ni tsuite, dō omoimasu ka", "What do you think about Tokyo?"],
    ["絶対行った方がいいと思います", "ぜったいいったほうがいいとおもいます", "zettai itta hō ga ii to omoimasu", "I think you should definitely go"],
    ["面白いと思いました", "おもしろいとおもいました", "omoshiroi to omoimashita", "I thought it was interesting"],
    ["そうですね。でも…", "そうですね。でも", "sō desu ne. demo...", "True. But..."]
  ],
  dialogue: {
    title: "What do you think of Japan?",
    roles: { A: "Kaito", B: "You" },
    lines: [
      ["A", "日本について、どう思いますか。", "にほんについて、どうおもいますか", "Nihon ni tsuite, dō omoimasu ka.", "What do you think about Japan?"],
      ["B", "とてもきれいで、安全だと思います。", "とてもきれいで、あんぜんだとおもいます", "totemo kirei de, anzen da to omoimasu.", "I think it's very clean and safe."],
      ["A", "東京はどうですか。", "とうきょうはどうですか", "Tōkyō wa dō desu ka.", "How about Tokyo?"],
      ["B", "面白いと思います。でも、ちょっと人が多いですね。", "おもしろいとおもいます。でも、ちょっとひとがおおいですね", "omoshiroi to omoimasu. demo, chotto hito ga ōi desu ne.", "I think it's interesting. But there are a few too many people."],
      ["A", "私もそう思います。京都は行きましたか。", "わたしもそうおもいます。きょうとはいきましたか", "watashi mo sō omoimasu. Kyōto wa ikimashita ka.", "I think so too. Did you go to Kyoto?"],
      ["B", "まだです。絶対行きたいと思います。", "まだです。ぜったいいきたいとおもいます", "mada desu. zettai ikitai to omoimasu.", "Not yet. I definitely want to go."]
    ]
  }
});

JP.add({
  id: "guessing",
  title: "Guessing and hearsay",
  goal: "You say what seems to be the case, what you heard and what is probably true.",
  notes: [
    "-sō desu (after a verb stem or adjective stem) = it looks like: oishisō (looks tasty), takasō (looks expensive), furisō (looks like it'll rain). ii becomes yosasō.",
    "Plain form + sō desu = I heard that: 'Ashita wa ame da sō desu' = I heard it'll rain tomorrow. The difference is the form in front.",
    "mitai desu / rashii desu = it seems / apparently: 'Ano mise wa ninki mitai desu' = that shop seems popular.",
    "deshō = probably (or a soft 'right?' with a rising tone): 'Ashita wa hareru deshō' = it'll probably be sunny tomorrow. You hear it in weather forecasts."
  ],
  tips: ["'Oishisō!' when your food arrives is a natural, cheerful reaction."],
  words: [
    ["おいしそう", "おいしそう", "oishisō", "looks delicious"],
    ["よさそう", "よさそう", "yosasō", "looks good"],
    ["天気予報", "てんきよほう", "tenki yohō", "weather forecast"],
    ["晴れる", "はれる", "hareru", "to clear up / be sunny"],
    ["降る", "ふる", "furu", "to fall (rain, snow)"],
    ["混む", "こむ", "komu", "to get crowded"],
    ["行列", "ぎょうれつ", "gyōretsu", "queue / line"]
  ],
  phrases: [
    ["おいしそう！", "おいしそう", "oishisō!", "That looks delicious!"],
    ["雨が降りそうですね", "あめがふりそうですね", "ame ga furisō desu ne", "It looks like it's going to rain"],
    ["天気予報によると、明日は雨だそうです", "てんきよほうによると、あしたはあめだそうです", "tenki yohō ni yoru to, ashita wa ame da sō desu", "According to the forecast, it'll rain tomorrow"],
    ["あの店は人気みたいです", "あのみせはにんきみたいです", "ano mise wa ninki mitai desu", "That shop seems popular"],
    ["週末は混むでしょう", "しゅうまつはこむでしょう", "shūmatsu wa komu deshō", "It'll probably be crowded at the weekend"],
    ["行列ができていますね", "ぎょうれつができていますね", "gyōretsu ga dekite imasu ne", "There's a queue"],
    ["よさそうですね", "よさそうですね", "yosasō desu ne", "That looks good"],
    ["高そうですね", "たかそうですね", "takasō desu ne", "That looks expensive"],
    ["明日は晴れるでしょう", "あしたははれるでしょう", "ashita wa hareru deshō", "It will probably be sunny tomorrow"],
    ["大丈夫でしょう？", "だいじょうぶでしょう", "daijōbu deshō?", "It's okay, right?"]
  ],
  dialogue: {
    title: "A queue outside a restaurant",
    roles: { A: "Friend", B: "You" },
    lines: [
      ["A", "見て、行列ができてる。", "みて、ぎょうれつができてる", "mite, gyōretsu ga dekiteru.", "Look, there's a queue."],
      ["B", "人気みたいですね。おいしそう！", "にんきみたいですね。おいしそう", "ninki mitai desu ne. oishisō!", "It seems popular. Looks delicious!"],
      ["A", "テレビで有名になったそうです。", "てれびでゆうめいになったそうです", "terebi de yūmei ni natta sō desu.", "I heard it became famous on TV."],
      ["B", "どのくらい待つでしょうか。", "どのくらいまつでしょうか", "dono kurai matsu deshō ka.", "I wonder how long we'll wait."],
      ["A", "三十分くらいでしょう。", "さんじゅっぷんくらいでしょう", "sanjuppun kurai deshō.", "Probably about thirty minutes."],
      ["B", "じゃあ、並びましょう。", "じゃあ、ならびましょう", "jā, narabimashō.", "Then let's line up."]
    ]
  }
});

JP.add({
  id: "plans",
  title: "Plans and intentions",
  goal: "You talk about your travel plans, schedule and intentions.",
  notes: [
    "Plain form + tsumori desu = I intend to: 'Raishū Ōsaka ni iku tsumori desu' = I plan to go to Osaka next week.",
    "Noun or plain form + yotei desu = it's scheduled: 'Ashita wa Nara ni iku yotei desu' = I'm scheduled to go to Nara tomorrow. Yotei is a fixed plan, tsumori an intention.",
    "-ō to omoimasu = I'm thinking of: ikō (let's go, plain) + to omoimasu = I'm thinking of going.",
    "Talking about length of stay: '[number] shūkan' = weeks, '[number] kagetsu' = months, '[number] haku' = nights: 'Nihon ni nishūkan imasu' = I'm in Japan for two weeks."
  ],
  tips: ["People will often ask 'Nihon ni dono kurai imasu ka' (how long are you in Japan?). Have your answer ready."],
  words: [
    ["予定", "よてい", "yotei", "plan / schedule"],
    ["つもり", "つもり", "tsumori", "intention"],
    ["二週間", "にしゅうかん", "nishūkan", "two weeks"],
    ["一か月", "いっかげつ", "ikkagetsu", "one month"],
    ["三泊", "さんぱく", "sanpaku", "three nights"],
    ["出発", "しゅっぱつ", "shuppatsu", "departure"],
    ["帰国", "きこく", "kikoku", "returning to your home country"]
  ],
  phrases: [
    ["日本にどのくらいいますか", "にほんにどのくらいいますか", "Nihon ni dono kurai imasu ka", "How long are you in Japan?"],
    ["二週間います", "にしゅうかんいます", "nishūkan imasu", "I'm here for two weeks"],
    ["来週、大阪に行くつもりです", "らいしゅう、おおさかにいくつもりです", "raishū, Ōsaka ni iku tsumori desu", "I plan to go to Osaka next week"],
    ["明日は奈良に行く予定です", "あしたはならにいくよていです", "ashita wa Nara ni iku yotei desu", "Tomorrow I'm scheduled to go to Nara"],
    ["京都に三泊します", "きょうとにさんぱくします", "Kyōto ni sanpaku shimasu", "I'm staying three nights in Kyoto"],
    ["北海道にも行こうと思っています", "ほっかいどうにもいこうとおもっています", "Hokkaidō ni mo ikō to omotte imasu", "I'm thinking of going to Hokkaido too"],
    ["まだ決めていません", "まだきめていません", "mada kimete imasen", "I haven't decided yet"],
    ["何日に帰国しますか", "なんにちにきこくしますか", "nannichi ni kikoku shimasu ka", "What day do you go home?"],
    ["予定が変わりました", "よていがかわりました", "yotei ga kawarimashita", "My plans changed"],
    ["明日の予定は何ですか", "あしたのよていはなんですか", "ashita no yotei wa nan desu ka", "What are your plans for tomorrow?"]
  ],
  dialogue: {
    title: "Talking about your route",
    roles: { A: "Hostel staff", B: "You" },
    lines: [
      ["A", "日本にどのくらいいますか。", "にほんにどのくらいいますか", "Nihon ni dono kurai imasu ka.", "How long are you in Japan?"],
      ["B", "三週間います。東京の後で、京都に三泊する予定です。", "さんしゅうかんいます。とうきょうのあとで、きょうとにさんぱくするよていです", "sanshūkan imasu. Tōkyō no ato de, Kyōto ni sanpaku suru yotei desu.", "Three weeks. After Tokyo, I'm staying three nights in Kyoto."],
      ["A", "いいですね。その後は？", "いいですね。そのあとは", "ii desu ne. sono ato wa?", "Nice. And after that?"],
      ["B", "広島にも行こうと思っています。でも、まだ決めていません。", "ひろしまにもいこうとおもっています。でも、まだきめていません", "Hiroshima ni mo ikō to omotte imasu. demo, mada kimete imasen.", "I'm thinking of going to Hiroshima too. But I haven't decided yet."],
      ["A", "宮島もおすすめですよ。", "みやじまもおすすめですよ", "Miyajima mo osusume desu yo.", "I also recommend Miyajima."],
      ["B", "じゃあ、宮島にも行くつもりです！", "じゃあ、みやじまにもいくつもりです", "jā, Miyajima ni mo iku tsumori desu!", "Then I'll plan to go to Miyajima too!"]
    ]
  }
});

JP.add({
  id: "advice",
  title: "Giving and asking for advice",
  goal: "You ask for recommendations and give advice with -ta hō ga ii.",
  notes: [
    "-ta hō ga ii desu = you'd better / you should: 'Hayaku itta hō ga ii desu' = you'd better go early.",
    "-nai hō ga ii desu = you'd better not: 'Nama mizu wa nomanai hō ga ii desu' is something you will NOT hear in Japan, because tap water is safe to drink.",
    "Asking for advice: 'Dō shitara ii desu ka' = what should I do? 'Doko ga osusume desu ka' = where do you recommend?",
    "Softer suggestions: '-tara dō desu ka' (why not...?) from module 55, or '... wa dō desu ka' (how about...?)."
  ],
  tips: ["Locals give the best tips. Ask 'jimoto no hito ga iku omise wa arimasu ka' (is there a place where locals go?)."],
  words: [
    ["方がいい", "ほうがいい", "hō ga ii", "had better"],
    ["早く", "はやく", "hayaku", "early / quickly"],
    ["地元", "じもと", "jimoto", "local area"],
    ["観光客", "かんこうきゃく", "kankōkyaku", "tourist(s)"],
    ["穴場", "あなば", "anaba", "hidden gem / little-known spot"],
    ["混雑", "こんざつ", "konzatsu", "congestion / crowds"]
  ],
  phrases: [
    ["どこがおすすめですか", "どこがおすすめですか", "doko ga osusume desu ka", "Where do you recommend?"],
    ["どうしたらいいですか", "どうしたらいいですか", "dō shitara ii desu ka", "What should I do?"],
    ["朝早く行った方がいいですよ", "あさはやくいったほうがいいですよ", "asa hayaku itta hō ga ii desu yo", "You'd better go early in the morning"],
    ["予約した方がいいですか", "よやくしたほうがいいですか", "yoyaku shita hō ga ii desu ka", "Should I make a reservation?"],
    ["週末は行かない方がいいです", "しゅうまつはいかないほうがいいです", "shūmatsu wa ikanai hō ga ii desu", "You'd better not go at the weekend"],
    ["地元の人が行くお店はありますか", "じもとのひとがいくおみせはありますか", "jimoto no hito ga iku o-mise wa arimasu ka", "Is there a place where locals go?"],
    ["穴場はありますか", "あなばはありますか", "anaba wa arimasu ka", "Are there any hidden gems?"],
    ["観光客が少ないところがいいです", "かんこうきゃくがすくないところがいいです", "kankōkyaku ga sukunai tokoro ga ii desu", "I'd like somewhere with few tourists"],
    ["水道の水は飲めますか", "すいどうのみずはのめますか", "suidō no mizu wa nomemasu ka", "Can I drink the tap water?", "Yes, tap water in Japan is safe to drink."]
  ],
  dialogue: {
    title: "Asking a local for tips",
    roles: { A: "Café owner", B: "You" },
    lines: [
      ["B", "すみません、京都で穴場はありますか。", "すみません、きょうとであなばはありますか", "sumimasen, Kyōto de anaba wa arimasu ka.", "Excuse me, are there any hidden gems in Kyoto?"],
      ["A", "大原がおすすめですよ。観光客が少なくて、静かです。", "おおはらがおすすめですよ。かんこうきゃくがすくなくて、しずかです", "Ōhara ga osusume desu yo. kankōkyaku ga sukunakute, shizuka desu.", "I recommend Ohara. There are few tourists and it's quiet."],
      ["B", "いいですね。伏見稲荷はどうですか。", "いいですね。ふしみいなりはどうですか", "ii desu ne. Fushimi Inari wa dō desu ka.", "Sounds good. What about Fushimi Inari?"],
      ["A", "とても混雑しますから、朝早く行った方がいいですよ。", "とてもこんざつしますから、あさはやくいったほうがいいですよ", "totemo konzatsu shimasu kara, asa hayaku itta hō ga ii desu yo.", "It gets very crowded, so you'd better go early in the morning."],
      ["B", "分かりました。ありがとうございます。", "わかりました。ありがとうございます", "wakarimashita. arigatō gozaimasu.", "Got it. Thank you."]
    ]
  }
});

JP.add({
  id: "must",
  title: "Must and don't have to",
  goal: "You understand rules and say what you must or don't need to do.",
  notes: [
    "-nakereba narimasen / -nakya = must: 'Ikanakereba narimasen' = I have to go. In speech it's often shortened to '-nai to' or '-nakya': 'Mō ikanai to' = I have to go now.",
    "-nakute mo ii desu = don't have to: 'Kutsu o nuganakute mo ii desu' = you don't have to take your shoes off.",
    "-te wa ikemasen / -cha dame = must not: 'Koko de tabako o sutte wa ikemasen' = you must not smoke here.",
    "Rules you'll meet: shoes off indoors (in homes, ryokan, some temples and restaurants), no smoking on most streets in central Tokyo outside smoking areas, and quiet on trains."
  ],
  tips: ["'Mō ikanai to...' (I have to get going...) is a polite and natural way to leave a conversation."],
  words: [
    ["脱ぐ", "ぬぐ", "nugu", "to take off (clothes, shoes)"],
    ["吸う", "すう", "suu", "to smoke / inhale"],
    ["喫煙所", "きつえんじょ", "kitsuenjo", "smoking area"],
    ["ルール", "るーる", "rūru", "rule"],
    ["必要", "ひつよう", "hitsuyō", "necessary"],
    ["だめ", "だめ", "dame", "not allowed / no good"]
  ],
  phrases: [
    ["もう行かないと", "もういかないと", "mō ikanai to", "I have to go now"],
    ["明日は早く起きなければなりません", "あしたははやくおきなければなりません", "ashita wa hayaku okinakereba narimasen", "I have to get up early tomorrow"],
    ["靴を脱がなくてもいいですか", "くつをぬがなくてもいいですか", "kutsu o nuganakute mo ii desu ka", "Is it okay not to take off my shoes?"],
    ["ここで靴を脱がなければなりません", "ここでくつをぬがなければなりません", "koko de kutsu o nuganakereba narimasen", "You must take off your shoes here"],
    ["予約は必要ですか", "よやくはひつようですか", "yoyaku wa hitsuyō desu ka", "Is a reservation necessary?"],
    ["予約しなくてもいいです", "よやくしなくてもいいです", "yoyaku shinakute mo ii desu", "You don't need a reservation"],
    ["ここでたばこを吸ってはいけません", "ここでたばこをすってはいけません", "koko de tabako o sutte wa ikemasen", "You must not smoke here"],
    ["喫煙所はどこですか", "きつえんじょはどこですか", "kitsuenjo wa doko desu ka", "Where is the smoking area?"],
    ["写真はだめです", "しゃしんはだめです", "shashin wa dame desu", "No photos"],
    ["何か必要なものはありますか", "なにかひつようなものはありますか", "nanika hitsuyō na mono wa arimasu ka", "Is there anything I need (to bring)?"]
  ],
  dialogue: {
    title: "House rules at a guesthouse",
    roles: { A: "Guesthouse owner", B: "You" },
    lines: [
      ["A", "ここで靴を脱いでください。", "ここでくつをぬいでください", "koko de kutsu o nuide kudasai.", "Please take off your shoes here."],
      ["B", "はい。トイレでもスリッパを履かなければなりませんか。", "はい。といれでもすりっぱをはかなければなりませんか", "hai. toire demo surippa o hakanakereba narimasen ka.", "Okay. Do I have to wear slippers in the toilet too?"],
      ["A", "はい、トイレ用のスリッパがあります。", "はい、といれようのすりっぱがあります", "hai, toire-yō no surippa ga arimasu.", "Yes, there are special toilet slippers."],
      ["B", "夜は何時までに帰らなければなりませんか。", "よるはなんじまでにかえらなければなりませんか", "yoru wa nanji made ni kaeranakereba narimasen ka.", "By what time do I have to be back at night?"],
      ["A", "門限はないので、何時に帰ってもいいですよ。", "もんげんはないので、なんじにかえってもいいですよ", "mongen wa nai node, nanji ni kaette mo ii desu yo.", "There's no curfew, so you can come back any time."],
      ["B", "よかった。ありがとうございます。", "よかった。ありがとうございます", "yokatta. arigatō gozaimasu.", "Great. Thank you."]
    ]
  }
});

JP.add({
  id: "people",
  title: "Describing people",
  goal: "You describe what someone looks like and what they are like, for example to find a friend or a lost person.",
  notes: [
    "Appearance with wa ... ga: 'Kare wa se ga takai desu' = he is tall (literally: as for him, his height is high). 'Kami ga nagai' = long hair.",
    "Clothes use 'kite imasu' (wearing on the body), 'haite imasu' (on legs and feet) and 'kabutte imasu' (on the head): 'Akai shatsu o kite imasu'.",
    "Personality: yasashii (kind, gentle), omoshiroi (funny), majime (serious, diligent), akarui (cheerful), shizuka (quiet).",
    "When looking for someone: 'Kono hito o mimashita ka' (have you seen this person?) plus a photo works best."
  ],
  tips: ["To describe your travel buddy to station staff, start with height, clothes and hair colour."],
  words: [
    ["背が高い", "せがたかい", "se ga takai", "tall"],
    ["背が低い", "せがひくい", "se ga hikui", "short (height)"],
    ["髪", "かみ", "kami", "hair"],
    ["眼鏡", "めがね", "megane", "glasses"],
    ["帽子", "ぼうし", "bōshi", "hat / cap"],
    ["優しい", "やさしい", "yasashii", "kind / gentle"],
    ["明るい", "あかるい", "akarui", "cheerful / bright"],
    ["若い", "わかい", "wakai", "young"]
  ],
  phrases: [
    ["友達は背が高いです", "ともだちはせがたかいです", "tomodachi wa se ga takai desu", "My friend is tall"],
    ["髪が長くて、眼鏡をかけています", "かみがながくて、めがねをかけています", "kami ga nagakute, megane o kakete imasu", "She has long hair and wears glasses"],
    ["赤いシャツを着ています", "あかいしゃつをきています", "akai shatsu o kite imasu", "He's wearing a red shirt"],
    ["黒い帽子をかぶっています", "くろいぼうしをかぶっています", "kuroi bōshi o kabutte imasu", "They're wearing a black cap"],
    ["この人を見ましたか", "このひとをみましたか", "kono hito o mimashita ka", "Have you seen this person?"],
    ["友達とはぐれました", "ともだちとはぐれました", "tomodachi to hagure mashita", "I got separated from my friend"],
    ["とても優しい人です", "とてもやさしいひとです", "totemo yasashii hito desu", "They're a very kind person"],
    ["明るくて面白い人です", "あかるくておもしろいひとです", "akarukute omoshiroi hito desu", "They're a cheerful and funny person"],
    ["あの人は誰ですか", "あのひとはだれですか", "ano hito wa dare desu ka", "Who is that person?"]
  ],
  dialogue: {
    title: "Lost your friend in a crowd",
    roles: { A: "Station staff", B: "You" },
    lines: [
      ["B", "すみません、友達とはぐれました。", "すみません、ともだちとはぐれました", "sumimasen, tomodachi to hagure mashita.", "Excuse me, I got separated from my friend."],
      ["A", "どんな人ですか。", "どんなひとですか", "donna hito desu ka.", "What does your friend look like?"],
      ["B", "背が高くて、髪が短いです。青いジャケットを着ています。", "せがたかくて、かみがみじかいです。あおいじゃけっとをきています", "se ga takakute, kami ga mijikai desu. aoi jaketto o kite imasu.", "Tall, with short hair. Wearing a blue jacket."],
      ["A", "電話はつながりますか。", "でんわはつながりますか", "denwa wa tsunagarimasu ka.", "Can you reach them by phone?"],
      ["B", "いいえ、電池が切れているみたいです。", "いいえ、でんちがきれているみたいです", "iie, denchi ga kirete iru mitai desu.", "No, it seems their battery is dead."],
      ["A", "では、アナウンスで呼びましょうか。", "では、あなうんすでよびましょうか", "dewa, anaunsu de yobimashō ka.", "Then shall we call them over the announcement system?"],
      ["B", "はい、お願いします。", "はい、おねがいします", "hai, onegai shimasu.", "Yes, please."]
    ]
  }
});

JP.add({
  id: "culture",
  title: "Talking about Japanese culture",
  goal: "You chat about festivals, food, anime and traditions, the topics people love to talk about.",
  notes: [
    "Matsuri (festivals) happen all year, with many in summer: Gion Matsuri in Kyoto (July), Tenjin Matsuri in Osaka (July) and summer fireworks (hanabi taikai) across the country.",
    "Hanami (cherry-blossom viewing) is usually late March to early April in Tokyo and Kyoto. Kōyō (autumn leaves) peaks around November.",
    "Popular topics: anime and manga, baseball (yakyū), sumo, onsen and of course food. Ask 'Osusume no anime wa nan desu ka' and you'll get a long answer.",
    "Seasonal food matters a lot: 'shun' means in season. Ask 'ima wa nani ga shun desu ka'."
  ],
  tips: ["Asking about someone's hometown ('go-shusshin wa doko desu ka') and its famous food is a sure way to get people talking."],
  words: [
    ["祭り", "まつり", "matsuri", "festival"],
    ["花火", "はなび", "hanabi", "fireworks"],
    ["伝統", "でんとう", "dentō", "tradition"],
    ["花見", "はなみ", "hanami", "cherry-blossom viewing"],
    ["漫画", "まんが", "manga", "comics"],
    ["野球", "やきゅう", "yakyū", "baseball"],
    ["相撲", "すもう", "sumō", "sumo wrestling"],
    ["旬", "しゅん", "shun", "in season"],
    ["出身", "しゅっしん", "shusshin", "hometown / origin"]
  ],
  phrases: [
    ["おすすめのアニメは何ですか", "おすすめのあにめはなんですか", "osusume no anime wa nan desu ka", "Which anime do you recommend?"],
    ["お祭りに行ってみたいです", "おまつりにいってみたいです", "o-matsuri ni itte mitai desu", "I'd like to go to a festival"],
    ["今、何が旬ですか", "いま、なにがしゅんですか", "ima, nani ga shun desu ka", "What's in season now?"],
    ["ご出身はどこですか", "ごしゅっしんはどこですか", "go-shusshin wa doko desu ka", "Where are you from originally?"],
    ["そこは何が有名ですか", "そこはなにがゆうめいですか", "soko wa nani ga yūmei desu ka", "What is that place famous for?"],
    ["花火大会はいつですか", "はなびたいかいはいつですか", "hanabi taikai wa itsu desu ka", "When is the fireworks festival?"],
    ["相撲を見たことがありますか", "すもうをみたことがありますか", "sumō o mita koto ga arimasu ka", "Have you ever watched sumo?"],
    ["野球が好きですか", "やきゅうがすきですか", "yakyū ga suki desu ka", "Do you like baseball?"],
    ["浴衣を着てみたいです", "ゆかたをきてみたいです", "yukata o kite mitai desu", "I'd like to try wearing a yukata"]
  ],
  dialogue: {
    title: "Festival season",
    roles: { A: "Yui", B: "You" },
    lines: [
      ["A", "ご出身はどこですか。", "ごしゅっしんはどこですか", "go-shusshin wa doko desu ka.", "Where are you from?"],
      ["B", "オランダです。ゆいさんは？", "おらんだです。ゆいさんは", "Oranda desu. Yui-san wa?", "The Netherlands. And you, Yui?"],
      ["A", "大阪です。来週、天神祭がありますよ。", "おおさかです。らいしゅう、てんじんまつりがありますよ", "Ōsaka desu. raishū, Tenjin Matsuri ga arimasu yo.", "Osaka. Next week there's the Tenjin Festival."],
      ["B", "お祭りに行ってみたいです！花火もありますか。", "おまつりにいってみたいです。はなびもありますか", "o-matsuri ni itte mitai desu! hanabi mo arimasu ka.", "I'd love to go to a festival! Are there fireworks too?"],
      ["A", "はい、夜に花火があります。浴衣を着て行きましょう。", "はい、よるにはなびがあります。ゆかたをきていきましょう", "hai, yoru ni hanabi ga arimasu. yukata o kite ikimashō.", "Yes, there are fireworks at night. Let's go wearing yukata."],
      ["B", "いいですね！楽しみです。", "いいですね。たのしみです", "ii desu ne! tanoshimi desu.", "Great! I'm looking forward to it."]
    ]
  }
});

JP.add({
  id: "refusing",
  title: "Saying no politely",
  goal: "You decline offers, invitations and sales pitches politely, the Japanese way.",
  notes: [
    "A direct 'iie' or 'no' can feel cold. Japanese people decline indirectly: 'Chotto...' (it's a bit...), 'Kekkō desu' (no thank you, I'm fine), 'Daijōbu desu' (I'm okay).",
    "For invitations: thank first, give a soft reason, and leave the door open. 'Arigatō gozaimasu. Demo, kyō wa chotto... Mata kondo onegai shimasu.'",
    "'Enryo shimasu' = I'll refrain (polite no, e.g. to alcohol or a second helping).",
    "With pushy touts in nightlife areas, a short 'kekkō desu' and walking on is enough. Never follow touts into bars; some areas warn against them."
  ],
  tips: ["'Kekkō desu' can also mean 'that's fine', so add a small hand wave or a head shake to make it a clear no."],
  words: [
    ["結構です", "けっこうです", "kekkō desu", "No thank you (I'm fine)"],
    ["遠慮", "えんりょ", "enryo", "restraint / holding back"],
    ["残念", "ざんねん", "zannen", "unfortunate / too bad"],
    ["今回", "こんかい", "konkai", "this time"],
    ["用事", "ようじ", "yōji", "errand / something to do"]
  ],
  phrases: [
    ["結構です", "けっこうです", "kekkō desu", "No, thank you"],
    ["今日はちょっと…", "きょうはちょっと", "kyō wa chotto...", "Today is a bit... (difficult)"],
    ["誘ってくれてありがとうございます", "さそってくれてありがとうございます", "sasotte kurete arigatō gozaimasu", "Thank you for inviting me"],
    ["また今度お願いします", "またこんどおねがいします", "mata kondo onegai shimasu", "Maybe next time, please"],
    ["用事があるんです", "ようじがあるんです", "yōji ga aru n desu", "I have something to do"],
    ["お酒は遠慮します", "おさけはえんりょします", "o-sake wa enryo shimasu", "I'll pass on the alcohol"],
    ["もうお腹いっぱいです", "もうおなかいっぱいです", "mō onaka ippai desu", "I'm already full"],
    ["残念ですが、行けません", "ざんねんですが、いけません", "zannen desu ga, ikemasen", "Unfortunately, I can't go"],
    ["今回はやめておきます", "こんかいはやめておきます", "konkai wa yamete okimasu", "I'll skip it this time"]
  ],
  dialogue: {
    title: "Declining a second round",
    roles: { A: "Colleague of a friend", B: "You" },
    lines: [
      ["A", "もう一軒行きませんか。", "もういっけんいきませんか", "mō ikken ikimasen ka.", "Shall we go to one more place?"],
      ["B", "誘ってくれてありがとうございます。でも、今日はちょっと…", "さそってくれてありがとうございます。でも、きょうはちょっと", "sasotte kurete arigatō gozaimasu. demo, kyō wa chotto...", "Thanks for inviting me. But today is a bit..."],
      ["A", "そうですか。明日、早いんですか。", "そうですか。あした、はやいんですか", "sō desu ka. ashita, hayai n desu ka.", "I see. Do you have an early start tomorrow?"],
      ["B", "はい、朝の新幹線に乗らなければならないんです。", "はい、あさのしんかんせんにのらなければならないんです", "hai, asa no shinkansen ni noranakereba naranai n desu.", "Yes, I have to catch a morning shinkansen."],
      ["A", "残念ですね。また今度！", "ざんねんですね。またこんど", "zannen desu ne. mata kondo!", "Too bad. Next time!"],
      ["B", "はい、また今度お願いします。", "はい、またこんどおねがいします", "hai, mata kondo onegai shimasu.", "Yes, next time for sure."]
    ]
  }
});

JP.add({
  id: "questions",
  title: "How, why and asking more",
  goal: "You ask follow-up questions to keep a conversation going and understand how things work.",
  notes: [
    "Question words: dō yatte (how, by what method), dōshite / naze / nande (why, from polite to casual), itsu (when), dare (who), dono / donna (which / what kind of), dore gurai (how much / long).",
    "'-kata' after a verb stem = the way to do it: tabekata (how to eat), tsukaikata (how to use), ikikata (how to get there). 'Tsukaikata o oshiete kudasai' = please show me how to use it.",
    "Follow-up questions show interest: 'Sore de?' (and then?), 'Dōshite desu ka' (why?), 'Hoka ni wa?' (anything else?).",
    "Embedded questions: '... ka dō ka wakarimasen' = I don't know whether... 'Aite iru ka dō ka wakarimasen' = I don't know whether it's open."
  ],
  tips: ["'Kore, dō yatte tabemasu ka' (how do I eat this?) at a restaurant often leads to a friendly demonstration."],
  words: [
    ["どうやって", "どうやって", "dō yatte", "how (by what means)"],
    ["どうして", "どうして", "dōshite", "why"],
    ["なんで", "なんで", "nande", "why (casual)"],
    ["誰", "だれ", "dare", "who"],
    ["使い方", "つかいかた", "tsukaikata", "how to use"],
    ["食べ方", "たべかた", "tabekata", "how to eat"],
    ["行き方", "いきかた", "ikikata", "how to get there"],
    ["ほかに", "ほかに", "hoka ni", "besides / anything else"]
  ],
  phrases: [
    ["これはどうやって食べますか", "これはどうやってたべますか", "kore wa dō yatte tabemasu ka", "How do I eat this?"],
    ["使い方を教えてください", "つかいかたをおしえてください", "tsukaikata o oshiete kudasai", "Please show me how to use it"],
    ["金閣寺への行き方を教えてください", "きんかくじへのいきかたをおしえてください", "Kinkakuji e no ikikata o oshiete kudasai", "Please tell me how to get to Kinkakuji"],
    ["どうしてですか", "どうしてですか", "dōshite desu ka", "Why is that?"],
    ["それで？", "それで", "sore de?", "And then?"],
    ["ほかに何かありますか", "ほかになにかありますか", "hoka ni nanika arimasu ka", "Is there anything else?"],
    ["開いているかどうか分かりません", "あいているかどうかわかりません", "aite iru ka dō ka wakarimasen", "I don't know whether it's open"],
    ["誰に聞けばいいですか", "だれにきけばいいですか", "dare ni kikeba ii desu ka", "Who should I ask?"],
    ["どんな味ですか", "どんなあじですか", "donna aji desu ka", "What does it taste like?"]
  ],
  dialogue: {
    title: "How do I eat this?",
    roles: { A: "Restaurant owner", B: "You" },
    lines: [
      ["B", "すみません、これはどうやって食べますか。", "すみません、これはどうやってたべますか", "sumimasen, kore wa dō yatte tabemasu ka.", "Excuse me, how do I eat this?"],
      ["A", "まず、そのまま食べてください。それから、だしをかけて食べます。", "まず、そのままたべてください。それから、だしをかけてたべます", "mazu, sono mama tabete kudasai. sorekara, dashi o kakete tabemasu.", "First eat it as it is. Then you pour the broth over it and eat it."],
      ["B", "どうしてですか。", "どうしてですか", "dōshite desu ka.", "Why is that?"],
      ["A", "二つの味が楽しめるからです。", "ふたつのあじがたのしめるからです", "futatsu no aji ga tanoshimeru kara desu.", "Because you can enjoy two flavours."],
      ["B", "なるほど。どんな味ですか。", "なるほど。どんなあじですか", "naruhodo. donna aji desu ka.", "I see. What does it taste like?"],
      ["A", "食べてみてください！", "たべてみてください", "tabete mite kudasai!", "Please try it!"]
    ]
  }
});

JP.add({
  id: "adv-review-3",
  review: true,
  title: "Review: Advanced 3",
  goal: "You hold a longer conversation with opinions, plans, advice and a polite refusal.",
  notes: [
    "Review module: the exercises draw mostly on modules 71 to 79.",
    "Key patterns: to omoimasu (I think), -sō / sō desu / deshō (looks like, I heard, probably), tsumori / yotei (plans), -ta hō ga ii (advice), -nakereba narimasen / -nakute mo ii (must, needn't), and polite refusals.",
    "New: a few phrases to wrap up a conversation warmly."
  ],
  tips: ["Pick a topic you care about and give your opinion in three sentences with to omoimasu, kedo and kara."],
  words: [
    ["話せて", "はなせて", "hanasete", "being able to talk (te-form)"],
    ["楽しみ", "たのしみ", "tanoshimi", "something to look forward to"]
  ],
  phrases: [
    ["話せてよかったです", "はなせてよかったです", "hanasete yokatta desu", "It was nice talking with you"],
    ["勉強になりました", "べんきょうになりました", "benkyō ni narimashita", "I learned a lot (thank you)"],
    ["また会えたらいいですね", "またあえたらいいですね", "mata aetara ii desu ne", "It'd be nice to meet again"],
    ["いろいろ教えてくれてありがとう", "いろいろおしえてくれてありがとう", "iroiro oshiete kurete arigatō", "Thanks for teaching me so much"]
  ],
  dialogue: {
    title: "Evening chat at the guesthouse",
    roles: { A: "Guesthouse owner", B: "You" },
    lines: [
      ["A", "明日の予定は何ですか。", "あしたのよていはなんですか", "ashita no yotei wa nan desu ka.", "What are your plans for tomorrow?"],
      ["B", "金閣寺に行くつもりです。でも、雨が降りそうですね。", "きんかくじにいくつもりです。でも、あめがふりそうですね", "Kinkakuji ni iku tsumori desu. demo, ame ga furisō desu ne.", "I plan to go to Kinkakuji. But it looks like rain."],
      ["A", "天気予報によると、午後は晴れるそうですよ。", "てんきよほうによると、ごごははれるそうですよ", "tenki yohō ni yoru to, gogo wa hareru sō desu yo.", "According to the forecast, it will clear up in the afternoon."],
      ["B", "じゃあ、午後に行った方がいいと思いますか。", "じゃあ、ごごにいったほうがいいとおもいますか", "jā, gogo ni itta hō ga ii to omoimasu ka.", "Then do you think I should go in the afternoon?"],
      ["A", "そうですね。でも、混むでしょうから、早めに出た方がいいですよ。", "そうですね。でも、こむでしょうから、はやめにでたほうがいいですよ", "sō desu ne. demo, komu deshō kara, hayame ni deta hō ga ii desu yo.", "Yes. But it'll probably be crowded, so better leave a bit early."],
      ["A", "今晩、一緒に飲みませんか。", "こんばん、いっしょにのみませんか", "konban, issho ni nomimasen ka.", "Would you like a drink together tonight?"],
      ["B", "ありがとうございます。でも、今日はちょっと疲れているんです。また今度お願いします。", "ありがとうございます。でも、きょうはちょっとつかれているんです。またこんどおねがいします", "arigatō gozaimasu. demo, kyō wa chotto tsukarete iru n desu. mata kondo onegai shimasu.", "Thank you. But I'm a bit tired today. Next time, please."],
      ["A", "もちろん。ゆっくり休んでください。", "もちろん。ゆっくりやすんでください", "mochiron. yukkuri yasunde kudasai.", "Of course. Get some good rest."],
      ["B", "いろいろ教えてくれてありがとうございます。勉強になりました。", "いろいろおしえてくれてありがとうございます。べんきょうになりました", "iroiro oshiete kurete arigatō gozaimasu. benkyō ni narimashita.", "Thank you for all your tips. I learned a lot."]
    ]
  }
});
