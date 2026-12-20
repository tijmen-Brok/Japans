# Japanese for the trip (旅の日本語)

A free, offline app for learning to **speak and understand** Japanese before a trip to Japan.
100 modules, Japanese ↔ English, with audio, speech practice, role-play conversations and a hands-free narrator.

## Starting the app

1. Open the folder `Documents\Japans learning app`.
2. Double-click `index.html`. It opens in your browser.
   **Use Microsoft Edge** for the best Japanese voices (Nanami and Keita sound natural). Chrome also works.
3. Optional but recommended: go to **Settings → Connect save folder** and choose this same folder.
   Your progress is then also saved to `progress.json` here, so you won't lose it if you clear your browser.
   The browser asks for permission again after a restart; just click *Allow*.

No account, no installation, no internet needed, except for the **speech recognition** (the microphone check in *Speak* and *Conversation*), which uses the browser's online service. Without internet you grade yourself with the buttons.

## How a module works

Every module has six steps:

| Tab | What you do |
|---|---|
| Warm-up | A quick review of earlier modules (weakest items first) |
| Learn | New words and phrases with notes, tips and audio |
| Listen | Hear Japanese, pick the meaning (**80%** needed) |
| Speak | See English, say it in Japanese (**70%** needed) |
| Conversation | Role-play the dialogue, switch roles, use the microphone |
| Narrate | Let the app read everything aloud while you repeat |

When Listen ≥ 80% and Speak ≥ 70%, the module is done and the next one unlocks.
Medals: **bronze** = done, **silver** = also did the conversation, **gold** = every item at memory level 3 or higher.

### The course
- **Basics 1 to 5** (modules 1–50): sounds, greetings, numbers, shopping, food, trains, hotels, verbs, real conversations.
- **Advanced 1 to 5** (modules 51–100): casual Japanese, announcements and signs, opinions and plans, travel scenarios (airport, doctor, ryokan, nightlife, disruptions), Kansai dialect, storytelling and saying goodbye.
- Every 10th module is a review module.

## Daily lessons (300 days: 1,473 sentences and 5,100 words)
Next to the modules there are **300 daily lessons**. They build up step by step in **60 grammar steps of 5 days each**, from “水です。 It's water.” to real conversations at the hotel, the restaurant and in an emergency. Each day takes about 15 minutes and has two clearly separated parts:

- **🗣 Sentences to say (the main part):** 5 short, useful sentences with audio, kana, romaji, meaning and a word-by-word explanation, plus a short grammar note for the step.
- **👂 Words to recognise:** 17 common words you only need to understand, not say.

