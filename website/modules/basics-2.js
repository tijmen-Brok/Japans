// Basics 2: Getting around
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Basics 2: Getting around", "Konbini, food, trains, taxis, directions and time");

JP.add({
  id: "konbini",
  title: "At the convenience store",
  goal: "You get through a checkout conversation at 7-Eleven, Lawson or FamilyMart.",
  notes: [
    "The konbini is your best friend in Japan: food, drinks, cash machines, tickets and toilets. The checkout conversation always follows the same script, so you can predict it completely.",
    "Standard questions at the till: 'Fukuro wa irimasu ka?' (do you need a bag?), 'Atatamemasu ka?' (shall I heat it up?), 'Pointo kādo wa omochi desu ka?' (do you have a point card?), 'O-hashi wa otsuke shimasu ka?' (would you like chopsticks?).",
    "Answers: 'Hai, onegai shimasu' (yes, please) or 'Daijōbu desu' (no, thank you). With these two you can handle any checkout.",
    "Bags at shops cost a few yen since plastic bags stopped being free in 2020, so staff always ask."
  ],
  tips: [
    "Staff use very formal Japanese (keigo). You don't need to speak it yourself; recognising it is enough."
  ],
  words: [
    ["おにぎり","おにぎり","onigiri","rice ball"],
    ["お弁当","おべんとう","o-bentō","boxed meal"],
    ["袋","ふくろ","fukuro","bag"],
    ["レジ","れじ","reji","checkout / till"],
    ["弁当","べんとう","bentō","boxed meal"],
    ["ゴミ","ごみ","gomi","rubbish"],
    ["電子レンジ","でんしれんじ","denshi renji","microwave"],
    ["お釣り","おつり","otsuri","change (money)"]
  ],
  phrases: [
    ["袋はいりますか","ふくろはいりますか","fukuro wa irimasu ka","Do you need a bag?","Staff."],
    ["袋はいりません","ふくろはいりません","fukuro wa irimasen","I don't need a bag"],
    ["温めますか","あたためますか","atatamemasu ka","Shall I heat it up?","Staff."],
    ["はい、お願いします","はい、おねがいします","hai, onegai shimasu","Yes, please"],
    ["ポイントカードはお持ちですか","ぽいんとかーどはおもちですか","pointo kādo wa omochi desu ka","Do you have a point card?","Staff."],
    ["持っていません","もっていません","motte imasen","I don't have one"],
    ["お箸はおつけしますか","おはしはおつけしますか","o-hashi wa otsuke shimasu ka","Would you like chopsticks?","Staff."],
    ["袋に入れてください","ふくろにいれてください","fukuro ni irete kudasai","Please put it in a bag"],
    ["ATMはありますか","えーてぃーえむはありますか","ē-tī-emu wa arimasu ka","Is there an ATM?"],
    ["ゴミ箱はどこですか","ごみばこはどこですか","gomibako wa doko desu ka","Where is the trash can?","There are very few bins on the street. Konbini often have some."]
  ],
  dialogue: {
    title: "Paying at the konbini",
    roles: {"A":"Cashier","B":"You"},
    lines: [
      ["A","いらっしゃいませ。お弁当は温めますか。","いらっしゃいませ。おべんとうはあたためますか","irasshaimase. o-bentō wa atatamemasu ka.","Welcome. Shall I heat up the bento?"],
      ["B","はい、お願いします。","はい、おねがいします","hai, onegai shimasu.","Yes, please."],
      ["A","袋はいりますか。","ふくろはいりますか","fukuro wa irimasu ka.","Do you need a bag?"],
      ["B","大丈夫です。","だいじょうぶです","daijōbu desu.","No, thank you."],
      ["A","ポイントカードはお持ちですか。","ぽいんとかーどはおもちですか","pointo kādo wa omochi desu ka.","Do you have a point card?"],
      ["B","持っていません。","もっていません","motte imasen.","I don't have one."],
      ["A","六百五十円です。","ろっぴゃくごじゅうえんです","roppyaku gojū en desu.","That's 650 yen."]
    ]
  }
});

