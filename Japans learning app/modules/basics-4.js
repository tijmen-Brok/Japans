// Basics 4: Building blocks
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Basics 4: Building blocks", "The verb forms that let you build your own sentences");

JP.add({
  id: "werkwoorden",
  title: "Verbs in the -masu form",
  goal: "You use the ten most useful verbs to say what you do.",
  notes: [
    "The -masu form is the polite form of every verb. It doesn't change per person: ikimasu = I go, you go, he goes, we go.",
    "The verb always comes at the end of the sentence. 'Watashi wa Kyōto ni ikimasu' = I go to Kyoto (literally: I Kyoto to go).",
    "Particles show each word's role: o = what you act on (object), ni = where to, de = where something happens or with what.",
    "There's no separate future tense. 'Ashita ikimasu' = I'll go tomorrow."
  ],
  tips: [
    "Learn verbs inside a mini sentence, not on their own. 'Rāmen o tabemasu' sticks better than 'tabemasu'."
  ],
  words: [
    ["行く","いく","iku","to go (dictionary form)"],
    ["食べる","たべる","taberu","to eat (dictionary form)"],
    ["飲む","のむ","nomu","to drink (dictionary form)"],
    ["見る","みる","miru","to see (dictionary form)"],
    ["する","する","suru","to do (dictionary form)"]
  ],
  phrases: [
    ["行きます","いきます","ikimasu","go"],
    ["来ます","きます","kimasu","come"],
    ["帰ります","かえります","kaerimasu","go home / return"],
    ["食べます","たべます","tabemasu","eat"],
    ["飲みます","のみます","nomimasu","drink"],
    ["見ます","みます","mimasu","see / watch"],
    ["買います","かいます","kaimasu","buy"],
    ["します","します","shimasu","do"],
    ["待ちます","まちます","machimasu","wait"],
    ["話します","はなします","hanashimasu","speak"],
    ["京都に行きます","きょうとにいきます","Kyōto ni ikimasu","I'm going to Kyoto"],
    ["ラーメンを食べます","らーめんをたべます","rāmen o tabemasu","I'll eat ramen"],
    ["駅で待ちます","えきでまちます","eki de machimasu","I'll wait at the station"]
  ],
  dialogue: {
    title: "Plans for today",
    roles: {"A":"Friend","B":"You"},
    lines: [
      ["A","今日は何をしますか。","きょうはなにをしますか","kyō wa nani o shimasu ka.","What are you doing today?"],
      ["B","浅草に行きます。","あさくさにいきます","Asakusa ni ikimasu.","I'm going to Asakusa."],
      ["A","いいですね。何を食べますか。","いいですね。なにをたべますか","ii desu ne. nani o tabemasu ka.","Nice. What will you eat?"],
      ["B","天ぷらを食べます。それから、お土産を買います。","てんぷらをたべます。それから、おみやげをかいます","tenpura o tabemasu. sorekara, omiyage o kaimasu.","I'll eat tempura. Then I'll buy souvenirs."]
    ]
  }
});

