// Basics 3: Staying and daily life
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Basics 3: Staying and daily life", "Hotels, onsen, dates, shopping, weather, describing and health");

JP.add({
  id: "hotel",
  title: "Checking in at the hotel",
  goal: "You check in and out, leave your luggage and ask about breakfast and Wi-Fi.",
  notes: [
    "At reception (furonto) say 'chekku-in onegai shimasu' and your name. Hotels are required to see a foreign guest's passport, so have it ready.",
    "'Nimotsu o azukatte moraemasu ka' (could you keep my luggage?) is handy when you arrive early or leave late.",
    "Pattern '[thing] wa nanji kara desu ka' = from what time is [thing]? Useful for breakfast, the bath and check-in."
  ],
  tips: [
    "Japanese hotels usually provide toothbrushes, slippers and nightwear. Ask for 'amenitī' if something is missing."
  ],
  words: [
    ["部屋","へや","heya","room"],
    ["鍵","かぎ","kagi","key"],
    ["予約","よやく","yoyaku","reservation"],
    ["フロント","ふろんと","furonto","reception desk"],
    ["一泊","いっぱく","ippaku","one night (stay)"],
    ["タオル","たおる","taoru","towel"]
  ],
  phrases: [
    ["チェックインお願いします","ちぇっくいんおねがいします","chekku-in onegai shimasu","Check-in, please"],
    ["予約しています","よやくしています","yoyaku shite imasu","I have a reservation"],
    ["パスポートをお願いします","ぱすぽーとをおねがいします","pasupōto o onegai shimasu","Your passport, please","Staff."],
    ["荷物を預かってもらえますか","にもつをあずかってもらえますか","nimotsu o azukatte moraemasu ka","Could you keep my luggage?"],
    ["Wi-Fiのパスワードは何ですか","わいふぁいのぱすわーどはなんですか","waifai no pasuwādo wa nan desu ka","What's the Wi-Fi password?"],
    ["朝ごはんは何時からですか","あさごはんはなんじからですか","asagohan wa nanji kara desu ka","From what time is breakfast?"],
    ["チェックアウトは何時ですか","ちぇっくあうとはなんじですか","chekku-auto wa nanji desu ka","What time is check-out?"],
    ["タオルをもう一枚ください","たおるをもういちまいください","taoru o mō ichimai kudasai","One more towel, please"],
    ["部屋の鍵","へやのかぎ","heya no kagi","room key"],
    ["エアコンが動きません","えあこんがうごきません","eakon ga ugokimasen","The air conditioner doesn't work"],
    ["もう一泊できますか","もういっぱくできますか","mō ippaku dekimasu ka","Can I stay one more night?","dekimasu = can / is possible. 'Can' is covered fully in module 36."],
    ["チェックアウトお願いします","ちぇっくあうとおねがいします","chekku-auto onegai shimasu","Check-out, please"]
  ],
  dialogue: {
    title: "Arriving at the hotel",
    roles: {"A":"Receptionist","B":"You"},
    lines: [
      ["B","こんばんは。チェックインお願いします。予約しています。","こんばんは。ちぇっくいんおねがいします。よやくしています","konbanwa. chekku-in onegai shimasu. yoyaku shite imasu.","Good evening. Check-in please. I have a reservation."],
      ["A","お名前をお願いします。","おなまえをおねがいします","o-namae o onegai shimasu.","Your name, please."],
      ["B","テイメンです。","ていめんです","Teimen desu.","It's Tijmen."],
      ["A","パスポートをお願いします。","ぱすぽーとをおねがいします","pasupōto o onegai shimasu.","Your passport, please."],
      ["B","はい、どうぞ。朝ごはんは何時からですか。","はい、どうぞ。あさごはんはなんじからですか","hai, dōzo. asagohan wa nanji kara desu ka.","Here you are. From what time is breakfast?"],
      ["A","七時から十時までです。","しちじからじゅうじまでです","shichiji kara jūji made desu.","From 7 to 10."],
      ["B","わかりました。ありがとうございます。","わかりました。ありがとうございます","wakarimashita. arigatō gozaimasu.","Understood. Thank you."]
    ]
  }
});