JP.add({
  id: "restaurant",
  title: "Ordering food",
  goal: "You order in a restaurant, ask for recommendations and ask for the bill.",
  notes: [
    "In many restaurants you call staff with 'sumimasen!' or press a call button on the table.",
    "Osusume (recommendation) is a golden word. Ask 'osusume wa nan desu ka' and order what they suggest.",
    "At ramen shops you often order from a ticket machine (shokkenki) at the entrance: choose, pay and hand the ticket to the staff.",
    "Tipping is not customary in Japan. You usually pay at the register near the exit."
  ],
  tips: [
    "The bill is 'okaikei'. Making a small X with your index fingers is also understood as 'the bill, please'."
  ],
  words: [
    ["大盛り","おおもり","ōmori","large portion"],
    ["メニュー","めにゅー","menyū","menu"],
    ["おすすめ","おすすめ","osusume","recommendation"],
    ["会計","かいけい","kaikei","bill / payment"],
    ["定食","ていしょく","teishoku","set meal"],
    ["食券","しょっけん","shokken","meal ticket"],
    ["唐揚げ","からあげ","karaage","Japanese fried chicken"]
  ],
  phrases: [
    ["すみません！","すみません","sumimasen!","Excuse me! (calling staff)"],
    ["英語のメニューはありますか","えいごのめにゅーはありますか","eigo no menyū wa arimasu ka","Do you have an English menu?"],
    ["おすすめは何ですか","おすすめはなんですか","osusume wa nan desu ka","What do you recommend?"],
    ["これにします","これにします","kore ni shimasu","I'll have this"],
    ["同じものをください","おなじものをください","onaji mono o kudasai","The same, please"],
    ["ご注文はお決まりですか","ごちゅうもんはおきまりですか","go-chūmon wa okimari desu ka","Are you ready to order?","Staff."],
    ["もう少し待ってください","もうすこしまってください","mō sukoshi matte kudasai","Please wait a little more"],
    ["おいしいです","おいしいです","oishii desu","It's delicious"],
    ["お会計お願いします","おかいけいおねがいします","okaikei onegai shimasu","The bill, please"],
    ["別々でお願いします","べつべつでおねがいします","betsubetsu de onegai shimasu","Separate bills, please"],
    ["持ち帰りでお願いします","もちかえりでおねがいします","mochikaeri de onegai shimasu","To go, please"],
    ["店内で","てんないで","tennai de","To eat here"]
  ],
  dialogue: {
    title: "Ordering at a restaurant",
    roles: {"A":"Waiter","B":"You"},
    lines: [
      ["A","ご注文はお決まりですか。","ごちゅうもんはおきまりですか","go-chūmon wa okimari desu ka.","Are you ready to order?"],
      ["B","おすすめは何ですか。","おすすめはなんですか","osusume wa nan desu ka.","What do you recommend?"],
      ["A","唐揚げがおすすめです。","からあげがおすすめです","karaage ga osusume desu.","I recommend the fried chicken."],
      ["B","じゃあ、唐揚げにします。","じゃあ、からあげにします","jā, karaage ni shimasu.","Then I'll have the fried chicken."],
      ["A","お飲み物は？","おのみものは","o-nomimono wa?","And to drink?"],
      ["B","水でお願いします。","みずでおねがいします","mizu de onegai shimasu.","Water, please."]
    ]
  }
});

