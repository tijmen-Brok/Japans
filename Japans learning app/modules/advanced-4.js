// Advanced 4: Travel scenarios (modules 81-90)
// Format: words [Japanese, kana, romaji, English]; phrases [Japanese, kana, romaji, English, note]
// dialogue lines [role, Japanese, kana, romaji, English]
JP.part("Advanced 4: Travel scenarios", "Airport, rentals, doctor, traditional culture, day trips and travel trouble");

JP.add({
  id: "airport",
  title: "Airport and immigration",
  goal: "You get through check-in, immigration and customs, and find your way out of the airport.",
  notes: [
    "Dutch citizens can visit Japan for up to 90 days as tourists without a visa. Fill in Visit Japan Web before you fly to get QR codes for immigration and customs.",
    "Immigration officers may ask the purpose of your visit (nyūkoku no mokuteki) and how long you'll stay. 'Kankō desu' (sightseeing) and the number of days is enough.",
    "Customs (zeikan) may ask whether you have anything to declare: 'Shinkoku suru mono wa arimasu ka'. Answer 'arimasen' if you have nothing.",
    "From Narita or Haneda you can take the train, the airport limousine bus or a taxi into Tokyo. From Kansai Airport, trains go to Osaka and Kyoto."
  ],
  tips: ["Pick up or load your IC card at the airport station so you're ready for the trains straight away."],
  words: [
    ["入国審査", "にゅうこくしんさ", "nyūkoku shinsa", "immigration"],
    ["税関", "ぜいかん", "zeikan", "customs"],
    ["目的", "もくてき", "mokuteki", "purpose"],
    ["観光", "かんこう", "kankō", "sightseeing / tourism"],
    ["搭乗口", "とうじょうぐち", "tōjōguchi", "boarding gate"],
    ["便", "びん", "bin", "flight"],
    ["手荷物", "てにもつ", "tenimotsu", "hand luggage"],
    ["申告", "しんこく", "shinkoku", "declaration"]
  ],
  phrases: [
    ["観光です", "かんこうです", "kankō desu", "For sightseeing"],
    ["二週間滞在します", "にしゅうかんたいざいします", "nishūkan taizai shimasu", "I'm staying for two weeks"],
    ["申告するものはありません", "しんこくするものはありません", "shinkoku suru mono wa arimasen", "I have nothing to declare"],
    ["ホテルは新宿です", "ほてるはしんじゅくです", "hoteru wa Shinjuku desu", "My hotel is in Shinjuku"],
    ["チェックインカウンターはどこですか", "ちぇっくいんかうんたーはどこですか", "chekku-in kauntā wa doko desu ka", "Where is the check-in counter?"],
    ["窓側の席をお願いします", "まどがわのせきをおねがいします", "madogawa no seki o onegai shimasu", "A window seat, please"],
    ["通路側の席", "つうろがわのせき", "tsūrogawa no seki", "aisle seat"],
    ["搭乗口は何番ですか", "とうじょうぐちはなんばんですか", "tōjōguchi wa nanban desu ka", "What number is the boarding gate?"],
    ["荷物が出てきません", "にもつがでてきません", "nimotsu ga dete kimasen", "My luggage hasn't come out"],
    ["市内へはどうやって行けばいいですか", "しないへはどうやっていけばいいですか", "shinai e wa dō yatte ikeba ii desu ka", "How do I get to the city centre?"]
  ],
  dialogue: {
    title: "At immigration",
    roles: { A: "Immigration officer", B: "You" },
    lines: [
      ["A", "パスポートをお願いします。入国の目的は何ですか。", "ぱすぽーとをおねがいします。にゅうこくのもくてきはなんですか", "pasupōto o onegai shimasu. nyūkoku no mokuteki wa nan desu ka.", "Passport, please. What is the purpose of your visit?"],
      ["B", "観光です。", "かんこうです", "kankō desu.", "Sightseeing."],
      ["A", "何日間滞在しますか。", "なんにちかんたいざいしますか", "nannichikan taizai shimasu ka.", "How many days will you stay?"],
      ["B", "十四日間です。", "じゅうよっかかんです", "jūyokkakan desu.", "Fourteen days."],
      ["A", "どこに泊まりますか。", "どこにとまりますか", "doko ni tomarimasu ka.", "Where will you stay?"],
      ["B", "東京と京都のホテルです。", "とうきょうときょうとのほてるです", "Tōkyō to Kyōto no hoteru desu.", "Hotels in Tokyo and Kyoto."],
      ["A", "はい、結構です。いい旅を。", "はい、けっこうです。いいたびを", "hai, kekkō desu. ii tabi o.", "All right, that's fine. Have a good trip."]
    ]
  }
});

