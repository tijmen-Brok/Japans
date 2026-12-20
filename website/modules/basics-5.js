// Basics 5: Real conversations
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Basics 5: Real conversations", "Small talk, stories, nights out, problems and emergencies");

JP.add({
  id: "reacties",
  title: "Reacting in a conversation",
  goal: "You show you're listening with short Japanese reactions, so a conversation flows naturally.",
  notes: [
    "While listening, Japanese speakers constantly give small reactions called 'aizuchi'. Staying silent can sound as if you aren't listening or don't understand.",
    "The key ones: hai / ē (yes, I'm listening), sō desu ne (indeed), sō desu ka (oh, really?), naruhodo (I see), hontō desu ka (really?).",
    "Vary them: 'hai, hai, hai' over and over sounds impatient. Mix them and nod along."
  ],
  tips: [
    "Watch the NHK Easy Japanese conversations and notice how often 'sō desu ne' comes up."
  ],
  words: [
    ["なるほど","なるほど","naruhodo","I see / That makes sense"],
    ["へえ","へえ","hē","Wow / Huh, interesting"],
    ["ええ","ええ","ē","Yes / Uh-huh","Softer than hai."],
    ["相づち","あいづち","aizuchi","listening reactions"],
    ["話","はなし","hanashi","story / talk"],
    ["多い","おおい","ōi","many / a lot"],
    ["少ない","すくない","sukunai","few / little"]
  ],
  phrases: [
    ["そうですね","そうですね","sō desu ne","That's right / I agree"],
    ["そうですか","そうですか","sō desu ka","Oh, is that so?","Falling tone = I see; rising tone = really?"],
    ["本当ですか","ほんとうですか","hontō desu ka","Really?"],
    ["すごいですね","すごいですね","sugoi desu ne","That's amazing"],
    ["いいですね","いいですね","ii desu ne","That's nice"],
    ["大変ですね","たいへんですね","taihen desu ne","That sounds tough"],
    ["たしかに","たしかに","tashika ni","Certainly / True"],
    ["私もです","わたしもです","watashi mo desu","Me too"],
    ["よかったですね","よかったですね","yokatta desu ne","That's great (I'm glad)"]
  ],
  dialogue: {
    title: "Listening to a story",
    roles: {"A":"Waiter","B":"You"},
    lines: [
      ["A","私は去年、オランダに行きました。","わたしはきょねん、おらんだにいきました","watashi wa kyonen, Oranda ni ikimashita.","I went to the Netherlands last year."],
      ["B","へえ、本当ですか。","へえ、ほんとうですか","hē, hontō desu ka.","Wow, really?"],
      ["A","はい。チューリップがとてもきれいでした。","はい。ちゅーりっぷがとてもきれいでした","hai. chūrippu ga totemo kirei deshita.","Yes. The tulips were very beautiful."],
      ["B","そうですね。春はきれいです。","そうですね。はるはきれいです","sō desu ne. haru wa kirei desu.","That's right. Spring is beautiful."],
      ["A","でも、雨が多かったです。","でも、あめがおおかったです","demo, ame ga ōkatta desu.","But it rained a lot."],
      ["B","なるほど。オランダは雨が多いですね。","なるほど。おらんだはあめがおおいですね","naruhodo. Oranda wa ame ga ōi desu ne.","I see. It does rain a lot in the Netherlands."]
    ]
  }
});