JP.add({
  id: "verleden",
  title: "Negative and past tense",
  goal: "You say what you don't do and what you did.",
  notes: [
    "Four forms of every verb: -masu (do), -masen (don't), -mashita (did), -masen deshita (didn't).",
    "tabemasu → tabemasen → tabemashita → tabemasen deshita.",
    "With desu: desu (is) → ja arimasen (isn't) → deshita (was).",
    "With these four forms you can already tell someone about your whole day."
  ],
  tips: [
    "'Mō tabemashita' = I've already eaten. mō = already; mada = not yet."
  ],
  words: [
    ["去年","きょねん","kyonen","last year"],
    ["先週","せんしゅう","senshū","last week"],
    ["鹿","しか","shika","deer"],
    ["もう","もう","mō","already"],
    ["まだ","まだ","mada","not yet / still"]
  ],
  phrases: [
    ["行きません","いきません","ikimasen","I don't go / won't go"],
    ["行きました","いきました","ikimashita","I went"],
    ["行きませんでした","いきませんでした","ikimasen deshita","I didn't go"],
    ["食べました","たべました","tabemashita","I ate"],
    ["もう食べました","もうたべました","mō tabemashita","I already ate"],
    ["まだです","まだです","mada desu","Not yet"],
    ["見ました","みました","mimashita","I saw it"],
    ["昨日、富士山を見ました","きのう、ふじさんをみました","kinō, Fujisan o mimashita","Yesterday I saw Mt. Fuji"],
    ["お酒は飲みません","おさけはのみません","o-sake wa nomimasen","I don't drink alcohol"],
    ["楽しかったです","たのしかったです","tanoshikatta desu","It was fun","Past of an i-adjective: -i becomes -katta."],
    ["おいしかったです","おいしかったです","oishikatta desu","It was delicious"],
    ["学生じゃありません","がくせいじゃありません","gakusei ja arimasen","I'm not a student"]
  ],
  dialogue: {
    title: "What did you do yesterday?",
    roles: {"A":"Hostel guest","B":"You"},
    lines: [
      ["A","昨日は何をしましたか。","きのうはなにをしましたか","kinō wa nani o shimashita ka.","What did you do yesterday?"],
      ["B","奈良に行きました。鹿を見ました。","ならにいきました。しかをみました","Nara ni ikimashita. shika o mimashita.","I went to Nara. I saw deer."],
      ["A","いいですね。楽しかったですか。","いいですね。たのしかったですか","ii desu ne. tanoshikatta desu ka.","Nice. Was it fun?"],
      ["B","はい、とても楽しかったです。","はい、とてもたのしかったです","hai, totemo tanoshikatta desu.","Yes, it was a lot of fun."],
      ["A","もう晩ごはんを食べましたか。","もうばんごはんをたべましたか","mō bangohan o tabemashita ka.","Have you had dinner yet?"],
      ["B","いいえ、まだです。","いいえ、まだです","iie, mada desu.","No, not yet."]
    ]
  }
});

JP.add({
  id: "willen",
  title: "Wanting: -tai desu",
  goal: "You say what you want to do and ask what someone else wants.",
  notes: [
    "Take off -masu and add -tai desu: ikimasu → ikitai desu (I want to go), tabemasu → tabetai desu (I want to eat).",
    "Negative: ikitakunai desu (I don't want to go).",
    "Wanting a thing (no verb): [thing] ga hoshii desu. 'Mizu ga hoshii desu' = I want water.",
    "When you offer something, don't ask '-tai desu ka'; it can sound pushy. Use '-masen ka' instead (module 39)."
  ],
  tips: [
    "'[place] ni ikitai desu' plus showing your map is the fastest way to ask for directions."
  ],
  words: [
    ["寿司","すし","sushi","sushi"],
    ["お昼","おひる","ohiru","lunch / noon"],
    ["勉強","べんきょう","benkyō","study"],
    ["湯豆腐","ゆどうふ","yudōfu","simmered tofu (Kyoto dish)"]
  ],
  phrases: [
    ["行きたいです","いきたいです","ikitai desu","I want to go"],
    ["食べたいです","たべたいです","tabetai desu","I want to eat"],
    ["見たいです","みたいです","mitai desu","I want to see"],
    ["買いたいです","かいたいです","kaitai desu","I want to buy"],
    ["富士山に行きたいです","ふじさんにいきたいです","Fujisan ni ikitai desu","I want to go to Mt. Fuji"],
    ["寿司を食べたいです","すしをたべたいです","sushi o tabetai desu","I want to eat sushi"],
    ["休みたいです","やすみたいです","yasumitai desu","I want to rest"],
    ["行きたくないです","いきたくないです","ikitakunai desu","I don't want to go"],
    ["何が食べたいですか","なにがたべたいですか","nani ga tabetai desu ka","What do you want to eat?"],
    ["水がほしいです","みずがほしいです","mizu ga hoshii desu","I want water"],
    ["日本語をもっと勉強したいです","にほんごをもっとべんきょうしたいです","nihongo o motto benkyō shitai desu","I want to study Japanese more"],
    ["お手洗いに行きたいです","おてあらいにいきたいです","o-tearai ni ikitai desu","I'd like to go to the restroom"]
  ],
  dialogue: {
    title: "What do you want to do?",
    roles: {"A":"Guide","B":"You"},
    lines: [
      ["A","今日はどこに行きたいですか。","きょうはどこにいきたいですか","kyō wa doko ni ikitai desu ka.","Where do you want to go today?"],
      ["B","金閣寺に行きたいです。","きんかくじにいきたいです","Kinkakuji ni ikitai desu.","I want to go to Kinkakuji."],
      ["A","いいですね。お昼は何が食べたいですか。","いいですね。おひるはなにがたべたいですか","ii desu ne. o-hiru wa nani ga tabetai desu ka.","Good. What do you want for lunch?"],
      ["B","湯豆腐を食べたいです。","ゆどうふをたべたいです","yudōfu o tabetai desu.","I want to eat yudofu (hot tofu)."],
      ["A","じゃあ、行きましょう。","じゃあ、いきましょう","jā, ikimashō.","Then let's go."]
    ]
  }
});

