// Advanced 1: Natural speech (modules 51-60)
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Advanced 1: Natural speech", "Casual forms, explaining, linking and conditions");

JP.add({
  id: "plain-present",
  title: "Casual Japanese: the plain form",
  goal: "You recognise the casual (plain) forms that friends and younger people use, and can use them with new friends.",
  notes: [
    "Everything so far used the polite -masu/desu style. Among friends, people use the plain form, which is also the dictionary form: ikimasu → iku, tabemasu → taberu, shimasu → suru, kimasu → kuru.",
    "desu becomes da, or is often left out: 'ii ne' (nice!), 'kirei da ne' (it's beautiful, isn't it).",
    "Questions in casual speech drop ka and just rise in tone: 'iku?' (are you going?), 'taberu?' (want to eat?).",
    "Stay polite with staff, older people and strangers. Switch to casual only when the other person does, usually a new friend your age."
  ],
  tips: ["You'll hear casual speech constantly in anime, on the street and between friends. Recognising it matters more than using it."],
  words: [
    ["書く", "かく", "kaku", "to write (plain)"],
    ["来る", "くる", "kuru", "to come (plain)"],
    ["帰る", "かえる", "kaeru", "to go home (plain)"],
    ["分かる", "わかる", "wakaru", "to understand (plain)"],
    ["ある", "ある", "aru", "there is (plain, things)"],
    ["いる", "いる", "iru", "there is (plain, people)"],
    ["泳ぐ", "およぐ", "oyogu", "to swim (plain)"],
    ["うん", "うん", "un", "yeah (casual yes)"],
    ["ううん", "ううん", "ūn", "nah (casual no)"]
  ],
  phrases: [
    ["どこ行く？", "どこいく", "doko iku?", "Where are you going? (casual)"],
    ["何食べる？", "なにたべる", "nani taberu?", "What do you want to eat? (casual)"],
    ["一緒に行く？", "いっしょにいく", "issho ni iku?", "Want to come along? (casual)"],
    ["うん、行く！", "うん、いく", "un, iku!", "Yeah, I'll go!"],
    ["分かる？", "わかる", "wakaru?", "Do you understand? / Get it?"],
    ["分かった", "わかった", "wakatta", "Got it (casual)"],
    ["いいね", "いいね", "ii ne", "Nice! / Sounds good (casual)"],
    ["きれいだね", "きれいだね", "kirei da ne", "It's beautiful, isn't it (casual)"],
    ["ちょっと待って", "ちょっとまって", "chotto matte", "Wait a moment (casual)"],
    ["大丈夫？", "だいじょうぶ", "daijōbu?", "You okay? (casual)"],
    ["ありがとう", "ありがとう", "arigatō", "Thanks (casual)"],
    ["またね", "またね", "mata ne", "See you! (casual)"]
  ],
  dialogue: {
    title: "Making plans with a new friend",
    roles: { A: "Haruto", B: "You" },
    lines: [
      ["A", "今日、何する？", "きょう、なにする", "kyō, nani suru?", "What are you doing today?"],
      ["B", "浅草に行く。一緒に行く？", "あさくさにいく。いっしょにいく", "Asakusa ni iku. issho ni iku?", "I'm going to Asakusa. Want to come?"],
      ["A", "うん、行く！何食べる？", "うん、いく。なにたべる", "un, iku! nani taberu?", "Yeah, I'll come! What do you want to eat?"],
      ["B", "天ぷらが食べたい。", "てんぷらがたべたい", "tenpura ga tabetai.", "I want to eat tempura."],
      ["A", "いいね。じゃあ、十二時に駅で。", "いいね。じゃあ、じゅうにじにえきで", "ii ne. jā, jūniji ni eki de.", "Nice. Then at the station at twelve."],
      ["B", "分かった。またね！", "わかった。またね", "wakatta. mata ne!", "Got it. See you!"]
    ]
  }
});

