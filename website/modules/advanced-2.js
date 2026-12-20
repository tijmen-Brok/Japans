// Advanced 2: Understanding Japan around you (modules 61-70)
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Advanced 2: Understanding Japan around you", "Polite staff language, announcements, signs, counters, food, money and nature");

JP.add({
  id: "keigo-hear",
  title: "Polite staff language you will hear",
  goal: "You understand the very polite language (keigo) that staff use in shops, hotels and stations.",
  notes: [
    "Staff speak keigo, an extra polite style. You don't have to speak it, but recognising the fixed phrases makes every transaction easier.",
    "Common swaps: desu → de gozaimasu, imasu → irasshaimasu (for you), shimasu → itashimasu (for themselves), miru → goran ni naru, iu → mōshimasu.",
    "o- or go- before a word makes it polite: o-namae (your name), go-chūmon (your order), o-mochi desu ka (do you have...?).",
    "Most phrases end with 'kudasaimase' or 'itadakimasu', and almost all mean 'please wait', 'thank you', 'certainly' or 'sorry for the wait'."
  ],
  tips: ["You can always answer keigo in simple polite Japanese. Nobody expects a traveller to use keigo back."],
  words: [
    ["敬語", "けいご", "keigo", "honorific language"],
    ["ございます", "ございます", "gozaimasu", "is / there is (very polite)"],
    ["かしこまりました", "かしこまりました", "kashikomarimashita", "Certainly (staff)"],
    ["承知しました", "しょうちしました", "shōchi shimashita", "Understood (formal)"],
    ["少々", "しょうしょう", "shōshō", "a little (polite)"],
    ["恐れ入ります", "おそれいります", "osoreirimasu", "Thank you / Excuse me (very polite)"]
  ],
  phrases: [
    ["少々お待ちください", "しょうしょうおまちください", "shōshō omachi kudasai", "Please wait a moment"],
    ["お待たせいたしました", "おまたせいたしました", "omatase itashimashita", "Sorry to keep you waiting"],
    ["こちらでよろしいですか", "こちらでよろしいですか", "kochira de yoroshii desu ka", "Is this all right?"],
    ["ご注文は以上でよろしいですか", "ごちゅうもんはいじょうでよろしいですか", "go-chūmon wa ijō de yoroshii desu ka", "Will that be all?"],
    ["お会計は千円でございます", "おかいけいはせんえんでございます", "okaikei wa sen en de gozaimasu", "Your total is 1,000 yen"],
    ["ありがとうございました。またお越しくださいませ", "ありがとうございました。またおこしくださいませ", "arigatō gozaimashita. mata okoshi kudasaimase", "Thank you very much. Please come again"],
    ["申し訳ございません", "もうしわけございません", "mōshiwake gozaimasen", "We are very sorry"],
    ["お名前をお伺いしてもよろしいですか", "おなまえをおうかがいしてもよろしいですか", "o-namae o oukagai shite mo yoroshii desu ka", "May I ask your name?"],
    ["ごゆっくりどうぞ", "ごゆっくりどうぞ", "go-yukkuri dōzo", "Please take your time / Enjoy"],
    ["お気をつけて", "おきをつけて", "o-ki o tsukete", "Take care (on your way)"]
  ],
  dialogue: {
    title: "Ordering at a café counter",
    roles: { A: "Staff", B: "You" },
    lines: [
      ["A", "いらっしゃいませ。ご注文はお決まりでしょうか。", "いらっしゃいませ。ごちゅうもんはおきまりでしょうか", "irasshaimase. go-chūmon wa okimari deshō ka.", "Welcome. Have you decided on your order?"],
      ["B", "抹茶ラテを一つお願いします。", "まっちゃらてをひとつおねがいします", "matcha rate o hitotsu onegai shimasu.", "One matcha latte, please."],
      ["A", "かしこまりました。ご注文は以上でよろしいですか。", "かしこまりました。ごちゅうもんはいじょうでよろしいですか", "kashikomarimashita. go-chūmon wa ijō de yoroshii desu ka.", "Certainly. Will that be all?"],
      ["B", "はい、以上です。", "はい、いじょうです", "hai, ijō desu.", "Yes, that's all."],
      ["A", "五百円でございます。少々お待ちください。", "ごひゃくえんでございます。しょうしょうおまちください", "gohyaku en de gozaimasu. shōshō omachi kudasai.", "That's 500 yen. Please wait a moment."],
      ["A", "お待たせいたしました。ごゆっくりどうぞ。", "おまたせいたしました。ごゆっくりどうぞ", "omatase itashimashita. go-yukkuri dōzo.", "Sorry to keep you waiting. Enjoy."],
      ["B", "ありがとうございます。", "ありがとうございます", "arigatō gozaimasu.", "Thank you."]
    ]
  }
});