JP.add({
  id: "dieet",
  title: "Allergies and food preferences",
  goal: "You say what you don't or can't eat and ask what is in a dish.",
  notes: [
    "Japanese cooking uses a lot of dashi (fish stock). That makes vegetarian food harder than you might think; ask specifically about fish and meat.",
    "Pattern: [thing] wa taberaremasen = I can't eat [thing]. [thing] arerugī desu = I'm allergic to [thing].",
    "Ask '[thing] wa haitte imasu ka' (does it contain [thing]?). The answer is 'haitte imasu' (yes, it's in it) or 'haitte imasen' (no).",
    "With a serious allergy, carry a card with the sentence written in Japanese and show it."
  ],
  tips: [
    "Spicy is 'karai'. Japanese food is mostly mild, but watch out for shichimi pepper and wasabi."
  ],
  words: [
    ["肉","にく","niku","meat"],
    ["魚","さかな","sakana","fish"],
    ["豚肉","ぶたにく","butaniku","pork"],
    ["牛肉","ぎゅうにく","gyūniku","beef"],
    ["卵","たまご","tamago","egg"],
    ["野菜","やさい","yasai","vegetables"],
    ["小麦","こむぎ","komugi","wheat"]
  ],
  phrases: [
    ["肉は食べられません","にくはたべられません","niku wa taberaremasen","I can't eat meat"],
    ["魚は食べられません","さかなはたべられません","sakana wa taberaremasen","I can't eat fish"],
    ["ベジタリアンです","べじたりあんです","bejitarian desu","I'm vegetarian"],
    ["アレルギーがあります","あれるぎーがあります","arerugī ga arimasu","I have an allergy"],
    ["卵アレルギーです","たまごあれるぎーです","tamago arerugī desu","I'm allergic to eggs"],
    ["ナッツアレルギーです","なっつあれるぎーです","nattsu arerugī desu","I'm allergic to nuts"],
    ["豚肉は入っていますか","ぶたにくははいっていますか","butaniku wa haitte imasu ka","Does it contain pork?"],
    ["入っていません","はいっていません","haitte imasen","It doesn't contain it"],
    ["辛いですか","からいですか","karai desu ka","Is it spicy?"],
    ["辛くしないでください","からくしないでください","karaku shinaide kudasai","Please don't make it spicy"],
    ["わさび抜きでお願いします","わさびぬきでおねがいします","wasabi nuki de onegai shimasu","Without wasabi, please","X nuki = without X."],
    ["お酒は飲めません","おさけはのめません","o-sake wa nomemasen","I can't drink alcohol"]
  ],
  dialogue: {
    title: "Asking about ingredients",
    roles: {"A":"Waiter","B":"You"},
    lines: [
      ["B","すみません、これは肉が入っていますか。","すみません、これはにくがはいっていますか","sumimasen, kore wa niku ga haitte imasu ka.","Excuse me, does this contain meat?"],
      ["A","はい、豚肉が入っています。","はい、ぶたにくがはいっています","hai, butaniku ga haitte imasu.","Yes, it contains pork."],
      ["B","肉は食べられません。ベジタリアンです。","にくはたべられません。べじたりあんです","niku wa taberaremasen. bejitarian desu.","I can't eat meat. I'm vegetarian."],
      ["A","では、野菜の天ぷらはいかがですか。","では、やさいのてんぷらはいかがですか","dewa, yasai no tenpura wa ikaga desu ka.","Then how about vegetable tempura?"],
      ["B","いいですね。それにします。","いいですね。それにします","ii desu ne. sore ni shimasu.","Sounds good. I'll have that."]
    ]
  }
});

JP.add({
  id: "drinken",
  title: "Drinks and cafés",
  goal: "You order drinks in different sizes and temperatures.",
  notes: [
    "Hot is 'hotto', iced is 'aisu'. Sizes S, M, L sound like esu, emu, eru.",
    "Water and often tea are free in restaurants. You usually get ice water automatically.",
    "'Kanpai' means cheers. Wait to drink until everyone has a glass and has toasted."
  ],
  tips: [
    "Vending machines (jidōhanbaiki) show red labels for hot drinks (atatakai) and blue labels for cold ones (tsumetai)."
  ],
  words: [
    ["紅茶","こうちゃ","kōcha","black tea"],
    ["緑茶","りょくちゃ","ryokucha","green tea"],
    ["温かい","あたたかい","atatakai","warm"],
    ["冷たい","つめたい","tsumetai","cold (to the touch)"],
    ["氷","こおり","kōri","ice"],
    ["牛乳","ぎゅうにゅう","gyūnyū","milk"],
    ["砂糖","さとう","satō","sugar"],
    ["自動販売機","じどうはんばいき","jidōhanbaiki","vending machine"],
    ["お酒","おさけ","osake","alcohol / sake"],
    ["一杯","いっぱい","ippai","one glass / cup"]
  ],
  phrases: [
    ["ホットコーヒー","ほっとこーひー","hotto kōhī","hot coffee"],
    ["アイスコーヒー","あいすこーひー","aisu kōhī","iced coffee"],
    ["生ビール","なまびーる","nama bīru","draft beer"],
    ["Mサイズでお願いします","えむさいずでおねがいします","emu saizu de onegai shimasu","Medium size, please"],
    ["氷なしでお願いします","こおりなしでおねがいします","kōri nashi de onegai shimasu","No ice, please","X nashi = without X."],
    ["お水をもう一杯ください","おみずをもういっぱいください","o-mizu o mō ippai kudasai","Another glass of water, please"],
    ["乾杯！","かんぱい","kanpai!","Cheers!"],
    ["Wi-Fiはありますか","わいふぁいはありますか","waifai wa arimasu ka","Is there Wi-Fi?"]
  ],
  dialogue: {
    title: "In a café",
    roles: {"A":"Barista","B":"You"},
    lines: [
      ["A","ご注文はお決まりですか。","ごちゅうもんはおきまりですか","go-chūmon wa okimari desu ka.","Have you decided?"],
      ["B","アイスコーヒーをください。","あいすこーひーをください","aisu kōhī o kudasai.","An iced coffee, please."],
      ["A","サイズはいかがなさいますか。","さいずはいかがなさいますか","saizu wa ikaga nasaimasu ka.","What size would you like?"],
      ["B","Mサイズで、氷なしでお願いします。","えむさいずで、こおりなしでおねがいします","emu saizu de, kōri nashi de onegai shimasu.","Medium, with no ice, please."],
      ["A","店内でお召し上がりですか。","てんないでおめしあがりですか","tennai de omeshiagari desu ka.","Will you have it here?"],
      ["B","はい、店内で。","はい、てんないで","hai, tennai de.","Yes, for here."]
    ]
  }
});