JP.add({
  id: "nederland",
  title: "Talking about the Netherlands",
  goal: "You tell people a little about where you live and what the Netherlands is known for.",
  notes: [
    "Many Japanese people know the Netherlands for tulips, windmills, bicycles, Van Gogh and Miffy (ミッフィー, created by Dutch artist Dick Bruna).",
    "The two countries go back a long way: from 1641 to 1853 the Dutch were the only Europeans allowed to trade with Japan, from the small island of Dejima in Nagasaki.",
    "That's why a few Japanese words come from Dutch, such as koppu (cup, from 'kop'), garasu (glass) and bīru (beer, from 'bier').",
    "Place + ni sunde imasu = I live in... 'Amusuterudamu ni sunde imasu' = I live in Amsterdam."
  ],
  tips: [
    "Bring a small gift from home (stroopwafels!) for people who help you or host you."
  ],
  words: [
    ["チューリップ","ちゅーりっぷ","chūrippu","tulip"],
    ["風車","ふうしゃ","fūsha","windmill"],
    ["オランダ語","おらんだご","Oranda-go","Dutch (language)"],
    ["山","やま","yama","mountain"],
    ["海","うみ","umi","sea"],
    ["自転車","じてんしゃ","jitensha","bicycle"],
    ["住む","すむ","sumu","to live (somewhere)"],
    ["首都","しゅと","shuto","capital city"]
  ],
  phrases: [
    ["オランダに住んでいます","おらんだにすんでいます","Oranda ni sunde imasu","I live in the Netherlands"],
    ["アムステルダムの近くです","あむすてるだむのちかくです","Amusuterudamu no chikaku desu","It's near Amsterdam"],
    ["自転車が多いです","じてんしゃがおおいです","jitensha ga ōi desu","There are a lot of bicycles"],
    ["オランダは小さい国です","おらんだはちいさいくにです","Oranda wa chiisai kuni desu","The Netherlands is a small country"],
    ["平らです","たいらです","taira desu","It's flat"],
    ["チーズが有名です","ちーずがゆうめいです","chīzu ga yūmei desu","Cheese is famous"],
    ["ゴッホはオランダ人です","ごっほはおらんだじんです","Gohho wa Oranda-jin desu","Van Gogh is Dutch"],
    ["ミッフィーもオランダ生まれです","みっふぃーもおらんだうまれです","Miffī mo Oranda umare desu","Miffy was also born in the Netherlands"],
    ["ぜひ来てください","ぜひきてください","zehi kite kudasai","Please do come (visit)"]
  ],
  dialogue: {
    title: "Questions about the Netherlands",
    roles: {"A":"Student","B":"You"},
    lines: [
      ["A","オランダはどんな国ですか。","おらんだはどんなくにですか","Oranda wa donna kuni desu ka.","What kind of country is the Netherlands?"],
      ["B","小さい国です。自転車がとても多いです。","ちいさいくにです。じてんしゃがとてもおおいです","chiisai kuni desu. jitensha ga totemo ōi desu.","It's a small country. There are lots of bicycles."],
      ["A","へえ。山はありますか。","へえ。やまはありますか","hē. yama wa arimasu ka.","Wow. Are there mountains?"],
      ["B","いいえ、山はありません。平らです。","いいえ、やまはありません。たいらです","iie, yama wa arimasen. taira desu.","No, there are no mountains. It's flat."],
      ["A","ミッフィーはオランダですよね。","みっふぃーはおらんだですよね","Miffī wa Oranda desu yo ne.","Miffy is from the Netherlands, right?"],
      ["B","はい、そうです！ぜひオランダに来てください。","はい、そうです。ぜひおらんだにきてください","hai, sō desu! zehi Oranda ni kite kudasai.","Yes, that's right! Please come to the Netherlands."]
    ]
  }
});

JP.add({
  id: "hobbys",
  title: "Hobbies and work",
  goal: "You talk about your free time and your job, and ask the same questions back.",
  notes: [
    "Hobby = shumi. 'Shumi wa [thing] desu' = my hobby is [thing].",
    "For work: '[job] desu' or '[company/field] de hataraite imasu' = I work at/in...",
    "Ask back with '[name]-san wa?' (and you?). People address each other by family name + san, but never add -san to their own name.",
    "yoku = often: 'anime o yoku mimasu' = I often watch anime."
  ],
  tips: [
    "Anime, games and sport are easy conversation starters with younger people."
  ],
  words: [
    ["趣味","しゅみ","shumi","hobby"],
    ["音楽","おんがく","ongaku","music"],
    ["映画","えいが","eiga","film / movie"],
    ["会社","かいしゃ","kaisha","company"],
    ["働く","はたらく","hataraku","to work"],
    ["よく","よく","yoku","often / well"]
  ],
  phrases: [
    ["趣味は何ですか","しゅみはなんですか","shumi wa nan desu ka","What are your hobbies?"],
    ["趣味はゲームです","しゅみはげーむです","shumi wa gēmu desu","My hobby is gaming"],
    ["趣味は写真です","しゅみはしゃしんです","shumi wa shashin desu","My hobby is photography"],
    ["スポーツが好きです","すぽーつがすきです","supōtsu ga suki desu","I like sports"],
    ["アニメをよく見ます","あにめをよくみます","anime o yoku mimasu","I often watch anime"],
    ["音楽を聞きます","おんがくをききます","ongaku o kikimasu","I listen to music"],
    ["料理をします","りょうりをします","ryōri o shimasu","I cook"],
    ["お仕事は何ですか","おしごとはなんですか","o-shigoto wa nan desu ka","What do you do for work?"],
    ["ITの会社で働いています","あいてぃーのかいしゃではたらいています","aitī no kaisha de hataraite imasu","I work at an IT company"],
    ["エンジニアです","えんじにあです","enjinia desu","I'm an engineer"],
    ["休みの日は何をしますか","やすみのひはなにをしますか","yasumi no hi wa nani o shimasu ka","What do you do on your days off?"],
    ["〇〇さんは？","〇〇さんは","X-san wa?","And you, Mr./Ms. X?","Put the person's name in place of 〇〇."]
  ],
  dialogue: {
    title: "A chat at an izakaya",
    roles: {"A":"Mr. Tanaka","B":"You"},
    lines: [
      ["A","お仕事は何ですか。","おしごとはなんですか","o-shigoto wa nan desu ka.","What do you do for work?"],
      ["B","ITの会社で働いています。田中さんは？","あいてぃーのかいしゃではたらいています。たなかさんは","aitī no kaisha de hataraite imasu. Tanaka-san wa?","I work at an IT company. And you, Mr. Tanaka?"],
      ["A","私は銀行員です。趣味は何ですか。","わたしはぎんこういんです。しゅみはなんですか","watashi wa ginkōin desu. shumi wa nan desu ka.","I'm a bank employee. What are your hobbies?"],
      ["B","ゲームと写真です。","げーむとしゃしんです","gēmu to shashin desu.","Gaming and photography."],
      ["A","いいですね。私もゲームが好きです。","いいですね。わたしもげーむがすきです","ii desu ne. watashi mo gēmu ga suki desu.","Nice. I like games too."]
    ]
  }
});