JP.add({
  id: "announcements",
  title: "Station and train announcements",
  goal: "You pick out the key information in Japanese announcements on platforms and trains.",
  notes: [
    "Announcements follow fixed patterns. Listen for station names, numbers and these key words: mamonaku (soon), mairimasu (is arriving), hassha shimasu (is departing), norikae (transfer), okure (delay).",
    "'Mamonaku, ni-bansen ni, Tōkyō yuki ga mairimasu' = shortly, the train bound for Tokyo will arrive at platform 2. 'yuki' (or 'iki') = bound for.",
    "'Kiiroi sen no uchigawa made osagari kudasai' = please stand behind the yellow line. You'll hear it hundreds of times.",
    "Delays: 'X no eikyō de, okurete orimasu' = due to X, trains are delayed. 'Unten miawase' = service suspended."
  ],
  tips: ["Many big stations also show announcements in English on screens. Compare what you hear with what you read."],
  words: [
    ["まもなく", "まもなく", "mamonaku", "shortly / soon"],
    ["行き", "ゆき / いき", "yuki / iki", "bound for"],
    ["発車", "はっしゃ", "hassha", "departure (of a train)"],
    ["到着", "とうちゃく", "tōchaku", "arrival"],
    ["遅れ", "おくれ", "okure", "delay"],
    ["運転見合わせ", "うんてんみあわせ", "unten miawase", "service suspended"],
    ["終点", "しゅうてん", "shūten", "last stop / terminus"],
    ["各駅停車", "かくえきていしゃ", "kakueki teisha", "local train (stops at every station)"]
  ],
  phrases: [
    ["まもなく二番線に東京行きが参ります", "まもなくにばんせんにとうきょうゆきがまいります", "mamonaku ni-bansen ni Tōkyō yuki ga mairimasu", "The train for Tokyo will shortly arrive at platform 2"],
    ["黄色い線の内側までお下がりください", "きいろいせんのうちがわまでおさがりください", "kiiroi sen no uchigawa made osagari kudasai", "Please stand behind the yellow line"],
    ["次は新宿、新宿です", "つぎはしんじゅく、しんじゅくです", "tsugi wa Shinjuku, Shinjuku desu", "Next is Shinjuku, Shinjuku"],
    ["お出口は右側です", "おでぐちはみぎがわです", "o-deguchi wa migigawa desu", "The doors on the right side will open"],
    ["終点です", "しゅうてんです", "shūten desu", "This is the last stop"],
    ["電車が遅れています", "でんしゃがおくれています", "densha ga okurete imasu", "The train is delayed"],
    ["事故の影響で、運転を見合わせています", "じこのえいきょうで、うんてんをみあわせています", "jiko no eikyō de, unten o miawasete imasu", "Service is suspended due to an accident"],
    ["駆け込み乗車はおやめください", "かけこみじょうしゃはおやめください", "kakekomi jōsha wa oyame kudasai", "Please do not rush onto the train"],
    ["忘れ物のないようご注意ください", "わすれもののないようごちゅういください", "wasuremono no nai yō go-chūi kudasai", "Please make sure you have all your belongings"],
    ["この電車は各駅停車です", "このでんしゃはかくえきていしゃです", "kono densha wa kakueki teisha desu", "This train stops at every station"]
  ],
  dialogue: {
    title: "The train is delayed",
    roles: { A: "Station staff", B: "You" },
    lines: [
      ["B", "すみません、電車が遅れていますか。", "すみません、でんしゃがおくれていますか", "sumimasen, densha ga okurete imasu ka.", "Excuse me, is the train delayed?"],
      ["A", "はい、事故の影響で、二十分くらい遅れています。", "はい、じこのえいきょうで、にじゅっぷんくらいおくれています", "hai, jiko no eikyō de, nijuppun kurai okurete imasu.", "Yes, it's about twenty minutes late because of an accident."],
      ["B", "空港に行きたいんですが、ほかの行き方はありますか。", "くうこうにいきたいんですが、ほかのいきかたはありますか", "kūkō ni ikitai n desu ga, hoka no ikikata wa arimasu ka.", "I want to go to the airport. Is there another way?"],
      ["A", "三番線の快速に乗って、品川で乗り換えてください。", "さんばんせんのかいそくにのって、しながわでのりかえてください", "sanban-sen no kaisoku ni notte, Shinagawa de norikaete kudasai.", "Take the rapid train on platform 3 and change at Shinagawa."],
      ["B", "品川ですね。ありがとうございます。", "しながわですね。ありがとうございます", "Shinagawa desu ne. arigatō gozaimasu.", "Shinagawa, okay. Thank you."]
    ]
  }
});