JP.add({
  id: "rentals",
  title: "Renting bikes, cars and lockers",
  goal: "You rent a bicycle or car and know the basic rules of the road.",
  notes: [
    "Japan drives on the left. To rent a car you need your national licence plus an International Driving Permit (IDP) from the 1949 Geneva Convention, which the ANWB issues in the Netherlands.",
    "Bicycles also keep left. Japan introduced on-the-spot fines for cyclists in 2026, for example for using a phone or an umbrella while riding.",
    "Many cities have rental bikes (rentaru saikuru) and bike-share apps. Park only in marked bike parking; bikes left elsewhere can be removed.",
    "Asking: '... o karitai n desu ga' = I'd like to rent... and 'ichinichi ikura desu ka' = how much per day?"
  ],
  tips: ["Kyoto and Nara are great by bicycle. Ask your hotel; many lend or rent bikes."],
  words: [
    ["借りる", "かりる", "kariru", "to rent / borrow"],
    ["返す", "かえす", "kaesu", "to return (something)"],
    ["電動自転車", "でんどうじてんしゃ", "dendō jitensha", "e-bike"],
    ["レンタカー", "れんたかー", "rentakā", "rental car"],
    ["国際運転免許証", "こくさいうんてんめんきょしょう", "kokusai unten menkyoshō", "International Driving Permit"],
    ["駐輪場", "ちゅうりんじょう", "chūrinjō", "bicycle parking"],
    ["駐車場", "ちゅうしゃじょう", "chūshajō", "car park"],
    ["左側", "ひだりがわ", "hidarigawa", "left side"]
  ],
  phrases: [
    ["自転車を借りたいんですが", "じてんしゃをかりたいんですが", "jitensha o karitai n desu ga", "I'd like to rent a bicycle..."],
    ["一日いくらですか", "いちにちいくらですか", "ichinichi ikura desu ka", "How much is it per day?"],
    ["何時までに返せばいいですか", "なんじまでにかえせばいいですか", "nanji made ni kaeseba ii desu ka", "By what time should I return it?"],
    ["国際運転免許証を持っています", "こくさいうんてんめんきょしょうをもっています", "kokusai unten menkyoshō o motte imasu", "I have an International Driving Permit"],
    ["保険は入っていますか", "ほけんははいっていますか", "hoken wa haitte imasu ka", "Is insurance included?"],
    ["駐輪場はどこですか", "ちゅうりんじょうはどこですか", "chūrinjō wa doko desu ka", "Where is the bicycle parking?"],
    ["ガソリンは満タンで返してください", "がそりんはまんたんでかえしてください", "gasorin wa mantan de kaeshite kudasai", "Please return it with a full tank"],
    ["鍵はどこですか", "かぎはどこですか", "kagi wa doko desu ka", "Where is the key / lock?"],
    ["パンクしました", "ぱんくしました", "panku shimashita", "I have a flat tyre"]
  ],
  dialogue: {
    title: "Renting a bike in Kyoto",
    roles: { A: "Rental shop", B: "You" },
    lines: [
      ["B", "すみません、自転車を借りたいんですが。", "すみません、じてんしゃをかりたいんですが", "sumimasen, jitensha o karitai n desu ga.", "Excuse me, I'd like to rent a bicycle."],
      ["A", "はい。一日千円です。パスポートを見せてください。", "はい。いちにちせんえんです。ぱすぽーとをみせてください", "hai. ichinichi sen en desu. pasupōto o misete kudasai.", "Sure. It's 1,000 yen per day. Please show your passport."],
      ["B", "何時までに返せばいいですか。", "なんじまでにかえせばいいですか", "nanji made ni kaeseba ii desu ka.", "By what time should I return it?"],
      ["A", "夕方六時までです。駐輪場以外に止めないでください。", "ゆうがたろくじまでです。ちゅうりんじょういがいにとめないでください", "yūgata rokuji made desu. chūrinjō igai ni tomenaide kudasai.", "By six in the evening. Please only park in bicycle parking."],
      ["B", "分かりました。道の左側を走りますね。", "わかりました。みちのひだりがわをはしりますね", "wakarimashita. michi no hidarigawa o hashirimasu ne.", "Understood. I ride on the left side of the road, right?"],
      ["A", "はい、そうです。気をつけて！", "はい、そうです。きをつけて", "hai, sō desu. ki o tsukete!", "Yes, that's right. Be careful!"]
    ]
  }
});