JP.add({
  id: "plain-past",
  title: "Casual past and negative",
  goal: "You understand and use the casual past (-ta) and negative (-nai) forms.",
  notes: [
    "Plain past: the -ta form. It's made like the te-form, with a instead of e: tabete → tabeta, itte → itta, mite → mita, katte → katta.",
    "Plain negative: the -nai form. taberu → tabenai, miru → minai, iku → ikanai, kau → kawanai, suru → shinai, kuru → konai. aru (there is) becomes nai.",
    "Plain past negative: -nai becomes -nakatta: ikanakatta (didn't go).",
    "These forms also appear inside longer polite sentences, so learning them pays off in the next modules."
  ],
  tips: ["'Shiranai' (I don't know) is a common casual answer. The polite version is 'shirimasen' or the softer 'wakarimasen'."],
  words: [
    ["行った", "いった", "itta", "went (plain)"],
    ["食べた", "たべた", "tabeta", "ate (plain)"],
    ["見た", "みた", "mita", "saw (plain)"],
    ["行かない", "いかない", "ikanai", "don't go (plain)"],
    ["食べない", "たべない", "tabenai", "don't eat (plain)"],
    ["ない", "ない", "nai", "there isn't / don't have (plain)"],
    ["知らない", "しらない", "shiranai", "don't know (plain)"],
    ["一昨日", "おととい", "ototoi", "the day before yesterday"]
  ],
  phrases: [
    ["もう食べた？", "もうたべた", "mō tabeta?", "Have you eaten yet? (casual)"],
    ["まだ食べてない", "まだたべてない", "mada tabete nai", "I haven't eaten yet (casual)"],
    ["昨日どこ行った？", "きのうどこいった", "kinō doko itta?", "Where did you go yesterday? (casual)"],
    ["京都に行った", "きょうとにいった", "Kyōto ni itta", "I went to Kyoto (casual)"],
    ["楽しかった", "たのしかった", "tanoshikatta", "It was fun (casual)"],
    ["お金がない", "おかねがない", "okane ga nai", "I have no money (casual)"],
    ["時間がない", "じかんがない", "jikan ga nai", "There's no time (casual)"],
    ["知らない", "しらない", "shiranai", "I don't know (casual)"],
    ["行かなかった", "いかなかった", "ikanakatta", "I didn't go (casual)"],
    ["見た？", "みた", "mita?", "Did you see it? (casual)"],
    ["すごかった！", "すごかった", "sugokatta!", "It was amazing!"]
  ],
  dialogue: {
    title: "Catching up with a friend",
    roles: { A: "Mei", B: "You" },
    lines: [
      ["A", "昨日どこ行った？", "きのうどこいった", "kinō doko itta?", "Where did you go yesterday?"],
      ["B", "奈良に行った。鹿がいっぱいいた！", "ならにいった。しかがいっぱいいた", "Nara ni itta. shika ga ippai ita!", "I went to Nara. There were lots of deer!"],
      ["A", "いいね！大仏も見た？", "いいね。だいぶつもみた", "ii ne! daibutsu mo mita?", "Nice! Did you see the Great Buddha too?"],
      ["B", "ううん、時間がなかった。", "ううん、じかんがなかった", "ūn, jikan ga nakatta.", "No, there was no time."],
      ["A", "そうか。もうご飯食べた？", "そうか。もうごはんたべた", "sō ka. mō gohan tabeta?", "I see. Have you eaten yet?"],
      ["B", "まだ食べてない。一緒に食べる？", "まだたべてない。いっしょにたべる", "mada tabete nai. issho ni taberu?", "Not yet. Want to eat together?"]
    ]
  }
});

JP.add({
  id: "n-desu",
  title: "Explaining: -n desu",
  goal: "You explain your situation and soften requests with -n desu and -n desu ga.",
  notes: [
    "-n desu (or -no desu) adds a sense of 'you see, ...' or 'the thing is ...'. It makes explanations sound natural: 'Kaze o hiita n desu' = I've caught a cold, you see.",
    "It attaches to the plain form: iku n desu, tabetai n desu, wakaranai n desu. With a noun or na-adjective you use 'na': gakusei na n desu.",
    "-n desu ga ... (with 'but' trailing off) is the most natural way to start a request or question: 'Eki ni ikitai n desu ga...' = I'd like to go to the station, but... (could you help?). People will understand and help.",
    "In questions, -n desu ka asks for an explanation: 'Dōshita n desu ka' = what happened?"
  ],
  tips: ["Start almost any request to a stranger with 'sumimasen, ... -tai n desu ga'. It's polite, natural and easy."],
  words: [
    ["実は", "じつは", "jitsu wa", "actually / to tell the truth"],
    ["ちょっと", "ちょっと", "chotto", "a little / a bit"],
    ["迷う", "まよう", "mayou", "to get lost"],
    ["風邪", "かぜ", "kaze", "a cold"],
    ["忘れる", "わすれる", "wasureru", "to forget"]
  ],
  phrases: [
    ["駅に行きたいんですが", "えきにいきたいんですが", "eki ni ikitai n desu ga", "I'd like to go to the station... (can you help?)"],
    ["これを返品したいんですが", "これをへんぴんしたいんですが", "kore o henpin shitai n desu ga", "I'd like to return this..."],
    ["道が分からないんです", "みちがわからないんです", "michi ga wakaranai n desu", "I don't know the way, you see"],
    ["実は、日本語があまり分からないんです", "じつは、にほんごがあまりわからないんです", "jitsu wa, nihongo ga amari wakaranai n desu", "Actually, I don't understand much Japanese"],
    ["どうしたんですか", "どうしたんですか", "dō shita n desu ka", "What happened? / What's wrong?"],
    ["頭が痛いんです", "あたまがいたいんです", "atama ga itai n desu", "I have a headache, you see"],
    ["初めて来たんです", "はじめてきたんです", "hajimete kita n desu", "It's my first time here"],
    ["予約していないんですが", "よやくしていないんですが", "yoyaku shite inai n desu ga", "I don't have a reservation, but..."],
    ["写真を撮りたいんですが", "しゃしんをとりたいんですが", "shashin o toritai n desu ga", "I'd like to take a photo..."],
    ["どこで買ったんですか", "どこでかったんですか", "doko de katta n desu ka", "Where did you buy it?"]
  ],
  dialogue: {
    title: "Walking in without a reservation",
    roles: { A: "Host", B: "You" },
    lines: [
      ["B", "すみません、予約していないんですが、二人、大丈夫ですか。", "すみません、よやくしていないんですが、ふたり、だいじょうぶですか", "sumimasen, yoyaku shite inai n desu ga, futari, daijōbu desu ka.", "Excuse me, we don't have a reservation, but is a table for two okay?"],
      ["A", "今、満席なんです。三十分くらいお待ちいただけますか。", "いま、まんせきなんです。さんじゅっぷんくらいおまちいただけますか", "ima, manseki na n desu. sanjuppun kurai omachi itadakemasu ka.", "We're full right now. Could you wait about thirty minutes?"],
      ["B", "大丈夫です。実は、日本語があまり分からないんです。", "だいじょうぶです。じつは、にほんごがあまりわからないんです", "daijōbu desu. jitsu wa, nihongo ga amari wakaranai n desu.", "That's fine. Actually, I don't understand much Japanese."],
      ["A", "英語のメニューがありますよ。", "えいごのめにゅーがありますよ", "eigo no menyū ga arimasu yo.", "We have an English menu."],
      ["B", "よかった。ありがとうございます。", "よかった。ありがとうございます", "yokatta. arigatō gozaimasu.", "Great. Thank you."]
    ]
  }
});