JP.add({
  id: "ryokan",
  title: "Ryokan and onsen",
  goal: "You know how a traditional inn and a hot spring work, and you can ask about them.",
  notes: [
    "In a ryokan you sleep on a futon on tatami mats. Shoes come off at the entrance; on tatami you walk in socks or bare feet, not in slippers.",
    "Onsen rules: wash your whole body at the taps first, then get into the bath. You bathe naked; the small towel does not go in the water.",
    "Many onsen don't allow tattoos. Ask 'tatū wa daijōbu desu ka' (are tattoos okay?), or look for a private bath.",
    "Learn to recognise 男 (otoko, men) and 女 (onna, women): they are on the curtains in front of the baths, and the sides can switch during the day."
  ],
  tips: [
    "Dinner in a ryokan often starts at a set time. Ask 'yūshoku wa nanji desu ka'."
  ],
  words: [
    ["温泉","おんせん","onsen","hot spring"],
    ["お風呂","おふろ","o-furo","bath"],
    ["男","おとこ","otoko","man / men's (bath)","Learn to recognise this character."],
    ["女","おんな","onna","woman / women's (bath)","Learn to recognise this character."],
    ["浴衣","ゆかた","yukata","light cotton kimono"],
    ["布団","ふとん","futon","futon bedding"],
    ["畳","たたみ","tatami","tatami mat"],
    ["夕食","ゆうしょく","yūshoku","dinner (formal)"],
    ["朝食","ちょうしょく","chōshoku","breakfast (formal)"],
    ["靴","くつ","kutsu","shoes"],
    ["スリッパ","すりっぱ","surippa","slippers"],
    ["露天風呂","ろてんぶろ","rotenburo","open-air bath"]
  ],
  phrases: [
    ["夕食は何時ですか","ゆうしょくはなんじですか","yūshoku wa nanji desu ka","What time is dinner?"],
    ["お風呂は何時までですか","おふろはなんじまでですか","o-furo wa nanji made desu ka","Until what time is the bath open?"],
    ["タトゥーは大丈夫ですか","たとぅーはだいじょうぶですか","tatū wa daijōbu desu ka","Are tattoos okay?"],
    ["貸切風呂はありますか","かしきりぶろはありますか","kashikiri-buro wa arimasu ka","Is there a private bath?"],
    ["気持ちいいです","きもちいいです","kimochi ii desu","It feels good"],
    ["靴を脱いでください","くつをぬいでください","kutsu o nuide kudasai","Please take off your shoes"]
  ],
  dialogue: {
    title: "Instructions at the ryokan",
    roles: {"A":"Ryokan host","B":"You"},
    lines: [
      ["A","いらっしゃいませ。こちらで靴を脱いでください。","いらっしゃいませ。こちらでくつをぬいでください","irasshaimase. kochira de kutsu o nuide kudasai.","Welcome. Please take off your shoes here."],
      ["B","はい。夕食は何時ですか。","はい。ゆうしょくはなんじですか","hai. yūshoku wa nanji desu ka.","Okay. What time is dinner?"],
      ["A","六時半です。お部屋にお持ちします。","ろくじはんです。おへやにおもちします","rokuji han desu. o-heya ni omochi shimasu.","At 6:30. We'll bring it to your room."],
      ["B","温泉は何時までですか。","おんせんはなんじまでですか","onsen wa nanji made desu ka.","Until what time is the hot spring open?"],
      ["A","夜十一時までです。","よるじゅういちじまでです","yoru jūichiji made desu.","Until 11 at night."],
      ["B","わかりました。楽しみです！","わかりました。たのしみです","wakarimashita. tanoshimi desu!","Got it. I'm looking forward to it!"]
    ]
  }
});