JP.add({
  id: "gevoelens",
  title: "Compliments and feelings",
  goal: "You give compliments, react to them and say how you feel.",
  notes: [
    "Say even one sentence in Japanese and you'll often hear 'nihongo jōzu desu ne!' (your Japanese is good!). The polite answer is modest: 'iie, mada mada desu' (no, I still have a long way to go).",
    "Feelings: ureshii (happy), tanoshii (fun, enjoyable), sabishii (lonely), tsukareta (tired), kanashii (sad).",
    "To thank someone for their hospitality: 'iroiro arigatō gozaimashita' = thank you for everything."
  ],
  tips: [
    "A compliment about the food or a place ('subarashii desu ne') is always appreciated."
  ],
  words: [
    ["上手","じょうず","jōzu","skilful / good at"],
    ["下手","へた","heta","unskilful / bad at"],
    ["悲しい","かなしい","kanashii","sad"],
    ["気持ち","きもち","kimochi","feeling"]
  ],
  phrases: [
    ["日本語が上手ですね","にほんごがじょうずですね","nihongo ga jōzu desu ne","Your Japanese is good!","You'll hear this a lot."],
    ["いいえ、まだまだです","いいえ、まだまだです","iie, mada mada desu","No, I still have a long way to go","The modest answer."],
    ["嬉しいです","うれしいです","ureshii desu","I'm happy / glad"],
    ["楽しいです","たのしいです","tanoshii desu","I'm having fun"],
    ["素晴らしいですね","すばらしいですね","subarashii desu ne","It's wonderful"],
    ["かわいいですね","かわいいですね","kawaii desu ne","It's cute"],
    ["かっこいいですね","かっこいいですね","kakkoii desu ne","It's cool"],
    ["感動しました","かんどうしました","kandō shimashita","I was moved / impressed"],
    ["寂しいです","さびしいです","sabishii desu","I'm lonely / I'll miss it"],
    ["親切ですね","しんせつですね","shinsetsu desu ne","You're very kind"],
    ["いろいろありがとうございました","いろいろありがとうございました","iroiro arigatō gozaimashita","Thank you for everything"],
    ["また来たいです","またきたいです","mata kitai desu","I want to come again"]
  ],
  dialogue: {
    title: "Saying goodbye to your host",
    roles: {"A":"Host","B":"You"},
    lines: [
      ["A","日本語が上手ですね。","にほんごがじょうずですね","nihongo ga jōzu desu ne.","Your Japanese is very good."],
      ["B","いいえ、まだまだです。","いいえ、まだまだです","iie, mada mada desu.","No, I still have a long way to go."],
      ["A","日本はどうでしたか。","にほんはどうでしたか","Nihon wa dō deshita ka.","How was Japan?"],
      ["B","とても楽しかったです。皆さん、親切でした。","とてもたのしかったです。みなさん、しんせつでした","totemo tanoshikatta desu. minasan, shinsetsu deshita.","It was a lot of fun. Everyone was kind."],
      ["A","嬉しいです。また来てくださいね。","うれしいです。またきてくださいね","ureshii desu. mata kite kudasai ne.","I'm glad. Please come again."],
      ["B","はい、また来たいです。いろいろありがとうございました。","はい、またきたいです。いろいろありがとうございました","hai, mata kitai desu. iroiro arigatō gozaimashita.","Yes, I want to come again. Thank you for everything."]
    ]
  }
});