JP.add({
  id: "linking",
  title: "Linking ideas: -te, kedo and -shi",
  goal: "You build longer sentences that join actions, contrasts and reasons.",
  notes: [
    "-te joins actions in order: 'Shawā o abite, nemasu' = I'll take a shower and go to bed. It also joins adjectives: 'yasukute oishii' = cheap and tasty (i-adjective: -i → -kute), 'shizuka de kirei' = quiet and pretty (na-adjective: + de).",
    "kedo (or the politer keredomo / ga) means 'but' in the middle of a sentence: 'Takai desu kedo, oishii desu' = it's expensive, but delicious.",
    "-shi lists reasons: 'Yasui shi, oishii shi, mata kimasu' = it's cheap, it's tasty, so I'll come again.",
    "kedo at the end of a sentence softens it, like -n desu ga: 'Chotto takai n desu kedo...' = it's a bit expensive though..."
  ],
  tips: ["Linking sentences is what makes you sound fluent. Practise describing a restaurant: 'yasukute, oishikute, shizuka deshita'."],
  words: [
    ["シャワー", "しゃわー", "shawā", "shower"],
    ["浴びる", "あびる", "abiru", "to take (a shower)"],
    ["寝る", "ねる", "neru", "to sleep / go to bed"],
    ["起きる", "おきる", "okiru", "to get up"],
    ["けど", "けど", "kedo", "but / though"],
    ["狭い", "せまい", "semai", "narrow / small (space)"],
    ["広い", "ひろい", "hiroi", "spacious / wide"]
  ],
  phrases: [
    ["安くておいしいです", "やすくておいしいです", "yasukute oishii desu", "It's cheap and tasty"],
    ["静かできれいな町です", "しずかできれいなまちです", "shizuka de kirei na machi desu", "It's a quiet and pretty town"],
    ["高いですけど、おいしいです", "たかいですけど、おいしいです", "takai desu kedo, oishii desu", "It's expensive, but delicious"],
    ["部屋は狭いですけど、便利です", "へやはせまいですけど、べんりです", "heya wa semai desu kedo, benri desu", "The room is small, but convenient"],
    ["朝起きて、散歩しました", "あさおきて、さんぽしました", "asa okite, sanpo shimashita", "I got up in the morning and went for a walk"],
    ["シャワーを浴びて、寝ます", "しゃわーをあびて、ねます", "shawā o abite, nemasu", "I'll shower and go to bed"],
    ["安いし、近いし、いいですね", "やすいし、ちかいし、いいですね", "yasui shi, chikai shi, ii desu ne", "It's cheap and close, so it's nice"],
    ["ちょっと高いんですけど…", "ちょっとたかいんですけど", "chotto takai n desu kedo...", "It's a bit expensive, though..."],
    ["京都に行って、お寺を見ました", "きょうとにいって、おてらをみました", "Kyōto ni itte, o-tera o mimashita", "I went to Kyoto and saw temples"]
  ],
  dialogue: {
    title: "How was the hotel?",
    roles: { A: "Friend", B: "You" },
    lines: [
      ["A", "ホテルはどうでしたか。", "ほてるはどうでしたか", "hoteru wa dō deshita ka.", "How was the hotel?"],
      ["B", "部屋は狭かったですけど、駅に近くて便利でした。", "へやはせまかったですけど、えきにちかくてべんりでした", "heya wa semakatta desu kedo, eki ni chikakute benri deshita.", "The room was small, but it was close to the station and convenient."],
      ["A", "朝ごはんは？", "あさごはんは", "asagohan wa?", "And breakfast?"],
      ["B", "安いし、おいしいし、最高でした。", "やすいし、おいしいし、さいこうでした", "yasui shi, oishii shi, saikō deshita.", "It was cheap and tasty, the best."],
      ["A", "いいですね。また泊まりたいですか。", "いいですね。またとまりたいですか", "ii desu ne. mata tomaritai desu ka.", "Nice. Would you stay there again?"],
      ["B", "はい、ぜひ。", "はい、ぜひ", "hai, zehi.", "Yes, definitely."]
    ]
  }
});