JP.add({
  id: "dagen",
  title: "Days, dates and plans",
  goal: "You talk about today, tomorrow and the days of the week, and book for a certain day.",
  notes: [
    "Days of the week end in -yōbi: getsuyōbi (Mon), kayōbi (Tue), suiyōbi (Wed), mokuyōbi (Thu), kin'yōbi (Fri), doyōbi (Sat), nichiyōbi (Sun).",
    "They're named after nature: moon, fire, water, wood, gold (metal), earth, sun.",
    "Time words like kyō (today) and ashita (tomorrow) need no particle: 'ashita ikimasu' = I'll go tomorrow.",
    "With a weekday or clock time you add ni: 'doyōbi ni ikimasu' = I'll go on Saturday."
  ],
  tips: [
    "Many museums close one day a week, often Monday. Ask 'getsuyōbi wa yasumi desu ka'."
  ],
  words: [
    ["今日","きょう","kyō","today"],
    ["明日","あした","ashita","tomorrow"],
    ["昨日","きのう","kinō","yesterday"],
    ["月曜日","げつようび","getsuyōbi","Monday"],
    ["火曜日","かようび","kayōbi","Tuesday"],
    ["水曜日","すいようび","suiyōbi","Wednesday"],
    ["木曜日","もくようび","mokuyōbi","Thursday"],
    ["金曜日","きんようび","kin'yōbi","Friday"],
    ["土曜日","どようび","doyōbi","Saturday"],
    ["日曜日","にちようび","nichiyōbi","Sunday"],
    ["休み","やすみ","yasumi","closed / day off / holiday"],
    ["週末","しゅうまつ","shūmatsu","weekend"],
    ["来週","らいしゅう","raishū","next week"],
    ["今週","こんしゅう","konshū","this week"],
    ["毎週","まいしゅう","maishū","every week"],
    ["今晩","こんばん","konban","tonight"],
    ["いつ","いつ","itsu","when"]
  ],
  phrases: [
    ["今日は開いていますか","きょうはあいていますか","kyō wa aite imasu ka","Are you open today?"],
    ["明日予約できますか","あしたよやくできますか","ashita yoyaku dekimasu ka","Can I reserve for tomorrow?"]
  ],
  dialogue: {
    title: "Booking a table",
    roles: {"A":"Restaurant staff","B":"You"},
    lines: [
      ["B","すみません、明日予約できますか。","すみません、あしたよやくできますか","sumimasen, ashita yoyaku dekimasu ka.","Excuse me, can I make a reservation for tomorrow?"],
      ["A","すみません、明日は休みです。","すみません、あしたはやすみです","sumimasen, ashita wa yasumi desu.","Sorry, we're closed tomorrow."],
      ["B","そうですか。土曜日はどうですか。","そうですか。どようびはどうですか","sō desu ka. doyōbi wa dō desu ka.","I see. How about Saturday?"],
      ["A","土曜日は大丈夫です。何時ですか。","どようびはだいじょうぶです。なんじですか","doyōbi wa daijōbu desu. nanji desu ka.","Saturday is fine. What time?"],
      ["B","七時に二人でお願いします。","しちじにふたりでおねがいします","shichiji ni futari de onegai shimasu.","Seven o'clock for two, please."]
    ]
  }
});