JP.add({
  id: "tekudasai",
  title: "Requests: -te kudasai",
  goal: "You politely ask people to do something for you.",
  notes: [
    "The te-form is the most important verb form. te-form + kudasai asks someone to do something: matte kudasai = please wait.",
    "How do you make the te-form? For now, learn it per verb. Some patterns: tabemasu → tabete, mimasu → mite, kakimasu → kaite, machimasu → matte, ikimasu → itte (the exception).",
    "More polite still: -te moraemasu ka or -te kudasaimasen ka (could you...?)."
  ],
  tips: [
    "When you hear '...te kudasai' in a shop or station, someone is asking you to do something. Listen to the verb in front of it."
  ],
  words: [
    ["押す","おす","osu","to push / press"],
    ["入れる","いれる","ireru","to put in"],
    ["ボタン","ぼたん","botan","button"],
    ["買い方","かいかた","kaikata","how to buy"]
  ],
  phrases: [
    ["待ってください","まってください","matte kudasai","Please wait"],
    ["見てください","みてください","mite kudasai","Please look"],
    ["書いてください","かいてください","kaite kudasai","Please write it"],
    ["教えてください","おしえてください","oshiete kudasai","Please tell me / teach me"],
    ["手伝ってください","てつだってください","tetsudatte kudasai","Please help me"],
    ["使ってください","つかってください","tsukatte kudasai","Please use it"],
    ["言ってください","いってください","itte kudasai","Please say it"],
    ["見せてください","みせてください","misete kudasai","Please show me"],
    ["呼んでください","よんでください","yonde kudasai","Please call (someone)"],
    ["もう一度言ってください","もういちどいってください","mō ichido itte kudasai","Please say it once more"],
    ["教えてもらえますか","おしえてもらえますか","oshiete moraemasu ka","Could you tell me?","Extra polite."],
    ["並んでください","ならんでください","narande kudasai","Please line up","You'll hear this a lot."]
  ],
  dialogue: {
    title: "Help at a ticket machine",
    roles: {"A":"Station staff","B":"You"},
    lines: [
      ["B","すみません、切符の買い方を教えてください。","すみません、きっぷのかいかたをおしえてください","sumimasen, kippu no kaikata o oshiete kudasai.","Excuse me, please tell me how to buy a ticket."],
      ["A","どこまで行きますか。","どこまでいきますか","doko made ikimasu ka.","Where are you going?"],
      ["B","奈良までです。","ならまでです","Nara made desu.","To Nara."],
      ["A","このボタンを押してください。それから、お金を入れてください。","このぼたんをおしてください。それから、おかねをいれてください","kono botan o oshite kudasai. sorekara, o-kane o irete kudasai.","Please press this button. Then put in the money."],
      ["B","わかりました。ありがとうございます。","わかりました。ありがとうございます","wakarimashita. arigatō gozaimasu.","I see. Thank you."]
    ]
  }
});