JP.add({
  id: "conditions",
  title: "If and when: -tara",
  goal: "You talk about conditions and what to do if something happens.",
  notes: [
    "-tara means 'if' or 'when'. Make it from the plain past plus ra: itta → ittara, tabeta → tabetara, takakatta → takakattara, ame datta → ame dattara.",
    "'Ame dattara, hakubutsukan ni ikimasu' = if it rains, I'll go to a museum. 'Tsuitara, denwa shimasu' = when I arrive, I'll call.",
    "-tara dō desu ka = how about...? It's a common way to give advice: 'Kusuri o nondara dō desu ka' = why not take some medicine?",
    "A short, useful form: 'Yokattara...' = if you like / if it's okay with you. 'Yokattara, dōzo' = please, if you like."
  ],
  tips: ["'Nanika attara, denwa shite kudasai' (if anything happens, please call) is a phrase you'll hear from hosts and guides."],
  words: [
    ["もし", "もし", "moshi", "if (at the start of a sentence)"],
    ["着く", "つく", "tsuku", "to arrive"],
    ["博物館", "はくぶつかん", "hakubutsukan", "museum"],
    ["美術館", "びじゅつかん", "bijutsukan", "art museum"],
    ["連絡", "れんらく", "renraku", "contact / message"],
    ["暇", "ひま", "hima", "free (time)"]
  ],
  phrases: [
    ["雨だったら、博物館に行きます", "あめだったら、はくぶつかんにいきます", "ame dattara, hakubutsukan ni ikimasu", "If it rains, I'll go to a museum"],
    ["着いたら、連絡します", "ついたら、れんらくします", "tsuitara, renraku shimasu", "I'll message you when I arrive"],
    ["暇だったら、一緒に行きませんか", "ひまだったら、いっしょにいきませんか", "hima dattara, issho ni ikimasen ka", "If you're free, shall we go together?"],
    ["よかったら、どうぞ", "よかったら、どうぞ", "yokattara, dōzo", "Please, if you like"],
    ["高かったら、買いません", "たかかったら、かいません", "takakattara, kaimasen", "If it's expensive, I won't buy it"],
    ["もし時間があったら、富士山に行きたいです", "もしじかんがあったら、ふじさんにいきたいです", "moshi jikan ga attara, Fujisan ni ikitai desu", "If I have time, I want to go to Mt. Fuji"],
    ["何かあったら、電話してください", "なにかあったら、でんわしてください", "nanika attara, denwa shite kudasai", "If anything happens, please call"],
    ["薬を飲んだらどうですか", "くすりをのんだらどうですか", "kusuri o nondara dō desu ka", "Why not take some medicine?"],
    ["分からなかったら、聞いてください", "わからなかったら、きいてください", "wakaranakattara, kiite kudasai", "If you don't understand, please ask"]
  ],
  dialogue: {
    title: "Plans depending on the weather",
    roles: { A: "Guesthouse owner", B: "You" },
    lines: [
      ["A", "明日はどこに行きますか。", "あしたはどこにいきますか", "ashita wa doko ni ikimasu ka.", "Where are you going tomorrow?"],
      ["B", "晴れだったら、富士山を見に行きます。", "はれだったら、ふじさんをみにいきます", "hare dattara, Fujisan o mi ni ikimasu.", "If it's sunny, I'll go and see Mt. Fuji."],
      ["A", "雨だったら？", "あめだったら", "ame dattara?", "And if it rains?"],
      ["B", "雨だったら、美術館に行きます。", "あめだったら、びじゅつかんにいきます", "ame dattara, bijutsukan ni ikimasu.", "If it rains, I'll go to an art museum."],
      ["A", "いいですね。何かあったら、電話してください。", "いいですね。なにかあったら、でんわしてください", "ii desu ne. nanika attara, denwa shite kudasai.", "Good plan. If anything happens, please call."],
      ["B", "はい、ありがとうございます。", "はい、ありがとうございます", "hai, arigatō gozaimasu.", "Yes, thank you."]
    ]
  }
});