JP.add({
  id: "etiquette",
  title: "Sightseeing and etiquette",
  goal: "You visit temples and shrines, buy an admission ticket and know the main rules of behaviour.",
  notes: [
    "A temple (o-tera, names ending in -ji or -dera) is Buddhist; a shrine (jinja) is Shinto. At a shrine you walk through a torii gate.",
    "At a shrine: rinse your hands and mouth at the water basin (chōzuya), drop a coin, bow twice, clap twice, bow once. At a temple you don't clap.",
    "In Japan people usually don't eat while walking along the street, don't talk loudly on trains and don't take phone calls there. Tipping is not customary.",
    "Admission fee: 'nyūjōryō'. Adult = otona, child = kodomo."
  ],
  tips: [
    "Collect goshuin (hand-written temple and shrine stamps) in a special book, the goshuinchō. A beautiful souvenir."
  ],
  words: [
    ["お寺","おてら","o-tera","Buddhist temple"],
    ["神社","じんじゃ","jinja","Shinto shrine"],
    ["入場料","にゅうじょうりょう","nyūjōryō","admission fee"],
    ["お守り","おまもり","o-mamori","good-luck charm"],
    ["おみくじ","おみくじ","omikuji","fortune slip"],
    ["鳥居","とりい","torii","shrine gate"],
    ["大人","おとな","otona","adult"],
    ["本堂","ほんどう","hondō","main hall (of a temple)"],
    ["お賽銭","おさいせん","osaisen","coin offering"],
    ["お参り","おまいり","omairi","visit to pray"]
  ],
  phrases: [
    ["入場料はいくらですか","にゅうじょうりょうはいくらですか","nyūjōryō wa ikura desu ka","How much is the admission fee?"],
    ["大人二枚お願いします","おとなにまいおねがいします","otona nimai onegai shimasu","Two adult tickets, please"],
    ["御朱印をお願いします","ごしゅいんをおねがいします","goshuin o onegai shimasu","A temple stamp, please"],
    ["何時まで入れますか","なんじまではいれますか","nanji made hairemasu ka","Until what time can I enter?"],
    ["静かにしてください","しずかにしてください","shizuka ni shite kudasai","Please be quiet","Sign or announcement."],
    ["立入禁止","たちいりきんし","tachiiri kinshi","No entry","Sign."],
    ["パンフレットはありますか","ぱんふれっとはありますか","panfuretto wa arimasu ka","Is there a brochure?"]
  ],
  dialogue: {
    title: "Tickets for a temple",
    roles: {"A":"Ticket seller","B":"You"},
    lines: [
      ["B","すみません、入場料はいくらですか。","すみません、にゅうじょうりょうはいくらですか","sumimasen, nyūjōryō wa ikura desu ka.","Excuse me, how much is the admission?"],
      ["A","大人は五百円です。","おとなはごひゃくえんです","otona wa gohyaku en desu.","500 yen for adults."],
      ["B","大人二枚お願いします。英語のパンフレットはありますか。","おとなにまいおねがいします。えいごのぱんふれっとはありますか","otona nimai onegai shimasu. eigo no panfuretto wa arimasu ka.","Two adults, please. Is there an English brochure?"],
      ["A","はい、どうぞ。","はい、どうぞ","hai, dōzo.","Yes, here you are."],
      ["B","御朱印はどこでもらえますか。","ごしゅいんはどこでもらえますか","goshuin wa doko de moraemasu ka.","Where can I get a temple stamp?"],
      ["A","本堂の右にあります。","ほんどうのみぎにあります","hondō no migi ni arimasu.","It's to the right of the main hall."]
    ]
  }
});