JP.add({
  id: "toestemming",
  title: "Asking permission: -te mo ii desu ka",
  goal: "You ask whether you may do something, like taking photos or sitting down.",
  notes: [
    "te-form + mo ii desu ka = may I...? 'Shashin o totte mo ii desu ka' = may I take a photo?",
    "Answers: 'hai, dōzo' (yes, go ahead) or 'sumimasen, chotto...' (sorry, I'd rather not). People rarely say a direct no; a hesitant 'chotto...' means no.",
    "Not allowed: -te wa ikemasen = you must not. On signs you'll often see 禁止 (kinshi = prohibited)."
  ],
  tips: [
    "Photos are often not allowed inside temples and halls. In Kyoto's Gion district, some private streets ban photography and fine people who ignore the signs."
  ],
  words: [
    ["ちょっと…","ちょっと","chotto...","Well... (polite no)","Hesitating like this means no."],
    ["写真","しゃしん","shashin","photo"],
    ["禁止","きんし","kinshi","prohibited"],
    ["外","そと","soto","outside"],
    ["座る","すわる","suwaru","to sit"]
  ],
  phrases: [
    ["写真を撮ってもいいですか","しゃしんをとってもいいですか","shashin o totte mo ii desu ka","May I take a photo?"],
    ["ここに座ってもいいですか","ここにすわってもいいですか","koko ni suwatte mo ii desu ka","May I sit here?"],
    ["入ってもいいですか","はいってもいいですか","haitte mo ii desu ka","May I come in?"],
    ["これを使ってもいいですか","これをつかってもいいですか","kore o tsukatte mo ii desu ka","May I use this?"],
    ["触ってもいいですか","さわってもいいですか","sawatte mo ii desu ka","May I touch it?"],
    ["はい、どうぞ","はい、どうぞ","hai, dōzo","Yes, go ahead"],
    ["撮影禁止","さつえいきんし","satsuei kinshi","No photography","Sign."],
    ["ここで食べてもいいですか","ここでたべてもいいですか","koko de tabete mo ii desu ka","May I eat here?"],
    ["写真を撮ってもらえますか","しゃしんをとってもらえますか","shashin o totte moraemasu ka","Could you take a photo (of me/us)?"]
  ],
  dialogue: {
    title: "Photos at a temple",
    roles: {"A":"Monk","B":"You"},
    lines: [
      ["B","すみません、ここで写真を撮ってもいいですか。","すみません、ここでしゃしんをとってもいいですか","sumimasen, koko de shashin o totte mo ii desu ka.","Excuse me, may I take photos here?"],
      ["A","外は大丈夫です。でも、中は撮影禁止です。","そとはだいじょうぶです。でも、なかはさつえいきんしです","soto wa daijōbu desu. demo, naka wa satsuei kinshi desu.","Outside is fine. But no photos inside."],
      ["B","わかりました。中に入ってもいいですか。","わかりました。なかにはいってもいいですか","wakarimashita. naka ni haitte mo ii desu ka.","Understood. May I go inside?"],
      ["A","はい、どうぞ。靴を脱いでください。","はい、どうぞ。くつをぬいでください","hai, dōzo. kutsu o nuide kudasai.","Yes, go ahead. Please take off your shoes."]
    ]
  }
});

JP.add({
  id: "kunnen",
  title: "Can and possible",
  goal: "You ask whether something is possible and say what you can and can't do.",
  notes: [
    "dekimasu = can / is possible. '[thing] ga dekimasu' or '[thing] dekimasu ka'. 'Yoyaku dekimasu ka' = can I make a reservation?",
    "Verbs have their own 'can' form: hanashimasu → hanasemasu (can speak), ikimasu → ikemasu (can go), tabemasu → taberaremasu (can eat), kaimasu → kaemasu (can buy).",
    "You already know a few: eigo o hanasemasu ka, aruite ikemasu ka, taberaremasen."
  ],
  tips: [
    "You'll hear 'dekimasen' (not possible) about cards or tax-free. Then ask 'genkin wa?' (and cash?)."
  ],
  words: [
    ["漢字","かんじ","kanji","Chinese characters"],
    ["ひらがな","ひらがな","hiragana","hiragana script"],
    ["カタカナ","かたかな","katakana","katakana script"],
    ["スマホ","すまほ","sumaho","smartphone"],
    ["読む","よむ","yomu","to read"]
  ],
  phrases: [
    ["できますか","できますか","dekimasu ka","Is it possible? / Can you?"],
    ["できません","できません","dekimasen","It's not possible"],
    ["予約できますか","よやくできますか","yoyaku dekimasu ka","Can I make a reservation?"],
    ["日本語が少しできます","にほんごがすこしできます","nihongo ga sukoshi dekimasu","I can do a little Japanese"],
    ["泳げますか","およげますか","oyogemasu ka","Can you swim? / Can one swim here?"],
    ["ここで買えますか","ここでかえますか","koko de kaemasu ka","Can I buy it here?"],
    ["歩いて行けます","あるいていけます","aruite ikemasu","You can walk there"],
    ["お箸が使えます","おはしがつかえます","o-hashi ga tsukaemasu","I can use chopsticks"],
    ["読めません","よめません","yomemasen","I can't read it"],
    ["スマホで払えますか","すまほではらえますか","sumaho de haraemasu ka","Can I pay with my phone?"],
    ["キャンセルできますか","きゃんせるできますか","kyanseru dekimasu ka","Can I cancel?"]
  ],
  dialogue: {
    title: "Can't read the menu",
    roles: {"A":"Waiter","B":"You"},
    lines: [
      ["A","メニューをどうぞ。","めにゅーをどうぞ","menyū o dōzo.","Here's the menu."],
      ["B","すみません、漢字が読めません。英語のメニューはありますか。","すみません、かんじがよめません。えいごのめにゅーはありますか","sumimasen, kanji ga yomemasen. eigo no menyū wa arimasu ka.","Sorry, I can't read kanji. Is there an English menu?"],
      ["A","すみません、ありません。でも、写真がありますよ。","すみません、ありません。でも、しゃしんがありますよ","sumimasen, arimasen. demo, shashin ga arimasu yo.","Sorry, we don't. But there are photos."],
      ["B","大丈夫です。これにします。スマホで払えますか。","だいじょうぶです。これにします。すまほではらえますか","daijōbu desu. kore ni shimasu. sumaho de haraemasu ka.","No problem. I'll have this. Can I pay with my phone?"],
      ["A","はい、できます。","はい、できます","hai, dekimasu.","Yes, you can."]
    ]
  }
});