JP.add({
  id: "experience",
  title: "Experiences: -ta koto ga arimasu",
  goal: "You talk about things you have and haven't done.",
  notes: [
    "Plain past + koto ga arimasu = I have (ever) done... 'Sushi o tabeta koto ga arimasu' = I have eaten sushi (before).",
    "Ask: '-ta koto ga arimasu ka' = have you ever...? Answer 'hai, arimasu' or 'iie, arimasen'.",
    "Negative experience: 'Mada nai desu' or '-ta koto ga arimasen' = I've never...",
    "Perfect for small talk: people will love asking whether you've tried nattō, climbed Fuji or been to an onsen."
  ],
  tips: ["Turn it around: ask Japanese people 'Oranda ni itta koto ga arimasu ka?' (have you been to the Netherlands?)."],
  words: [
    ["経験", "けいけん", "keiken", "experience"],
    ["一度", "いちど", "ichido", "once"],
    ["何度も", "なんども", "nando mo", "many times"],
    ["登る", "のぼる", "noboru", "to climb"],
    ["着物", "きもの", "kimono", "kimono"],
    ["一回も", "いっかいも", "ikkai mo", "(not) even once"]
  ],
  phrases: [
    ["日本に来たことがありますか", "にほんにきたことがありますか", "Nihon ni kita koto ga arimasu ka", "Have you been to Japan before?"],
    ["初めてです", "はじめてです", "hajimete desu", "It's my first time"],
    ["納豆を食べたことがありますか", "なっとうをたべたことがありますか", "nattō o tabeta koto ga arimasu ka", "Have you ever eaten natto?"],
    ["一度食べたことがあります", "いちどたべたことがあります", "ichido tabeta koto ga arimasu", "I've eaten it once"],
    ["温泉に入ったことがありません", "おんせんにはいったことがありません", "onsen ni haitta koto ga arimasen", "I've never been in an onsen"],
    ["富士山に登ったことがありますか", "ふじさんにのぼったことがありますか", "Fujisan ni nobotta koto ga arimasu ka", "Have you ever climbed Mt. Fuji?"],
    ["着物を着たことがあります", "きものをきたことがあります", "kimono o kita koto ga arimasu", "I've worn a kimono before"],
    ["オランダに行ったことがありますか", "おらんだにいったことがありますか", "Oranda ni itta koto ga arimasu ka", "Have you ever been to the Netherlands?"],
    ["一回もないです", "いっかいもないです", "ikkai mo nai desu", "Not even once"],
    ["何度も見たことがあります", "なんどもみたことがあります", "nando mo mita koto ga arimasu", "I've seen it many times"]
  ],
  dialogue: {
    title: "Have you ever...?",
    roles: { A: "Aoi", B: "You" },
    lines: [
      ["A", "日本に来たことがありますか。", "にほんにきたことがありますか", "Nihon ni kita koto ga arimasu ka.", "Have you been to Japan before?"],
      ["B", "いいえ、初めてです。", "いいえ、はじめてです", "iie, hajimete desu.", "No, it's my first time."],
      ["A", "温泉に入ったことがありますか。", "おんせんにはいったことがありますか", "onsen ni haitta koto ga arimasu ka.", "Have you ever been in an onsen?"],
      ["B", "まだないです。入ってみたいです。", "まだないです。はいってみたいです", "mada nai desu. haitte mitai desu.", "Not yet. I'd like to try."],
      ["A", "箱根の温泉がおすすめですよ。", "はこねのおんせんがおすすめですよ", "Hakone no onsen ga osusume desu yo.", "I recommend the onsen in Hakone."],
      ["B", "箱根ですね。行ってみます！", "はこねですね。いってみます", "Hakone desu ne. itte mimasu!", "Hakone, okay. I'll give it a try!"]
    ]
  }
});