JP.add({
  id: "doctor",
  title: "At the doctor",
  goal: "You describe symptoms, how long you've had them and what you're allergic to.",
  notes: [
    "Clinics (kurinikku, iin) handle everyday problems; hospitals (byōin) handle serious ones. Big hospitals can ask for a referral or charge extra without one.",
    "Bring your passport and travel insurance details. Visitors pay the full cost first, so keep the receipt for your insurer.",
    "Describe symptoms with -te imasu for ongoing states and kara (since): 'Kinō kara netsu ga arimasu' = I've had a fever since yesterday.",
    "The JNTO website lists medical institutions that can see foreign visitors, including ones with English-speaking staff."
  ],
  tips: ["Write your allergies and regular medicines in Japanese on a card in your wallet before the trip."],
  words: [
    ["症状", "しょうじょう", "shōjō", "symptom"],
    ["咳", "せき", "seki", "cough"],
    ["吐き気", "はきけ", "hakike", "nausea"],
    ["下痢", "げり", "geri", "diarrhoea"],
    ["めまい", "めまい", "memai", "dizziness"],
    ["保険", "ほけん", "hoken", "insurance"],
    ["診察", "しんさつ", "shinsatsu", "medical examination"],
    ["処方箋", "しょほうせん", "shohōsen", "prescription"]
  ],
  phrases: [
    ["昨日から熱があります", "きのうからねつがあります", "kinō kara netsu ga arimasu", "I've had a fever since yesterday"],
    ["咳が止まりません", "せきがとまりません", "seki ga tomarimasen", "I can't stop coughing"],
    ["吐き気がします", "はきけがします", "hakike ga shimasu", "I feel nauseous"],
    ["めまいがします", "めまいがします", "memai ga shimasu", "I feel dizzy"],
    ["ペニシリンのアレルギーがあります", "ぺにしりんのあれるぎーがあります", "penishirin no arerugī ga arimasu", "I'm allergic to penicillin"],
    ["この薬を飲んでいます", "このくすりをのんでいます", "kono kusuri o nonde imasu", "I'm taking this medicine"],
    ["旅行保険に入っています", "りょこうほけんにはいっています", "ryokō hoken ni haitte imasu", "I have travel insurance"],
    ["英語が話せるお医者さんはいますか", "えいごがはなせるおいしゃさんはいますか", "eigo ga hanaseru o-isha-san wa imasu ka", "Is there a doctor who speaks English?"],
    ["診断書をもらえますか", "しんだんしょをもらえますか", "shindansho o moraemasu ka", "Could I get a medical certificate?", "Useful for your insurance claim."],
    ["どのくらいで治りますか", "どのくらいでなおりますか", "dono kurai de naorimasu ka", "How long until it gets better?"]
  ],
  dialogue: {
    title: "Seeing a doctor",
    roles: { A: "Doctor", B: "You" },
    lines: [
      ["A", "今日はどうしましたか。", "きょうはどうしましたか", "kyō wa dō shimashita ka.", "What brings you here today?"],
      ["B", "昨日から熱があって、咳が止まりません。", "きのうからねつがあって、せきがとまりません", "kinō kara netsu ga atte, seki ga tomarimasen.", "I've had a fever since yesterday and I can't stop coughing."],
      ["A", "アレルギーはありますか。", "あれるぎーはありますか", "arerugī wa arimasu ka.", "Do you have any allergies?"],
      ["B", "ペニシリンのアレルギーがあります。", "ぺにしりんのあれるぎーがあります", "penishirin no arerugī ga arimasu.", "I'm allergic to penicillin."],
      ["A", "分かりました。風邪ですね。薬を出しますから、ゆっくり休んでください。", "わかりました。かぜですね。くすりをだしますから、ゆっくりやすんでください", "wakarimashita. kaze desu ne. kusuri o dashimasu kara, yukkuri yasunde kudasai.", "I see. It's a cold. I'll prescribe medicine, so please get plenty of rest."],
      ["B", "保険のために、診断書をもらえますか。", "ほけんのために、しんだんしょをもらえますか", "hoken no tame ni, shindansho o moraemasu ka.", "Could I get a medical certificate for my insurance?"],
      ["A", "はい、受付で渡します。", "はい、うけつけでわたします", "hai, uketsuke de watashimasu.", "Yes, we'll give it to you at reception."]
    ]
  }
});

JP.add({
  id: "traditional",
  title: "Traditional experiences",
  goal: "You book and take part in a tea ceremony, kimono rental or temple stay.",
  notes: [
    "Popular experiences: sadō (tea ceremony), kimono or yukata rental, zazen (sitting meditation), shukubō (staying at a temple, for example on Mt. Kōya), and calligraphy (shodō).",
    "In a tea ceremony you receive the bowl with your right hand, place it on your left palm, turn it a little so you don't drink from the front, and finish it in a few sips. Your host will guide you.",
    "Useful phrases for joining: 'taiken shitai desu' (I'd like to try / experience it) and 'shoshinsha demo daijōbu desu ka' (is it okay for beginners?).",
    "Before tea you often eat a sweet (wagashi) to balance the bitterness of matcha."
  ],
  tips: ["Book popular experiences ahead, especially in spring and autumn in Kyoto."],
  words: [
    ["茶道", "さどう", "sadō", "tea ceremony"],
    ["和菓子", "わがし", "wagashi", "Japanese sweets"],
    ["座禅", "ざぜん", "zazen", "sitting meditation"],
    ["宿坊", "しゅくぼう", "shukubō", "temple lodging"],
    ["書道", "しょどう", "shodō", "calligraphy"],
    ["体験", "たいけん", "taiken", "(hands-on) experience"],
    ["正座", "せいざ", "seiza", "kneeling sitting posture"],
    ["お茶碗", "おちゃわん", "o-chawan", "tea bowl"]
  ],
  phrases: [
    ["茶道を体験したいです", "さどうをたいけんしたいです", "sadō o taiken shitai desu", "I'd like to try a tea ceremony"],
    ["着物をレンタルしたいんですが", "きものをれんたるしたいんですが", "kimono o rentaru shitai n desu ga", "I'd like to rent a kimono..."],
    ["着付けもお願いできますか", "きつけもおねがいできますか", "kitsuke mo onegai dekimasu ka", "Can you help me put it on as well?"],
    ["正座ができません", "せいざができません", "seiza ga dekimasen", "I can't sit in seiza (kneeling)"],
    ["足を崩してもいいですか", "あしをくずしてもいいですか", "ashi o kuzushite mo ii desu ka", "May I sit more comfortably?"],
    ["お先にいただきます", "おさきにいただきます", "o-saki ni itadakimasu", "Excuse me for going first (before drinking)"],
    ["結構なお点前でした", "けっこうなおてまえでした", "kekkō na o-temae deshita", "That was a wonderful preparation (tea ceremony thanks)"],
    ["英語の説明はありますか", "えいごのせつめいはありますか", "eigo no setsumei wa arimasu ka", "Is there an explanation in English?"],
    ["何時間かかりますか", "なんじかんかかりますか", "nanjikan kakarimasu ka", "How many hours does it take?"]
  ],
  dialogue: {
    title: "A tea ceremony",
    roles: { A: "Tea teacher", B: "You" },
    lines: [
      ["A", "どうぞ、お菓子を先に召し上がってください。", "どうぞ、おかしをさきにめしあがってください", "dōzo, okashi o saki ni meshiagatte kudasai.", "Please, eat the sweet first."],
      ["B", "いただきます。きれいなお菓子ですね。", "いただきます。きれいなおかしですね", "itadakimasu. kirei na okashi desu ne.", "Thank you. What a beautiful sweet."],
      ["A", "お茶碗を右手で取って、左手にのせてください。", "おちゃわんをみぎてでとって、ひだりてにのせてください", "o-chawan o migite de totte, hidarite ni nosete kudasai.", "Take the bowl with your right hand and place it on your left hand."],
      ["B", "はい。少し回しますか。", "はい。すこしまわしますか", "hai. sukoshi mawashimasu ka.", "Okay. Do I turn it a little?"],
      ["A", "そうです。正面を避けて飲みます。", "そうです。しょうめんをさけてのみます", "sō desu. shōmen o sakete nomimasu.", "Yes. You drink avoiding the front."],
      ["B", "結構なお点前でした。", "けっこうなおてまえでした", "kekkō na o-temae deshita.", "That was a wonderful preparation."],
      ["A", "ありがとうございます。足を崩してもいいですよ。", "ありがとうございます。あしをくずしてもいいですよ", "arigatō gozaimasu. ashi o kuzushite mo ii desu yo.", "Thank you. You may sit more comfortably now."]
    ]
  }
});