JP.add({
  id: "arimasu",
  title: "Having and there is: arimasu and imasu",
  goal: "You ask whether something is there and say what you have.",
  notes: [
    "arimasu = there is (for things and plants). imasu = there is (for people and animals).",
    "'[thing] wa arimasu ka' = is there [thing]? / do you have [thing]? One of the most useful sentences in any shop.",
    "Place + ni + [thing] ga arimasu: 'eki no mae ni konbini ga arimasu' = there's a konbini in front of the station.",
    "Negative: arimasen / imasen."
  ],
  tips: [
    "In a shop, show a photo on your phone and ask 'kore wa arimasu ka'."
  ],
  words: [
    ["前","まえ","mae","in front of"],
    ["後ろ","うしろ","ushiro","behind"],
    ["猫","ねこ","neko","cat"],
    ["犬","いぬ","inu","dog"],
    ["上","うえ","ue","on top / above"],
    ["下","した","shita","below / under"],
    ["横","よこ","yoko","beside"]
  ],
  phrases: [
    ["あります","あります","arimasu","there is / I have (things)"],
    ["ありません","ありません","arimasen","there isn't / I don't have"],
    ["います","います","imasu","there is (people, animals)"],
    ["いません","いません","imasen","there isn't (people, animals)"],
    ["傘はありますか","かさはありますか","kasa wa arimasu ka","Do you have umbrellas?"],
    ["空いている席はありますか","あいているせきはありますか","aite iru seki wa arimasu ka","Are there any free seats?"],
    ["時間がありません","じかんがありません","jikan ga arimasen","I don't have time"],
    ["駅の前にコンビニがあります","えきのまえにこんびにがあります","eki no mae ni konbini ga arimasu","There's a konbini in front of the station"],
    ["猫がいます","ねこがいます","neko ga imasu","There's a cat"],
    ["英語が話せる人はいますか","えいごがはなせるひとはいますか","eigo ga hanaseru hito wa imasu ka","Is there someone who speaks English?"],
    ["中","なか","naka","inside"]
  ],
  dialogue: {
    title: "Looking for a seat",
    roles: {"A":"Staff","B":"You"},
    lines: [
      ["B","すみません、空いている席はありますか。","すみません、あいているせきはありますか","sumimasen, aite iru seki wa arimasu ka.","Excuse me, are there any free seats?"],
      ["A","今はありません。三十分くらい待ちます。","いまはありません。さんじゅっぷんくらいまちます","ima wa arimasen. sanjuppun kurai machimasu.","Not right now. About a 30-minute wait."],
      ["B","そうですか。この近くにカフェはありますか。","そうですか。このちかくにかふぇはありますか","sō desu ka. kono chikaku ni kafe wa arimasu ka.","I see. Is there a café near here?"],
      ["A","はい、駅の前にあります。","はい、えきのまえにあります","hai, eki no mae ni arimasu.","Yes, in front of the station."]
    ]
  }
});