JP.add({
  id: "signs",
  title: "Signs and kanji to recognise",
  goal: "You recognise the most important kanji on signs, doors and buttons.",
  notes: [
    "You don't need to read Japanese to travel, but about twenty kanji on signs make life much easier. This module teaches them through their spoken words.",
    "Doors: 押 (osu, push) and 引 (hiku, pull). Shops: 営業中 (eigyōchū, open) and 準備中 (junbichū, preparing, so closed) or 休業 (kyūgyō, closed).",
    "Toilets and baths: 男 (men) and 女 (women). Exits and entrances: 出口 (exit), 入口 (entrance).",
    "Warnings: 禁止 (prohibited), 危険 (danger), 注意 (caution), 禁煙 (no smoking)."
  ],
  tips: ["The Google Translate app can translate signs through your camera, but knowing the big ones lets you move faster."],
  words: [
    ["押", "おす", "osu", "push (on doors)"],
    ["引", "ひく", "hiku", "pull (on doors)"],
    ["営業中", "えいぎょうちゅう", "eigyōchū", "open (for business)"],
    ["準備中", "じゅんびちゅう", "junbichū", "preparing (closed)"],
    ["休業", "きゅうぎょう", "kyūgyō", "closed (day off)"],
    ["危険", "きけん", "kiken", "danger"],
    ["注意", "ちゅうい", "chūi", "caution"],
    ["禁煙", "きんえん", "kin'en", "no smoking"],
    ["非常口", "ひじょうぐち", "hijōguchi", "emergency exit"],
    ["お手洗い", "おてあらい", "o-tearai", "restroom"],
    ["無料", "むりょう", "muryō", "free of charge"],
    ["有料", "ゆうりょう", "yūryō", "paid / fee required"]
  ],
  phrases: [
    ["これは何と書いてありますか", "これはなんとかいてありますか", "kore wa nan to kaite arimasu ka", "What does this say?"],
    ["今、営業中ですか", "いま、えいぎょうちゅうですか", "ima, eigyōchū desu ka", "Are you open now?"],
    ["準備中です", "じゅんびちゅうです", "junbichū desu", "We're preparing (not open yet)"],
    ["入ってもいいですか", "はいってもいいですか", "haitte mo ii desu ka", "May I enter?"],
    ["ここは無料ですか", "ここはむりょうですか", "koko wa muryō desu ka", "Is it free here?"],
    ["危ないですから、注意してください", "あぶないですから、ちゅういしてください", "abunai desu kara, chūi shite kudasai", "It's dangerous, so please be careful"],
    ["非常口はどこですか", "ひじょうぐちはどこですか", "hijōguchi wa doko desu ka", "Where is the emergency exit?"],
    ["読み方を教えてください", "よみかたをおしえてください", "yomikata o oshiete kudasai", "Please tell me how to read it"]
  ],
  dialogue: {
    title: "Is the restaurant open?",
    roles: { A: "Shop owner", B: "You" },
    lines: [
      ["B", "すみません、今、営業中ですか。", "すみません、いま、えいぎょうちゅうですか", "sumimasen, ima, eigyōchū desu ka.", "Excuse me, are you open now?"],
      ["A", "すみません、今は準備中です。五時からです。", "すみません、いまはじゅんびちゅうです。ごじからです", "sumimasen, ima wa junbichū desu. goji kara desu.", "Sorry, we're preparing now. We open at five."],
      ["B", "明日は休業ですか。", "あしたはきゅうぎょうですか", "ashita wa kyūgyō desu ka.", "Are you closed tomorrow?"],
      ["A", "いいえ、明日は営業しています。", "いいえ、あしたはえいぎょうしています", "iie, ashita wa eigyō shite imasu.", "No, we're open tomorrow."],
      ["B", "分かりました。じゃあ、五時に来ます。", "わかりました。じゃあ、ごじにきます", "wakarimashita. jā, goji ni kimasu.", "Okay. I'll come at five, then."]
    ]
  }
});

JP.add({
  id: "counters",
  title: "Counters for things",
  goal: "You count tickets, bottles, cups, people and small things with the right counter.",
  notes: [
    "Japanese uses counters after numbers, depending on the shape or type of thing. hitotsu, futatsu always work as a fallback, but these counters are very common.",
    "-mai: flat things (tickets, paper, towels). ichimai, nimai, sanmai.",
    "-hon: long thin things (bottles, umbrellas, pens, train services). ippon, nihon, sanbon, yonhon, gohon, roppon, nanahon, happon, kyūhon, juppon.",
    "-hai: cups and glasses. ippai, nihai, sanbai. -ko: small round things. ikko, niko, sanko. -satsu: books. -dai: machines and cars. -kai: times or floors (ikkai = once or ground floor)."
  ],
  tips: ["If you forget the counter, use hitotsu, futatsu, mittsu. Everyone will understand."],
  words: [
    ["一枚", "いちまい", "ichimai", "one (flat thing)"],
    ["二枚", "にまい", "nimai", "two (flat things)"],
    ["一本", "いっぽん", "ippon", "one (long thing)"],
    ["二本", "にほん", "nihon", "two (long things)"],
    ["三本", "さんぼん", "sanbon", "three (long things)"],
    ["一冊", "いっさつ", "issatsu", "one book (counter for books)"],
    ["二杯", "にはい", "nihai", "two cups / glasses"],
    ["一個", "いっこ", "ikko", "one (small thing)"],
    ["三階", "さんがい", "sangai", "third floor"],
    ["何階", "なんがい", "nangai", "which floor"]
  ],
  phrases: [
    ["切符を二枚ください", "きっぷをにまいください", "kippu o nimai kudasai", "Two tickets, please"],
    ["水を一本ください", "みずをいっぽんください", "mizu o ippon kudasai", "One bottle of water, please"],
    ["ビールを二杯お願いします", "びーるをにはいおねがいします", "bīru o nihai onegai shimasu", "Two glasses of beer, please"],
    ["これを三個ください", "これをさんこください", "kore o sanko kudasai", "Three of these, please"],
    ["トイレは何階ですか", "といれはなんがいですか", "toire wa nangai desu ka", "Which floor is the toilet on?"],
    ["三階です", "さんがいです", "sangai desu", "It's on the third floor"],
    ["傘を一本貸してもらえますか", "かさをいっぽんかしてもらえますか", "kasa o ippon kashite moraemasu ka", "Could you lend me an umbrella?"],
    ["もう一枚ください", "もういちまいください", "mō ichimai kudasai", "One more (sheet / ticket), please"],
    ["二回目です", "にかいめです", "nikaime desu", "It's my second time"]
  ],
  dialogue: {
    title: "Buying drinks and snacks at a stall",
    roles: { A: "Stall owner", B: "You" },
    lines: [
      ["B", "すみません、お茶を二本と、おにぎりを三個ください。", "すみません、おちゃをにほんと、おにぎりをさんこください", "sumimasen, ocha o nihon to, onigiri o sanko kudasai.", "Excuse me, two bottles of tea and three rice balls, please."],
      ["A", "はい。袋は一枚でいいですか。", "はい。ふくろはいちまいでいいですか", "hai. fukuro wa ichimai de ii desu ka.", "Sure. Is one bag okay?"],
      ["B", "はい、一枚で大丈夫です。", "はい、いちまいでだいじょうぶです", "hai, ichimai de daijōbu desu.", "Yes, one is fine."],
      ["A", "全部で九百円です。", "ぜんぶできゅうひゃくえんです", "zenbu de kyūhyaku en desu.", "That's 900 yen in total."],
      ["B", "あと、コーヒーを一杯お願いします。", "あと、こーひーをいっぱいおねがいします", "ato, kōhī o ippai onegai shimasu.", "And one cup of coffee, please."]
    ]
  }
});