JP.add({
  id: "daytrips",
  title: "Planning a day trip",
  goal: "You plan a day trip: tickets, connections, opening times and the way back.",
  notes: [
    "Classic day trips: Nikkō, Kamakura and Hakone from Tokyo; Nara, Himeji and Kobe from Osaka or Kyoto; Miyajima from Hiroshima.",
    "Regional passes (for example the Hakone Free Pass or the Kansai area passes) can save money. The national Japan Rail Pass got much more expensive in October 2023, so compare prices before you buy.",
    "Useful: 'kaeri no densha' (the train back), 'shūden' (last train), 'ōfuku kippu' (return ticket), 'fuyū pasu' (free pass), 'jikokuhyō' (timetable).",
    "Last trains in the countryside can be early. Check 'shūden wa nanji desu ka' before you set off."
  ],
  tips: ["Tourist information centres (kankō annaijo) at stations give free maps and can tell you the best route and pass."],
  words: [
    ["日帰り", "ひがえり", "higaeri", "day trip"],
    ["終電", "しゅうでん", "shūden", "last train"],
    ["時刻表", "じこくひょう", "jikokuhyō", "timetable"],
    ["往復切符", "おうふくきっぷ", "ōfuku kippu", "return ticket"],
    ["観光案内所", "かんこうあんないじょ", "kankō annaijo", "tourist information centre"],
    ["パス", "ぱす", "pasu", "(travel) pass"],
    ["乗り放題", "のりほうだい", "norihōdai", "unlimited rides"],
    ["帰り", "かえり", "kaeri", "the way back"]
  ],
  phrases: [
    ["日帰りで鎌倉に行きたいです", "ひがえりでかまくらにいきたいです", "higaeri de Kamakura ni ikitai desu", "I want to do a day trip to Kamakura"],
    ["お得なパスはありますか", "おとくなぱすはありますか", "o-toku na pasu wa arimasu ka", "Is there a pass that saves money?"],
    ["このパスで電車に乗り放題ですか", "このぱすででんしゃにのりほうだいですか", "kono pasu de densha ni norihōdai desu ka", "Can I ride trains as much as I like with this pass?"],
    ["帰りの電車は何時ですか", "かえりのでんしゃはなんじですか", "kaeri no densha wa nanji desu ka", "What time is the train back?"],
    ["終電は何時ですか", "しゅうでんはなんじですか", "shūden wa nanji desu ka", "What time is the last train?"],
    ["地図をもらえますか", "ちずをもらえますか", "chizu o moraemasu ka", "Could I have a map?"],
    ["一日で回れますか", "いちにちでまわれますか", "ichinichi de mawaremasu ka", "Can I see it all in one day?"],
    ["見どころはどこですか", "みどころはどこですか", "midokoro wa doko desu ka", "What are the highlights?"],
    ["往復切符をください", "おうふくきっぷをください", "ōfuku kippu o kudasai", "A return ticket, please"]
  ],
  dialogue: {
    title: "At the tourist information centre",
    roles: { A: "Information staff", B: "You" },
    lines: [
      ["B", "すみません、日帰りで箱根に行きたいんですが、お得なパスはありますか。", "すみません、ひがえりではこねにいきたいんですが、おとくなぱすはありますか", "sumimasen, higaeri de Hakone ni ikitai n desu ga, o-toku na pasu wa arimasu ka.", "Excuse me, I want to do a day trip to Hakone. Is there a pass that saves money?"],
      ["A", "箱根フリーパスがおすすめです。電車もバスも乗り放題です。", "はこねふりーぱすがおすすめです。でんしゃもばすものりほうだいです", "Hakone furī pasu ga osusume desu. densha mo basu mo norihōdai desu.", "I recommend the Hakone Free Pass. Unlimited trains and buses."],
      ["B", "一日で回れますか。", "いちにちでまわれますか", "ichinichi de mawaremasu ka.", "Can I see it all in one day?"],
      ["A", "見どころは多いですけど、朝早く出たら大丈夫ですよ。", "みどころはおおいですけど、あさはやくでたらだいじょうぶですよ", "midokoro wa ōi desu kedo, asa hayaku detara daijōbu desu yo.", "There are many highlights, but if you leave early it's fine."],
      ["B", "帰りの終電は何時ですか。", "かえりのしゅうでんはなんじですか", "kaeri no shūden wa nanji desu ka.", "What time is the last train back?"],
      ["A", "時刻表を確認しますね。少々お待ちください。", "じこくひょうをかくにんしますね。しょうしょうおまちください", "jikokuhyō o kakunin shimasu ne. shōshō omachi kudasai.", "I'll check the timetable. One moment please."]
    ]
  }
});