JP.add({
  id: "station",
  title: "At the train station",
  goal: "You buy a ticket, find the right platform and check the train goes your way.",
  notes: [
    "A platform is 'bansen': ichi-bansen is platform 1. Ask 'nanban-sen desu ka' (which platform?).",
    "'Kono densha wa [place] ni ikimasu ka' (does this train go to...?) is the most important sentence at any station.",
    "Faster trains: kaisoku (rapid), kyūkō (express), tokkyū (limited express). Futsū or kakueki stops everywhere.",
    "With an IC card (Suica, PASMO or ICOCA) on your phone or as a card you tap in and out everywhere without buying tickets."
  ],
  tips: [
    "Station names are always shown in romaji on signs too, so focus on pronouncing the names, not reading them."
  ],
  words: [
    ["指定席","していせき","shitei-seki","reserved seat"],
    ["自由席","じゆうせき","jiyū-seki","non-reserved seat"],
    ["新幹線","しんかんせん","shinkansen","bullet train"],
    ["片道","かたみち","katamichi","one way"],
    ["往復","おうふく","ōfuku","round trip"],
    ["改札","かいさつ","kaisatsu","ticket gate"],
    ["快速","かいそく","kaisoku","rapid train"],
    ["電車","でんしゃ","densha","train"],
    ["切符","きっぷ","kippu","ticket"],
    ["ホーム","ほーむ","hōmu","platform"],
    ["席","せき","seki","seat"],
    ["次","つぎ","tsugi","next"],
    ["特急","とっきゅう","tokkyū","limited express"]
  ],
  phrases: [
    ["切符はどこで買えますか","きっぷはどこでかえますか","kippu wa doko de kaemasu ka","Where can I buy a ticket?"],
    ["京都まで一枚お願いします","きょうとまでいちまいおねがいします","Kyōto made ichimai onegai shimasu","One ticket to Kyoto, please","mai = counter for flat things like tickets."],
    ["何番線ですか","なんばんせんですか","nanban-sen desu ka","Which platform is it?"],
    ["三番線です","さんばんせんです","sanban-sen desu","It's platform 3"],
    ["この電車は大阪に行きますか","このでんしゃはおおさかにいきますか","kono densha wa Ōsaka ni ikimasu ka","Does this train go to Osaka?"],
    ["次の電車は何時ですか","つぎのでんしゃはなんじですか","tsugi no densha wa nanji desu ka","What time is the next train?"],
    ["京都に行きたいです","きょうとにいきたいです","Kyōto ni ikitai desu","I want to go to Kyoto","A ready-made chunk. The -tai form is explained in module 33."]
  ],
  dialogue: {
    title: "Buying a shinkansen ticket",
    roles: {"A":"Ticket office clerk","B":"You"},
    lines: [
      ["B","すみません、京都まで一枚お願いします。","すみません、きょうとまでいちまいおねがいします","sumimasen, Kyōto made ichimai onegai shimasu.","Excuse me, one ticket to Kyoto, please."],
      ["A","指定席ですか、自由席ですか。","していせきですか、じゆうせきですか","shitei-seki desu ka, jiyū-seki desu ka.","Reserved or non-reserved seat?"],
      ["B","指定席でお願いします。","していせきでおねがいします","shitei-seki de onegai shimasu.","Reserved, please."],
      ["A","十時の新幹線でよろしいですか。","じゅうじのしんかんせんでよろしいですか","jūji no shinkansen de yoroshii desu ka.","Is the 10 o'clock shinkansen okay?"],
      ["B","はい。何番線ですか。","はい。なんばんせんですか","hai. nanban-sen desu ka.","Yes. Which platform?"],
      ["A","十四番線です。","じゅうよんばんせんです","jūyon-ban-sen desu.","Platform 14."]
    ]
  }
});