JP.add({
  id: "kleding",
  title: "Shopping for clothes",
  goal: "You ask about sizes and colours, try something on and say whether you'll take it.",
  notes: [
    "Japanese sizes often run small. Ask for 'ōkii saizu' (a bigger size).",
    "'Shichaku shite mo ii desu ka' = may I try it on? In fitting rooms you take your shoes off before stepping in.",
    "Don't want to buy? 'Mō sukoshi kangaemasu' (I'll think about it a bit more) is a polite way to leave.",
    "'Miteiru dake desu' = I'm just looking. Handy when staff come to help."
  ],
  tips: [
    "Shoe sizes are in centimetres: EU 43 is about 27.5 cm (nijūnana ten go)."
  ],
  words: [
    ["試着室","しちゃくしつ","shichakushitsu","fitting room"],
    ["セール","せーる","sēru","sale"],
    ["服","ふく","fuku","clothes"],
    ["色","いろ","iro","colour"],
    ["サイズ","さいず","saizu","size"],
    ["シャツ","しゃつ","shatsu","shirt"],
    ["ジャケット","じゃけっと","jaketto","jacket"],
    ["靴下","くつした","kutsushita","socks"]
  ],
  phrases: [
    ["見ているだけです","みているだけです","miteiru dake desu","I'm just looking"],
    ["試着してもいいですか","しちゃくしてもいいですか","shichaku shite mo ii desu ka","May I try it on?","-te mo ii desu ka = may I...? A set phrase here; the pattern is explained in module 35."],
    ["大きいサイズはありますか","おおきいさいずはありますか","ōkii saizu wa arimasu ka","Do you have a bigger size?"],
    ["小さいサイズ","ちいさいさいず","chiisai saizu","smaller size"],
    ["ほかの色はありますか","ほかのいろはありますか","hoka no iro wa arimasu ka","Do you have other colors?"],
    ["ちょっと大きいです","ちょっとおおきいです","chotto ōkii desu","It's a bit big"],
    ["ちょっと小さいです","ちょっとちいさいです","chotto chiisai desu","It's a bit small"],
    ["ちょうどいいです","ちょうどいいです","chōdo ii desu","It's just right"],
    ["これを買います","これをかいます","kore o kaimasu","I'll buy this"],
    ["もう少し考えます","もうすこしかんがえます","mō sukoshi kangaemasu","I'll think about it a bit more","A polite no."]
  ],
  dialogue: {
    title: "Trying on a jacket",
    roles: {"A":"Shop assistant","B":"You"},
    lines: [
      ["A","何かお探しですか。","なにかおさがしですか","nanika o-sagashi desu ka.","Are you looking for something?"],
      ["B","このジャケットを試着してもいいですか。","このじゃけっとをしちゃくしてもいいですか","kono jaketto o shichaku shite mo ii desu ka.","May I try on this jacket?"],
      ["A","はい、どうぞ。試着室はあちらです。","はい、どうぞ。しちゃくしつはあちらです","hai, dōzo. shichakushitsu wa achira desu.","Of course. The fitting room is over there."],
      ["B","ちょっと小さいです。大きいサイズはありますか。","ちょっとちいさいです。おおきいさいずはありますか","chotto chiisai desu. ōkii saizu wa arimasu ka.","It's a bit small. Do you have a bigger size?"],
      ["A","はい、こちらです。","はい、こちらです","hai, kochira desu.","Yes, here you are."],
      ["B","ちょうどいいです。これを買います。","ちょうどいいです。これをかいます","chōdo ii desu. kore o kaimasu.","It's just right. I'll buy this."]
    ]
  }
});

JP.add({
  id: "souvenirs",
  title: "Souvenirs and tax-free shopping",
  goal: "You buy gifts, ask for gift-wrapping and handle tax-free purchases.",
  notes: [
    "Visitors can shop tax-free (menzei) at participating stores when they spend at least 5,000 yen before tax in one store on one day. You need your passport.",
    "Since 1 November 2026 Japan uses a refund system: you pay the full price in the shop and get the tax back after you complete the departure procedure at the airport. Keep tax-free items unused and bring them all with you when you leave.",
    "Omiyage are souvenirs, often local sweets, that you bring back for colleagues, friends or family.",
    "'Purezento yō ni tsutsunde moraemasu ka' = could you gift-wrap it? Japanese shops wrap beautifully."
  ],
  tips: [
    "Supermarkets and discount stores like Don Quijote are often cheaper for snacks than souvenir shops."
  ],
  words: [
    ["お土産","おみやげ","omiyage","souvenir"],
    ["免税","めんぜい","menzei","tax-free"],
    ["お菓子","おかし","okashi","sweets / snacks"],
    ["抹茶","まっちゃ","matcha","powdered green tea"],
    ["プレゼント","ぷれぜんと","purezento","present"],
    ["人気","にんき","ninki","popular / popularity"],
    ["有名","ゆうめい","yūmei","famous"]
  ],
  phrases: [
    ["免税できますか","めんぜいできますか","menzei dekimasu ka","Can I get tax-free?"],
    ["プレゼント用に包んでもらえますか","ぷれぜんとようにつつんでもらえますか","purezento yō ni tsutsunde moraemasu ka","Could you gift-wrap it?"],
    ["別々に包んでください","べつべつにつつんでください","betsubetsu ni tsutsunde kudasai","Please wrap them separately"],
    ["人気がありますか","にんきがありますか","ninki ga arimasu ka","Is it popular?"],
    ["一番人気は何ですか","いちばんにんきはなんですか","ichiban ninki wa nan desu ka","What's the most popular?"],
    ["賞味期限はいつまでですか","しょうみきげんはいつまでですか","shōmi kigen wa itsu made desu ka","Until when is it good (best before)?"],
    ["試食できますか","ししょくできますか","shishoku dekimasu ka","Can I taste it?"],
    ["日本製ですか","にほんせいですか","Nihon-sei desu ka","Is it made in Japan?"],
    ["これを三つください","これをみっつください","kore o mittsu kudasai","Three of these, please"],
    ["袋を分けてください","ふくろをわけてください","fukuro o wakete kudasai","Please put them in separate bags"]
  ],
  dialogue: {
    title: "Buying sweets as souvenirs",
    roles: {"A":"Shop assistant","B":"You"},
    lines: [
      ["B","すみません、一番人気は何ですか。","すみません、いちばんにんきはなんですか","sumimasen, ichiban ninki wa nan desu ka.","Excuse me, what's the most popular?"],
      ["A","この抹茶のお菓子です。試食できますよ。","このまっちゃのおかしです。ししょくできますよ","kono matcha no okashi desu. shishoku dekimasu yo.","These matcha sweets. You can taste them."],
      ["B","おいしいです！これを三つください。","おいしいです。これをみっつください","oishii desu! kore o mittsu kudasai.","Delicious! Three of these, please."],
      ["A","袋はお分けしますか。","ふくろはおわけしますか","fukuro wa owake shimasu ka.","Shall I put them in separate bags?"],
      ["B","はい、お願いします。免税できますか。","はい、おねがいします。めんぜいできますか","hai, onegai shimasu. menzei dekimasu ka.","Yes, please. Can I get tax-free?"],
      ["A","はい、パスポートをお願いします。","はい、ぱすぽーとをおねがいします","hai, pasupōto o onegai shimasu.","Yes, your passport please."]
    ]
  }
});