JP.add({
  id: "hostel",
  title: "Hostel and guesthouse life",
  goal: "You use the laundry, kitchen and shared spaces and chat with other guests.",
  notes: [
    "Coin laundries (koin randorī) are everywhere and many hostels have washing machines (sentakuki) and dryers (kansōki).",
    "Rubbish is sorted carefully in Japan: moeru gomi (burnable), moenai gomi (non-burnable), and bottles and cans (pettobotoru, kan, bin) separately. Follow the signs on the bins.",
    "Shared spaces: kyōyō kitchin (shared kitchen), raunji (lounge). Quiet hours are common: 'shōtō' means lights out.",
    "Labelling your food in a shared fridge with your name is normal."
  ],
  tips: ["Hostels are great for practising Japanese with staff and with Japanese travellers. Ask 'nihongo de hanashite mo ii desu ka' (may I speak Japanese with you?)."],
  words: [
    ["洗濯機", "せんたくき", "sentakuki", "washing machine"],
    ["乾燥機", "かんそうき", "kansōki", "dryer"],
    ["洗剤", "せんざい", "senzai", "detergent"],
    ["燃えるゴミ", "もえるごみ", "moeru gomi", "burnable rubbish"],
    ["燃えないゴミ", "もえないごみ", "moenai gomi", "non-burnable rubbish"],
    ["ペットボトル", "ぺっとぼとる", "pettobotoru", "plastic bottle"],
    ["冷蔵庫", "れいぞうこ", "reizōko", "fridge"],
    ["共用", "きょうよう", "kyōyō", "shared"]
  ],
  phrases: [
    ["洗濯機はどこですか", "せんたくきはどこですか", "sentakuki wa doko desu ka", "Where is the washing machine?"],
    ["洗剤はありますか", "せんざいはありますか", "senzai wa arimasu ka", "Is there detergent?"],
    ["乾燥機は何分ですか", "かんそうきはなんぷんですか", "kansōki wa nanpun desu ka", "How many minutes does the dryer run?"],
    ["このゴミはどこに捨てればいいですか", "このごみはどこにすてればいいですか", "kono gomi wa doko ni sutereba ii desu ka", "Where should I throw this rubbish away?"],
    ["キッチンを使ってもいいですか", "きっちんをつかってもいいですか", "kitchin o tsukatte mo ii desu ka", "May I use the kitchen?"],
    ["冷蔵庫に入れてもいいですか", "れいぞうこにいれてもいいですか", "reizōko ni irete mo ii desu ka", "May I put this in the fridge?"],
    ["日本語で話してもいいですか", "にほんごではなしてもいいですか", "nihongo de hanashite mo ii desu ka", "May I speak Japanese with you?"],
    ["どこから来ましたか", "どこからきましたか", "doko kara kimashita ka", "Where are you from?"],
    ["消灯は何時ですか", "しょうとうはなんじですか", "shōtō wa nanji desu ka", "What time is lights out?"]
  ],
  dialogue: {
    title: "Laundry day",
    roles: { A: "Hostel staff", B: "You" },
    lines: [
      ["B", "すみません、洗濯機を使いたいんですが。", "すみません、せんたくきをつかいたいんですが", "sumimasen, sentakuki o tsukaitai n desu ga.", "Excuse me, I'd like to use the washing machine."],
      ["A", "二階にあります。一回三百円です。", "にかいにあります。いっかいさんびゃくえんです", "nikai ni arimasu. ikkai sanbyaku en desu.", "It's on the second floor. 300 yen per load."],
      ["B", "洗剤はありますか。", "せんざいはありますか", "senzai wa arimasu ka.", "Is there detergent?"],
      ["A", "洗剤は自動で入りますよ。乾燥機は三十分百円です。", "せんざいはじどうではいりますよ。かんそうきはさんじゅっぷんひゃくえんです", "senzai wa jidō de hairimasu yo. kansōki wa sanjuppun hyaku en desu.", "Detergent is added automatically. The dryer is 100 yen for thirty minutes."],
      ["B", "このペットボトルはどこに捨てればいいですか。", "このぺっとぼとるはどこにすてればいいですか", "kono pettobotoru wa doko ni sutereba ii desu ka.", "Where should I throw away this plastic bottle?"],
      ["A", "キッチンの青いゴミ箱にお願いします。", "きっちんのあおいごみばこにおねがいします", "kitchin no aoi gomibako ni onegai shimasu.", "In the blue bin in the kitchen, please."]
    ]
  }
});