JP.add({
  id: "tastes",
  title: "Tastes and Japanese food culture",
  goal: "You describe how food tastes and order ramen and sushi the way you like it.",
  notes: [
    "Tastes: amai (sweet), karai (spicy, also salty in some regions), shoppai (salty), suppai (sour), nigai (bitter), umai (tasty, casual), koi (rich / strong), usui (light / weak).",
    "Ramen shops often let you choose: men no katasa (noodle firmness: katame = firm, futsū = normal, yawarakame = soft), aji no koi-sa (flavour strength) and abura (oil amount).",
    "At sushi counters: 'sabi nuki' = without wasabi, 'omakase' = chef's choice. At conveyor-belt sushi (kaitenzushi) you often order on a tablet.",
    "Slurping noodles is normal and fine. Don't stick chopsticks upright in rice and don't pass food from chopsticks to chopsticks; both are linked to funerals."
  ],
  tips: ["Say 'oishii!' or 'umai!' after the first bite. Cooks at small counters love hearing it."],
  words: [
    ["甘い", "あまい", "amai", "sweet"],
    ["しょっぱい", "しょっぱい", "shoppai", "salty"],
    ["酸っぱい", "すっぱい", "suppai", "sour"],
    ["苦い", "にがい", "nigai", "bitter"],
    ["濃い", "こい", "koi", "rich / strong (flavour)"],
    ["薄い", "うすい", "usui", "light / weak (flavour)"],
    ["麺", "めん", "men", "noodles"],
    ["固め", "かため", "katame", "firm (noodles)"],
    ["お任せ", "おまかせ", "omakase", "chef's choice"],
    ["回転寿司", "かいてんずし", "kaitenzushi", "conveyor-belt sushi"]
  ],
  phrases: [
    ["麺は固めでお願いします", "めんはかためでおねがいします", "men wa katame de onegai shimasu", "Firm noodles, please"],
    ["味は普通でお願いします", "あじはふつうでおねがいします", "aji wa futsū de onegai shimasu", "Regular flavour strength, please"],
    ["さび抜きでお願いします", "さびぬきでおねがいします", "sabi nuki de onegai shimasu", "Without wasabi, please (sushi)"],
    ["お任せでお願いします", "おまかせでおねがいします", "omakase de onegai shimasu", "Chef's choice, please"],
    ["ちょっと甘いですね", "ちょっとあまいですね", "chotto amai desu ne", "It's a little sweet"],
    ["味が濃いですね", "あじがこいですね", "aji ga koi desu ne", "The flavour is rich"],
    ["これは何の魚ですか", "これはなんのさかなですか", "kore wa nan no sakana desu ka", "What kind of fish is this?"],
    ["うまい！", "うまい", "umai!", "Delicious! (casual)"],
    ["替え玉お願いします", "かえだまおねがいします", "kaedama onegai shimasu", "A noodle refill, please", "In tonkotsu ramen shops."],
    ["生ものは苦手です", "なまものはにがてです", "namamono wa nigate desu", "I'm not good with raw food"]
  ],
  dialogue: {
    title: "At a ramen counter",
    roles: { A: "Ramen cook", B: "You" },
    lines: [
      ["A", "らっしゃい！麺の固さはどうしますか。", "らっしゃい。めんのかたさはどうしますか", "rasshai! men no katasa wa dō shimasu ka.", "Welcome! How firm do you want your noodles?"],
      ["B", "固めでお願いします。", "かためでおねがいします", "katame de onegai shimasu.", "Firm, please."],
      ["A", "味の濃さは？", "あじのこさは", "aji no kosa wa?", "And the flavour strength?"],
      ["B", "普通でお願いします。", "ふつうでおねがいします", "futsū de onegai shimasu.", "Regular, please."],
      ["A", "はい、お待ち！", "はい、おまち", "hai, omachi!", "Here you go!"],
      ["B", "うまい！替え玉お願いします。", "うまい。かえだまおねがいします", "umai! kaedama onegai shimasu.", "Delicious! A noodle refill, please."]
    ]
  }
});