JP.add({
  id: "sequence",
  title: "Before, after and while",
  goal: "You say in what order things happen and what you do at the same time.",
  notes: [
    "Plain form + mae ni = before doing: 'Neru mae ni, o-furo ni hairimasu' = before going to bed, I take a bath. With a noun: 'shokuji no mae ni' = before the meal.",
    "-ta form + ato de = after doing: 'Tabeta ato de, sanpo shimasu' = after eating, I'll go for a walk. With a noun: 'shokuji no ato de'.",
    "-masu stem + nagara = while doing: 'Ongaku o kikinagara, arukimasu' = I walk while listening to music.",
    "-te kara = after (and then): 'Chekku-in shite kara, dekakemasu' = I'll go out after checking in."
  ],
  tips: ["At onsen and temples you often hear '...mae ni' in instructions: 'hairu mae ni, karada o aratte kudasai' (wash before you get in)."],
  words: [
    ["前に", "まえに", "mae ni", "before"],
    ["後で", "あとで", "ato de", "after / later"],
    ["食事", "しょくじ", "shokuji", "meal"],
    ["散歩", "さんぽ", "sanpo", "walk / stroll"],
    ["体", "からだ", "karada", "body"],
    ["洗う", "あらう", "arau", "to wash"],
    ["歩く", "あるく", "aruku", "to walk"]
  ],
  phrases: [
    ["寝る前に、お風呂に入ります", "ねるまえに、おふろにはいります", "neru mae ni, o-furo ni hairimasu", "I take a bath before bed"],
    ["入る前に、体を洗ってください", "はいるまえに、からだをあらってください", "hairu mae ni, karada o aratte kudasai", "Please wash your body before you get in"],
    ["食事の後で、散歩しましょう", "しょくじのあとで、さんぽしましょう", "shokuji no ato de, sanpo shimashō", "Let's take a walk after the meal"],
    ["後で行きます", "あとでいきます", "ato de ikimasu", "I'll go later"],
    ["チェックインしてから、出かけます", "ちぇっくいんしてから、でかけます", "chekku-in shite kara, dekakemasu", "I'll go out after checking in"],
    ["音楽を聞きながら、歩きます", "おんがくをききながら、あるきます", "ongaku o kikinagara, arukimasu", "I walk while listening to music"],
    ["歩きながら食べないでください", "あるきながらたべないでください", "arukinagara tabenaide kudasai", "Please don't eat while walking", "Some towns ask this of visitors."],
    ["出発の前に、トイレに行きます", "しゅっぱつのまえに、といれにいきます", "shuppatsu no mae ni, toire ni ikimasu", "I'll go to the toilet before we leave"],
    ["また後で", "またあとで", "mata ato de", "See you later"]
  ],
  dialogue: {
    title: "First time at an onsen",
    roles: { A: "Bath attendant", B: "You" },
    lines: [
      ["B", "すみません、初めてなんです。どうすればいいですか。", "すみません、はじめてなんです。どうすればいいですか", "sumimasen, hajimete na n desu. dō sureba ii desu ka.", "Excuse me, it's my first time. What should I do?"],
      ["A", "入る前に、あそこで体を洗ってください。", "はいるまえに、あそこでからだをあらってください", "hairu mae ni, asoko de karada o aratte kudasai.", "Before you get in, please wash your body over there."],
      ["B", "タオルはお湯に入れてもいいですか。", "たおるはおゆにいれてもいいですか", "taoru wa oyu ni irete mo ii desu ka.", "May I put the towel in the water?"],
      ["A", "いいえ、タオルは頭の上に置いてください。", "いいえ、たおるはあたまのうえにおいてください", "iie, taoru wa atama no ue ni oite kudasai.", "No, please put the towel on your head."],
      ["B", "分かりました。出た後で、水を飲みます。", "わかりました。でたあとで、みずをのみます", "wakarimashita. deta ato de, mizu o nomimasu.", "Understood. I'll drink water after I get out."]
    ]
  }
});