JP.add({
  id: "izakaya",
  title: "Izakaya and going out",
  goal: "You order in an izakaya (Japanese pub), toast and pay as a group.",
  notes: [
    "In an izakaya you order small dishes to share, and drinks in rounds. You often get a small starter (otōshi) that appears on the bill as a table charge; that's normal.",
    "Nomihōdai = all-you-can-drink for a set price and time. Tabehōdai = all-you-can-eat.",
    "When sharing a bottle, fill other people's glasses first; someone will then fill yours.",
    "To order the same drink again: 'okawari onegai shimasu' (a refill, please)."
  ],
  tips: [
    "Toast with 'kanpai!' once everyone has a drink."
  ],
  words: [
    ["焼き鳥","やきとり","yakitori","grilled chicken skewers"],
    ["枝豆","えだまめ","edamame","edamame (soybeans)"],
    ["お通し","おとおし","otōshi","small starter (charged)"],
    ["喫煙席","きつえんせき","kitsuen-seki","smoking seat"],
    ["禁煙席","きんえんせき","kin'en-seki","non-smoking seat"],
    ["居酒屋","いざかや","izakaya","Japanese pub"],
    ["飲み放題","のみほうだい","nomihōdai","all-you-can-drink"],
    ["食べ放題","たべほうだい","tabehōdai","all-you-can-eat"],
    ["割り勘","わりかん","warikan","splitting the bill"],
    ["日本酒","にほんしゅ","nihonshu","sake (rice wine)"]
  ],
  phrases: [
    ["とりあえずビール","とりあえずびーる","toriaezu bīru","A beer to start with","The classic first order."],
    ["飲み放題はありますか","のみほうだいはありますか","nomihōdai wa arimasu ka","Is there all-you-can-drink?"],
    ["おかわりお願いします","おかわりおねがいします","okawari onegai shimasu","Another one (refill), please"],
    ["ラストオーダーは何時ですか","らすとおーだーはなんじですか","rasuto ōdā wa nanji desu ka","What time is last order?"],
    ["酔っ払いました","よっぱらいました","yopparaimashita","I'm drunk"],
    ["ソフトドリンクはありますか","そふとどりんくはありますか","sofuto dorinku wa arimasu ka","Do you have soft drinks?"],
    ["割り勘にしましょう","わりかんにしましょう","warikan ni shimashō","Let's split the bill"]
  ],
  dialogue: {
    title: "A night at the izakaya",
    roles: {"A":"Waiter","B":"You"},
    lines: [
      ["A","お飲み物は何にしますか。","おのみものはなににしますか","o-nomimono wa nani ni shimasu ka.","What will you have to drink?"],
      ["B","とりあえずビール二つ。飲み放題はありますか。","とりあえずびーるふたつ。のみほうだいはありますか","toriaezu bīru futatsu. nomihōdai wa arimasu ka.","Two beers to start. Is there all-you-can-drink?"],
      ["A","はい、二時間で千五百円です。","はい、にじかんでせんごひゃくえんです","hai, nijikan de sen gohyaku en desu.","Yes, 1,500 yen for two hours."],
      ["B","じゃあ、飲み放題で。焼き鳥と枝豆もお願いします。","じゃあ、のみほうだいで。やきとりとえだまめもおねがいします","jā, nomihōdai de. yakitori to edamame mo onegai shimasu.","Then all-you-can-drink. Yakitori and edamame too, please."],
      ["A","かしこまりました。","かしこまりました","kashikomarimashita.","Certainly."],
      ["B","ラストオーダーは何時ですか。","らすとおーだーはなんじですか","rasuto ōdā wa nanji desu ka.","What time is last order?"],
      ["A","十一時です。","じゅういちじです","jūichiji desu.","Eleven o'clock."]
    ]
  }
});