JP.add({
  id: "voorkeur",
  title: "Likes and favourites",
  goal: "You say what you like and what your favourite is.",
  notes: [
    "[thing] ga suki desu = I like [thing]. daisuki = I really like / love it.",
    "Not liking something: 'amari suki ja arimasen' (I don't really like it). 'kirai' (hate) sounds harsh; avoid it.",
    "ichiban = number one, most. 'Nani ga ichiban suki desu ka' = what do you like most?",
    "Comparing: 'A yori B no hō ga suki desu' = I like B more than A."
  ],
  tips: [
    "'Nihon ga daisuki desu' (I love Japan) opens a lot of hearts."
  ],
  words: [
    ["一番","いちばん","ichiban","number one / the most"],
    ["料理","りょうり","ryōri","cooking / cuisine"],
    ["納豆","なっとう","nattō","fermented soybeans"],
    ["好き","すき","suki","liked"],
    ["嫌い","きらい","kirai","disliked (strong)"]
  ],
  phrases: [
    ["好きです","すきです","suki desu","I like it"],
    ["大好きです","だいすきです","daisuki desu","I love it"],
    ["ラーメンが好きです","らーめんがすきです","rāmen ga suki desu","I like ramen"],
    ["日本が大好きです","にほんがだいすきです","Nihon ga daisuki desu","I love Japan"],
    ["あまり好きじゃありません","あまりすきじゃありません","amari suki ja arimasen","I don't really like it"],
    ["何が好きですか","なにがすきですか","nani ga suki desu ka","What do you like?"],
    ["一番好きな食べ物は寿司です","いちばんすきなたべものはすしです","ichiban suki na tabemono wa sushi desu","My favorite food is sushi"],
    ["寿司よりラーメンの方が好きです","すしよりらーめんのほうがすきです","sushi yori rāmen no hō ga suki desu","I like ramen more than sushi"],
    ["苦手です","にがてです","nigate desu","I'm not good with it / not my thing","A soft way to say you don't like something."],
    ["得意です","とくいです","tokui desu","I'm good at it"]
  ],
  dialogue: {
    title: "Favourite food",
    roles: {"A":"Chef","B":"You"},
    lines: [
      ["A","日本料理は好きですか。","にほんりょうりはすきですか","Nihon ryōri wa suki desu ka.","Do you like Japanese food?"],
      ["B","はい、大好きです！","はい、だいすきです","hai, daisuki desu!","Yes, I love it!"],
      ["A","何が一番好きですか。","なにがいちばんすきですか","nani ga ichiban suki desu ka.","What do you like the most?"],
      ["B","ラーメンが一番好きです。でも、納豆は苦手です。","らーめんがいちばんすきです。でも、なっとうはにがてです","rāmen ga ichiban suki desu. demo, nattō wa nigate desu.","I like ramen the most. But natto isn't my thing."],
      ["A","ははは、外国の人はみんなそう言います。","ははは、がいこくのひとはみんなそういいます","hahaha, gaikoku no hito wa minna sō iimasu.","Haha, all foreigners say that."]
    ]
  }
});

JP.add({
  id: "voorstellen2",
  title: "Suggestions: -mashō and -masen ka",
  goal: "You suggest things and invite someone.",
  notes: [
    "-mashō = let's... 'Ikimashō' = let's go.",
    "-masen ka = won't you...? / shall we...? This is the polite way to invite someone. 'Issho ni tabemasen ka' = shall we eat together?",
    "-mashō ka = shall I...? 'Shashin o torimashō ka' = shall I take a photo (of you)?",
    "Answers: 'ii desu ne' (good idea), 'zehi' (I'd love to), or 'sumimasen, chotto...' (sorry, I can't)."
  ],
  tips: [
    "Offer to take a photo for Japanese tourists: 'shashin o torimashō ka?' It's a nice way to start a chat."
  ],
  words: [
    ["行きましょう","いきましょう","ikimashō","Let's go"],
    ["食べましょう","たべましょう","tabemashō","Let's eat"],
    ["ぜひ","ぜひ","zehi","I'd love to / By all means"],
    ["一緒に","いっしょに","issho ni","together"],
    ["カラオケ","からおけ","karaoke","karaoke"],
    ["会う","あう","au","to meet"],
    ["今度","こんど","kondo","next time"]
  ],
  phrases: [
    ["一緒に行きませんか","いっしょにいきませんか","issho ni ikimasen ka","Won't you come with me?"],
    ["一緒に飲みませんか","いっしょにのみませんか","issho ni nomimasen ka","Shall we have a drink together?"],
    ["写真を撮りましょうか","しゃしんをとりましょうか","shashin o torimashō ka","Shall I take a photo (of you)?"],
    ["手伝いましょうか","てつだいましょうか","tetsudaimashō ka","Shall I help you?"],
    ["いいですね","いいですね","ii desu ne","Sounds good"],
    ["また今度","またこんど","mata kondo","Maybe next time"],
    ["休みましょうか","やすみましょうか","yasumimashō ka","Shall we take a break?"]
  ],
  dialogue: {
    title: "Invited to karaoke",
    roles: {"A":"Kenta","B":"You"},
    lines: [
      ["A","今晩、一緒にカラオケに行きませんか。","こんばん、いっしょにからおけにいきませんか","konban, issho ni karaoke ni ikimasen ka.","Won't you come to karaoke with us tonight?"],
      ["B","いいですね！ぜひ。","いいですね。ぜひ","ii desu ne! zehi.","Sounds great! I'd love to."],
      ["A","じゃあ、八時に駅で会いましょう。","じゃあ、はちじにえきであいましょう","jā, hachiji ni eki de aimashō.","Then let's meet at the station at eight."],
      ["B","八時ですね。わかりました。","はちじですね。わかりました","hachiji desu ne. wakarimashita.","Eight o'clock. Got it."]
    ]
  }
});