JP.add({
  id: "shopping-plus",
  title: "Discounts, returns and exchanges",
  goal: "You ask about sales, return or exchange an item and solve problems at the till.",
  notes: [
    "Sale words: wari = 10 percent off (sanwari biki = 30% off), hangaku = half price, nebiki = discount, tokka = special price.",
    "Returns and exchanges are less common in Japan than in Europe; many shops only accept them with the receipt and unused items. Ask politely with -tai n desu ga.",
    "Prices: zeikomi = tax included, zeinuki = before tax. Shelf labels often show both; consumption tax is 10%, or 8% for most food to take away."
  ],
  tips: ["Bargaining is not normal in Japanese shops, but at flea markets (nomi no ichi) and some electronics stores you can ask 'mō sukoshi yasuku narimasen ka'."],
  words: [
    ["割引", "わりびき", "waribiki", "discount"],
    ["半額", "はんがく", "hangaku", "half price"],
    ["税込", "ぜいこみ", "zeikomi", "tax included"],
    ["税抜", "ぜいぬき", "zeinuki", "before tax"],
    ["返品", "へんぴん", "henpin", "return (of goods)"],
    ["交換", "こうかん", "kōkan", "exchange"],
    ["レシート", "れしーと", "reshīto", "receipt"],
    ["不良品", "ふりょうひん", "furyōhin", "defective item"]
  ],
  phrases: [
    ["これはセール品ですか", "これはせーるひんですか", "kore wa sēruhin desu ka", "Is this on sale?"],
    ["何割引ですか", "なんわりびきですか", "nanwari biki desu ka", "How much is the discount?"],
    ["三割引です", "さんわりびきです", "sanwari biki desu", "It's 30% off"],
    ["税込ですか", "ぜいこみですか", "zeikomi desu ka", "Is tax included?"],
    ["これを交換したいんですが", "これをこうかんしたいんですが", "kore o kōkan shitai n desu ga", "I'd like to exchange this..."],
    ["サイズが合わなかったんです", "さいずがあわなかったんです", "saizu ga awanakatta n desu", "The size didn't fit"],
    ["返品できますか", "へんぴんできますか", "henpin dekimasu ka", "Can I return it?"],
    ["レシートはあります", "れしーとはあります", "reshīto wa arimasu", "I have the receipt"],
    ["もう少し安くなりませんか", "もうすこしやすくなりませんか", "mō sukoshi yasuku narimasen ka", "Could you make it a bit cheaper?"]
  ],
  dialogue: {
    title: "Exchanging a shirt",
    roles: { A: "Shop assistant", B: "You" },
    lines: [
      ["B", "すみません、昨日このシャツを買ったんですが、サイズが合わなかったんです。", "すみません、きのうこのしゃつをかったんですが、さいずがあわなかったんです", "sumimasen, kinō kono shatsu o katta n desu ga, saizu ga awanakatta n desu.", "Excuse me, I bought this shirt yesterday, but the size didn't fit."],
      ["A", "レシートはお持ちですか。", "れしーとはおもちですか", "reshīto wa omochi desu ka.", "Do you have the receipt?"],
      ["B", "はい、あります。交換できますか。", "はい、あります。こうかんできますか", "hai, arimasu. kōkan dekimasu ka.", "Yes, I do. Can I exchange it?"],
      ["A", "はい、できます。どのサイズがよろしいですか。", "はい、できます。どのさいずがよろしいですか", "hai, dekimasu. dono saizu ga yoroshii desu ka.", "Yes, you can. Which size would you like?"],
      ["B", "Lサイズをお願いします。", "えるさいずをおねがいします", "eru saizu o onegai shimasu.", "Size L, please."]
    ]
  }
});