JP.add({
  id: "problemen",
  title: "Solving problems",
  goal: "You report that you lost something, something is broken or there's been a mistake.",
  notes: [
    "Lost items are very often handed in in Japan. Go to a kōban (police box) or the lost and found (wasuremono) office at the station.",
    "Lost: nakushimashita. Left behind: wasuremashita. Broken: kowarete imasu. Doesn't work: ugokimasen.",
    "A mistake on the bill? 'Machigai ja nai desu ka' (isn't this a mistake?) is polite and not accusing."
  ],
  tips: [
    "Say where and when you lost something: 'densha ni saifu o wasuremashita' (I left my wallet on the train)."
  ],
  words: [
    ["忘れ物","わすれもの","wasuremono","lost item / lost and found"],
    ["財布","さいふ","saifu","wallet"],
    ["携帯","けいたい","keitai","mobile phone"],
    ["間違い","まちがい","machigai","mistake"],
    ["壊れる","こわれる","kowareru","to break"],
    ["充電器","じゅうでんき","jūdenki","charger"]
  ],
  phrases: [
    ["財布をなくしました","さいふをなくしました","saifu o nakushimashita","I lost my wallet"],
    ["電車に傘を忘れました","でんしゃにかさをわすれました","densha ni kasa o wasuremashita","I left my umbrella on the train"],
    ["スマホをなくしました","すまほをなくしました","sumaho o nakushimashita","I lost my smartphone"],
    ["壊れています","こわれています","kowarete imasu","It's broken"],
    ["動きません","うごきません","ugokimasen","It doesn't work / won't move"],
    ["間違いじゃないですか","まちがいじゃないですか","machigai ja nai desu ka","Isn't this a mistake?"],
    ["注文していません","ちゅうもんしていません","chūmon shite imasen","I didn't order this"],
    ["電車に乗り遅れました","でんしゃにのりおくれました","densha ni noriokuremashita","I missed the train"],
    ["どうすればいいですか","どうすればいいですか","dō sureba ii desu ka","What should I do?"],
    ["困っています","こまっています","komatte imasu","I'm in trouble / I have a problem"],
    ["充電できますか","じゅうでんできますか","jūden dekimasu ka","Can I charge (my phone)?"]
  ],
  dialogue: {
    title: "Lost wallet",
    roles: {"A":"Station staff","B":"You"},
    lines: [
      ["B","すみません、困っています。電車に財布を忘れました。","すみません、こまっています。でんしゃにさいふをわすれました","sumimasen, komatte imasu. densha ni saifu o wasuremashita.","Excuse me, I have a problem. I left my wallet on the train."],
      ["A","どの電車ですか。","どのでんしゃですか","dono densha desu ka.","Which train?"],
      ["B","十時の山手線です。","じゅうじのやまのてせんです","jūji no Yamanote-sen desu.","The 10 o'clock Yamanote Line."],
      ["A","どんな財布ですか。","どんなさいふですか","donna saifu desu ka.","What kind of wallet?"],
      ["B","黒くて、小さい財布です。","くろくて、ちいさいさいふです","kurokute, chiisai saifu desu.","A small black wallet."],
      ["A","わかりました。調べます。少々お待ちください。","わかりました。しらべます。しょうしょうおまちください","wakarimashita. shirabemasu. shōshō omachi kudasai.","Understood. I'll check. Please wait a moment."]
    ]
  }
});

JP.add({
  id: "nood",
  title: "Emergencies",
  goal: "You can call for help in an emergency and know which numbers to call.",
  notes: [
    "Emergency numbers in Japan: 110 for police, 119 for ambulance and fire. Calls are free, also from a mobile phone.",
    "When you call 119 they first ask: 'kaji desu ka, kyūkyū desu ka' (fire or ambulance?). Answer 'kyūkyū desu' for medical help.",
    "The Japan Visitor Hotline of the Japan National Tourism Organization (JNTO) helps 24/7 in English: 050-3816-2787 (from abroad +81-50-3816-2787).",
    "In an earthquake: protect your head, take cover under a sturdy table, and follow announcements. 'Jishin' = earthquake, 'hinanjo' = evacuation shelter."
  ],
  tips: [
    "Save the emergency numbers and your hotel's address in Japanese on your phone before you leave."
  ],
  words: [
    ["地震","じしん","jishin","earthquake"],
    ["救急車","きゅうきゅうしゃ","kyūkyūsha","ambulance"],
    ["警察","けいさつ","keisatsu","police"],
    ["火事","かじ","kaji","fire"],
    ["けが","けが","kega","injury"],
    ["津波","つなみ","tsunami","tsunami"]
  ],
  phrases: [
    ["助けて！","たすけて","tasukete!","Help!"],
    ["救急車を呼んでください","きゅうきゅうしゃをよんでください","kyūkyūsha o yonde kudasai","Please call an ambulance"],
    ["警察を呼んでください","けいさつをよんでください","keisatsu o yonde kudasai","Please call the police"],
    ["救急です","きゅうきゅうです","kyūkyū desu","It's a medical emergency","Your answer when you call 119."],
    ["火事です","かじです","kaji desu","It's a fire"],
    ["病院に行きたいです","びょういんにいきたいです","byōin ni ikitai desu","I want to go to a hospital"],
    ["けがをしました","けがをしました","kega o shimashita","I'm injured"],
    ["危ない！","あぶない","abunai!","Watch out! / Dangerous!"],
    ["避難所はどこですか","ひなんじょはどこですか","hinanjo wa doko desu ka","Where is the evacuation site?"],
    ["泥棒！","どろぼう","dorobō!","Thief!"],
    ["ここの住所は何ですか","ここのじゅうしょはなんですか","koko no jūsho wa nan desu ka","What is the address here?"]
  ],
  dialogue: {
    title: "Someone fell",
    roles: {"A":"Passer-by","B":"You"},
    lines: [
      ["B","すみません！友達がけがをしました。救急車を呼んでください！","すみません。ともだちがけがをしました。きゅうきゅうしゃをよんでください","sumimasen! tomodachi ga kega o shimashita. kyūkyūsha o yonde kudasai!","Excuse me! My friend is injured. Please call an ambulance!"],
      ["A","わかりました。大丈夫ですか。","わかりました。だいじょうぶですか","wakarimashita. daijōbu desu ka.","Understood. Are you okay?"],
      ["B","足が痛いです。歩けません。","あしがいたいです。あるけません","ashi ga itai desu. arukemasen.","The leg hurts. (They) can't walk."],
      ["A","今、電話します。ここで待ってください。","いま、でんわします。ここでまってください","ima, denwa shimasu. koko de matte kudasai.","I'll call now. Please wait here."],
      ["B","ありがとうございます。","ありがとうございます","arigatō gozaimasu.","Thank you."]
    ]
  }
});