JP.add({
  id: "herhaling4",
  review: true,
  title: "Review: Basics 4",
  goal: "You mix all the verb forms in one conversation.",
  notes: [
    "Review module: the exercises draw mostly on modules 31 to 39 and difficult phrases from earlier parts.",
    "Overview of the forms: -masu (do), -masen (don't), -mashita (did), -tai (want), -te kudasai (please do), -te mo ii (may I), -emasu (can), -mashō (let's).",
    "New: the te-form to string actions together: 'eki ni itte, kippu o kaimasu' = I'll go to the station and buy a ticket."
  ],
  tips: [
    "Take one verb, for example taberu, and say it out loud in every form. Do that with five verbs a day."
  ],
  words: [
    ["本当","ほんとう","hontō","true / real"],
    ["もちろん","もちろん","mochiron","of course"],
    ["乗り方","のりかた","norikata","how to ride / take (transport)"]
  ],
  phrases: [
    ["駅に行って、切符を買います","えきにいって、きっぷをかいます","eki ni itte, kippu o kaimasu","I'll go to the station and buy a ticket"],
    ["朝ごはんを食べて、出かけます","あさごはんをたべて、でかけます","asagohan o tabete, dekakemasu","I'll eat breakfast and then go out"],
    ["出かけます","でかけます","dekakemasu","go out"],
    ["疲れました","つかれました","tsukaremashita","I'm tired"],
    ["お腹がすきました","おなかがすきました","onaka ga sukimashita","I'm hungry"],
    ["喉が渇きました","のどがかわきました","nodo ga kawakimashita","I'm thirsty"]
  ],
  dialogue: {
    title: "Planning a day with a friend",
    roles: {"A":"Kenta","B":"You"},
    lines: [
      ["A","明日、何がしたいですか。","あした、なにがしたいですか","ashita, nani ga shitai desu ka.","What do you want to do tomorrow?"],
      ["B","富士山を見たいです。でも、バスの乗り方がわかりません。","ふじさんをみたいです。でも、ばすののりかたがわかりません","Fujisan o mitai desu. demo, basu no norikata ga wakarimasen.","I want to see Mt. Fuji. But I don't know how to take the bus."],
      ["A","じゃあ、一緒に行きましょうか。","じゃあ、いっしょにいきましょうか","jā, issho ni ikimashō ka.","Then shall we go together?"],
      ["B","本当ですか。ぜひ！","ほんとうですか。ぜひ","hontō desu ka. zehi!","Really? I'd love to!"],
      ["A","朝七時に新宿駅で会って、バスに乗りましょう。","あさしちじにしんじゅくえきであって、ばすにのりましょう","asa shichiji ni Shinjuku-eki de atte, basu ni norimashō.","Let's meet at Shinjuku Station at 7 a.m. and take the bus."],
      ["B","わかりました。お弁当を買ってもいいですか。","わかりました。おべんとうをかってもいいですか","wakarimashita. o-bentō o katte mo ii desu ka.","Okay. Can I buy a bento?"],
      ["A","もちろん。バスで食べられますよ。","もちろん。ばすでたべられますよ","mochiron. basu de taberaremasu yo.","Of course. You can eat it on the bus."]
    ]
  }
});