JP.add({
  id: "metro",
  title: "Subway, transfers and exits",
  goal: "You find your way in big stations: transfers, the right exit and the next stop.",
  notes: [
    "Big stations like Shinjuku have dozens of exits. Ask which exit is closest to where you're going: '[place] wa nani-guchi desu ka'.",
    "Exits are named, for example higashi-guchi (east), nishi-guchi (west), minami-guchi (south), kita-guchi (north), or numbered.",
    "Transferring is 'norikae'. On trains you'll hear 'tsugi wa [station]' (next is...) and 'o-norikae desu' (change here for...)."
  ],
  tips: [
    "Listen to the announcements on trains: first Japanese, then often English. Comparing the two is free listening practice."
  ],
  words: [
    ["乗り換え","のりかえ","norikae","transfer"],
    ["東口","ひがしぐち","higashi-guchi","east exit"],
    ["西口","にしぐち","nishi-guchi","west exit"],
    ["南口","みなみぐち","minami-guchi","south exit"],
    ["北口","きたぐち","kita-guchi","north exit"],
    ["銀座線","ぎんざせん","Ginza-sen","Ginza Line","Line name + sen."],
    ["地下鉄","ちかてつ","chikatetsu","subway"],
    ["線","せん","sen","line"],
    ["東","ひがし","higashi","east"],
    ["西","にし","nishi","west"],
    ["南","みなみ","minami","south"],
    ["北","きた","kita","north"]
  ],
  phrases: [
    ["どこで乗り換えますか","どこでのりかえますか","doko de norikaemasu ka","Where do I transfer?"],
    ["次は渋谷です","つぎはしぶやです","tsugi wa Shibuya desu","Next is Shibuya","Announcement."],
    ["何口ですか","なにぐちですか","nani-guchi desu ka","Which exit is it?"],
    ["何駅ですか","なにえきですか","nani-eki desu ka","Which station is it?"],
    ["降ります","おります","orimasu","I'm getting off"],
    ["乗ります","のります","norimasu","I'm getting on"],
    ["ドアが閉まります","どあがしまります","doa ga shimarimasu","The doors are closing","Announcement."]
  ],
  dialogue: {
    title: "Transferring in Tokyo",
    roles: {"A":"Station staff","B":"You"},
    lines: [
      ["B","すみません、浅草に行きたいです。どこで乗り換えますか。","すみません、あさくさにいきたいです。どこでのりかえますか","sumimasen, Asakusa ni ikitai desu. doko de norikaemasu ka.","Excuse me, I want to go to Asakusa. Where do I transfer?"],
      ["A","上野で銀座線に乗り換えてください。","うえのでぎんざせんにのりかえてください","Ueno de Ginza-sen ni norikaete kudasai.","Please transfer to the Ginza Line at Ueno."],
      ["B","上野ですね。浅草は何口ですか。","うえのですね。あさくさはなにぐちですか","Ueno desu ne. Asakusa wa nani-guchi desu ka.","Ueno, right. Which exit for Asakusa?"],
      ["A","一番出口が便利ですよ。","いちばんでぐちがべんりですよ","ichiban deguchi ga benri desu yo.","Exit 1 is convenient."],
      ["B","わかりました。ありがとうございます。","わかりました。ありがとうございます","wakarimashita. arigatō gozaimasu.","Got it. Thank you."]
    ]
  }
});