JP.add({
  id: "weer",
  title: "Weather and seasons",
  goal: "You talk about the weather, the most popular small-talk topic in Japan.",
  notes: [
    "People often start a conversation with the weather: 'Atsui desu ne' (hot, isn't it?). Answer 'sō desu ne' and you're already having a conversation.",
    "ne at the end of a sentence looks for agreement, like 'isn't it?' in English.",
    "Japan has four distinct seasons: haru (spring, cherry blossom), natsu (summer, hot and humid), aki (autumn, red leaves), fuyu (winter).",
    "Most of Japan has a rainy season (tsuyu) from about early June to mid-July. Typhoons (taifū) are most common from August to October."
  ],
  tips: [
    "When it rains you can buy an umbrella (kasa) at any konbini."
  ],
  words: [
    ["雨","あめ","ame","rain"],
    ["雪","ゆき","yuki","snow"],
    ["晴れ","はれ","hare","sunny"],
    ["傘","かさ","kasa","umbrella"],
    ["春","はる","haru","spring"],
    ["夏","なつ","natsu","summer"],
    ["秋","あき","aki","autumn"],
    ["冬","ふゆ","fuyu","winter"],
    ["桜","さくら","sakura","cherry blossom"],
    ["紅葉","こうよう","kōyō","autumn leaves"],
    ["天気","てんき","tenki","weather"],
    ["台風","たいふう","taifū","typhoon"],
    ["梅雨","つゆ","tsuyu","rainy season"],
    ["涼しい","すずしい","suzushii","cool (pleasant)"],
    ["曇り","くもり","kumori","cloudy"],
    ["季節","きせつ","kisetsu","season"]
  ],
  phrases: [
    ["いい天気ですね","いいてんきですね","ii tenki desu ne","Nice weather, isn't it?"],
    ["暑いですね","あついですね","atsui desu ne","It's hot, isn't it?"],
    ["寒いですね","さむいですね","samui desu ne","It's cold, isn't it?"],
    ["明日は雨ですか","あしたはあめですか","ashita wa ame desu ka","Will it rain tomorrow?"]
  ],
  dialogue: {
    title: "Chat at the bus stop",
    roles: {"A":"Older woman","B":"You"},
    lines: [
      ["A","今日は暑いですね。","きょうはあついですね","kyō wa atsui desu ne.","It's hot today, isn't it?"],
      ["B","そうですね。とても暑いです。","そうですね。とてもあついです","sō desu ne. totemo atsui desu.","It is. It's very hot."],
      ["A","明日は雨ですよ。","あしたはあめですよ","ashita wa ame desu yo.","It will rain tomorrow, you know."],
      ["B","そうですか。傘を買います。","そうですか。かさをかいます","sō desu ka. kasa o kaimasu.","Is that so? I'll buy an umbrella."],
      ["A","オランダも暑いですか。","おらんだもあついですか","Oranda mo atsui desu ka.","Is the Netherlands hot too?"],
      ["B","いいえ、オランダは涼しいです。","いいえ、おらんだはすずしいです","iie, Oranda wa suzushii desu.","No, the Netherlands is cool."]
    ]
  }
});