JP.add({
  id: "money-plus",
  title: "Cash, cards and IC cards",
  goal: "You withdraw cash, top up your IC card and ask about payment options.",
  notes: [
    "Japan still uses more cash than Europe, especially at small restaurants, temples and in the countryside. Carry some yen.",
    "ATMs at 7-Eleven (Seven Bank) and Japan Post offices accept most foreign cards and have English menus.",
    "IC cards (Suica, PASMO, ICOCA) work on trains, buses, in konbini and vending machines. Topping up is 'chāji'. Many people now use a Suica or PASMO in their phone wallet.",
    "Payment words: genkin (cash), kādo (card), kyasshuresu (cashless), QR kessai (QR payment like PayPay)."
  ],
  tips: ["Small shops may show a sign 'genkin nomi' (現金のみ, cash only). Check before you order."],
  words: [
    ["現金のみ", "げんきんのみ", "genkin nomi", "cash only"],
    ["引き出す", "ひきだす", "hikidasu", "to withdraw"],
    ["両替", "りょうがえ", "ryōgae", "currency exchange"],
    ["チャージ", "ちゃーじ", "chāji", "top-up"],
    ["残高", "ざんだか", "zandaka", "balance"],
    ["手数料", "てすうりょう", "tesūryō", "fee / commission"],
    ["小銭", "こぜに", "kozeni", "coins / small change"]
  ],
  phrases: [
    ["この近くにATMはありますか", "このちかくにえーてぃーえむはありますか", "kono chikaku ni ē-tī-emu wa arimasu ka", "Is there an ATM nearby?"],
    ["両替できますか", "りょうがえできますか", "ryōgae dekimasu ka", "Can I exchange money?"],
    ["ユーロを円に両替したいです", "ゆーろをえんにりょうがえしたいです", "yūro o en ni ryōgae shitai desu", "I'd like to change euros into yen"],
    ["スイカにチャージしたいんですが", "すいかにちゃーじしたいんですが", "Suika ni chāji shitai n desu ga", "I'd like to top up my Suica..."],
    ["残高が足りません", "ざんだかがたりません", "zandaka ga tarimasen", "There isn't enough balance"],
    ["カードは使えますか", "かーどはつかえますか", "kādo wa tsukaemasu ka", "Can I use a card?"],
    ["現金のみです", "げんきんのみです", "genkin nomi desu", "Cash only"],
    ["手数料はいくらですか", "てすうりょうはいくらですか", "tesūryō wa ikura desu ka", "How much is the fee?"],
    ["細かいのがありません", "こまかいのがありません", "komakai no ga arimasen", "I don't have small change"],
    ["一万円札でもいいですか", "いちまんえんさつでもいいですか", "ichiman'en satsu demo ii desu ka", "Is a 10,000-yen note okay?"]
  ],
  dialogue: {
    title: "Topping up at the ticket machine",
    roles: { A: "Station staff", B: "You" },
    lines: [
      ["B", "すみません、スイカにチャージしたいんですが、残高が足りません。", "すみません、すいかにちゃーじしたいんですが、ざんだかがたりません", "sumimasen, Suika ni chāji shitai n desu ga, zandaka ga tarimasen.", "Excuse me, I'd like to top up my Suica. There isn't enough balance."],
      ["A", "あちらの機械でチャージできますよ。", "あちらのきかいでちゃーじできますよ", "achira no kikai de chāji dekimasu yo.", "You can top up at that machine over there."],
      ["B", "カードは使えますか。", "かーどはつかえますか", "kādo wa tsukaemasu ka.", "Can I use a card?"],
      ["A", "すみません、チャージは現金のみです。", "すみません、ちゃーじはげんきんのみです", "sumimasen, chāji wa genkin nomi desu.", "Sorry, top-ups are cash only."],
      ["B", "分かりました。一万円札でもいいですか。", "わかりました。いちまんえんさつでもいいですか", "wakarimashita. ichiman'en satsu demo ii desu ka.", "Okay. Is a 10,000-yen note okay?"],
      ["A", "はい、大丈夫です。", "はい、だいじょうぶです", "hai, daijōbu desu.", "Yes, that's fine."]
    ]
  }
});