JP.add({
  id: "compare",
  title: "Comparing things",
  goal: "You compare places, food and prices and say which you prefer.",
  notes: [
    "A to B to, dochira ga ...? = between A and B, which is more ...? 'Kyōto to Ōsaka to, dochira ga suki desu ka' = which do you like more, Kyoto or Osaka?",
    "Answer: 'B no hō ga ... desu' = B is more ... 'Kyōto no hō ga suki desu'. Add 'A yori' for 'than A': 'Ōsaka yori Kyōto no hō ga shizuka desu'.",
    "Not as ... as: 'A wa B hodo ... nai desu' = A is not as ... as B. 'Tōkyō wa Ōsaka hodo yasuku nai desu' = Tokyo isn't as cheap as Osaka.",
    "The most among a group: '... no naka de, ... ga ichiban ... desu'. 'Nihon no tabemono no naka de, rāmen ga ichiban suki desu'."
  ],
  tips: ["Comparing cities is a great conversation topic. Locals love to hear what you think of their town compared to Tokyo."],
  words: [
    ["どちら", "どちら", "dochira", "which (of two) / where (polite)"],
    ["方", "ほう", "hō", "side / direction (for comparing)"],
    ["より", "より", "yori", "than"],
    ["ほど", "ほど", "hodo", "as much as (in negatives)"],
    ["同じ", "おなじ", "onaji", "same"],
    ["違う", "ちがう", "chigau", "different / wrong"],
    ["速い", "はやい", "hayai", "fast"]
  ],
  phrases: [
    ["京都と大阪と、どちらが好きですか", "きょうととおおさかと、どちらがすきですか", "Kyōto to Ōsaka to, dochira ga suki desu ka", "Which do you like better, Kyoto or Osaka?"],
    ["京都の方が好きです", "きょうとのほうがすきです", "Kyōto no hō ga suki desu", "I like Kyoto better"],
    ["大阪より京都の方が静かです", "おおさかよりきょうとのほうがしずかです", "Ōsaka yori Kyōto no hō ga shizuka desu", "Kyoto is quieter than Osaka"],
    ["新幹線の方が速いです", "しんかんせんのほうがはやいです", "shinkansen no hō ga hayai desu", "The shinkansen is faster"],
    ["バスの方が安いです", "ばすのほうがやすいです", "basu no hō ga yasui desu", "The bus is cheaper"],
    ["東京は大阪ほど安くないです", "とうきょうはおおさかほどやすくないです", "Tōkyō wa Ōsaka hodo yasuku nai desu", "Tokyo isn't as cheap as Osaka"],
    ["どちらでもいいです", "どちらでもいいです", "dochira demo ii desu", "Either is fine"],
    ["同じくらいです", "おなじくらいです", "onaji kurai desu", "They're about the same"],
    ["日本の食べ物の中で、何が一番好きですか", "にほんのたべもののなかで、なにがいちばんすきですか", "Nihon no tabemono no naka de, nani ga ichiban suki desu ka", "Of all Japanese food, what do you like most?"]
  ],
  dialogue: {
    title: "Bus or shinkansen?",
    roles: { A: "Travel agent", B: "You" },
    lines: [
      ["B", "広島まで、バスと新幹線と、どちらがいいですか。", "ひろしままで、ばすとしんかんせんと、どちらがいいですか", "Hiroshima made, basu to shinkansen to, dochira ga ii desu ka.", "To Hiroshima, which is better, the bus or the shinkansen?"],
      ["A", "新幹線の方が速いですよ。でも、バスの方が安いです。", "しんかんせんのほうがはやいですよ。でも、ばすのほうがやすいです", "shinkansen no hō ga hayai desu yo. demo, basu no hō ga yasui desu.", "The shinkansen is faster. But the bus is cheaper."],
      ["B", "どのくらい違いますか。", "どのくらいちがいますか", "dono kurai chigaimasu ka.", "How big is the difference?"],
      ["A", "新幹線は四時間くらい、バスは十時間くらいです。", "しんかんせんはよじかんくらい、ばすはじゅうじかんくらいです", "shinkansen wa yojikan kurai, basu wa jūjikan kurai desu.", "The shinkansen takes about four hours, the bus about ten."],
      ["B", "じゃあ、新幹線の方がいいです。", "じゃあ、しんかんせんのほうがいいです", "jā, shinkansen no hō ga ii desu.", "Then the shinkansen is better."]
    ]
  }
});

JP.add({
  id: "giving",
  title: "Giving and receiving",
  goal: "You talk about gifts and favours with agemasu, moraimasu and kuremasu.",
  notes: [
    "agemasu = I give (to someone else). 'Tomodachi ni omiyage o agemasu' = I give my friend a souvenir.",
    "moraimasu = I receive (from someone). 'Tomodachi ni / kara purezento o moraimashita' = I got a present from my friend.",
    "kuremasu = someone gives (to me). 'Tomodachi ga hon o kuremashita' = my friend gave me a book.",
    "With the te-form they describe favours: '-te moraimashita' = someone did it for me. 'Michi o oshiete moraimashita' = someone showed me the way."
  ],
  tips: ["When you give a small gift, people often say 'tsumaranai mono desu ga' (it's only a small thing, but...). It's a modest set phrase, not a real criticism."],
  words: [
    ["あげる", "あげる", "ageru", "to give (to others)"],
    ["もらう", "もらう", "morau", "to receive"],
    ["くれる", "くれる", "kureru", "to give (to me)"],
    ["贈り物", "おくりもの", "okurimono", "gift (formal)"],
    ["お礼", "おれい", "orei", "thanks / a thank-you gift"],
    ["親切", "しんせつ", "shinsetsu", "kindness / kind"]
  ],
  phrases: [
    ["これ、どうぞ。オランダのお土産です", "これ、どうぞ。おらんだのおみやげです", "kore, dōzo. Oranda no omiyage desu", "This is for you. A souvenir from the Netherlands"],
    ["つまらないものですが", "つまらないものですが", "tsumaranai mono desu ga", "It's only a small thing, but... (when giving)"],
    ["友達にお土産をあげます", "ともだちにおみやげをあげます", "tomodachi ni omiyage o agemasu", "I'll give my friend a souvenir"],
    ["お店の人にもらいました", "おみせのひとにもらいました", "o-mise no hito ni moraimashita", "I got it from the shop staff"],
    ["友達がくれました", "ともだちがくれました", "tomodachi ga kuremashita", "My friend gave it to me"],
    ["道を教えてもらいました", "みちをおしえてもらいました", "michi o oshiete moraimashita", "Someone showed me the way"],
    ["写真を撮ってくれました", "しゃしんをとってくれました", "shashin o totte kuremashita", "They took a photo for me"],
    ["いいんですか", "いいんですか", "ii n desu ka", "Are you sure? / Is it really okay? (when offered something)"],
    ["わざわざありがとうございます", "わざわざありがとうございます", "wazawaza arigatō gozaimasu", "Thank you for going to the trouble"]
  ],
  dialogue: {
    title: "Giving a gift to your host",
    roles: { A: "Host", B: "You" },
    lines: [
      ["B", "これ、どうぞ。オランダのお土産です。つまらないものですが。", "これ、どうぞ。おらんだのおみやげです。つまらないものですが", "kore, dōzo. Oranda no omiyage desu. tsumaranai mono desu ga.", "This is for you. A souvenir from the Netherlands. It's only something small."],
      ["A", "え、いいんですか。ありがとうございます！何ですか。", "え、いいんですか。ありがとうございます。なんですか", "e, ii n desu ka. arigatō gozaimasu! nan desu ka.", "Oh, really? Thank you! What is it?"],
      ["B", "ストロープワッフルです。オランダのお菓子です。", "すとろーぷわっふるです。おらんだのおかしです", "sutorōpuwaffuru desu. Oranda no okashi desu.", "Stroopwafels. They're Dutch sweets."],
      ["A", "わざわざありがとうございます。家族と食べます。", "わざわざありがとうございます。かぞくとたべます", "wazawaza arigatō gozaimasu. kazoku to tabemasu.", "Thank you for going to the trouble. I'll eat them with my family."]
    ]
  }
});