JP.add({
  id: "beschrijven",
  title: "Describing things",
  goal: "You use adjectives and colours to say what something is like.",
  notes: [
    "There are two kinds of adjectives. i-adjectives end in -i: oishii, takai, ōkii. na-adjectives don't: kirei, shizuka, benri.",
    "Before a noun: oishii rāmen, but kirei NA machi (a beautiful town).",
    "Negative: for i-adjectives -i becomes -kunai (takai → takakunai). For na-adjectives: kirei ja nai desu.",
    "Strengthen with totemo (very) or soften with chotto (a bit)."
  ],
  tips: [
    "ii (good) is irregular: not good = yokunai."
  ],
  words: [
    ["大きい","おおきい","ōkii","big"],
    ["小さい","ちいさい","chiisai","small"],
    ["新しい","あたらしい","atarashii","new"],
    ["古い","ふるい","furui","old (things)"],
    ["きれい","きれい","kirei","beautiful / clean","na-adjective. Looks like an i-adjective, but isn't."],
    ["便利","べんり","benri","convenient","na-adjective."],
    ["青","あお","ao","blue"],
    ["白","しろ","shiro","white"],
    ["黒","くろ","kuro","black"],
    ["町","まち","machi","town"],
    ["高い","たかい","takai","expensive / tall"],
    ["安い","やすい","yasui","cheap"],
    ["長い","ながい","nagai","long"],
    ["短い","みじかい","mijikai","short"],
    ["緑","みどり","midori","green"],
    ["黄色","きいろ","kiiro","yellow"]
  ],
  phrases: [
    ["静か","しずか","shizuka","quiet","na-adjective."],
    ["赤","あか","aka","red"],
    ["高くないです","たかくないです","takakunai desu","It's not expensive"],
    ["とてもきれいな町ですね","とてもきれいなまちですね","totemo kirei na machi desu ne","It's a very beautiful town, isn't it?"],
    ["よくないです","よくないです","yokunai desu","It's not good"]
  ],
  dialogue: {
    title: "Choosing a bowl at a pottery",
    roles: {"A":"Potter","B":"You"},
    lines: [
      ["B","この青い茶碗はきれいですね。","このあおいちゃわんはきれいですね","kono aoi chawan wa kirei desu ne.","This blue bowl is beautiful."],
      ["A","ありがとうございます。それは新しいデザインです。","ありがとうございます。それはあたらしいでざいんです","arigatō gozaimasu. sore wa atarashii dezain desu.","Thank you. That's a new design."],
      ["B","高いですか。","たかいですか","takai desu ka.","Is it expensive?"],
      ["A","いいえ、高くないですよ。三千円です。","いいえ、たかくないですよ。さんぜんえんです","iie, takakunai desu yo. sanzen en desu.","No, it's not expensive. 3,000 yen."],
      ["B","じゃあ、これを買います。","じゃあ、これをかいます","jā, kore o kaimasu.","Then I'll buy this."]
    ]
  }
});