JP.add({
  id: "telefoon",
  title: "Phone calls and reservations",
  goal: "You reserve a table or activity by phone, and change or cancel a booking.",
  notes: [
    "People answer the phone with 'moshi moshi'. Businesses say their name: 'Hai, [name] de gozaimasu'.",
    "Calling is harder than talking face to face because you can't use gestures. Prepare your sentences: date, time, number of people, name.",
    "Dates: month = number + gatsu (sangatsu = March). Day = number + nichi, with special words for days 1 to 10, 14, 20 and 24: tsuitachi (1st), futsuka (2nd), mikka (3rd), yokka (4th), itsuka (5th), muika (6th), nanoka (7th), yōka (8th), kokonoka (9th), tōka (10th), jūyokka (14th), hatsuka (20th), nijūyokka (24th)."
  ],
  tips: [
    "Many restaurants can also be booked online through sites like TableCheck or Tabelog. Calling is a great challenge once you know the basics."
  ],
  words: [
    ["一日","ついたち","tsuitachi","the 1st (day of month)"],
    ["電話","でんわ","denwa","telephone"],
    ["三月","さんがつ","sangatsu","March"],
    ["五日","いつか","itsuka","the 5th"],
    ["三日","みっか","mikka","the 3rd"],
    ["変更","へんこう","henkō","change"]
  ],
  phrases: [
    ["もしもし","もしもし","moshi moshi","Hello (on the phone)"],
    ["予約をしたいんですが","よやくをしたいんですが","yoyaku o shitai n desu ga","I'd like to make a reservation..."],
    ["三月五日の七時に二人です","さんがついつかのしちじにふたりです","sangatsu itsuka no shichiji ni futari desu","For two people on March 5th at 7"],
    ["十日","とおか","tōka","the 10th"],
    ["二十日","はつか","hatsuka","the 20th"],
    ["名前はテイメンです","なまえはていめんです","namae wa Teimen desu","The name is Tijmen"],
    ["予約を変更したいです","よやくをへんこうしたいです","yoyaku o henkō shitai desu","I'd like to change my reservation"],
    ["キャンセルしたいです","きゃんせるしたいです","kyanseru shitai desu","I'd like to cancel"],
    ["電話番号","でんわばんごう","denwa bangō","phone number"],
    ["満席です","まんせきです","manseki desu","We're fully booked"],
    ["少し遅れます","すこしおくれます","sukoshi okuremasu","I'll be a little late"]
  ],
  dialogue: {
    title: "Booking by phone",
    roles: {"A":"Restaurant","B":"You"},
    lines: [
      ["A","はい、すし花でございます。","はい、すしはなでございます","hai, Sushi Hana de gozaimasu.","Hello, this is Sushi Hana."],
      ["B","もしもし、予約をしたいんですが。","もしもし、よやくをしたいんですが","moshi moshi, yoyaku o shitai n desu ga.","Hello, I'd like to make a reservation."],
      ["A","はい、いつですか。","はい、いつですか","hai, itsu desu ka.","Yes, when?"],
      ["B","三月五日の七時に二人です。","さんがついつかのしちじにふたりです","sangatsu itsuka no shichiji ni futari desu.","March 5th at 7, for two."],
      ["A","大丈夫です。お名前とお電話番号をお願いします。","だいじょうぶです。おなまえとおでんわばんごうをおねがいします","daijōbu desu. o-namae to o-denwa bangō o onegai shimasu.","That's fine. Your name and phone number, please."],
      ["B","名前はテイメンです。電話番号は〇九〇、一二三四、五六七八です。","なまえはていめんです。でんわばんごうはぜろきゅうぜろ、いちにさんよん、ごろくななはちです","namae wa Teimen desu. denwa bangō wa zero-kyū-zero, ichi-ni-san-yon, go-roku-nana-hachi desu.","The name is Tijmen. The number is 090-1234-5678."]
    ]
  }
});