JP.add({
  id: "adv-review-1",
  review: true,
  title: "Review: Advanced 1",
  goal: "You switch between casual and polite speech and use linking, conditions and experiences in one conversation.",
  notes: [
    "Review module: the exercises draw mostly on modules 51 to 59.",
    "Remember: plain forms with friends, -masu/desu with everyone else. -n desu ga to start requests, -te / kedo / -shi to link, -tara for if and when, -ta koto ga arimasu for experiences.",
    "New: a few set phrases that combine these forms and come up all the time."
  ],
  tips: ["Record yourself telling a friend about yesterday in casual Japanese: where you went, what you ate, and what it was like."],
  words: [
    ["最高", "さいこう", "saikō", "the best / awesome"],
    ["最悪", "さいあく", "saiaku", "the worst"],
    ["やっぱり", "やっぱり", "yappari", "as expected / after all"],
    ["たぶん", "たぶん", "tabun", "probably / maybe"]
  ],
  phrases: [
    ["やっぱりラーメンが一番", "やっぱりらーめんがいちばん", "yappari rāmen ga ichiban", "Ramen is the best after all (casual)"],
    ["たぶん大丈夫です", "たぶんだいじょうぶです", "tabun daijōbu desu", "It's probably fine"],
    ["行ってみたいです", "いってみたいです", "itte mitai desu", "I'd like to try going there"],
    ["食べてみてもいいですか", "たべてみてもいいですか", "tabete mite mo ii desu ka", "May I try it?", "-te miru = try doing."],
    ["最高でした！", "さいこうでした", "saikō deshita!", "It was awesome!"]
  ],
  dialogue: {
    title: "A day out with a new friend",
    roles: { A: "Sota", B: "You" },
    lines: [
      ["A", "昨日、何した？", "きのう、なにした", "kinō, nani shita?", "What did you do yesterday?"],
      ["B", "広島に行って、お好み焼きを食べた。", "ひろしまにいって、おこのみやきをたべた", "Hiroshima ni itte, okonomiyaki o tabeta.", "I went to Hiroshima and ate okonomiyaki."],
      ["A", "いいね！大阪のお好み焼きも食べたことある？", "いいね。おおさかのおこのみやきもたべたことある", "ii ne! Ōsaka no okonomiyaki mo tabeta koto aru?", "Nice! Have you also had Osaka-style okonomiyaki?"],
      ["B", "まだない。どっちの方がおいしい？", "まだない。どっちのほうがおいしい", "mada nai. dotchi no hō ga oishii?", "Not yet. Which is tastier?"],
      ["A", "どっちもおいしいけど、私は大阪の方が好き。", "どっちもおいしいけど、わたしはおおさかのほうがすき", "dotchi mo oishii kedo, watashi wa Ōsaka no hō ga suki.", "Both are good, but I prefer Osaka's."],
      ["B", "じゃあ、大阪に行ったら、食べてみる！", "じゃあ、おおさかにいったら、たべてみる", "jā, Ōsaka ni ittara, tabete miru!", "Then when I go to Osaka, I'll try it!"],
      ["A", "うん、おすすめの店を教えるね。", "うん、おすすめのみせをおしえるね", "un, osusume no mise o oshieru ne.", "Okay, I'll tell you a good place."]
    ]
  }
});