JP.add({
  id: "taxi",
  title: "Taxi and bus",
  goal: "You give a taxi driver a destination and ask about buses.",
  notes: [
    "Taxi doors open and close automatically. Don't touch them.",
    "Pattern: [destination] made onegai shimasu = to [destination], please. Also show the address or a map on your phone.",
    "On many city buses you get on at the back or middle and pay at the front when you get off. Press the stop button to request the next stop.",
    "'Koko de ii desu' (here is fine) tells a driver, or anyone giving you a lift, where to stop."
  ],
  tips: [
    "Most taxis accept cards and IC cards now, but small-town taxis may still prefer cash."
  ],
  words: [
    ["タクシー","たくしー","takushī","taxi"],
    ["バス","ばす","basu","bus"],
    ["バス停","ばすてい","basutei","bus stop"],
    ["住所","じゅうしょ","jūsho","address"],
    ["空港","くうこう","kūkō","airport"],
    ["荷物","にもつ","nimotsu","luggage"]
  ],
  phrases: [
    ["新宿駅までお願いします","しんじゅくえきまでおねがいします","Shinjuku-eki made onegai shimasu","To Shinjuku Station, please"],
    ["このホテルまでお願いします","このほてるまでおねがいします","kono hoteru made onegai shimasu","To this hotel, please","Show it on your phone."],
    ["どのくらいかかりますか","どのくらいかかりますか","dono kurai kakarimasu ka","How long does it take?","Can mean how long or how much it takes."],
    ["ここでいいです","ここでいいです","koko de ii desu","Here is fine"],
    ["ここで止めてください","ここでとめてください","koko de tomete kudasai","Please stop here"],
    ["急いでいます","いそいでいます","isoide imasu","I'm in a hurry"],
    ["バス停はどこですか","ばすていはどこですか","basutei wa doko desu ka","Where is the bus stop?"],
    ["このバスは金閣寺に行きますか","このばすはきんかくじにいきますか","kono basu wa Kinkakuji ni ikimasu ka","Does this bus go to Kinkakuji?"],
    ["次、止まります","つぎ、とまります","tsugi, tomarimasu","Stopping at the next stop","Announcement after someone presses the stop button."],
    ["トランクを開けてください","とらんくをあけてください","toranku o akete kudasai","Please open the trunk"],
    ["領収書をください","りょうしゅうしょをください","ryōshūsho o kudasai","A receipt, please"]
  ],
  dialogue: {
    title: "Taking a taxi to your hotel",
    roles: {"A":"Taxi driver","B":"You"},
    lines: [
      ["A","どちらまでですか。","どちらまでですか","dochira made desu ka.","Where to?"],
      ["B","このホテルまでお願いします。","このほてるまでおねがいします","kono hoteru made onegai shimasu.","To this hotel, please."],
      ["A","はい、わかりました。","はい、わかりました","hai, wakarimashita.","Okay, understood."],
      ["B","どのくらいかかりますか。","どのくらいかかりますか","dono kurai kakarimasu ka.","How long will it take?"],
      ["A","二十分くらいです。","にじゅっぷんくらいです","nijuppun kurai desu.","About twenty minutes."],
      ["B","あ、ここでいいです。","あ、ここでいいです","a, koko de ii desu.","Oh, here is fine."]
    ]
  }
});