JP.add({
  id: "mensen",
  title: "Family and people",
  goal: "You talk about who you're travelling with and about your family.",
  notes: [
    "Japanese has two sets of family words: a humble one for your own family (haha = my mother) and a respectful one for someone else's (okāsan = your mother).",
    "To keep it simple, this module mainly teaches the words for your own family, plus how to ask.",
    "Counting people: hitori, futari, sannin, yonin, gonin.",
    "'X to issho ni' = together with X. 'Tomodachi to issho ni kimashita' = I came with a friend."
  ],
  tips: [
    "People may ask your age or whether you're married. It's curiosity, not rudeness."
  ],
  words: [
    ["家族","かぞく","kazoku","family"],
    ["友達","ともだち","tomodachi","friend"],
    ["彼女","かのじょ","kanojo","girlfriend / she"],
    ["彼氏","かれし","kareshi","boyfriend"],
    ["父","ちち","chichi","my father"],
    ["母","はは","haha","my mother"],
    ["兄弟","きょうだい","kyōdai","siblings"],
    ["お母さん","おかあさん","okāsan","(someone's) mother / Mom"],
    ["お父さん","おとうさん","otōsan","(someone's) father / Dad"],
    ["兄","あに","ani","my older brother"],
    ["姉","あね","ane","my older sister"],
    ["弟","おとうと","otōto","my younger brother"],
    ["妹","いもうと","imōto","my younger sister"],
    ["子供","こども","kodomo","child"]
  ],
  phrases: [
    ["一人で来ました","ひとりできました","hitori de kimashita","I came alone"],
    ["友達と一緒に来ました","ともだちといっしょにきました","tomodachi to issho ni kimashita","I came with a friend"],
    ["ご家族は？","ごかぞくは","go-kazoku wa?","And your family?"],
    ["四人家族です","よにんかぞくです","yonin kazoku desu","We're a family of four"],
    ["何歳ですか","なんさいですか","nansai desu ka","How old are you?"]
  ],
  dialogue: {
    title: "A chat on the train",
    roles: {"A":"Fellow passenger","B":"You"},
    lines: [
      ["A","一人で旅行ですか。","ひとりでりょこうですか","hitori de ryokō desu ka.","Are you traveling alone?"],
      ["B","いいえ、友達と一緒に来ました。","いいえ、ともだちといっしょにきました","iie, tomodachi to issho ni kimashita.","No, I came with a friend."],
      ["A","いいですね。ご家族は？","いいですね。ごかぞくは","ii desu ne. go-kazoku wa?","That's nice. And your family?"],
      ["B","家族はオランダにいます。四人家族です。","かぞくはおらんだにいます。よにんかぞくです","kazoku wa Oranda ni imasu. yonin kazoku desu.","My family is in the Netherlands. We're a family of four."]
    ]
  }
});

JP.add({
  id: "gezondheid",
  title: "Health and pharmacy",
  goal: "You say what's wrong and buy medicine at a drugstore.",
  notes: [
    "Pattern: [body part] ga itai desu = my [body part] hurts. 'Atama ga itai desu' = I have a headache.",
    "Drugstores are called doraggusutoa; a pharmacy for prescriptions is a yakkyoku.",
    "Bring your own medicine with its leaflet. Some medicines that are normal elsewhere are banned or limited in Japan, for example cold and allergy medicines with a lot of pseudoephedrine. Check the official Japanese guidance before you travel."
  ],
  tips: [
    "Point at your body and say 'koko ga itai desu' (it hurts here). That always works."
  ],
  words: [
    ["薬","くすり","kusuri","medicine"],
    ["絆創膏","ばんそうこう","bansōkō","band-aid"],
    ["頭","あたま","atama","head"],
    ["お腹","おなか","onaka","stomach / belly"],
    ["喉","のど","nodo","throat"],
    ["足","あし","ashi","leg / foot"],
    ["歯","は","ha","tooth"],
    ["病院","びょういん","byōin","hospital"],
    ["医者","いしゃ","isha","doctor"]
  ],
  phrases: [
    ["気分が悪いです","きぶんがわるいです","kibun ga warui desu","I feel sick"],
    ["頭が痛いです","あたまがいたいです","atama ga itai desu","I have a headache"],
    ["お腹が痛いです","おなかがいたいです","onaka ga itai desu","I have a stomachache"],
    ["喉が痛いです","のどがいたいです","nodo ga itai desu","I have a sore throat"],
    ["ここが痛いです","ここがいたいです","koko ga itai desu","It hurts here"],
    ["熱があります","ねつがあります","netsu ga arimasu","I have a fever"],
    ["風邪をひきました","かぜをひきました","kaze o hikimashita","I caught a cold"],
    ["風邪薬はありますか","かぜぐすりはありますか","kazegusuri wa arimasu ka","Do you have cold medicine?"],
    ["薬局はどこですか","やっきょくはどこですか","yakkyoku wa doko desu ka","Where is a pharmacy?"],
    ["一日何回飲みますか","いちにちなんかいのみますか","ichinichi nankai nomimasu ka","How many times a day do I take it?","In Japanese you 'drink' medicine (nomu), even pills."]
  ],
  dialogue: {
    title: "At the drugstore",
    roles: {"A":"Pharmacist","B":"You"},
    lines: [
      ["B","すみません、風邪をひきました。喉が痛いです。","すみません、かぜをひきました。のどがいたいです","sumimasen, kaze o hikimashita. nodo ga itai desu.","Excuse me, I caught a cold. My throat hurts."],
      ["A","熱はありますか。","ねつはありますか","netsu wa arimasu ka.","Do you have a fever?"],
      ["B","いいえ、熱はありません。","いいえ、ねつはありません","iie, netsu wa arimasen.","No, I don't have a fever."],
      ["A","では、この薬がいいですよ。","では、このくすりがいいですよ","dewa, kono kusuri ga ii desu yo.","Then this medicine is good."],
      ["B","一日何回飲みますか。","いちにちなんかいのみますか","ichinichi nankai nomimasu ka.","How many times a day do I take it?"],
      ["A","一日三回、食後に飲んでください。","いちにちさんかい、しょくごにのんでください","ichinichi sankai, shokugo ni nonde kudasai.","Three times a day, after meals."]
    ]
  }
});