JP.add({
  id: "friends",
  title: "Making friends",
  goal: "You exchange contacts, make plans to meet again and keep in touch after the trip.",
  notes: [
    "LINE is the main messaging app in Japan; Instagram is also very popular. 'LINE kōkan shimasen ka' = shall we exchange LINE?",
    "Use the person's name + san until they suggest otherwise. Among young people, first name + chan or kun is common, but wait until they use it with you.",
    "Shared activities make friendships: karaoke, izakaya, festivals, sport. 'Kondo issho ni ... shimasen ka' = shall we ... together next time?",
    "After meeting, a short thank-you message is normal: 'Kyō wa arigatō! Tanoshikatta desu.'"
  ],
  tips: ["Language exchange meetups (gengo kōkan) in big cities are a great place to meet Japanese people who want to practise English."],
  words: [
    ["招待", "しょうたい", "shōtai", "invitation"],
    ["友達になる", "ともだちになる", "tomodachi ni naru", "to become friends"],
    ["言語交換", "げんごこうかん", "gengo kōkan", "language exchange"],
    ["また", "また", "mata", "again"],
    ["メッセージ", "めっせーじ", "messēji", "message"],
    ["送る", "おくる", "okuru", "to send"]
  ],
  phrases: [
    ["LINEを交換しませんか", "らいんをこうかんしませんか", "rain o kōkan shimasen ka", "Shall we exchange LINE?"],
    ["インスタをやっていますか", "いんすたをやっていますか", "insuta o yatte imasu ka", "Are you on Instagram?"],
    ["今度一緒にご飯を食べませんか", "こんどいっしょにごはんをたべませんか", "kondo issho ni gohan o tabemasen ka", "Shall we have dinner together sometime?"],
    ["いつが空いていますか", "いつがあいていますか", "itsu ga aite imasu ka", "When are you free?"],
    ["写真を送りますね", "しゃしんをおくりますね", "shashin o okurimasu ne", "I'll send you the photos"],
    ["今日はありがとう。楽しかったです", "きょうはありがとう。たのしかったです", "kyō wa arigatō. tanoshikatta desu", "Thanks for today. It was fun"],
    ["オランダに来たら、連絡してください", "おらんだにきたら、れんらくしてください", "Oranda ni kitara, renraku shite kudasai", "If you come to the Netherlands, let me know"],
    ["また会いたいです", "またあいたいです", "mata aitai desu", "I'd like to see you again"],
    ["友達になってくれてありがとう", "ともだちになってくれてありがとう", "tomodachi ni natte kurete arigatō", "Thanks for being my friend"]
  ],
  dialogue: {
    title: "After a language exchange",
    roles: { A: "Riko", B: "You" },
    lines: [
      ["A", "今日は楽しかったです！", "きょうはたのしかったです", "kyō wa tanoshikatta desu!", "Today was fun!"],
      ["B", "私もです。LINEを交換しませんか。", "わたしもです。らいんをこうかんしませんか", "watashi mo desu. rain o kōkan shimasen ka.", "Me too. Shall we exchange LINE?"],
      ["A", "いいですよ。これが私のQRコードです。", "いいですよ。これがわたしのきゅーあーるこーどです", "ii desu yo. kore ga watashi no kyū-āru kōdo desu.", "Sure. This is my QR code."],
      ["B", "ありがとう。今度一緒にご飯を食べませんか。", "ありがとう。こんどいっしょにごはんをたべませんか", "arigatō. kondo issho ni gohan o tabemasen ka.", "Thanks. Shall we have dinner together sometime?"],
      ["A", "ぜひ！いつが空いていますか。", "ぜひ。いつがあいていますか", "zehi! itsu ga aite imasu ka.", "I'd love to! When are you free?"],
      ["B", "金曜日の夜はどうですか。", "きんようびのよるはどうですか", "kin'yōbi no yoru wa dō desu ka.", "How about Friday evening?"],
      ["A", "大丈夫です。じゃあ、また連絡しますね。", "だいじょうぶです。じゃあ、またれんらくしますね", "daijōbu desu. jā, mata renraku shimasu ne.", "That works. I'll message you then."]
    ]
  }
});