The day runs: **Review** (sentences from 1, 2, 4, 7, 14 and 30 days back, words from 1, 3, 7, 14 and 30 days back, plus anything due) → **Sentences** → **Words** → **🎧 Conversation** → **Practice** (1. say it after me, 2. pick the right Japanese, 3. say it from memory, 4. recognise 8 words). **70%** finishes the day and opens the next one. There is also **Dictation** and **Extra examples** (harder real sentences with the day's words).

- **🎧 Conversation:** every step has a short real-life dialogue (60 in total: kiosk, taxi, onsen, pharmacy, ryokan and more) that uses the step's grammar. On day 1 of a step you read along; on days 2–5 you listen first without the text. Then 2 questions check that you understood, and in the **role-play** you play your own part out loud while the app speaks the other person.
- **🏁 Step test:** on the last day of each step, 11 questions on all 25 sentences of the step (4 by ear, 4 to recognise, 3 to say from memory). The best score shows in the list of 60 steps.
- **Speed:** the Slow / Learner / Natural switch changes how fast Japanese is spoken everywhere in the app. Use Natural once Learner feels easy, because people in Japan won't slow down.

Sources: the sentences were written for this app and checked; readings made with kuromoji and corrected by hand where needed. Word explanations and the daily words come from JMdict (EDRDG, CC BY-SA 4.0), ordered by spoken frequency (FrequencyWords, CC BY-SA 4.0). Extra examples from Tatoeba (CC BY 2.0 FR).

## Other parts of the app
- **Daily review**: spaced repetition. Words come back after 1, 2, 4, 8, 16 and 35 days. A few minutes a day is the most effective habit.
- **Words**: search all words and phrases, practise 15 at a time.
- **Toolkit**:
  - *Kana chart*: hiragana and katakana with audio and a quiz.
  - *Dictation*: hear Japanese and type it in romaji or kana.
  - *Pronunciation lab*: record yourself and compare with the example, or shadow along.
  - *Survival card*: the 30 most useful phrases and emergency numbers on one printable A4 page.
  - *Map of the course*: places from the modules on a map of Japan.
  - *Loanwords*: 104 katakana words from English (and Dutch, like ビール and コーヒー): the 7 sound rules, word lists for food, travel, shops and conversation, false friends such as マンション (apartment) and バイキング (buffet), practice and 20 trip sentences.
  - *Read the signs*: 39 drawn Japanese signs (exits, toilets, push/pull, open/closed, no smoking, ticket gates, taxi light, sold out…) with meaning and where you see them, plus a quiz.
  - *Numbers by ear*: hear prices, times, platforms, room numbers, people and dates and type the number.
  - *On your phone*: how to use the app on a phone, also offline.
- **Narrator**: hands-free listening (repeat mode or recall mode), with adjustable pauses. Choose the narrator voice, let a second voice take turns (good listening practice), and set pitch and speed. For more voices: use Edge (natural voices such as Nanami and Keita) or add Japanese voices in Windows under Settings › Time & language › Speech.
- **Progress**: streak, practice per day, parts finished and memory levels.
- **Resources**: free courses from NHK and the Japan Foundation, plus official travel links.

## Handy extras
- **Show to someone**: in Learn and Words, the ⤢ button next to a phrase shows it full screen, so you can show it to staff or a taxi driver. On the survival card, tap the Japanese.
- **Trip countdown**: set your departure date in Settings. The course page then shows the days left and how many modules a week you need.
- **Keyboard**: in quizzes press 1–4 to answer, R to replay the audio and Enter or N for the next question.

## Tips
- **Windows Japanese voice**: if the app can't find a Japanese voice, go to Windows *Settings → Time & language → Language & region → Add a language → Japanese* and include *Text-to-speech*. In Edge, the online "Natural" voices appear automatically.
- **Microphone**: allow microphone access when the browser asks. If you blocked it, click the lock icon in the address bar.
- **Speed**: change the speech speed and voice in Settings.
- **Romaji and kana**: you can hide romaji in Settings once you start reading kana.
- **Backups**: Settings → Export progress saves a file you can import again later or on another computer.

## Adding your own modules
Open `modules/my-modules.js` in a text editor (Notepad works). It contains a commented example.
Copy the example, change the id, title, words and phrases, save, and reload the app. Your modules appear at the end of the course.

Format of a word: `["日本語", "にほんご", "nihongo", "Japanese language"]`
Format of a phrase: `["駅はどこですか", "えきはどこですか", "eki wa doko desu ka", "Where is the station?", "optional note"]`

## Files
| File | Contents |
|---|---|
| `index.html` | The app, open this |
| `app.js`, `app.css`, `core.js` | Program code and layout |
| `modules/basics-1.js` … `basics-5.js` | Modules 1–50 |
| `modules/advanced-1.js` … `advanced-5.js` | Modules 51–100 |
| `modules/my-modules.js` | Your own modules |
| `modules/daily-words.js` | The 5,100 words of the daily lessons |
| `modules/daily-sentences.js` | The 60 steps and 1,473 sentences of the daily lessons |
| `modules/loanwords.js` | Loanwords: rules, word lists, false friends and sentences |
| `japans-app-phone.html` | The whole app in one file, for your phone (works offline) |
| `progress.json` | Your saved progress (after you connect the folder) |

## Troubleshooting
| Problem | Fix |
|---|---|
| No sound | Check the volume, try another voice in Settings, or use Edge. |
| "Speech recognition needs an internet connection" | Connect to the internet, or use *Show answer* and grade yourself. |
| Progress gone | Settings → Connect save folder, or Import progress from your export file. |
| Page looks broken after an update | Press Ctrl+F5 to reload without cache. |

Facts about travel rules (tax-free shopping, emergency numbers, luggage rules) were checked in December 2026. Rules can change, so check official sources before you travel.

## On your phone
Copy **japans-app-phone.html** to your phone (OneDrive, Google Drive, USB cable or mail it to yourself) and open it in Chrome on Android. On an iPhone, use the online version instead. Progress on the phone stays on the phone; use Export/Import progress in Settings to move it. Install a Japanese voice for audio: Android › Text-to-speech › Speech Services by Google › Japanese; iPhone › Accessibility › Spoken Content › Voices › Japanese. The microphone needs an internet connection.