JP.add({
  id: "post-luggage",
  title: "Post office and luggage forwarding",
  goal: "You send postcards and parcels and forward your suitcase to your next hotel.",
  notes: [
    "Japan Post (yūbinkyoku) sells stamps (kitte) and sends parcels abroad. Postboxes are red.",
    "Luggage forwarding (takkyūbin) is a great travel trick: hotels and konbini can send your suitcase to your next hotel, usually arriving the next day. You travel by train with only a small bag.",
    "You fill in a form (denpyō) with the address of the next hotel and the guest name. Ask the front desk to help.",
    "Coin lockers (koin rokkā) at stations hold bags for the day. Big ones fill up early in busy stations."
  ],
  tips: ["Send your suitcase ahead before a day on the shinkansen. Big luggage on busy trains is a hassle, and on the Tokaido, Sanyo and Kyushu Shinkansen any bag over 160 cm in total (length + width + height) needs a seat with an oversized-luggage area, booked in advance."],
  words: [
    ["郵便局", "ゆうびんきょく", "yūbinkyoku", "post office"],
    ["葉書", "はがき", "hagaki", "postcard"],
    ["はがき", "はがき", "hagaki", "postcard"],
    ["小包", "こづつみ", "kozutsumi", "parcel"],
    ["宅急便", "たっきゅうびん", "takkyūbin", "parcel / luggage delivery service"],
    ["伝票", "でんぴょう", "denpyō", "shipping form"],
    ["スーツケース", "すーつけーす", "sūtsukēsu", "suitcase"],
    ["コインロッカー", "こいんろっかー", "koin rokkā", "coin locker"]
  ],
  phrases: [
    ["オランダまで、はがきはいくらですか", "おらんだまで、はがきはいくらですか", "Oranda made, hagaki wa ikura desu ka", "How much is a postcard to the Netherlands?"],
    ["切手を五枚ください", "きってをごまいください", "kitte o gomai kudasai", "Five stamps, please"],
    ["荷物を次のホテルに送りたいんですが", "にもつをつぎのほてるにおくりたいんですが", "nimotsu o tsugi no hoteru ni okuritai n desu ga", "I'd like to send my luggage to my next hotel..."],
    ["いつ着きますか", "いつつきますか", "itsu tsukimasu ka", "When will it arrive?"],
    ["明日の午後に着きます", "あしたのごごにつきます", "ashita no gogo ni tsukimasu", "It will arrive tomorrow afternoon"],
    ["伝票の書き方を教えてください", "でんぴょうのかきかたをおしえてください", "denpyō no kakikata o oshiete kudasai", "Please show me how to fill in the form"],
    ["コインロッカーはどこですか", "こいんろっかーはどこですか", "koin rokkā wa doko desu ka", "Where are the coin lockers?"],
    ["大きいロッカーは空いていますか", "おおきいろっかーはあいていますか", "ōkii rokkā wa aite imasu ka", "Is there a large locker free?"]
  ],
  dialogue: {
    title: "Sending your suitcase ahead",
    roles: { A: "Front desk", B: "You" },
    lines: [
      ["B", "すみません、スーツケースを京都のホテルに送りたいんですが。", "すみません、すーつけーすをきょうとのほてるにおくりたいんですが", "sumimasen, sūtsukēsu o Kyōto no hoteru ni okuritai n desu ga.", "Excuse me, I'd like to send my suitcase to my hotel in Kyoto."],
      ["A", "かしこまりました。こちらの伝票にホテルの住所を書いてください。", "かしこまりました。こちらのでんぴょうにほてるのじゅうしょをかいてください", "kashikomarimashita. kochira no denpyō ni hoteru no jūsho o kaite kudasai.", "Certainly. Please write the hotel's address on this form."],
      ["B", "いつ着きますか。", "いつつきますか", "itsu tsukimasu ka.", "When will it arrive?"],
      ["A", "明日の午後に着きます。料金は二千円です。", "あしたのごごにつきます。りょうきんはにせんえんです", "ashita no gogo ni tsukimasu. ryōkin wa nisen en desu.", "It'll arrive tomorrow afternoon. The fee is 2,000 yen."],
      ["B", "お願いします。", "おねがいします", "onegai shimasu.", "Please go ahead."]
    ]
  }
});

JP.add({
  id: "nature",
  title: "Nature, hiking and day trips",
  goal: "You ask about hiking trails, views and nature, and stay safe outdoors.",
  notes: [
    "Most of Japan is mountainous, with excellent hiking near big cities: Takao-san near Tokyo, the Kumano Kodo pilgrimage routes, the Nakasendo trail.",
    "Mt. Fuji's official climbing season is short, roughly July to early September. The rules and fees for climbers have changed in recent years, so check the official site before you go.",
    "Bears (kuma) live in many mountain areas. Hikers often carry a bear bell (kuma suzu). Signs saying 'kuma chūi' mean watch out for bears.",
    "Useful words for views: keshiki (scenery), chōjō (summit), tenbōdai (viewpoint), taki (waterfall)."
  ],
  tips: ["Buses to trailheads can be infrequent. Ask 'saishū basu wa nanji desu ka' (when is the last bus?) before you start walking."],
  words: [
    ["景色", "けしき", "keshiki", "scenery / view"],
    ["頂上", "ちょうじょう", "chōjō", "summit"],
    ["展望台", "てんぼうだい", "tenbōdai", "observation deck / viewpoint"],
    ["滝", "たき", "taki", "waterfall"],
    ["川", "かわ", "kawa", "river"],
    ["森", "もり", "mori", "forest"],
    ["登山", "とざん", "tozan", "mountain climbing / hiking"],
    ["熊", "くま", "kuma", "bear"],
    ["最終", "さいしゅう", "saishū", "last (bus, train)"]
  ],
  phrases: [
    ["頂上までどのくらいかかりますか", "ちょうじょうまでどのくらいかかりますか", "chōjō made dono kurai kakarimasu ka", "How long does it take to the summit?"],
    ["この道で合っていますか", "このみちであっていますか", "kono michi de atte imasu ka", "Am I on the right path?"],
    ["景色がきれいですね", "けしきがきれいですね", "keshiki ga kirei desu ne", "The view is beautiful"],
    ["熊に注意してください", "くまにちゅういしてください", "kuma ni chūi shite kudasai", "Watch out for bears"],
    ["最終バスは何時ですか", "さいしゅうばすはなんじですか", "saishū basu wa nanji desu ka", "When is the last bus?"],
    ["初心者でも大丈夫ですか", "しょしんしゃでもだいじょうぶですか", "shoshinsha demo daijōbu desu ka", "Is it okay for beginners?"],
    ["ちょっと休みましょう", "ちょっとやすみましょう", "chotto yasumimashō", "Let's take a short break"],
    ["疲れたけど、楽しかったです", "つかれたけど、たのしかったです", "tsukareta kedo, tanoshikatta desu", "I'm tired, but it was fun"],
    ["今日は富士山が見えますか", "きょうはふじさんがみえますか", "kyō wa Fujisan ga miemasu ka", "Can we see Mt. Fuji today?"]
  ],
  dialogue: {
    title: "Asking at the trailhead",
    roles: { A: "Park ranger", B: "You" },
    lines: [
      ["B", "すみません、頂上までどのくらいかかりますか。", "すみません、ちょうじょうまでどのくらいかかりますか", "sumimasen, chōjō made dono kurai kakarimasu ka.", "Excuse me, how long does it take to the summit?"],
      ["A", "二時間くらいです。初めてですか。", "にじかんくらいです。はじめてですか", "nijikan kurai desu. hajimete desu ka.", "About two hours. Is it your first time?"],
      ["B", "はい。初心者でも大丈夫ですか。", "はい。しょしんしゃでもだいじょうぶですか", "hai. shoshinsha demo daijōbu desu ka.", "Yes. Is it okay for beginners?"],
      ["A", "大丈夫ですよ。でも、熊に注意してください。", "だいじょうぶですよ。でも、くまにちゅういしてください", "daijōbu desu yo. demo, kuma ni chūi shite kudasai.", "It's fine. But watch out for bears."],
      ["B", "分かりました。最終バスは何時ですか。", "わかりました。さいしゅうばすはなんじですか", "wakarimashita. saishū basu wa nanji desu ka.", "Understood. When is the last bus?"],
      ["A", "五時半です。", "ごじはんです", "goji han desu.", "Half past five."]
    ]
  }
});