JP.add({
  id: "nightlife",
  title: "Street food, karaoke and nights out",
  goal: "You order at food stalls, book a karaoke room and get home safely at night.",
  notes: [
    "Yatai (food stalls) are famous in Fukuoka; elsewhere you'll find stalls at festivals and markets. Standing bars (tachinomi) and small bars in alleys (yokochō) are cheap and friendly.",
    "Karaoke is in private rooms, paid per person per 30 minutes or as a flat 'free time' rate, often with a drink order or all-you-can-drink.",
    "Most trains stop around midnight. After that, taxis are expensive; some people wait for the first train (shihatsu) in karaoke or a manga café.",
    "In nightlife areas, avoid touts (kyakuhiki) who invite you into bars; overcharging scams are known in some districts."
  ],
  tips: ["The phrase 'hitori desu kedo, ii desu ka' (I'm alone, is that okay?) opens the door to small counter bars."],
  words: [
    ["屋台", "やたい", "yatai", "food stall"],
    ["立ち飲み", "たちのみ", "tachinomi", "standing bar"],
    ["横丁", "よこちょう", "yokochō", "alley (of small bars)"],
    ["始発", "しはつ", "shihatsu", "first train"],
    ["フリータイム", "ふりーたいむ", "furī taimu", "flat-rate time (karaoke)"],
    ["客引き", "きゃくひき", "kyakuhiki", "tout"],
    ["一人", "ひとり", "hitori", "alone / one person"]
  ],
  phrases: [
    ["一人ですけど、いいですか", "ひとりですけど、いいですか", "hitori desu kedo, ii desu ka", "I'm by myself, is that okay?"],
    ["カラオケ、二人で一時間お願いします", "からおけ、ふたりでいちじかんおねがいします", "karaoke, futari de ichijikan onegai shimasu", "Karaoke, two people for one hour, please"],
    ["延長できますか", "えんちょうできますか", "enchō dekimasu ka", "Can we extend (the time)?"],
    ["リモコンの使い方を教えてください", "りもこんのつかいかたをおしえてください", "rimokon no tsukaikata o oshiete kudasai", "Please show me how to use the remote"],
    ["これは何の串ですか", "これはなんのくしですか", "kore wa nan no kushi desu ka", "What kind of skewer is this?"],
    ["始発は何時ですか", "しはつはなんじですか", "shihatsu wa nanji desu ka", "What time is the first train?"],
    ["チャージ料はありますか", "ちゃーじりょうはありますか", "chāji-ryō wa arimasu ka", "Is there a cover charge?"],
    ["大丈夫です、行きません", "だいじょうぶです、いきません", "daijōbu desu, ikimasen", "No thanks, I'm not going (to a tout)"],
    ["もう一杯ください", "もういっぱいください", "mō ippai kudasai", "One more drink, please"]
  ],
  dialogue: {
    title: "Karaoke night",
    roles: { A: "Karaoke staff", B: "You" },
    lines: [
      ["A", "いらっしゃいませ。何名様ですか。", "いらっしゃいませ。なんめいさまですか", "irasshaimase. nanmei-sama desu ka.", "Welcome. How many people?"],
      ["B", "三人です。一時間お願いします。", "さんにんです。いちじかんおねがいします", "sannin desu. ichijikan onegai shimasu.", "Three people. One hour, please."],
      ["A", "ワンドリンク制です。飲み放題もありますが、いかがですか。", "わんどりんくせいです。のみほうだいもありますが、いかがですか", "wan dorinku sei desu. nomihōdai mo arimasu ga, ikaga desu ka.", "Everyone orders at least one drink. We also have all-you-can-drink, would you like that?"],
      ["B", "ワンドリンクでいいです。リモコンの使い方を教えてください。", "わんどりんくでいいです。りもこんのつかいかたをおしえてください", "wan dorinku de ii desu. rimokon no tsukaikata o oshiete kudasai.", "One drink each is fine. Please show us how to use the remote."],
      ["A", "英語の画面にもできますよ。十分前にお電話します。", "えいごのがめんにもできますよ。じゅっぷんまえにおでんわします", "eigo no gamen ni mo dekimasu yo. juppun mae ni o-denwa shimasu.", "You can switch the screen to English. We'll call the room ten minutes before the end."],
      ["B", "延長できますか。", "えんちょうできますか", "enchō dekimasu ka.", "Can we extend?"],
      ["A", "はい、そのお電話の時に言ってください。", "はい、そのおでんわのときにいってください", "hai, sono o-denwa no toki ni itte kudasai.", "Yes, just tell us when we call."]
    ]
  }
});

JP.add({
  id: "disruptions",
  title: "Typhoons, cancellations and changes",
  goal: "You handle cancelled trains, changed bookings and bad weather.",
  notes: [
    "Typhoons and heavy snow can stop trains and flights. Words to know: unkyū (cancelled service), kekkō (flight cancelled), chien (delay), keihō (weather warning), chūihō (advisory).",
    "Railway companies refund (haraimodoshi) or change unused tickets when trains are cancelled. Go to the ticket office (midori no madoguchi at JR) with your ticket.",
    "Hotels and ryokan may let you change dates for weather; ask politely with -te moraemasu ka.",
    "Japan's weather agency (JMA) publishes warnings, also in English. The Safety tips app from the Japan Tourism Agency sends alerts in English."
  ],
  tips: ["Install the Safety tips app before your trip. It gives earthquake, tsunami and weather alerts in English."],
  words: [
    ["運休", "うんきゅう", "unkyū", "service cancelled (trains)"],
    ["欠航", "けっこう", "kekkō", "flight cancelled"],
    ["遅延", "ちえん", "chien", "delay"],
    ["警報", "けいほう", "keihō", "warning"],
    ["払い戻し", "はらいもどし", "haraimodoshi", "refund"],
    ["振替輸送", "ふりかえゆそう", "furikae yusō", "alternative transport"],
    ["みどりの窓口", "みどりのまどぐち", "midori no madoguchi", "JR ticket office"],
    ["キャンセル料", "きゃんせるりょう", "kyanseru-ryō", "cancellation fee"]
  ],
  phrases: [
    ["電車が運休になりました", "でんしゃがうんきゅうになりました", "densha ga unkyū ni narimashita", "The train has been cancelled"],
    ["払い戻しできますか", "はらいもどしできますか", "haraimodoshi dekimasu ka", "Can I get a refund?"],
    ["次の電車に変更できますか", "つぎのでんしゃにへんこうできますか", "tsugi no densha ni henkō dekimasu ka", "Can I change to the next train?"],
    ["振替輸送はありますか", "ふりかえゆそうはありますか", "furikae yusō wa arimasu ka", "Is there alternative transport?"],
    ["台風が来るそうです", "たいふうがくるそうです", "taifū ga kuru sō desu", "I heard a typhoon is coming"],
    ["予約の日にちを変えてもらえますか", "よやくのひにちをかえてもらえますか", "yoyaku no hinichi o kaete moraemasu ka", "Could you change the date of my booking?"],
    ["キャンセル料はかかりますか", "きゃんせるりょうはかかりますか", "kyanseru-ryō wa kakarimasu ka", "Is there a cancellation fee?"],
    ["いつ動きますか", "いつうごきますか", "itsu ugokimasu ka", "When will it run again?"],
    ["飛行機が欠航になりました", "ひこうきがけっこうになりました", "hikōki ga kekkō ni narimashita", "My flight was cancelled"]
  ],
  dialogue: {
    title: "Shinkansen cancelled by a typhoon",
    roles: { A: "Ticket office clerk", B: "You" },
    lines: [
      ["B", "すみません、台風で新幹線が運休になったんですが。", "すみません、たいふうでしんかんせんがうんきゅうになったんですが", "sumimasen, taifū de shinkansen ga unkyū ni natta n desu ga.", "Excuse me, my shinkansen was cancelled because of the typhoon."],
      ["A", "大変申し訳ございません。払い戻しか、明日の新幹線への変更ができます。", "たいへんもうしわけございません。はらいもどしか、あしたのしんかんせんへのへんこうができます", "taihen mōshiwake gozaimasen. haraimodoshi ka, ashita no shinkansen e no henkō ga dekimasu.", "We're very sorry. You can get a refund or change to tomorrow's shinkansen."],
      ["B", "明日の朝の新幹線に変更できますか。", "あしたのあさのしんかんせんにへんこうできますか", "ashita no asa no shinkansen ni henkō dekimasu ka.", "Can I change to tomorrow morning's shinkansen?"],
      ["A", "はい。九時の便でよろしいですか。", "はい。くじのびんでよろしいですか", "hai. kuji no bin de yoroshii desu ka.", "Yes. Is the nine o'clock one all right?"],
      ["B", "はい。手数料はかかりますか。", "はい。てすうりょうはかかりますか", "hai. tesūryō wa kakarimasu ka.", "Yes. Is there a fee?"],
      ["A", "いいえ、かかりません。", "いいえ、かかりません", "iie, kakarimasen.", "No, there isn't."]
    ]
  }
});