JP.add({
  id: "herhaling3",
  review: true,
  title: "Review: Basics 3",
  goal: "You combine the hotel, shopping, weather and health in a conversation at reception.",
  notes: [
    "Review module: the exercises draw mostly on modules 21 to 29, with difficult phrases from earlier parts.",
    "New are two words to give reasons and contrasts: kara (because, so) and demo (but).",
    "With these two words your sentences get longer and you sound more natural."
  ],
  tips: [
    "Build your own sentences: '[reason] kara, [result]'. For example 'samui kara, kōhī o nomimasu' (it's cold, so I'll drink coffee)."
  ],
  words: [
    ["から","から","kara","because / so","After the reason: atsui kara (because it's hot)."],
    ["でも","でも","demo","but","At the start of a sentence."],
    ["理由","りゆう","riyū","reason"],
    ["大事","だいじ","daiji","important / precious"]
  ],
  phrases: [
    ["暑いから、水を買います","あついから、みずをかいます","atsui kara, mizu o kaimasu","It's hot, so I'll buy water"],
    ["雨だから、傘を買います","あめだから、かさをかいます","ame da kara, kasa o kaimasu","It's raining, so I'll buy an umbrella"],
    ["でも、高いです","でも、たかいです","demo, takai desu","But it's expensive"],
    ["どうしてですか","どうしてですか","dōshite desu ka","Why?"]
  ],
  dialogue: {
    title: "A difficult morning at the hotel",
    roles: {"A":"Receptionist","B":"You"},
    lines: [
      ["B","おはようございます。すみません、気分が悪いです。","おはようございます。すみません、きぶんがわるいです","ohayō gozaimasu. sumimasen, kibun ga warui desu.","Good morning. Sorry, I'm not feeling well."],
      ["A","大丈夫ですか。熱はありますか。","だいじょうぶですか。ねつはありますか","daijōbu desu ka. netsu wa arimasu ka.","Are you okay? Do you have a fever?"],
      ["B","熱はありません。でも、頭が痛いです。薬局はどこですか。","ねつはありません。でも、あたまがいたいです。やっきょくはどこですか","netsu wa arimasen. demo, atama ga itai desu. yakkyoku wa doko desu ka.","No fever. But I have a headache. Where is a pharmacy?"],
      ["A","駅の隣にあります。今日は雨ですから、傘をどうぞ。","えきのとなりにあります。きょうはあめですから、かさをどうぞ","eki no tonari ni arimasu. kyō wa ame desu kara, kasa o dōzo.","It's next to the station. It's raining today, so please take an umbrella."],
      ["B","ありがとうございます。もう一泊できますか。","ありがとうございます。もういっぱくできますか","arigatō gozaimasu. mō ippaku dekimasu ka.","Thank you. Can I stay one more night?"],
      ["A","はい、大丈夫です。お大事に。","はい、だいじょうぶです。おだいじに","hai, daijōbu desu. o-daiji ni.","Yes, that's fine. Take care of yourself."]
    ]
  }
});