JP.add({
  id: "richting",
  title: "Asking for directions",
  goal: "You ask the way and follow directions with corners, traffic lights and buildings.",
  notes: [
    "Most Japanese addresses don't use street names. People give directions with landmarks: shingō (traffic light), kado (corner), a konbini.",
    "Useful form: '[place] o migi ni magatte kudasai' = please turn right at [place]. magaru = to turn.",
    "Ask 'aruite ikemasu ka' (can I walk there?) and 'chizu de oshiete kudasai' (could you show me on the map?).",
    "Police boxes (kōban) are in every neighbourhood and are happy to help with directions."
  ],
  tips: [
    "Let someone point at the route on your map app, then check with 'kono michi desu ka?' (is it this road?)."
  ],
  words: [
    ["信号","しんごう","shingō","traffic light"],
    ["角","かど","kado","corner"],
    ["交番","こうばん","kōban","police box"],
    ["向こう","むこう","mukō","the other side / over there"],
    ["隣","となり","tonari","next to"],
    ["曲がる","まがる","magaru","to turn"],
    ["橋","はし","hashi","bridge"],
    ["建物","たてもの","tatemono","building"],
    ["二つ目","ふたつめ","futatsu-me","the second (one)"],
    ["先","さき","saki","ahead / further on"]
  ],
  phrases: [
    ["道に迷いました","みちにまよいました","michi ni mayoimashita","I'm lost","mayoimashita = I got lost (past of mayoimasu). A set phrase until module 32."],
    ["地図で教えてください","ちずでおしえてください","chizu de oshiete kudasai","Please show me on the map"],
    ["歩いて行けますか","あるいていけますか","aruite ikemasu ka","Can I walk there?"],
    ["歩いて何分ですか","あるいてなんぷんですか","aruite nanpun desu ka","How many minutes on foot?"],
    ["右に曲がってください","みぎにまがってください","migi ni magatte kudasai","Please turn right"],
    ["左に曲がってください","ひだりにまがってください","hidari ni magatte kudasai","Please turn left"],
    ["まっすぐ行ってください","まっすぐいってください","massugu itte kudasai","Please go straight"],
    ["この道ですか","このみちですか","kono michi desu ka","Is it this road?"]
  ],
  dialogue: {
    title: "Finding a temple",
    roles: {"A":"Passer-by","B":"You"},
    lines: [
      ["B","すみません、道に迷いました。清水寺はどこですか。","すみません、みちにまよいました。きよみずでらはどこですか","sumimasen, michi ni mayoimashita. Kiyomizu-dera wa doko desu ka.","Excuse me, I'm lost. Where is Kiyomizu-dera?"],
      ["A","まっすぐ行って、二つ目の信号を右に曲がってください。","まっすぐいって、ふたつめのしんごうをみぎにまがってください","massugu itte, futatsume no shingō o migi ni magatte kudasai.","Go straight, then turn right at the second traffic light."],
      ["B","二つ目の信号を右ですね。歩いて行けますか。","ふたつめのしんごうをみぎですね。あるいていけますか","futatsume no shingō o migi desu ne. aruite ikemasu ka.","Right at the second light. Can I walk there?"],
      ["A","はい、十分くらいです。","はい、じゅっぷんくらいです","hai, juppun kurai desu.","Yes, about ten minutes."],
      ["B","ありがとうございます。","ありがとうございます","arigatō gozaimasu.","Thank you."]
    ]
  }
});

JP.add({
  id: "tijd",
  title: "Time and the clock",
  goal: "You ask and tell the time and when something opens or closes.",
  notes: [
    "Hours: number + ji. Watch out: 4 o'clock = yoji, 7 o'clock = shichiji, 9 o'clock = kuji.",
    "Minutes: number + fun or pun. 5 min = go-fun, 10 min = juppun, 15 min = jūgo-fun, 30 min = sanjuppun or 'han' (half past).",
    "gozen = a.m., gogo = p.m. 'Gogo sanji han' = 3:30 p.m.",
    "kara = from, made = until. 'Kuji kara goji made' = from 9 to 5."
  ],
  tips: [
    "Japanese trains run to the minute. Listen carefully to the minutes in announcements."
  ],
  words: [
    ["四時","よじ","yoji","four o'clock","Not yonji."],
    ["九時","くじ","kuji","nine o'clock","Not kyūji."],
    ["十分","じゅっぷん","juppun","ten minutes"],
    ["午前","ごぜん","gozen","a.m."],
    ["午後","ごご","gogo","p.m."],
    ["時間","じかん","jikan","time / hour(s)"],
    ["分","ふん / ぷん","fun / pun","minute(s)"],
    ["半","はん","han","half past"],
    ["今","いま","ima","now"],
    ["毎日","まいにち","mainichi","every day"],
    ["一時間","いちじかん","ichijikan","one hour"]
  ],
  phrases: [
    ["今何時ですか","いまなんじですか","ima nanji desu ka","What time is it now?"],
    ["三時です","さんじです","sanji desu","It's three o'clock"],
    ["七時半","しちじはん","shichiji han","half past seven"],
    ["何時に開きますか","なんじにあきますか","nanji ni akimasu ka","What time does it open?"],
    ["何時に閉まりますか","なんじにしまりますか","nanji ni shimarimasu ka","What time does it close?"],
    ["九時から五時までです","くじからごじまでです","kuji kara goji made desu","It's from 9 to 5"],
    ["何分かかりますか","なんぷんかかりますか","nanpun kakarimasu ka","How many minutes does it take?"]
  ],
  dialogue: {
    title: "Museum opening hours",
    roles: {"A":"Museum staff","B":"You"},
    lines: [
      ["B","すみません、何時に開きますか。","すみません、なんじにあきますか","sumimasen, nanji ni akimasu ka.","Excuse me, what time do you open?"],
      ["A","午前九時半に開きます。","ごぜんくじはんにあきます","gozen kuji han ni akimasu.","We open at 9:30 a.m."],
      ["B","何時に閉まりますか。","なんじにしまりますか","nanji ni shimarimasu ka.","What time do you close?"],
      ["A","午後五時です。","ごごごじです","gogo goji desu.","At 5 p.m."],
      ["B","わかりました。ありがとうございます。","わかりました。ありがとうございます","wakarimashita. arigatō gozaimasu.","I understand. Thank you."]
    ]
  }
});