JP.add({
  id: "adv-review-4",
  review: true,
  title: "Review: Advanced 4",
  goal: "You handle a full travel scenario from arrival to a changed plan, mostly without help.",
  notes: [
    "Review module: the exercises draw mostly on modules 81 to 89.",
    "These are the situations where Japanese helps most when English isn't available: airports, rentals, doctors, cancellations.",
    "New: a few phrases to stay calm and in control when something goes wrong."
  ],
  tips: ["Practise the conversation in the Recall style of the narrator: hear the English, answer in Japanese."],
  words: [
    ["落ち着く", "おちつく", "ochitsuku", "to calm down"],
    ["助かる", "たすかる", "tasukaru", "to be a great help / saved"]
  ],
  phrases: [
    ["助かりました", "たすかりました", "tasukarimashita", "That was a big help"],
    ["ちょっと待ってください、調べます", "ちょっとまってください、しらべます", "chotto matte kudasai, shirabemasu", "Wait a moment, I'll look it up"],
    ["メモしてもいいですか", "めもしてもいいですか", "memo shite mo ii desu ka", "May I write it down?"],
    ["ここに書いてもらえますか", "ここにかいてもらえますか", "koko ni kaite moraemasu ka", "Could you write it here?"]
  ],
  dialogue: {
    title: "A day that didn't go as planned",
    roles: { A: "People you meet", B: "You" },
    lines: [
      ["A", "申し訳ございません。台風の影響で、バスは運休です。", "もうしわけございません。たいふうのえいきょうで、ばすはうんきゅうです", "mōshiwake gozaimasen. taifū no eikyō de, basu wa unkyū desu.", "We're very sorry. Because of the typhoon, the bus is cancelled."],
      ["B", "そうですか。振替輸送はありますか。", "そうですか。ふりかえゆそうはありますか", "sō desu ka. furikae yusō wa arimasu ka.", "I see. Is there alternative transport?"],
      ["A", "電車で行けます。ここに行き方を書きますね。", "でんしゃでいけます。ここにいきかたをかきますね", "densha de ikemasu. koko ni ikikata o kakimasu ne.", "You can go by train. I'll write the route here."],
      ["B", "助かりました。ありがとうございます。", "たすかりました。ありがとうございます", "tasukarimashita. arigatō gozaimasu.", "That's a big help. Thank you."],
      ["A", "旅館です。到着が遅くなりますか。", "りょかんです。とうちゃくがおそくなりますか", "ryokan desu. tōchaku ga osoku narimasu ka.", "This is the ryokan. Will you arrive late?"],
      ["B", "はい、電車が遅れているんです。八時ごろ着くと思います。", "はい、でんしゃがおくれているんです。はちじごろつくとおもいます", "hai, densha ga okurete iru n desu. hachiji goro tsuku to omoimasu.", "Yes, the train is delayed. I think I'll arrive around eight."],
      ["A", "大丈夫ですよ。夕食はお部屋にご用意しておきます。", "だいじょうぶですよ。ゆうしょくはおへやにごよういしておきます", "daijōbu desu yo. yūshoku wa o-heya ni go-yōi shite okimasu.", "That's fine. We'll have dinner ready in your room."],
      ["B", "ありがとうございます。助かります。", "ありがとうございます。たすかります", "arigatō gozaimasu. tasukarimasu.", "Thank you. That really helps."]
    ]
  }
});