JP.add({
  id: "adv-review-2",
  review: true,
  title: "Review: Advanced 2",
  goal: "You handle a busy day of trains, shops and food while understanding the Japanese around you.",
  notes: [
    "Review module: the exercises draw mostly on modules 61 to 69.",
    "Focus on listening: staff keigo, announcements and signs. You don't need to say these phrases, but you should recognise them quickly.",
    "New: a few phrases to check you understood correctly."
  ],
  tips: ["Play the conversations of modules 61 to 69 with the narrator at normal speed and try to understand them without looking."],
  words: [
    ["確認", "かくにん", "kakunin", "confirmation / check"],
    ["つまり", "つまり", "tsumari", "in other words"]
  ],
  phrases: [
    ["つまり、二番線ですね", "つまり、にばんせんですね", "tsumari, ni-bansen desu ne", "So, in other words, it's platform 2, right?"],
    ["確認してもいいですか", "かくにんしてもいいですか", "kakunin shite mo ii desu ka", "May I double-check?"],
    ["もう一度ゆっくりお願いします", "もういちどゆっくりおねがいします", "mō ichido yukkuri onegai shimasu", "Once more, slowly, please"],
    ["今のアナウンスは何ですか", "いまのあなうんすはなんですか", "ima no anaunsu wa nan desu ka", "What was that announcement?"]
  ],
  dialogue: {
    title: "A day trip to Nikko",
    roles: { A: "People you meet", B: "You" },
    lines: [
      ["A", "まもなく、三番線に日光行きが参ります。", "まもなく、さんばんせんににっこうゆきがまいります", "mamonaku, sanban-sen ni Nikkō yuki ga mairimasu.", "The train for Nikko will shortly arrive at platform 3."],
      ["B", "すみません、今のアナウンスは何ですか。", "すみません、いまのあなうんすはなんですか", "sumimasen, ima no anaunsu wa nan desu ka.", "Excuse me, what was that announcement?"],
      ["A", "日光行きの電車が三番線に来ますよ。", "にっこうゆきのでんしゃがさんばんせんにきますよ", "Nikkō yuki no densha ga sanban-sen ni kimasu yo.", "The train for Nikko is coming to platform 3."],
      ["B", "つまり、三番線ですね。ありがとうございます。", "つまり、さんばんせんですね。ありがとうございます", "tsumari, sanban-sen desu ne. arigatō gozaimasu.", "So platform 3. Thank you."],
      ["A", "いらっしゃいませ。お弁当、温めますか。", "いらっしゃいませ。おべんとう、あたためますか", "irasshaimase. o-bentō, atatamemasu ka.", "Welcome. Shall I heat up the bento?"],
      ["B", "はい、お願いします。あと、お茶を二本ください。", "はい、おねがいします。あと、おちゃをにほんください", "hai, onegai shimasu. ato, ocha o nihon kudasai.", "Yes, please. And two bottles of tea, please."],
      ["A", "千二百円でございます。", "せんにひゃくえんでございます", "sen nihyaku en de gozaimasu.", "That's 1,200 yen."],
      ["B", "カードは使えますか。", "かーどはつかえますか", "kādo wa tsukaemasu ka.", "Can I use a card?"],
      ["A", "申し訳ございません、現金のみです。", "もうしわけございません、げんきんのみです", "mōshiwake gozaimasen, genkin nomi desu.", "We're very sorry, cash only."]
    ]
  }
});