JP.add({
  id: "herhaling2",
  review: true,
  title: "Review: Basics 2",
  goal: "You combine the konbini, food, transport, directions and time in one travel morning.",
  notes: [
    "Review module: the exercises draw mostly on modules 11 to 19, plus difficult phrases from part 1.",
    "The long conversation acts out a morning in Tokyo: finding the platform, checking the time and getting breakfast.",
    "New: a few words to link plans together (first, then, about)."
  ],
  tips: [
    "Speed up the voice in Settings once the conversation feels easy."
  ],
  words: [
    ["まず","まず","mazu","first of all"],
    ["それから","それから","sorekara","and then / after that"],
    ["くらい","くらい","kurai","about / approximately","After a number: juppun kurai (about ten minutes)."],
    ["朝ごはん","あさごはん","asagohan","breakfast"],
    ["昼ごはん","ひるごはん","hirugohan","lunch"],
    ["晩ごはん","ばんごはん","bangohan","dinner"]
  ],
  phrases: [
    ["もうすぐ","もうすぐ","mō sugu","soon / almost"],
    ["間に合いますか","まにあいますか","ma ni aimasu ka","Will I make it in time?"],
    ["遅れています","おくれています","okurete imasu","It's delayed / I'm running late"]
  ],
  dialogue: {
    title: "Morning in Tokyo",
    roles: {"A":"Station staff","B":"You"},
    lines: [
      ["B","すみません、鎌倉まで行きたいです。何番線ですか。","すみません、かまくらまでいきたいです。なんばんせんですか","sumimasen, Kamakura made ikitai desu. nanban-sen desu ka.","Excuse me, I want to go to Kamakura. Which platform?"],
      ["A","横須賀線ですね。一番線です。","よこすかせんですね。いちばんせんです","Yokosuka-sen desu ne. ichiban-sen desu.","That's the Yokosuka Line. Platform 1."],
      ["B","次の電車は何時ですか。","つぎのでんしゃはなんじですか","tsugi no densha wa nanji desu ka.","What time is the next train?"],
      ["A","九時十分です。もうすぐですよ。","くじじゅっぷんです。もうすぐですよ","kuji juppun desu. mō sugu desu yo.","9:10. It's coming soon."],
      ["B","何分かかりますか。","なんぷんかかりますか","nanpun kakarimasu ka.","How many minutes does it take?"],
      ["A","一時間くらいです。","いちじかんくらいです","ichijikan kurai desu.","About one hour."],
      ["B","わかりました。まず、コンビニで朝ごはんを買います。","わかりました。まず、こんびにであさごはんをかいます","wakarimashita. mazu, konbini de asagohan o kaimasu.","Got it. First I'll buy breakfast at the convenience store."],
      ["A","コンビニは改札の右ですよ。","こんびにはかいさつのみぎですよ","konbini wa kaisatsu no migi desu yo.","The convenience store is to the right of the ticket gate."],
      ["B","ありがとうございます！","ありがとうございます","arigatō gozaimasu!","Thank you!"]
    ]
  }
});