JP.add({
  id: "eindgesprek",
  review: true,
  title: "Final review: a full travel day",
  goal: "You go through a complete travel day in Japanese, using what you learned in 49 modules.",
  notes: [
    "This is the last basics module. The exercises draw on all 49 earlier modules, with the most focus on what you still find hard.",
    "The conversation is long: from checking out to a chat with a new friend. Do it in parts if it's too much.",
    "Well done if you made it here! You now have the basics of speaking and understanding Japanese while travelling. The advanced modules build on this."
  ],
  tips: [
    "Keep doing the Daily review until you leave, so nothing fades."
  ],
  words: [
    ["連絡先","れんらくさき","renrakusaki","contact details"],
    ["戻る","もどる","modoru","to come back"],
    ["ごろ","ごろ","goro","around (a time)"]
  ],
  phrases: [
    ["お疲れ様でした","おつかれさまでした","otsukaresama deshita","Good work / Thanks for your effort","After work or a long day together."],
    ["また会いましょう","またあいましょう","mata aimashō","Let's meet again"],
    ["連絡先を交換しませんか","れんらくさきをこうかんしませんか","renrakusaki o kōkan shimasen ka","Shall we exchange contact info?"],
    ["LINEをやっていますか","らいんをやっていますか","rain o yatte imasu ka","Do you use LINE?","LINE is the most popular chat app in Japan."],
    ["気をつけて","きをつけて","ki o tsukete","Take care"],
    ["お元気で","おげんきで","o-genki de","Take care / Stay well (farewell)"]
  ],
  dialogue: {
    title: "A whole travel day",
    roles: {"A":"People you meet","B":"You"},
    lines: [
      ["A","おはようございます。チェックアウトですか。","おはようございます。ちぇっくあうとですか","ohayō gozaimasu. chekku-auto desu ka.","Good morning. Checking out?"],
      ["B","はい、お願いします。荷物を預かってもらえますか。","はい、おねがいします。にもつをあずかってもらえますか","hai, onegai shimasu. nimotsu o azukatte moraemasu ka.","Yes, please. Could you keep my luggage?"],
      ["A","はい、大丈夫です。何時に戻りますか。","はい、だいじょうぶです。なんじにもどりますか","hai, daijōbu desu. nanji ni modorimasu ka.","Yes, that's fine. What time will you be back?"],
      ["B","五時ごろ戻ります。","ごじごろもどります","goji goro modorimasu.","I'll be back around five."],
      ["A","いらっしゃいませ。ご注文は？","いらっしゃいませ。ごちゅうもんは","irasshaimase. go-chūmon wa?","Welcome. Your order?"],
      ["B","おすすめは何ですか。肉は食べられません。","おすすめはなんですか。にくはたべられません","osusume wa nan desu ka. niku wa taberaremasen.","What do you recommend? I can't eat meat."],
      ["A","では、野菜カレーはいかがですか。","では、やさいかれーはいかがですか","dewa, yasai karē wa ikaga desu ka.","Then how about vegetable curry?"],
      ["B","いいですね。それにします。","いいですね。それにします","ii desu ne. sore ni shimasu.","Sounds good. I'll have that."],
      ["A","日本語が上手ですね。どこから来ましたか。","にほんごがじょうずですね。どこからきましたか","nihongo ga jōzu desu ne. doko kara kimashita ka.","Your Japanese is good. Where are you from?"],
      ["B","いいえ、まだまだです。オランダから来ました。","いいえ、まだまだです。おらんだからきました","iie, mada mada desu. Oranda kara kimashita.","No, I still have a long way to go. I'm from the Netherlands."],
      ["A","へえ、オランダ！今晩、一緒に飲みませんか。","へえ、おらんだ。こんばん、いっしょにのみませんか","hē, Oranda! konban, issho ni nomimasen ka.","Wow, the Netherlands! Want to grab a drink together tonight?"],
      ["B","ぜひ！連絡先を交換しませんか。","ぜひ。れんらくさきをこうかんしませんか","zehi! renrakusaki o kōkan shimasen ka.","I'd love to! Shall we exchange contact info?"],
      ["A","はい、LINEをやっていますか。","はい、らいんをやっていますか","hai, rain o yatte imasu ka.","Sure, do you use LINE?"],
      ["B","はい、やっています。じゃあ、また会いましょう！","はい、やっています。じゃあ、またあいましょう","hai, yatte imasu. jā, mata aimashō!","Yes, I do. Well then, see you later!"]
    ]
  }
});
