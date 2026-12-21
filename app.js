/* Japanese for the trip: offline learning app.
   Runs from index.html in Chrome or Edge. No server, no account.
   Progress lives in the browser (localStorage) and, if you connect it,
   in progress.json inside your "Japans learning app" folder. */
{
"use strict";

// ---------- helpers ----------
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DAY = 86400000;
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const dayKey = t => { const d = new Date(t); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
function toast(msg) { const t = $("#toast"); toast.at = Date.now(); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2600); }

// Test builds keep their own progress, so testing never touches real progress
const ENV = document.documentElement.dataset.env || "";
const KEY = "jp-trip-progress-v1" + (ENV === "test" ? "-test" : "");
// ---------- your name: lessons that say "I'm ..." use the learner's own name ----------
const ME = (() => { let st = {}; try { st = (JSON.parse(localStorage.getItem(KEY)) || {}).settings || {}; } catch (e) { }
  return { en: st.myName || "Tijmen", ka: st.myKana || "テイメン", ro: st.myRomaji || "Teimen" }; })();
if (ME.en !== "Tijmen" || ME.ka !== "テイメン" || ME.ro !== "Teimen") {
  const hk = ME.ka.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const fix = v => typeof v === "string" ? v.replace(/テイメン/g, ME.ka).replace(/ていめん/g, hk).replace(/Teimen/g, ME.ro).replace(/tei-men/g, ME.ro.toLowerCase()).replace(/Tijmen/g, ME.en)
    : Array.isArray(v) ? v.map(fix) : v && typeof v === "object" ? (Object.keys(v).forEach(k => { v[k] = fix(v[k]); }), v) : v;
  JP.modules.forEach(m => ["notes", "words", "phrases", "dialogue"].forEach(k => { if (m[k]) m[k] = fix(m[k]); }));
}

// ---------- data ----------
const MODS = JP.modules;
const ITEMS = [];          // every word and phrase
const BYKEY = {};
for (const m of MODS) {
  const push = (arr, kind) => arr.forEach(r => {
    const it = { key: m.id + "|" + kind[0] + "|" + r[0], mod: m, kind, jp: r[0], kana: r[1] || r[0], romaji: r[2] || "", en: r[3] || "", note: r[4] || "" };
    if (BYKEY[it.key]) return;
    BYKEY[it.key] = it; ITEMS.push(it);
  });
  push(m.words, "word");
  push(m.phrases, "phrase");
  m.items = ITEMS.filter(i => i.mod === m);
}
const modById = id => MODS.find(m => m.id === id);

// ---------- progress state ----------
const INTERVALS = [0, 1, 2, 4, 8, 16, 35]; // days per box (0-6)
const DEFAULTS = { rate: 0.9, voice: "", enVoice: "", narrVoice: "", narrVoice2: "", narrAlt: false, pitch: 1, narrRate: 1, romaji: true, kana: true, unlockAll: true, pause: 3, repeats: 1, narrEnglish: true, narrMode: "repeat" };
function fresh() { return { v: 1, items: {}, mods: {}, days: {}, settings: { ...DEFAULTS }, updated: 0 }; }
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { S = fresh(); }
const openAll = st => { if (!st.openV2) { st.unlockAll = true; st.openV2 = true; } return st; };
S.settings = openAll({ ...DEFAULTS, ...(S.settings || {}) });
S.items = S.items || {}; S.mods = S.mods || {}; S.days = S.days || {};

function save() {
  S.updated = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
  folderSaveSoon();
  updateBadge();
}
const ist = key => S.items[key] || (S.items[key] = { box: 0, due: 0, right: 0, wrong: 0, seen: 0 });
const mst = id => S.mods[id] || (S.mods[id] = { listen: 0, speak: 0, convo: false, done: false, warm: "" });

// weak points: items, sounds, number types and exercise types that often go wrong.
// An item or sound counts as mastered after 3 correct answers in a row.
const weakState = () => { const W = S.weak || (S.weak = {}); W.items = W.items || {}; W.sounds = W.sounds || {}; W.types = W.types || {}; return W; };
function noteWeak(item, quality) {
  const W = weakState(), w = W.items[item.key];
  if (quality < 2) { const x = w || (W.items[item.key] = { n: 0, ok: 0 }); x.n++; x.ok = 0; x.at = Date.now(); }
  else if (w) {
    const k = dayKey(Date.now()); if (w.day !== k) { w.day = k; w.td = 0; }
    if ((w.td || 0) >= 2) return; // at most 2 steps a day, so mastery is spread over at least two days
    w.td = (w.td || 0) + 1; w.ok++;
    if (w.ok >= 3) { delete W.items[item.key]; W.mastered = (W.mastered || 0) + 1; setTimeout(() => toast(`Mastered: ${item.jp}`), 400); } }
}
function noteType(type, ok) {
  const W = weakState(), a = W.types[type] || (W.types[type] = []);
  a.push(ok ? 1 : 0); if (a.length > 20) a.shift();
}
function weakItems(n = 10) {
  const W = weakState();
  return Object.entries(W.items).filter(([k]) => BYKEY[k]).sort((a, b) => (b[1].n - b[1].ok) - (a[1].n - a[1].ok) || (b[1].at || 0) - (a[1].at || 0)).slice(0, n).map(([k]) => BYKEY[k]);
}
function grade(item, quality) { // quality: 0 wrong, 1 almost, 2 right
  noteWeak(item, quality);
  const st = ist(item.key);
  st.seen++;
  if (quality === 2) { st.right++; st.box = Math.min(6, st.box + 1); }
  else if (quality === 1) { st.box = Math.max(1, st.box); }
  else { st.wrong++; st.box = Math.max(0, st.box - 2); }
  st.due = today() + INTERVALS[st.box] * DAY;
  st.last = Date.now();
  const k = dayKey(Date.now());
  S.days[k] = (S.days[k] || 0) + 1;
  save();
}
const isSeen = it => !!S.items[it.key] && S.items[it.key].seen > 0;
const isDue = it => isSeen(it) && S.items[it.key].due <= today();
const boxOf = it => (S.items[it.key] || {}).box || 0;
function streak() {
  let n = 0, t = today();
  if (!S.days[dayKey(t)]) t -= DAY; // today not practiced yet: count up to yesterday
  while (S.days[dayKey(t)]) { n++; t -= DAY; }
  return n;
}
function modMastery(m) {
  if (!m.items.length) return 0;
  return Math.round(100 * m.items.reduce((s, i) => s + Math.min(boxOf(i), 4) / 4, 0) / m.items.length);
}
function medal(m) {
  const s = mst(m.id);
  if (!s.done) return "";
  if (s.convo && m.items.every(i => boxOf(i) >= 3)) return "gold";
  if (s.convo || !m.dialogue) return "silver";
  return "bronze";
}
function unlocked(m) {
  if (S.settings.unlockAll || m.nr === 1) return true;
  const prev = MODS[m.nr - 2];
  return mst(prev.id).done || mst(m.id).done;
}
function currentModule() { return MODS.find(m => !mst(m.id).done && unlocked(m)) || MODS[MODS.length - 1]; }
function dueItems() { return ITEMS.concat(DWORDS, SITEMS, LITEMS, typeof CITEMS === "undefined" ? [] : CITEMS).filter(isDue).sort((a, b) => S.items[a.key].due - S.items[b.key].due || boxOf(a) - boxOf(b)); }
function updateBadge() { const n = dueItems().length; $("#dueBadge").textContent = n ? String(n) : ""; }

// ---------- speech: text to speech ----------
const synth = window.speechSynthesis;
let jaVoices = [], enVoices = [];
function loadVoices() {
  if (!synth) return;
  const all = synth.getVoices();
  jaVoices = all.filter(v => /^ja(-|_|$)/i.test(v.lang));
  enVoices = all.filter(v => /^en(-|_|$)/i.test(v.lang));
  // prefer natural / online voices (Edge "Microsoft Nanami Online (Natural)", Chrome "Google 日本語")
  const rank = v => (/natural|online|google/i.test(v.name) ? 0 : 1);
  jaVoices.sort((a, b) => rank(a) - rank(b)); enVoices.sort((a, b) => rank(a) - rank(b));
}
if (synth) { loadVoices(); synth.onvoiceschanged = () => { loadVoices(); if (location.hash === "#settings") route(); }; }
const pickVoice = (list, name) => list.find(v => v.name === name) || list[0] || null;
const VOICE_INFO = { nanami: "female", keita: "male", aoi: "female", daichi: "male", mayu: "female", naoki: "male", shiori: "female", haruka: "female", ayumi: "female", ichiro: "male", sayaka: "female", kyoko: "female", otoya: "male", hattori: "male", "o-ren": "female", "google": "female" };
function voiceLabel(v) {
  const k = Object.keys(VOICE_INFO).find(k => v.name.toLowerCase().includes(k));
  const nat = /natural|online|google|premium|enhanced/i.test(v.name);
  return v.name.replace(/^Microsoft /, "").replace(/ - Japanese \(Japan\)| \(Natural\)| Online/g, "") + (k ? " · " + VOICE_INFO[k] : "") + (nat ? " · natural" : v.localService ? "" : " · online");
}

// Text to read aloud: kanji gives the speech engine context, but very short kanji words
// can be read the wrong way (一日, 十分, 中), so those are read from kana.
function sayText(it) {
  const jp = it.jp.replace(/〇〇/g, "");
  if (/[\u4e00-\u9faf]/.test(jp) && jp.replace(/[。、！？!?…\s]/g, "").length <= 3) return it.kana;
  return jp;
}
let speakToken = 0;
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function speak(text, opt = {}) {
  return new Promise(resolve => {
    if (!synth) { resolve(false); return; }
    const u = new SpeechSynthesisUtterance(text);
    const en = opt.lang === "en";
    u.lang = en ? "en-US" : "ja-JP";
    const v = en ? pickVoice(enVoices, S.settings.enVoice) : pickVoice(jaVoices, opt.voice || S.settings.voice);
    if (v) u.voice = v;
    u.rate = (opt.rate || 1) * (en ? 1 : S.settings.rate) * (opt.narr ? (S.settings.narrRate || 1) : 1);
    u.pitch = (opt.pitch || 1) * (en ? 1 : (S.settings.pitch || 1));
    let done = false;
    const fin = ok => { if (!done) { done = true; clearTimeout(guard); resolve(ok); } };
    u.onend = () => fin(true); u.onerror = () => fin(false);
    // safety net: some engines never fire onend
    const guard = setTimeout(() => fin(true), 2500 + text.length * 450 / u.rate);
    // iOS can drop an utterance that comes right after cancel(): give it a moment
    if (IOS) setTimeout(() => synth.speak(u), 80); else synth.speak(u);
  });
}
function sayItem(it, slow) { synth && synth.cancel(); return speak(sayText(it), { rate: slow ? 0.7 : 1 }); }
function sayLine(jp, slow, pitch) { synth && synth.cancel(); return speak(jp, { rate: slow ? 0.7 : 1, pitch }); }

// ---------- speech: recognition ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(onInterim) {
  return new Promise((resolve, reject) => {
    if (!SR) { reject(new Error("unsupported")); return; }
    synth && synth.cancel();
    const r = new SR();
    r.lang = "ja-JP"; r.interimResults = true; r.maxAlternatives = 5; r.continuous = true;
    let finals = [], alts = [], last = "", quiet = null, ended = false;
    const hard = setTimeout(() => { try { r.stop(); } catch (e) { } }, 12000);
    r.onresult = e => {
      let interim = "";
      for (let k = e.resultIndex; k < e.results.length; k++) {
        const res = e.results[k];
        if (res.isFinal) { finals.push(res[0].transcript); if (!alts.length) alts = Array.from(res).map(x => x.transcript); }
        else interim += res[0].transcript;
      }
      last = finals.join("") + interim;
      onInterim && onInterim(last);
      // stop after a short silence once something was heard
      clearTimeout(quiet); quiet = setTimeout(() => { try { r.stop(); } catch (e) { } }, 1300);
    };
    r.onerror = e => { if (e.error === "aborted" || (e.error === "no-speech" && last)) return; ended = true; clearTimeout(hard); clearTimeout(quiet); reject(new Error(e.error || "error")); };
    r.onend = () => {
      clearTimeout(hard); clearTimeout(quiet); if (ended) return;
      const out = [];
      const full = finals.join("");
      if (full) out.push(full);
      if (finals.length === 1) alts.forEach(x => out.includes(x) || out.push(x));
      if (!out.length && last) out.push(last);
      resolve(out);
    };
    setTimeout(() => { try { r.start(); } catch (e) { reject(e); } }, 150);
    listen.stop = () => { try { r.stop(); } catch (e) { } };
  });
}
const norm = s => String(s || "").normalize("NFKC").toLowerCase()
  .replace(/[\s。、，,．.！!？?「」『』（）()〜~・…ー-]/g, m => (m === "ー" ? "ー" : ""))
  .replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
// Turn what the recogniser wrote (kanji, katakana, digits) into hiragana, using the app's own word list.
let READ = null;
const KANJI = /[\u3400-\u9fff々〆ヶ]/;
function buildRead() {
  READ = new Map();
  const add = (w, k, weak) => {
    w = norm(w); k = norm(k);
    if (!w || !k || w === k || !KANJI.test(w) || w.length > 14) return;
    const f = w[0]; if (!READ.has(f)) READ.set(f, new Map());
    const m = READ.get(f); if (!m.has(w) || (!weak && m.get(w).weak)) m.set(w, { k, weak });
  };
  const all = ITEMS.concat(typeof DWORDS !== "undefined" ? DWORDS : []);
  for (const it of all) add(it.jp, it.kana, false);
  for (const it of all) { // stems: 行く/いく → 行/い, 食べる/たべる → 食/た
    const w = norm(it.jp), k = norm(it.kana); let i = 0;
    while (i < w.length && i < k.length && w[w.length - 1 - i] === k[k.length - 1 - i] && !KANJI.test(w[w.length - 1 - i])) i++;
    if (i && i < w.length) add(w.slice(0, w.length - i), k.slice(0, k.length - i), true);
  }
  for (const m of MODS) if (m.dialogue) for (const l of m.dialogue.lines) add(l[1], l[2], false);
  for (const [f, m] of READ) READ.set(f, [...m.entries()].sort((x, y) => y[0].length - x[0].length));
}
const NUMK = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
function numKana(n) {
  if (n === 0) return "ぜろ";
  if (n >= 100000000 || n < 0) return String(n);
  let out = "";
  const man = Math.floor(n / 10000); if (man) { out += numKana(man) + "まん"; n %= 10000; }
  const th = Math.floor(n / 1000), hu = Math.floor(n / 100) % 10, te = Math.floor(n / 10) % 10, on = n % 10;
  if (th) out += th === 1 ? "せん" : th === 3 ? "さんぜん" : th === 8 ? "はっせん" : NUMK[th] + "せん";
  if (hu) out += hu === 1 ? "ひゃく" : hu === 3 ? "さんびゃく" : hu === 6 ? "ろっぴゃく" : hu === 8 ? "はっぴゃく" : NUMK[hu] + "ひゃく";
  if (te) out += (te === 1 ? "" : NUMK[te]) + "じゅう";
  if (on) out += NUMK[on];
  return out;
}
function toKana(s) {
  if (!READ) buildRead();
  s = norm(s);
  const whole = { "今日は": "こんにちは", "今晩は": "こんばんは", "今日わ": "こんにちわ", "御免なさい": "ごめんなさい", "済みません": "すみません", "有難う": "ありがとう", "有難うございます": "ありがとうございます", "宜しくお願いします": "よろしくおねがいします" };
  if (whole[s]) return whole[s];
  s = s.replace(/\d+/g, d => numKana(+d));
  let out = "";
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (KANJI.test(c) && READ.has(c)) {
      const hit = READ.get(c).find(([w]) => s.startsWith(w, i));
      if (hit) { out += hit[1].k; i += hit[0].length; continue; }
    }
    out += c; i++;
  }
  return out;
}
// Tolerant matching: long vowels, the small っ, fillers and particle spellings don't cost points,
// and the recogniser's spelling (kanji, katakana, digits) is turned into kana first.
const FOLD = s => s.replace(/^(えーと|えと|あの|ええと|えー)+/, "")
  .replace(/ー/g, "").replace(/っ/g, "")
  .replace(/([おこそとのほもよろごぞどぼぽょ])[うお]/g, "$1").replace(/([えけせてねへめれげぜでべぺ])い/g, "$1")
  .replace(/([あかさたなはまやらわがざだばぱゃ])あ/g, "$1").replace(/([いきしちにひみりぎじびぴ])い/g, "$1").replace(/([うくすつぬふむゆるぐずぶぷゅ])う/g, "$1")
  .replace(/を/g, "お").replace(/づ/g, "ず").replace(/ぢ/g, "じ");
const ratio = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
function matchInfo(heardList, targets) {
  let best = { sc: 0, heard: heardList[0] || "", hk: "", tk: "" };
  const T = [];
  for (const t of targets) { const a = norm(t), b = toKana(t); a && T.push(a); b && b !== a && T.push(b); }
  const tk = norm(toKana(targets[targets.length - 1] || targets[0] || ""));
  for (const h of heardList) {
    const H = [norm(h)]; const hk = toKana(h); if (hk !== H[0]) H.push(hk);
    for (const a of H) for (const b of T) {
      if (!a || !b) continue;
      let sc;
      if (b.length >= 3 && a.includes(b)) sc = 1; // said the phrase plus a little extra
      else {
        const fa = FOLD(a), fb = FOLD(b);
        sc = Math.max(ratio(a, b), fb.length >= 2 && fa.includes(fb) ? 1 : ratio(fa, fb));
        if (b.length >= 6 && b.includes(a) && a.length >= b.length * 0.8) sc = Math.max(sc, 0.8); // a short ending was missed
      }
      if (sc > best.sc) best = { sc, heard: h, hk: H[H.length - 1], tk };
      if (sc === 1) return best;
    }
  }
  if (!best.hk && heardList.length) best.hk = toKana(heardList[0]);
  best.tk = best.tk || tk; best.tj = norm(targets[0] || "");
  return best;
}
function similarity(heardList, targets) { return matchInfo(heardList, targets).sc; }
// Compare what was heard with the target, mark what's different, and name the sound to work on.
const SOUNDS = {
  tsu2: { name: "The small っ (double consonants)", tip: "Hold a short, silent beat for the small っ: kit-te, not kite.", re: /っ/ },
  long: { name: "Long vowels", tip: "Hold long vowels for two beats: arigatō, kōhī, sensei (say-say).", re: /ー|[おこそとのほもよろごぞどぼぽょ]う|[えけせてねへめれげぜでべぺ]い/ },
  n: { name: "The ん sound", tip: "ん is a full beat of its own: ko-n-ni-chi-wa (5 beats).", re: /ん/ },
  combo: { name: "Combined sounds (kya, sho, ryu)", tip: "Combined sounds like kyo, sha and ryo are one quick beat, not two: tō-kyō, not to-ki-yo.", re: /[ゃゅょ]/ },
  r: { name: "The Japanese r", tip: "The Japanese r is a light tap of the tongue, somewhere between r, l and d.", re: /[らりるれろ]/ },
  tsu: { name: "The つ sound", tip: "つ starts with “ts”, like the end of “cats”: tsu, not su.", re: /つ/ },
  fu: { name: "The ふ sound", tip: "ふ is a soft breath through rounded lips, between f and h.", re: /ふ/ },
  end: { name: "Sentence endings", tip: "Finish the sentence clearly: the end (です, ます, ません, か) carries the meaning in Japanese.", re: /(です|ます|ません|か)$/ },
};
function soundOf(t, i) {
  const c = t[i], nx = t[i + 1] || "", pv = t[i - 1] || "";
  if (c === "っ") return "tsu2";
  if (c === "ん") return "n";
  if (/[ゃゅょ]/.test(c) || /[ゃゅょ]/.test(nx)) return "combo";
  if (c === "ー" || (c === "う" && /[おこそとのほもよろごぞどぼぽょ]/.test(pv)) || (c === "い" && /[えけせてねへめれげぜでべぺ]/.test(pv))) return "long";
  if (/[らりるれろ]/.test(c)) return "r";
  if (c === "つ") return "tsu";
  if (c === "ふ") return "fu";
  return "";
}
function diffKana(hk, tk) {
  // longest common subsequence: which characters of the target were heard
  const a = [...hk], b = [...tk], m = a.length, n = b.length;
  const L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const tOk = new Array(n).fill(false), hOk = new Array(m).fill(false);
  for (let i = 0, j = 0; i < m && j < n;) { if (a[i] === b[j]) { tOk[j] = hOk[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const sounds = {};
  b.forEach((c, j) => { if (!tOk[j]) { const s = soundOf(b, j); if (s) sounds[s] = (sounds[s] || 0) + 1; } });
  const tail = tOk.slice(-3).filter(x => !x).length;
  if (n >= 6 && tail >= 2 && SOUNDS.end.re.test(tk)) sounds.end = (sounds.end || 0) + 2;
  const mk = (arr, ok, cls) => arr.map((c, k) => ok[k] ? esc(c) : `<mark class="${cls}">${esc(c)}</mark>`).join("");
  let run = 0, cur = 0; tOk.forEach(x => { cur = x ? 0 : cur + 1; run = Math.max(run, cur); });
  return { target: mk(b, tOk, "miss"), heard: mk(a, hOk, "extra"), sounds: Object.keys(sounds).sort((x, y) => sounds[y] - sounds[x]), missed: tOk.filter(x => !x).length, run, n };
}
// Compare in kana, or in the written form when the recogniser used kanji the app can't read.
function bestDiff(info) {
  const k = diffKana(norm(info.hk || ""), norm(info.tk));
  if (!info.tj || info.tj === norm(info.tk) || !KANJI.test(info.hk || "")) return k;
  const w = diffKana(norm(info.heard || ""), info.tj);
  return w.missed / Math.max(1, w.n) < k.missed / Math.max(1, k.n) ? w : k;
}
// "Almost" may miss a sound or a short ending, but not a whole word: then it's a different sentence.
function wordsOk(info) {
  if (!info || info.sc >= 1 || !info.tk) return true;
  const d = bestDiff(info);
  return d.run <= (d.n <= 6 ? 2 : Math.max(2, Math.floor(d.n * 0.3)));
}
function diffBox(info, ok) {
  if (!info || !info.tk) return "";
  const d = bestDiff(info);
  const tip = d.sounds.length ? SOUNDS[d.sounds[0]].tip : d.missed ? "Say the marked part once more, a little slower." : "";
  return `<div class="diff"><div><span class="k">Heard</span><span class="jp">${d.heard || "–"}</span></div>
    <div><span class="k">Target</span><span class="jp">${d.target}</span></div>
    ${!ok && tip ? `<div class="dtip">💡 ${esc(tip)}</div>` : ok && d.missed ? `<div class="dtip">💡 ${esc(tip)}</div>` : ""}</div>`;
}
// remember which sounds go wrong (and right) so practice can come back to them
function noteSounds(info, sc) {
  if (!info || !info.tk) return;
  const W = weakState(), tk = norm(info.tk);
  const d = diffKana(norm(info.hk || ""), tk);
  if (sc < 1) d.sounds.slice(0, 2).forEach(k => { const s = W.sounds[k] || (W.sounds[k] = { n: 0, ok: 0 }); s.n++; s.ok = 0; s.at = Date.now(); });
  if (sc >= 0.65) for (const k of Object.keys(W.sounds)) if (!d.sounds.includes(k) && SOUNDS[k] && SOUNDS[k].re.test(tk)) {
    const s = W.sounds[k]; s.ok = (s.ok || 0) + 1;
    if (s.ok >= 3) { delete W.sounds[k]; W.mastered = (W.mastered || 0) + 1; toast(`Sound mastered: ${SOUNDS[k].name}`); }
  }
  save();
}

window.JPDEBUG = { toKana, similarity, BYKEY, verdict: (h, t) => { const i = matchInfo(h, t); return i.sc >= 0.65 && wordsOk(i) ? "great" : i.sc >= 0.42 && wordsOk(i) ? "almost" : "no"; } };
// ---------- save folder (File System Access API, Chrome/Edge) ----------
const framed = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
const onlineNote = framed && location.protocol !== "file:" ? `<p class="feedback mid">This is the online version. Listening, quizzes, review and progress work here. The microphone, recording, printing and the save folder only work in the version on your PC (Documents › Japans learning app › index.html).</p>` : "";
const canFolder = "showDirectoryPicker" in window && !framed;
let dirHandle = null, folderState = "none"; // none | connected | needs-permission
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open("jp-trip", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function kv(key, val) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction("kv", val === undefined ? "readonly" : "readwrite");
    const st = tx.objectStore("kv");
    const r = val === undefined ? st.get(key) : (val === null ? st.delete(key) : st.put(val, key));
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function folderInit() {
  if (!canFolder) return;
  try {
    dirHandle = await kv("dir");
    if (!dirHandle) return;
    const p = await dirHandle.queryPermission({ mode: "readwrite" });
    if (p === "granted") { folderState = "connected"; await folderLoad(); }
    else folderState = "needs-permission";
  } catch (e) { folderState = "none"; }
  route();
}
async function folderConnect() {
  try {
    if (dirHandle && folderState === "needs-permission") {
      const p = await dirHandle.requestPermission({ mode: "readwrite" });
      if (p !== "granted") return;
    } else {
      dirHandle = await window.showDirectoryPicker({ id: "jp-trip", mode: "readwrite", startIn: "documents" });
      await kv("dir", dirHandle);
    }
    folderState = "connected";
    await folderLoad();
    await folderSave();
    toast("Save folder connected: " + dirHandle.name);
    route();
  } catch (e) { if (e.name !== "AbortError") toast("Could not connect the folder: " + e.message); }
}
async function folderLoad() {
  try {
    const fh = await dirHandle.getFileHandle("progress.json");
    const data = JSON.parse(await (await fh.getFile()).text());
    if (data && data.v === 1 && (data.updated || 0) > (S.updated || 0)) {
      S = data; S.settings = openAll({ ...DEFAULTS, ...(S.settings || {}) });
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
      toast("Progress loaded from progress.json");
    }
  } catch (e) { /* no file yet */ }
}
let saveTimer = null;
function folderSaveSoon() { if (folderState === "connected") { clearTimeout(saveTimer); saveTimer = setTimeout(folderSave, 800); } }
async function folderSave() {
  if (!dirHandle || folderState !== "connected") return;
  try {
    const fh = await dirHandle.getFileHandle("progress.json", { create: true });
    const w = await fh.createWritable();
    await w.write(JSON.stringify(S, null, 1));
    await w.close();
  } catch (e) { folderState = "needs-permission"; }
}

// ---------- rendering helpers ----------
const bodyCls = () => { document.body.classList.toggle("hide-romaji", !S.settings.romaji); document.body.classList.toggle("hide-kana", !S.settings.kana); };
function dots(it) { const b = boxOf(it); return `<span class="box-dots" title="Memory level ${b} of 6">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= b ? "on" : ""}"></i>`).join("")}</span>`; }
function itemRow(it) {
  const showKana = it.kana && it.kana !== it.jp;
  return `<div class="item">
    <div class="row"><button class="play" data-say="${esc(it.key)}" aria-label="Play">▶</button><button class="play slow" data-say-slow="${esc(it.key)}" aria-label="Play slowly">0.7×</button>${it.kind === "phrase" ? `<button class="play show-btn" data-show="${esc(it.key)}" aria-label="Show this phrase full screen" title="Show to someone">⤢</button>` : ""}</div>
    <div>
      <div class="jpl">${esc(it.jp)}</div>
      ${showKana ? `<div class="kana">${esc(it.kana)}</div>` : ""}
      <div class="ro">${esc(it.romaji)}</div>
      <div class="en">${esc(it.en)}</div>
      ${it.note ? `<div class="note">${esc(it.note)}</div>` : ""}
    </div>
    ${dots(it)}
  </div>`;
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-say],[data-say-slow]");
  if (!a) return;
  const key = a.dataset.say || a.dataset.saySlow;
  const it = BYKEY[key];
  if (it) sayItem(it, !!a.dataset.saySlow);
  else if (a.dataset.line) sayLine(a.dataset.line, !!a.dataset.saySlow);
});
// keyboard shortcuts for quizzes: 1-4 answer, R replay, N next
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || (e.target.closest && e.target.closest("input,textarea,select"))) return;
  const k = e.key.toLowerCase();
  if (/^[1-4]$/.test(k)) { const c = document.querySelectorAll(".choices .choice")[+k - 1]; if (c) { c.click(); e.preventDefault(); } }
  else if (k === "r") { const pl = document.querySelector("#pl,#kpl,#dpl,#lp"); if (pl) { pl.click(); e.preventDefault(); } }
  else if (k === "n") { const nx = document.querySelector("#nx,#knx,#dnx"); if (nx) { nx.click(); e.preventDefault(); } }
});
// full-screen "show to someone" card
function showBig(it) {
  let ov = $("#bigShow");
  if (!ov) { ov = document.createElement("div"); ov.id = "bigShow"; ov.className = "big-show"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); document.body.appendChild(ov); }
  ov.innerHTML = `<div class="bs-inner"><div class="bs-jp jp">${esc(it.jp)}</div><div class="bs-ro">${esc(it.romaji)}</div><div class="bs-en">${esc(it.en)}</div>
    <div class="row" style="justify-content:center;margin-top:20px"><button class="play" data-say="${esc(it.key)}" type="button" aria-label="Play">▶</button><button class="btn ghost" id="bsClose" type="button">Close</button></div></div>`;
  ov.hidden = false;
  const close = () => { ov.hidden = true; document.removeEventListener("keydown", esc2); };
  const esc2 = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", esc2);
  $("#bsClose").addEventListener("click", close);
  $("#bsClose").focus();
}
document.addEventListener("click", e => { const b = e.target.closest("[data-show]"); if (b && BYKEY[b.dataset.show]) showBig(BYKEY[b.dataset.show]); });
function setNav(name) {
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === name));
  const on = document.querySelector(".nav a.on"), nav = document.querySelector(".nav");
  if (on && nav && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - 16;
}

// ---------- pages ----------
function tripLine(done) {
  const t = S.settings.tripDate ? new Date(S.settings.tripDate + "T00:00:00").getTime() : 0;
  if (!t) return `<p class="mute small"><a href="#settings">Set your departure date</a> to see a countdown and a weekly target.</p>`;
  const days = Math.round((t - today()) / DAY);
  if (days < 0) return `<p class="trip">Welcome back! Keep your Japanese alive with the daily review. おかえりなさい！</p>`;
  if (days === 0) return `<p class="trip"><b>You fly today!</b> いってらっしゃい！ Take your survival card with you.</p>`;
  const left = MODS.length - done, weeks = Math.max(1, days / 7);
  const per = left ? Math.ceil(left / weeks) : 0;
  return `<p class="trip"><b>${days}</b> day${days === 1 ? "" : "s"} until your trip. ${left ? `Finish all ${MODS.length} modules with about <b>${per}</b> module${per === 1 ? "" : "s"} a week.` : "You've finished every module. Keep up the daily review!"}</p>`;
}
function pageHome() {
  setNav("home");
  const cur = currentModule();
  const done = MODS.filter(m => mst(m.id).done).length;
  const learned = ITEMS.concat(DWORDS, SITEMS, LITEMS).filter(i => boxOf(i) >= 3).length;
  const due = dueItems().length;
  const cs = mst(cur.id);
  app.innerHTML = `<h1 class="phone-only">Course <span class="mute" style="font-size:16px;font-weight:500">${done} of ${MODS.length} modules done</span></h1>
  <section class="hero">
    <div class="hero-card">
      <h1>Speak and understand Japanese on your trip</h1>
      <p class="mute">${MODS.length} modules, from your first “konnichiwa” to real conversations. Every module starts with a warm-up of earlier lessons, then teaches something new.</p>
      <div class="stat-row">
        <div class="stat"><b>${done}<small class="mute">/${MODS.length}</small></b><span>modules completed</span></div>
        <div class="stat"><b>${learned}</b><span>words and phrases you know well</span></div>
        <div class="stat"><b>${streak()}</b><span>day streak</span></div>
      </div>
      ${tripLine(done)}
      <div class="row">
        <a class="btn blue" href="#review">Daily review${due ? ` (${due} due)` : ""}</a>
        <a class="btn" href="#day/${nextDay()}">Daily lesson: day ${nextDay()}</a>
        <a class="btn ghost" href="#narrator">Listen hands-free</a>
      </div>
    </div>
    <div class="next">
      <span class="k">${cs.done ? "Course completed" : "Up next"} · Module ${cur.nr}</span>
      <h2>${esc(cur.title)}</h2>
      <p>${esc(cur.goal || "")}</p>
      <a class="btn" href="#m/${esc(cur.id)}/${cur.nr > 1 && cs.warm !== dayKey(Date.now()) ? "warmup" : "learn"}">${cs.listen || cs.speak ? "Continue" : "Start"} module ${cur.nr}</a>
    </div>
  </section>
  ${JP.parts.map((p, pi) => {
    const pd = p.modules.filter(m => mst(m.id).done).length;
    return `<section class="part">
      <div class="part-head">${partIcon(pi)}<h2>${esc(p.name)}</h2><span class="mute">${pd}/${p.modules.length} done${p.intro ? " · " + esc(p.intro) : ""}</span></div>
      <div class="grid">${p.modules.map(m => {
        const st = mst(m.id), lock = !unlocked(m), med = medal(m);
        const cls = ["mod", lock ? "locked" : "", st.done ? "done" : "", m === cur && !st.done ? "current" : ""].join(" ");
        return `<a class="${cls}" href="${lock ? "#home" : "#m/" + esc(m.id) + "/learn"}" ${lock ? 'data-locked="1"' : ""}>
          <span class="nr">Module ${m.nr}${m.review ? ' <span class="tag">Review</span>' : ""}</span>
          ${med ? `<span class="medal ${med}">${med}</span>` : ""}
          <span class="t">${esc(m.title)}</span>
          <span class="bar"><i style="width:${modMastery(m)}%"></i></span>
        </a>`;
      }).join("")}</div>
    </section>`;
  }).join("")}`;
  app.querySelectorAll("[data-locked]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); toast("Finish the module before this one first (or unlock all in Settings)."); }));
}

const TABS = [["warmup", "Warm-up"], ["learn", "Learn"], ["listen", "Listen"], ["speak", "Speak"], ["convo", "Conversation"], ["narrate", "Narrate"]];
function pageModule(id, tab) {
  setNav("home");
  const m = modById(id);
  if (!m) { location.hash = "#home"; return; }
  if (!unlocked(m)) { toast("This module is still locked."); location.hash = "#home"; return; }
  const st = mst(m.id);
  const ticks = { warmup: st.warm === dayKey(Date.now()), listen: st.listen >= 80, speak: st.speak >= 70, convo: st.convo };
  const tabs = TABS.filter(([k]) => !(k === "convo" && !m.dialogue) && !(k === "warmup" && m.nr === 1));
  if (!tabs.some(([k]) => k === tab)) tab = "learn";
  app.innerHTML = `
    <div class="crumb"><a href="#home">Course</a> · ${esc(m.part)} · Module ${m.nr} of ${MODS.length}</div>
    <h1>${esc(m.title)}</h1>
    ${st.done ? `<p class="row" style="align-items:center"><span class="tag" style="background:var(--okSoft);color:var(--ok)">Completed${medal(m) ? " · " + medal(m) : ""}</span>${(()=>{const nx=MODS[MODS.indexOf(m)+1];return nx&&unlocked(nx)?` <a class="btn small" href="#m/${esc(nx.id)}/warmup">Next: module ${nx.nr} →</a>`:""})()}</p>` : `<p class="mute">Complete it by scoring 80% on Listen and 70% on Speak.</p>`}
    <nav class="tabs">${tabs.map(([k, l]) => `<a href="#m/${esc(m.id)}/${k}" class="${k === tab ? "on" : ""}">${l}${ticks[k] ? ' <span class="ck">✓</span>' : ""}</a>`).join("")}</nav>
    <div id="pane"></div>`;
  const pane = $("#pane");
  if (tab === "learn") paneLearn(m, pane);
  else if (tab === "warmup") runQuiz(pane, warmupItems(m), { types: ["listen", "speak", "en2jp"], title: "Warm-up: earlier lessons", onDone: () => { st.warm = dayKey(Date.now()); save(); }, next: `#m/${m.id}/learn`, nextLabel: "Go to the new lesson" });
  else if (tab === "listen") runQuiz(pane, quizPool(m, 10), { types: ["listen", "listen", "jp2en"], title: "Listen: Japanese → English", onDone: sc => { st.listen = Math.max(st.listen, sc); checkDone(m); }, next: `#m/${m.id}/speak`, nextLabel: "Next: Speak" });
  else if (tab === "speak") { const pool = quizPool(m, 6); const wx = () => weakItems(6).filter(i => i.mod !== m && i.kind !== "word").slice(0, 2).map(it => ({ it, type: it.ctx ? "reply" : "speak", ctx: it.ctx, label: "Extra: one of your weak points" }));
    runQuiz(pane, pool, { plan: speakPlan(pool).concat(wx()), replan: l => speakPlan(l).concat(wx()), title: "Speak", intro: SPEAK_INTRO, onDone: sc => { st.speak = Math.max(st.speak, sc); checkDone(m); }, next: m.dialogue ? `#m/${m.id}/convo` : (MODS[MODS.indexOf(m)+1] ? `#m/${MODS[MODS.indexOf(m)+1].id}/warmup` : "#home"), nextLabel: m.dialogue ? "Next: Conversation" : (MODS[MODS.indexOf(m)+1] ? "Next module" : "Back to the course") }); }
  else if (tab === "convo") paneConvo(m, pane);
  else if (tab === "narrate") paneNarrateModule(m, pane);
  else paneLearn(m, pane);
}
function checkDone(m) {
  const st = mst(m.id);
  if (!st.done && st.listen >= 80 && st.speak >= 70) {
    st.done = true; save();
    const nx = MODS[m.nr];
    toast(nx ? `Module ${m.nr} completed! Module ${nx.nr} is unlocked.` : "You finished the whole course!");
  } else save();
}

// Tools that fit a module's topic, with a short speaking round of the matching extras
const MOD_EXTRAS = [
  [/number|money|pay|shop|konbini|market|souvenir|sweets|kudasai|coffee|caf|drink|order|restaurant|izakaya|lunch|food|ingredient|menu/i, ["count", "price"]],
  [/train|station|shinkansen|subway|transfer|ticket|taxi|bus|direction|temple|toilet|where|exit|museum/i, ["signs", "platform", "time"]],
  [/hotel|ryokan|onsen|book|reserv|phone/i, ["nights", "room", "date", "signs"]],
  [/time|clock|hours|days|dates|plan|weather/i, ["time", "date"]],
  [/help|fast|japanese|react|listen|story|chat|meet|introduc|hostel|netherlands|hobb|friend|casual/i, ["rescue"]],
  [/cloth|jacket|describ|pottery|like|favourite|compar/i, ["loan"]],
];
function modExtras(m) {
  const t = m.title + " " + (m.goal || ""), set = new Set();
  MOD_EXTRAS.forEach(([re, ks]) => { if (re.test(t)) ks.forEach(k => set.add(k)); });
  if (!set.size) set.add("rescue");
  return [...set];
}
const EXTRA_LINK = {
  count: ["#count", "数", "Counting", "hitotsu, futatsu, 2 beers, 2 tickets"], nights: ["#count/practice/8", "泊", "Counting nights", "ippaku, nihaku, sanpaku"],
  price: ["#numbers/practice", "¥", "Prices by ear", "catch the amount at the till"], platform: ["#numbers/practice", "番", "Platforms by ear", "ichi-bansen, ni-bansen"],
  time: ["#numbers/practice", "時", "Times by ear", "train times and opening hours"], room: ["#numbers/practice", "室", "Room numbers by ear", "your room at check-in"],
  date: ["#numbers/practice", "日", "Dates by ear", "check-in and booking dates"], signs: ["#signs", "止", "Read the signs", "exits, toilets, push and pull"],
  rescue: ["#weak", "？", "Keep the conversation going", "when you don't understand"], loan: ["#loan", "カ", "Loanwords", "katakana words from English"],
};
const NUMFOCUS = { price: "price", platform: "platform", time: "time", room: "room", date: "date" };
function extrasItems(m) {
  const ks = modExtras(m), out = [];
  if (ks.includes("count")) out.push(...weakFirst(CITEMS.filter(i => [2, 10].includes(i.grp))).slice(0, 3));
  if (ks.includes("nights")) out.push(...CITEMS.filter(i => i.grp === 8).slice(0, 2), ...CITEMS.filter(i => i.grp === 10 && /泊|二人/.test(i.jp)));
  if (ks.includes("rescue")) out.push(...weakFirst(RESCUE).slice(0, 3));
  if (ks.includes("loan")) out.push(...weakFirst(LITEMS).slice(0, 2));
  if (!out.length) out.push(...weakFirst(RESCUE).slice(0, 3));
  return [...new Map(out.map(i => [i.key, i])).values()].slice(0, 5);
}
function extrasCard(m) {
  const ks = modExtras(m);
  return `<div class="card extras"><h3 style="margin-top:0">Handy for this module</h3>
    <div class="mlist">${ks.map(k => EXTRA_LINK[k]).filter(Boolean).map(([h, ic, l, dsc], n) => `<a href="${h}" data-nfx="${ks[n]}"><span class="qi">${ic}</span><span><b>${l}</b><small>${dsc}</small></span><span class="chev">›</span></a>`).join("")}</div>
    <div class="row" style="margin-top:10px"><button class="btn small" id="xGo" type="button">🗣 Quick speaking round with these extras</button></div><div id="xq"></div></div>`;
}
function paneLearn(m, pane) {
  pane.innerHTML = `
    <p class="goal"><b>Goal:</b> ${esc(m.goal || "")}</p>
    ${m.notes.length ? `<div class="notes">${m.notes.map(p => `<p>${esc(p)}</p>`).join("")}</div>` : ""}
    ${m.tips.map(t => `<div class="tip"><b>Travel tip:</b> ${esc(t)}</div>`).join("")}
    <div class="row" style="margin:18px 0"><button class="btn blue" id="playAll" type="button">▶ Read everything aloud</button>
    <a class="btn ghost" href="#m/${esc(m.id)}/listen">Start the Listen quiz</a></div>
    ${m.words.length ? `<h2>Words</h2><div class="list">${m.items.filter(i => i.kind === "word").map(itemRow).join("")}</div>` : ""}
    <h2>Phrases</h2><div class="list">${m.items.filter(i => i.kind === "phrase").map(itemRow).join("")}</div>
    ${extrasCard(m)}`;
  $("#playAll").addEventListener("click", () => narrate(m.items, { title: m.title }));
  pane.querySelectorAll("[data-nfx]").forEach(a => a.addEventListener("click", () => { const k = NUMFOCUS[a.dataset.nfx]; if (k) { S.numFocus = k; save(); } }));
  $("#xGo").addEventListener("click", () => {
    const list = extrasItems(m), num = modExtras(m).find(k => NUMFOCUS[k]);
    const plan = [...list.map(it => ({ it, type: "repeat", label: "Extras: say it after me" })), ...shuffle(list).map(it => ({ it, type: "speak", label: "Extras: say it on your own" })),
      ...(num ? [{ it: list[0], type: "num", kind: NUMFOCUS[num], label: "Extras: catch the number" }] : [])];
    runQuiz($("#xq"), list, { plan, title: "Extras", next: `#m/${m.id}/listen`, nextLabel: "On to the Listen quiz" });
  });
  m.items.forEach(i => { const s = ist(i.key); if (!s.seen) { s.seen = 0; } });
}

// item selection
function earlierItems(m) { return ITEMS.filter(i => i.mod.nr < m.nr); }
function weakFirst(list) { return shuffle(list).sort((a, b) => (isDue(b) - isDue(a)) || (boxOf(a) - boxOf(b))); }
function warmupItems(m) {
  const prev = earlierItems(m);
  const recent = prev.filter(i => i.mod.nr >= m.nr - 3);
  const pick = [...weakFirst(prev.filter(isSeen)).slice(0, 5), ...shuffle(recent).slice(0, 5)];
  const uniq = [...new Map(pick.map(i => [i.key, i])).values()];
  return shuffle(uniq.length ? uniq : shuffle(prev)).slice(0, 8);
}
function quizPool(m, n) {
  if (!m.review) return weakFirst(m.items).slice(0, n);
  const part = JP.parts.find(p => p.name === m.part);
  const range = m.nr === MODS.length ? earlierItems(m) : ITEMS.filter(i => part.modules.includes(i.mod) && i.mod !== m);
  const own = weakFirst(m.items).slice(0, Math.ceil(n / 3));
  return shuffle([...own, ...weakFirst(range).slice(0, n - own.length)]);
}
function distractors(it, field, n = 3) {
  const same = (it.kind === "count" ? CITEMS.filter(i => Math.abs(i.grp - it.grp) <= 1) : it.kind === "loan" ? LITEMS : it.kind === "sentence" ? SITEMS.filter(i => Math.abs(i.unit - it.unit) <= 1) : it.day ? DWORDS : ITEMS).filter(i => i !== it && i.kind === it.kind && i[field] !== it[field]);
  const near = it.day ? same.filter(i => Math.abs(i.day - it.day) <= 4) : same.filter(i => Math.abs(i.mod.nr - it.mod.nr) <= 3);
  const pool = shuffle(near.length >= n ? near : same);
  const out = [];
  for (const i of pool) { if (!out.some(o => o[field] === i[field])) out.push(i); if (out.length === n) break; }
  return out;
}

// ---------- quiz engine ----------
// Speak tab: first say each phrase after the voice, then recognise it, then say it from memory.
function speakPlan(items, of = 3) {
  return [
    ...items.map(it => ({ it, type: "repeat", label: `Step 1 of ${of}: say it after me` })),
    ...shuffle(items).map(it => ({ it, type: "en2jp", label: `Step 2 of ${of}: pick the right Japanese` })),
    ...shuffle(items).map(it => ({ it, type: "speak", label: `Step 3 of ${of}: say it from memory` })),
  ];
}
const SPEAK_INTRO = `<div class="prompt" style="margin-top:0">Speak: from listening to saying it yourself</div>
  <p>You know these phrases by ear now. This part builds up in three small steps:</p>
  <ol><li><b>Say it after me.</b> You see and hear the phrase, then repeat it.</li>
  <li><b>Pick the right Japanese</b> for an English sentence.</li>
  <li><b>Say it from memory</b>, with a hint if you need one.</li></ol>
  <p class="mute small">Tips for the microphone: use Edge or Chrome, speak at normal volume after pressing Speak, and pause when you are done. It also accepts small differences, and you can always press “I said it right”.</p>`;
function runQuiz(pane, items, opt) {
  if (!items.length) { pane.innerHTML = `<div class="card center"><p>Nothing to practice here yet.</p><a class="btn" href="${opt.next || "#home"}">${esc(opt.nextLabel || "Continue")}</a></div>`; return; }
  let i = 0, score = 0;
  const qs = opt.plan ? opt.plan : items.map((it, n) => ({ it, type: opt.types[n % opt.types.length] }));
  const next = () => {
    if (i >= qs.length) return finish();
    const q = qs[i];
    const head = `<div class="prog"><span>${esc(q.label || opt.title)}</span><span>${i + 1} / ${qs.length}</span></div><div class="prog-bar"><i style="width:${100 * i / qs.length}%"></i></div>`;
    const answer = q2 => { score += q2; i++; noteType(q.type, q2 > 0); };
    if (q.type === "num") qNum(pane, head, q, answer, next);
    else if (q.type === "listen" || q.type === "jp2en") qChoice(pane, head, q, answer, next);
    else if (q.type === "en2jp") qChoice(pane, head, q, answer, next);
    else qSpeak(pane, head, q.it, answer, next, q.type === "repeat", q);
  };
  const finish = () => {
    const pct = Math.round(100 * score / (qs.length * 2));
    opt.onDone && opt.onDone(pct);
    pane.innerHTML = `<div class="card center">
      <div class="result-big">${pct}%</div>
      <p>${pct >= 80 ? "Excellent, すばらしい！" : pct >= 60 ? "Good work. One more round makes it stick." : "Keep going. Repeat this exercise and listen to the phrases again in Learn."}</p>
      <div class="row" style="justify-content:center">
        <button class="btn ghost" id="again" type="button">Try again</button>
        <a class="btn" href="${opt.next || "#home"}">${esc(opt.nextLabel || "Continue")}</a>
      </div></div>`;
    $("#again").addEventListener("click", () => runQuiz(pane, shuffle(items), opt.replan ? Object.assign({}, opt, { plan: opt.replan(shuffle(items)), intro: "" }) : opt));
  };
  if (opt.intro) {
    pane.innerHTML = `<div class="card">${opt.intro}<div class="row" style="margin-top:14px"><button class="btn" id="qgo" type="button">Start</button></div></div>`;
    $("#qgo").addEventListener("click", next); $("#qgo").focus();
  } else next();
}
// one number by ear inside a lesson (price, time, platform, …); counts toward Numbers mastery too
function qNum(pane, head, q, answer, next) {
  const kind = q.kind, cur = q.cur || (q.cur = NUMKINDS[kind].gen());
  pane.innerHTML = `<div class="card">${head}
    <div class="prompt">What number do you hear? <span class="mute small">(${esc(NUMKINDS[kind].label.toLowerCase())})</span></div>
    <div class="row"><button class="play" id="nPl" type="button" aria-label="Play">▶</button><button class="play slow" id="nPs" type="button" aria-label="Play slowly">0.7×</button></div>
    <form id="nF" class="row" style="margin-top:14px;gap:8px"><input id="nIn" type="text" inputmode="${kind === "time" || kind === "date" ? "text" : "numeric"}" autocomplete="off" placeholder="${esc(NUMKINDS[kind].hint)}" aria-label="${esc(NUMKINDS[kind].hint)}" style="max-width:260px"><button class="btn" type="submit">Check</button><button class="btn ghost" id="nGive" type="button">Show answer</button></form>
    <div id="nFb"></div></div>`;
  const say = slow => { synth && synth.cancel(); speak(cur.kana, { rate: slow ? 0.75 : 1 }); };
  $("#nPl").addEventListener("click", () => say(false)); $("#nPs").addEventListener("click", () => say(true));
  let done = false;
  const fin = ok => {
    if (done) return; done = true;
    numNote(kind, ok); answer(ok ? 2 : 0);
    $("#nF").querySelectorAll("input,button").forEach(x => x.disabled = true);
    $("#nFb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Correct!" : "The answer was " + esc(cur.ans)}</b>
      <div class="big-jp" style="font-size:26px">${esc(cur.jp)}</div><div class="mute">${esc(cur.kana)} · ${esc(cur.en)}</div>
      <div class="row" style="margin-top:10px"><button class="btn" id="nx" type="button">Next</button><button class="btn ghost" id="nRe" type="button">▶ Hear it again</button></div></div>`;
    if (!ok) say(true);
    $("#nRe").addEventListener("click", () => say(false)); $("#nx").focus(); $("#nx").addEventListener("click", next);
  };
  $("#nF").addEventListener("submit", e => { e.preventDefault(); const v = $("#nIn").value; if (!v.trim()) return; fin(normNumAns(v, kind) === cur.ans); });
  $("#nGive").addEventListener("click", () => fin(false));
  $("#nIn").focus(); setTimeout(() => say(false), 250);
}
function qChoice(pane, head, q, answer, next) {
  const it = q.it, toEn = q.type !== "en2jp";
  const field = toEn ? "en" : "jp";
  const opts = shuffle([it, ...distractors(it, field)]);
  const show = q.type === "jp2en";
  pane.innerHTML = `<div class="card">${head}
    ${toEn ? `<div class="prompt">What does this mean?</div>
      <div class="row"><button class="play" id="pl" type="button" aria-label="Play">▶</button><button class="play slow" id="pls" type="button" aria-label="Play slowly">0.7×</button>
      <button class="btn ghost small" id="showTxt" type="button" ${show ? "hidden" : ""}>Show text</button></div>
      <div id="txt" ${show ? "" : "hidden"}><div class="big-jp">${esc(it.jp)}</div><div class="ro mute">${esc(it.romaji)}</div></div>`
      : `<div class="prompt">How do you say: “${esc(it.en)}”?</div>`}
    <div class="choices" style="margin-top:16px">${opts.map((o, n) => `<button class="choice" data-n="${n}" type="button">${toEn ? esc(o.en) : `<span class="jp" style="font-size:19px">${esc(o.jp)}</span><br><span class="mute ro">${esc(o.romaji)}</span>`}</button>`).join("")}</div>
    <p class="mute small kbd-hint">Keyboard: 1–4 to answer, R to replay, Enter or N for next.</p>
    <div id="fb"></div></div>`;
  if (toEn) {
    $("#pl").addEventListener("click", () => sayItem(it));
    $("#pls").addEventListener("click", () => sayItem(it, true));
    const st = $("#showTxt"); st && st.addEventListener("click", () => { $("#txt").hidden = false; st.hidden = true; });
    if (!show) setTimeout(() => sayItem(it), 250);
  }
  let locked = false;
  pane.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
    if (locked) return; locked = true;
    const pick = opts[+b.dataset.n], ok = pick === it;
    pane.querySelectorAll(".choice").forEach(x => { if (opts[+x.dataset.n] === it) x.classList.add("right"); });
    if (!ok) b.classList.add("wrong");
    grade(it, ok ? 2 : 0);
    answer(ok ? 2 : 0);
    if (toEn) $("#txt").hidden = false;
    $("#fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Correct!" : "Not quite."}</b>
      <div class="big-jp" style="font-size:22px">${esc(it.jp)}</div><div class="mute">${esc(it.romaji)} · ${esc(it.en)}</div>
      ${it.note ? `<div class="mute" style="font-size:14px">${esc(it.note)}</div>` : ""}
      <div class="row" style="margin-top:10px"><button class="btn" id="nx" type="button">Next</button></div></div>`;
    if (!toEn) sayItem(it);
    $("#nx").focus();
    $("#nx").addEventListener("click", next);
  }));
}
function qSpeak(pane, head, it, answer, next, repeat, q = {}) {
  const ctx = q.ctx; // conversation turn: the other person says ctx, you answer with it
  pane.innerHTML = `<div class="card center">${head}
    ${repeat ? `<div class="prompt">Listen, then say it after me</div>
      <div class="big-jp">${esc(it.jp)}</div><div class="mute ro">${esc(it.romaji)}</div><div style="margin:4px 0 10px">${esc(it.en)}</div>
      <div class="row" style="justify-content:center;margin-bottom:10px"><button class="play" id="rpl" type="button" aria-label="Play">▶</button><button class="play slow" id="rpls" type="button" aria-label="Play slowly">0.7×</button></div>`
    : ctx ? `<div class="chat ctx"><div class="bubble"><div class="who">${esc(ctx.who)}</div><div class="jpl">${esc(ctx.jp)}</div>
        <div id="ctxEn" class="mute" hidden>${esc(ctx.romaji)} · ${esc(ctx.en)}</div>
        <div class="row" style="margin-top:6px"><button class="btn ghost small" id="ctxPl" type="button">▶ Play</button><button class="btn ghost small" id="ctxTr" type="button">Show meaning</button></div></div></div>
      <div class="prompt">Answer out loud:<br>“${esc(it.en)}”</div>`
    : `<div class="prompt">Say in Japanese:<br>“${esc(it.en)}”</div>`}
    ${SR ? `<button class="mic" id="mic" type="button">Speak</button><p class="mute" id="micHint">Press, then say the phrase out loud.</p>` : `<p class="mute">Say it out loud, then check the answer. (Speech recognition works in Chrome, Edge and Safari.)</p>`}
    <div class="row" style="justify-content:center"><button class="btn ghost" id="hint" type="button">Hint</button><button class="btn ghost" id="reveal" type="button">Show answer</button></div>
    <div id="hintBox" class="mute" style="margin-top:8px"></div>
    <div id="fb"></div></div>`;
  let doneQ = false;
  const finish = (qq) => {
    if (doneQ) return; doneQ = true;
    grade(it, qq); answer(qq);
    $("#fb").insertAdjacentHTML("beforeend", `<div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="nx" type="button">Next</button></div>`);
    $("#nx").focus(); $("#nx").addEventListener("click", next);
  };
  const reveal = (cls, msg, info, ok) => {
    $("#fb").innerHTML = `<div class="feedback ${cls}">${msg}${info ? diffBox(info, ok) : ""}
      <div class="big-jp">${esc(it.jp)}</div><div class="mute">${esc(it.romaji)}</div>
      <div class="row" style="justify-content:center;margin-top:8px"><button class="play" data-say="${esc(it.key)}" type="button" aria-label="Play">▶</button><button class="play slow" data-say-slow="${esc(it.key)}" type="button" aria-label="Play slowly">0.7×</button></div></div>`;
    sayItem(it);
  };
  const selfGrade = () => {
    $("#fb").insertAdjacentHTML("beforeend", `<p class="mute" style="margin-top:12px">How did you do?</p><div class="self">
      <button class="btn ghost" data-q="0" type="button">Didn't know</button><button class="btn ghost" data-q="1" type="button">Almost</button><button class="btn ghost" data-q="2" type="button">Got it</button></div>`);
    $("#fb").querySelectorAll("[data-q]").forEach(b => b.addEventListener("click", () => { $("#fb").querySelector(".self").remove(); finish(+b.dataset.q); }));
  };
  if (ctx) {
    const playCtx = () => sayLine(ctx.jp, false, 1);
    $("#ctxPl").addEventListener("click", playCtx); setTimeout(playCtx, 250);
    $("#ctxTr").addEventListener("click", e => { $("#ctxEn").hidden = false; e.target.remove(); });
  }
  if (repeat) { $("#rpl").addEventListener("click", () => sayItem(it)); $("#rpls").addEventListener("click", () => sayItem(it, true)); setTimeout(() => sayItem(it), 250); $("#hint").style.display = "none"; $("#reveal").textContent = "I can't say it now"; }
  $("#hint").addEventListener("click", () => { $("#hintBox").textContent = "Starts with: " + it.romaji.split(" ").slice(0, Math.max(1, Math.ceil(it.romaji.split(" ").length / 3))).join(" ") + " …"; });
  $("#reveal").addEventListener("click", () => { if (doneQ) return; reveal("mid", "<b>Answer:</b>"); selfGrade(); });
  const mic = $("#mic");
  if (mic) mic.addEventListener("click", async () => {
    if (doneQ) return;
    if (mic.classList.contains("live")) { listen.stop && listen.stop(); return; }
    mic.classList.add("live"); mic.textContent = "Listening…";
    try {
      $("#micHint").textContent = "Listening… speak now. It stops by itself when you pause.";
      const heard = await listen(t => { $("#micHint").innerHTML = `I hear: <span class="heard">${esc(t)}</span>`; });
      mic.classList.remove("live"); mic.textContent = "Speak";
      if (!heard.length) { $("#micHint").textContent = "I didn't hear anything. Try again, a bit louder, or use Show answer."; return; }
      const info = matchInfo(heard, [it.jp, it.kana]), sc = info.sc;
      noteSounds(info, sc);
      // tolerant: clearly right = great, nearly right = counted as correct, with what to polish
      const whole = wordsOk(info);
      if (sc >= 0.65 && whole) { reveal("good", "<b>Great pronunciation!</b>", info, true); finish(2); }
      else if (sc >= 0.42 && whole) { reveal("good almost", "<b>Almost perfect, counted as correct.</b> The marked part can be clearer:", info, false); finish(2); }
      else {
        reveal("bad", sc >= 0.42 ? "<b>Close, but a word is missing or different.</b> Compare what I heard with the target and try again." : "<b>Not quite yet.</b> Compare what I heard with the target and try again.", info, false);
        $("#fb").insertAdjacentHTML("beforeend", `<div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost small" id="retry" type="button">Try again</button><button class="btn ghost small" id="okAnyway" type="button">I said it right</button><button class="btn ghost small" id="skip" type="button">Didn't know</button></div>`);
        $("#retry").addEventListener("click", () => { $("#fb").innerHTML = ""; });
        $("#okAnyway").addEventListener("click", () => { $("#retry").parentElement.remove(); finish(2); });
        $("#skip").addEventListener("click", () => { $("#retry").parentElement.remove(); finish(0); });
      }
    } catch (e) {
      mic.classList.remove("live"); mic.textContent = "Speak";
      const msg = e.message === "not-allowed" ? "Microphone access was blocked. Allow it in the address bar, or use Show answer." :
        e.message === "network" ? "Speech recognition needs an internet connection. Use Show answer for now." :
        e.message === "no-speech" ? "I didn't hear anything. Try again, a bit louder." : "Speech recognition didn't work (" + e.message + "). Use Show answer.";
      $("#micHint").textContent = msg;
    }
  });
}

// ---------- conversation role-play ----------
function paneConvo(m, pane, opt = {}) {
  const d = m.dialogue;
  let me = "B", step = -1;
  const draw = () => {
    const lines = d.lines;
    pane.innerHTML = `
      <div class="row" style="max-width:760px;margin:0 auto 14px">
        <div><b>${esc(d.title)}</b><div class="mute">You play: ${esc(d.roles[me])}. The other part is spoken for you.</div></div>
        <span class="spacer"></span>
        <button class="btn ghost small" id="swap" type="button">Switch roles</button>
        <button class="btn ghost small" id="listenAll" type="button">▶ Listen to all</button>
      </div>
      <div class="chat" id="chat">${lines.map((l, n) => {
        if (n > step && !(n === step + 1 && l[0] === me)) return "";
        const mine = l[0] === me, pending = n === step + 1;
        if (pending) return `<div class="bubble me hidden-line"><div class="who">${/^you$/i.test(d.roles[l[0]]) ? "You" : esc(d.roles[l[0]]) + " (you)"}</div><div>Say: “${esc(l[4])}”</div>
          <div class="mute ro" id="lhint" hidden>${esc(l[3])}</div>
          <div class="row" style="margin-top:8px">${SR ? `<button class="btn small" id="cmic" type="button">Speak</button>` : ""}<button class="btn ghost small" id="chint" type="button">Hint</button><button class="btn ghost small" id="cshow" type="button">Show line</button></div>
          <div id="cfb" class="mute" style="font-size:14px"></div></div>`;
        return `<div class="bubble ${mine ? "me" : ""}"><div class="who">${esc(d.roles[l[0]])}${mine && !/^you$/i.test(d.roles[l[0]]) ? " (you)" : ""}</div>
          <div class="jpl">${esc(l[1])}</div><div class="mute ro" style="font-size:14px">${esc(l[3])}</div><div style="font-size:15px">${esc(l[4])}</div>
          <button class="btn ghost small" data-say-line="${n}" type="button" style="margin-top:6px">▶ Play</button></div>`;
      }).join("")}</div>
      <div class="row" style="justify-content:center;margin-top:18px">${step >= lines.length - 1 ? `<span class="tag" style="background:var(--okSoft);color:var(--ok)">Conversation complete</span><button class="btn ghost" id="restart" type="button">Again</button><a class="btn" href="${opt.next || "#m/" + esc(m.id) + "/narrate"}">${esc(opt.nextLabel || "Next: Narrate")}</a>` : (lines[step + 1][0] !== me ? `<button class="btn" id="cont" type="button">Continue ▶</button>` : "")}</div>`;
    pane.querySelectorAll("[data-say-line]").forEach(b => b.addEventListener("click", () => sayLine(lines[+b.dataset.sayLine][1], false, lines[+b.dataset.sayLine][0] === "A" ? 1 : 1.15)));
    $("#swap").addEventListener("click", () => { me = me === "B" ? "A" : "B"; step = -1; draw(); });
    $("#listenAll").addEventListener("click", () => narrateDialogue(m));
    const cont = $("#cont");
    if (cont) cont.addEventListener("click", async () => { step++; draw(); await sayLine(lines[step][1], false, 1); if (lines[step + 1] && lines[step + 1][0] !== me) { /* wait for click */ } });
    const rs = $("#restart"); rs && rs.addEventListener("click", () => { step = -1; draw(); });
    if (step >= lines.length - 1) { if (opt.onDone) opt.onDone(); else { const st = mst(m.id); if (!st.convo) { st.convo = true; save(); toast("Conversation completed!"); } } }
    const cm = $("#cmic"), ch = $("#chint"), cs = $("#cshow");
    if (ch) ch.addEventListener("click", () => { $("#lhint").hidden = false; });
    const accept = () => { step++; draw(); sayLine(lines[step][1]); };
    if (cs) cs.addEventListener("click", accept);
    if (cm) cm.addEventListener("click", async () => {
      if (cm.classList.contains("live")) { listen.stop && listen.stop(); return; }
      cm.classList.add("live"); cm.textContent = "Listening…";
      try {
        $("#cfb").textContent = "Listening… speak now.";
        const heard = await listen(t => { $("#cfb").innerHTML = `I hear: <span class="heard">${esc(t)}</span>`; });
        cm.classList.remove("live"); cm.textContent = "Speak";
        const l = lines[step + 1];
        const info = matchInfo(heard, [l[1], l[2]]), sc = info.sc;
        if (heard.length) noteSounds(info, sc);
        const whole = wordsOk(info);
        if (sc >= 0.65 && whole) { toast("Well said!"); accept(); }
        else if (sc >= 0.42 && whole) {
          toast("Almost perfect, counted as correct."); accept();
          const bs = pane.querySelectorAll("#chat .bubble.me:not(.hidden-line)"), lb = bs[bs.length - 1];
          if (lb) lb.insertAdjacentHTML("beforeend", `<div class="mute small" style="margin-top:6px">Almost: what can be clearer</div>${diffBox(info, false)}`);
        }
        else $("#cfb").innerHTML = heard.length ? `<b>Not quite yet.</b> Try again, or press Show line.${diffBox(info, false)}` : "I didn't hear anything. Try again.";
      } catch (e) { cm.classList.remove("live"); cm.textContent = "Speak"; $("#cfb").textContent = "Speech recognition didn't work here. Say it out loud and press Show line."; }
    });
    // If the first line belongs to the other role, show it right away
    if (step === -1 && lines[0][0] !== me) { step = 0; draw(); sayLine(lines[0][1]); }
  };
  draw();
}

// ---------- narrator ----------
let narr = { on: false, paused: false, stop: false };
async function waitWhilePaused() { while (narr.paused && !narr.stop) await sleep(200); }
async function narrate(items, o = {}) {
  if (!synth) { toast("Your browser has no speech output. Use Chrome or Edge."); return; }
  narr.stop = true; synth.cancel(); await sleep(150);
  narr = { on: true, paused: false, stop: false };
  const pl = $("#player"); pl.hidden = false;
  const mode = o.mode || S.settings.narrMode, reps = S.settings.repeats, pause = S.settings.pause * 1000;
  let vn = 0;
  const nVoice = () => { const a = S.settings.narrVoice || S.settings.voice, b = S.settings.narrVoice2; return S.settings.narrAlt && b ? (vn % 2 ? b : a) : a; };
  const say = async (txt, lang, rate) => { await waitWhilePaused(); if (narr.stop) return; await speak(txt, { lang, rate, voice: lang === "en" ? "" : nVoice(), narr: true }); };
  const gap = async ms => { const end = Date.now() + ms; while (Date.now() < end && !narr.stop) { await sleep(100); await waitWhilePaused(); } };
  for (let n = 0; n < items.length && !narr.stop; n++) {
    const it = items[n]; vn = n;
    $("#plJp").textContent = it.jp;
    $("#plSub").textContent = `${n + 1}/${items.length} · ${it.romaji} · ${it.en}${o.title ? " · " + o.title : ""}`;
    if (mode === "recall") {
      await say(it.en, "en"); await gap(pause + 1000);           // you try to say it
      for (let r = 0; r < reps; r++) { await say(sayText(it), "ja"); await gap(pause); } // you repeat
    } else {
      for (let r = 0; r < reps; r++) { await say(sayText(it), "ja"); await gap(pause); }
      if (S.settings.narrEnglish) { await say(it.en, "en"); await gap(500); }
      await say(sayText(it), "ja", 0.7); await gap(pause);
    }
  }
  pl.hidden = true; narr.on = false;
}
async function narrateDialogue(m) {
  if (!synth || !m.dialogue) return;
  narr.stop = true; synth.cancel(); await sleep(150);
  narr = { on: true, paused: false, stop: false };
  const pl = $("#player"); pl.hidden = false;
  for (const l of m.dialogue.lines) {
    if (narr.stop) break;
    await waitWhilePaused();
    $("#plJp").textContent = l[1];
    $("#plSub").textContent = `${m.dialogue.roles[l[0]]} · ${l[3]} · ${l[4]}`;
    const v2 = S.settings.narrVoice2 || (jaVoices.find(v => VOICE_INFO[Object.keys(VOICE_INFO).find(k => v.name.toLowerCase().includes(k))] === "male") || {}).name;
    await speak(l[1], l[0] === "A" && v2 ? { voice: v2 } : { pitch: l[0] === "A" ? 0.9 : 1.15, voice: S.settings.narrVoice || "" });
    await sleep(700);
  }
  pl.hidden = true; narr.on = false;
}
$("#plPause").addEventListener("click", () => { narr.paused = !narr.paused; $("#plPause").textContent = narr.paused ? "Resume" : "Pause"; if (narr.paused) synth.cancel(); });
$("#plStop").addEventListener("click", () => { narr.stop = true; narr.paused = false; $("#plPause").textContent = "Pause"; synth && synth.cancel(); $("#player").hidden = true; });

function narratorControls() {
  const s = S.settings;
  const opts = sel => jaVoices.map(v => `<option value="${esc(v.name)}" ${v.name === sel ? "selected" : ""}>${esc(voiceLabel(v))}</option>`).join("");
  return `<div class="panel">
    ${jaVoices.length ? `<div class="voice-row"><label class="f">Narrator voice<select id="nVoice"><option value="">Same as the app voice</option>${opts(s.narrVoice)}</select></label><button class="btn ghost small" id="nTest" type="button">▶ Try</button></div>
    <label class="ck"><input type="checkbox" id="nAlt" ${s.narrAlt ? "checked" : ""} ${jaVoices.length > 1 ? "" : "disabled"}> Take turns with a second voice (good listening practice: you hear more than one speaker)</label>
    <div class="voice-row" id="nAltRow" ${s.narrAlt ? "" : "hidden"}><label class="f">Second voice<select id="nVoice2"><option value="">Choose…</option>${opts(s.narrVoice2)}</select></label><button class="btn ghost small" id="nTest2" type="button">▶ Try</button></div>
    <label class="f">Voice pitch<select id="nPitch">${[[0.85, "Lower"], [1, "Normal"], [1.15, "Higher"]].map(([v, l]) => `<option value="${v}" ${(s.pitch || 1) == v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    <label class="f">Narrator speed<select id="nRate">${[[0.8, "Slower"], [1, "Normal"], [1.15, "Faster"]].map(([v, l]) => `<option value="${v}" ${(s.narrRate || 1) == v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    <p class="mute small">${jaVoices.length} Japanese voice${jaVoices.length === 1 ? "" : "s"} found on this computer. More voices: see the tip below.</p>` : `<p class="mute">No Japanese voice found. See the tip below.</p>`}
    <label class="f">Style
      <select id="nMode"><option value="repeat" ${s.narrMode === "repeat" ? "selected" : ""}>Listen and repeat: Japanese, pause, English, slow Japanese</option>
      <option value="recall" ${s.narrMode === "recall" ? "selected" : ""}>Recall: English first, you answer in Japanese, then the answer</option></select></label>
    <label class="f"><span>Pause to speak: <span id="pv">${s.pause}</span> seconds</span><input type="range" id="nPause" min="1" max="8" step="1" value="${s.pause}"></label>
    <label class="f">Japanese repeats<select id="nRep">${[1, 2, 3].map(n => `<option ${s.repeats === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
    <label class="ck"><input type="checkbox" id="nEn" ${s.narrEnglish ? "checked" : ""}> Read the English translation too</label>
  </div>`;
}
function bindNarratorControls() {
  const s = S.settings;
  $("#nMode").addEventListener("change", e => { s.narrMode = e.target.value; save(); });
  $("#nPause").addEventListener("input", e => { s.pause = +e.target.value; $("#pv").textContent = s.pause; save(); });
  $("#nRep").addEventListener("change", e => { s.repeats = +e.target.value; save(); });
  $("#nEn").addEventListener("change", e => { s.narrEnglish = e.target.checked; save(); });
  const nv = $("#nVoice"); if (!nv) return;
  const test = name => { synth.cancel(); speak("こんにちは。駅はどこですか。", { voice: name || s.voice, narr: true }); };
  nv.addEventListener("change", e => { s.narrVoice = e.target.value; save(); test(s.narrVoice); });
  $("#nTest").addEventListener("click", () => test(s.narrVoice));
  $("#nAlt").addEventListener("change", e => { s.narrAlt = e.target.checked; $("#nAltRow").hidden = !s.narrAlt; if (s.narrAlt && !s.narrVoice2) { const other = jaVoices.find(v => v.name !== (s.narrVoice || s.voice || (jaVoices[0] || {}).name)); if (other) { s.narrVoice2 = other.name; $("#nVoice2").value = other.name; } } save(); });
  $("#nVoice2").addEventListener("change", e => { s.narrVoice2 = e.target.value; save(); test(s.narrVoice2); });
  $("#nTest2").addEventListener("click", () => test(s.narrVoice2));
  $("#nPitch").addEventListener("change", e => { s.pitch = +e.target.value; save(); test(s.narrVoice); });
  $("#nRate").addEventListener("change", e => { s.narrRate = +e.target.value; save(); test(s.narrVoice); });
}
const VOICE_TIP = `<details class="panel"><summary>How to get more (and better) Japanese voices</summary>
  <ul>
    <li><b>Microsoft Edge</b> has natural online voices, such as Nanami (female) and Keita (male). Open this app in Edge to get them.</li>
    <li><b>Windows voices</b> (work offline): Settings › Time & language › Speech › Manage voices › Add voices › Japanese. Or add Japanese with “Speech” under Time & language › Language & region. Then restart the browser.</li>
    <li><b>Google Chrome</b> adds its own “Google 日本語” voice.</li>
  </ul>
  <p class="mute">The app lists every Japanese voice your browser offers. Which ones you get depends on the browser and the computer.</p></details>`;
function paneNarrateModule(m, pane) {
  pane.innerHTML = `<p>The narrator reads this module aloud so you can practice without looking at the screen: on a walk, in the car, while cooking. Say every phrase out loud in the pauses.</p>
    ${narratorControls()}
    <div class="row"><button class="btn" id="go" type="button">▶ Narrate module ${m.nr}</button>${m.dialogue ? `<button class="btn ghost" id="goD" type="button">▶ Play the conversation</button>` : ""}</div>`;
  bindNarratorControls();
  $("#go").addEventListener("click", () => narrate(m.items, { title: m.title }));
  const gd = $("#goD"); gd && gd.addEventListener("click", () => narrateDialogue(m));
}
function pageNarrator() {
  setNav("narrator");
  const started = MODS.filter(m => unlocked(m));
  app.innerHTML = `<h1>Narrator</h1>
    <p>Hands-free practice. The narrator reads Japanese phrases aloud with pauses so you can repeat them, like an audio course. Pick what to hear.</p>
    ${narratorControls()}
    <div class="panel">
      <label class="f">What to play
        <select id="src">
          <option value="due">Today's review (${dueItems().length} due)</option>
          <option value="learned">Everything I have practiced (${ITEMS.concat(DWORDS, SITEMS).filter(isSeen).length})</option>
          <option value="weak">My weakest 20</option>
          ${started.map(m => `<option value="m:${esc(m.id)}">Module ${m.nr}: ${esc(m.title)}</option>`).join("")}
          ${Array.from({ length: nextDay() }, (_, k) => k + 1).reverse().map(d => `<option value="d:${d}">Daily lesson, day ${d}: sentences and words</option>`).join("")}
        </select></label>
      <label class="ck"><input type="checkbox" id="shuf" checked> Shuffle</label>
      <button class="btn" id="go" type="button">▶ Start narrator</button>
    </div>
    ${VOICE_TIP}`;
  bindNarratorControls();
  $("#go").addEventListener("click", () => {
    const v = $("#src").value;
    const all = ITEMS.concat(DWORDS, SITEMS);
    let list = v === "due" ? dueItems() : v === "learned" ? all.filter(isSeen) : v === "weak" ? all.filter(isSeen).sort((a, b) => boxOf(a) - boxOf(b)).slice(0, 20) : v.startsWith("d:") ? daySent(+v.slice(2)).concat(dayWords(+v.slice(2))) : modById(v.slice(2)).items;
    if (!list.length) { toast("Nothing to play yet. Start a module first."); return; }
    if ($("#shuf").checked) list = shuffle(list);
    narrate(list);
  });
}

// ---------- daily review ----------
function pageReview() {
  setNav("review");
  const due = dueItems();
  const fallback = weakFirst(ITEMS.filter(isSeen)).slice(0, 12);
  const wk = weakItems(5), wkeys = new Set(wk.map(i => i.key));
  const items = wk.concat((due.length ? due : fallback).filter(i => !wkeys.has(i.key))).slice(0, 20);
  app.innerHTML = `<h1>Daily review</h1>
    ${wk.length ? `<p class="goal">⚑ Your ${wk.length} weakest items come first. <a href="#weak">See all weak points</a></p>` : ""}
    <p>${due.length ? `${due.length} words and phrases are due today. Short reviews every day keep everything fresh until your trip.` : items.length ? "Nothing is due today. Here is a bonus round with your weakest items." : "You haven't practiced anything yet. Start with module 1."}</p>
    <div id="pane"></div>`;
  if (!items.length) { $("#pane").innerHTML = `<a class="btn" href="#m/${MODS[0].id}/learn">Start module 1</a>`; return; }
  const plan = items.map((it, n) => wkeys.has(it.key) ? { it, type: it.ctx ? "reply" : "speak", ctx: it.ctx, label: "Your weak points first" } : { it, type: ["listen", "speak", "en2jp", "speak"][n % 4] });
  runQuiz($("#pane"), items, { plan, title: "Daily review", next: "#home", nextLabel: "Back to the course" });
}

// ---------- words ----------
function pageWords() {
  setNav("words");
  const avail = ITEMS.filter(i => unlocked(i.mod)).concat(DWORDS.filter(i => S.settings.unlockAll || i.day <= nextDay()));
  app.innerHTML = `<h1>Words and phrases</h1>
    <p>Everything from the modules you have unlocked and the daily lessons you have reached: ${avail.filter(i => i.kind === "word").length} words and ${avail.filter(i => i.kind === "phrase").length} phrases. Search in English, Japanese or romaji.</p>
    <div class="panel row">
      <button class="btn" id="pw" type="button">Practice 15 words</button>
      <button class="btn ghost" id="pp" type="button">Practice 15 phrases</button>
      <span class="spacer"></span>
      <input type="text" id="q" placeholder="Search, e.g. station or eki" aria-label="Search">
      <select id="kind" aria-label="Type"><option value="all">Words and phrases</option><option value="word">Words only</option><option value="phrase">Phrases only</option></select>
    </div>
    <div id="pane"></div><div class="list" id="wl"></div>`;
  const draw = () => {
    const q = norm($("#q").value), k = $("#kind").value;
    const list = avail.filter(i => (k === "all" || i.kind === k) && (!q || [i.jp, i.kana, i.romaji, i.en].some(f => norm(f).includes(q))));
    $("#wl").innerHTML = list.slice(0, 300).map(itemRow).join("") + (list.length > 300 ? `<p class="mute">Showing 300 of ${list.length}. Search to narrow it down.</p>` : "") || `<p class="mute">No matches.</p>`;
  };
  $("#q").addEventListener("input", draw); $("#kind").addEventListener("change", draw); draw();
  const practice = kind => {
    const pool = weakFirst(avail.filter(i => i.kind === kind)).slice(0, 15);
    $("#wl").innerHTML = "";
    runQuiz($("#pane"), pool, { types: ["listen", "en2jp", "speak"], title: kind === "word" ? "Word practice" : "Phrase practice", next: "#words", nextLabel: "Back to the list" });
  };
  $("#pw").addEventListener("click", () => practice("word"));
  $("#pp").addEventListener("click", () => practice("phrase"));
}

// ---------- resources ----------
const RESOURCES = [
  ["NHK WORLD-JAPAN: Easy Japanese", "https://www.nhk.or.jp/lesson/en/", "Free audio course of 48 short conversation lessons, with a podcast version. Great for listening."],
  ["Japan Foundation: Irodori", "https://www.irodori.jpf.go.jp/en/", "Free textbooks and audio for everyday Japanese in Japan (Starter to Elementary 2), plus an online course."],
  ["JF Japanese e-Learning Minato", "https://minato-jf.jp/", "Free self-study courses from the Japan Foundation, including Marugoto A1 and kana courses."],
  ["Marugoto Plus", "https://marugotoweb.jp/", "Free videos and exercises for beginners, including speaking practice with short dramas."],
  ["Erin's Challenge", "https://www.erin.jpf.go.jp/en/", "Free video skits about a student in Japan. Useful phrases with subtitles."],
  ["Japan Visitor Hotline (JNTO)", "https://www.japan.travel/en/plan/hotline/", "24/7 help in English for visitors: 050-3816-2787. Police 110, ambulance and fire 119."],
  ["Visit Japan Web", "https://www.digital.go.jp/en/services/visit_japan_web-en/", "Official government service to fill in your immigration and customs forms online before you land, so you can use QR codes at the airport."],
  ["Tax-free shopping changes (Nov 2026)", "https://www.japan-guide.com/news/tax-free-shopping.html", "From 1 November 2026 you pay the full price in the shop and claim the tax back when you leave Japan."],
  ["JMdict (EDRDG)", "https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project", "The open Japanese-English dictionary behind the 5,100 words of the daily lessons (CC BY-SA 4.0)."],
  ["Tatoeba", "https://tatoeba.org/", "Open collection of example sentences with translations, used for the daily lesson sentences (CC BY 2.0 FR)."],
];
function pageResources() {
  setNav("resources");
  app.innerHTML = `<h1>Resources and study plan</h1>
    <p>This app teaches the core of spoken travel Japanese. These free resources are the best next steps. All of them were checked to be free at the time of writing (December 2026).</p>
    <div class="res">${RESOURCES.map(r => `<a href="${esc(r[1])}" target="_blank" rel="noopener"><b>${esc(r[0])}</b><span>${esc(r[2])}</span></a>`).join("")}</div>
    <h2>A study routine that works</h2>
    <div class="panel"><table><tbody>
      <tr><td><b>Daily, 5 min</b></td><td>Daily review. Spaced repetition brings back each phrase right before you would forget it.</td></tr>
      <tr><td><b>Daily, 15 min</b></td><td>One module step: warm-up, learn, listen, speak, conversation. One module every two or three days is a good pace.</td></tr>
      <tr><td><b>On the go</b></td><td>The narrator with “Recall” style, while walking or commuting. Answer out loud in the pauses.</td></tr>
      <tr><td><b>Weekly</b></td><td>One NHK Easy Japanese lesson for extra listening, and replay the conversations from past modules.</td></tr>
      <tr><td><b>Before the trip</b></td><td>Redo the review modules (10, 20, 30, 40, 50) and the emergency module.</td></tr>
    </tbody></table></div>
    <h2>How the app helps you be understood</h2>
    <p>Japanese pronunciation is simple and consistent: five vowels, even rhythm, few difficult sounds. Speaking every phrase out loud, with the microphone or the narrator, matters more than reading. The speech recognition in the Speak tab checks whether a Japanese speech engine understands you, which is a good proxy for whether people in Japan will.</p>`;
}

// ---------- settings ----------
function pageSettings() {
  setNav("settings");
  const s = S.settings;
  app.innerHTML = `<h1>Settings</h1>${onlineNote}
    <h2>Your name</h2>
    <div class="panel">
      <p>Lessons like “I'm …” and “The name is …” use your own name. Foreign names are written in katakana, by how they sound. Examples: Anna アンナ (Anna), Lisa リサ (Risa), Emma エマ (Ema), Sophie ソフィー (Sofī), Tijmen テイメン (Teimen).</p>
      <div class="row" style="gap:10px;align-items:flex-end">
        <label class="f">Your name<input type="text" id="myName" value="${esc(ME.en)}" autocomplete="off"></label>
        <label class="f">In katakana<input type="text" id="myKana" value="${esc(ME.ka)}" autocomplete="off" lang="ja"></label>
        <label class="f">How it sounds (romaji)<input type="text" id="myRomaji" value="${esc(ME.ro)}" autocomplete="off"></label>
        <button class="btn" id="saveName" type="button">Save name</button>
      </div>
      <p class="mute small" id="nameMsg"></p>
    </div>
    <h2>Voice</h2>
    <div class="panel">
      ${jaVoices.length ? `<label class="f">Japanese voice<select id="voice">${jaVoices.map(v => `<option value="${esc(v.name)}" ${v.name === s.voice ? "selected" : ""}>${esc(voiceLabel(v))}</option>`).join("")}</select></label>`
      : `<p><b>No Japanese voice found.</b> Open the app in Microsoft Edge (best: natural voices) or Google Chrome. On Windows you can also add Japanese under Settings › Time & language › Language & region › Add a language › Japanese, with speech.</p>`}
      ${enVoices.length ? `<label class="f">English voice (narrator)<select id="enVoice">${enVoices.map(v => `<option ${v.name === s.enVoice ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>` : ""}
      <label class="f"><span>Japanese speed: <span id="rv">${s.rate}</span>×</span><input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${s.rate}"></label>
      <button class="btn ghost" id="test" type="button">▶ Test: こんにちは、よろしくお願いします。</button>
      <p class="mute">More narrator voice options (second voice, pitch, speed) are on the Narrator page.</p>
      <p class="mute" style="margin-top:10px">Speech recognition (microphone): ${SR ? "available in this browser. It needs an internet connection." : "not available in this browser. Use Chrome or Edge."}</p>
    </div>
    ${VOICE_TIP}
    <h2>Display</h2>
    <div class="panel">
      <label class="ck"><input type="checkbox" id="romaji" ${s.romaji ? "checked" : ""}> Show romaji (Japanese in Latin letters)</label>
      <label class="ck"><input type="checkbox" id="kana" ${s.kana ? "checked" : ""}> Show kana reading under kanji</label>
      <label class="ck"><input type="checkbox" id="unlock" ${s.unlockAll ? "checked" : ""}> Everything open: all modules and daily lessons (untick to unlock them in order)</label>
    </div>
    <h2>Your trip</h2>
    <div class="panel">
      <label class="f">Departure date<input type="date" id="trip" value="${esc(s.tripDate || "")}"></label>
      <p class="mute">The course page then shows a countdown and how many modules per week you need to finish before you fly.</p>
    </div>
    <h2>Save your progress</h2>
    <div class="panel">
      <p>Progress is saved automatically in this browser. ${canFolder ? "Connect your <b>Japans learning app</b> folder to also keep it in <b>progress.json</b> there, so it survives clearing the browser and can be copied to another computer." : "Use export to keep a copy as a file."}</p>
      <div class="row">
        ${canFolder ? `<button class="btn" id="folder" type="button">${folderState === "connected" ? "Connected: " + esc(dirHandle.name) + " (change)" : folderState === "needs-permission" ? "Reconnect save folder" : "Connect save folder"}</button>` : ""}
        <a class="btn ghost" id="export" href="#settings">Export progress</a>
        <label class="btn ghost" for="import">Import progress</label><input type="file" id="import" accept=".json,application/json" hidden>
        <button class="btn ghost" id="reset" type="button">Reset progress</button>
      </div>
    </div>`;
  const v = $("#voice"); v && v.addEventListener("change", e => { s.voice = e.target.value; save(); sayLine("こんにちは、よろしくお願いします。"); });
  const ev = $("#enVoice"); ev && ev.addEventListener("change", e => { s.enVoice = e.target.value; save(); });
  $("#rate").addEventListener("input", e => { s.rate = +e.target.value; $("#rv").textContent = s.rate; save(); });
  $("#test").addEventListener("click", () => sayLine("こんにちは、よろしくお願いします。"));
  $("#romaji").addEventListener("change", e => { s.romaji = e.target.checked; save(); bodyCls(); });
  $("#kana").addEventListener("change", e => { s.kana = e.target.checked; save(); bodyCls(); });
  $("#saveName").addEventListener("click", () => {
    const en = $("#myName").value.trim(), ka = $("#myKana").value.trim().normalize("NFKC"), ro = $("#myRomaji").value.trim();
    if (!en || !ro || !/^[\u30a0-\u30ffー・]+$/.test(ka)) { $("#nameMsg").textContent = "Fill in all three. The katakana box may only contain katakana, for example アンナ."; return; }
    s.myName = en; s.myKana = ka; s.myRomaji = ro; s.nameSet = true; save(); toast("Name saved."); setTimeout(() => location.reload(), 500);
  });
  $("#unlock").addEventListener("change", e => { s.unlockAll = e.target.checked; save(); });
  $("#trip").addEventListener("change", e => { S.settings.tripDate = e.target.value; save(); toast(e.target.value ? "Trip date saved" : "Trip date removed"); });
  const fb = $("#folder"); fb && fb.addEventListener("click", () => { if (folderState === "connected") { folderState = "none"; dirHandle = null; } folderConnect(); });
  $("#export").addEventListener("click", e => {
    const a = e.currentTarget;
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }));
    a.download = "japanese-progress-" + dayKey(Date.now()) + ".json";
  });
  $("#import").addEventListener("change", async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (d.v !== 1 || !d.items) throw new Error("not a progress file");
      S = d; S.settings = openAll({ ...DEFAULTS, ...(S.settings || {}) }); save(); toast("Progress imported."); route();
    } catch (err) { toast("Could not import: " + err.message); }
  });
  let armed = false;
  $("#reset").addEventListener("click", e => {
    if (!armed) { armed = true; e.target.textContent = "Click again to erase all progress"; setTimeout(() => { armed = false; e.target.textContent = "Reset progress"; }, 4000); return; }
    const keep = S.settings; S = fresh(); S.settings = keep; save(); toast("Progress reset."); route();
  });
}

// ---------- router ----------
// ---------- toolkit: kana chart, dictation, pronunciation lab, survival card, progress ----------
const KANA_ROWS = [
  ["a", "i", "u", "e", "o"], ["ka", "ki", "ku", "ke", "ko"], ["sa", "shi", "su", "se", "so"], ["ta", "chi", "tsu", "te", "to"],
  ["na", "ni", "nu", "ne", "no"], ["ha", "hi", "fu", "he", "ho"], ["ma", "mi", "mu", "me", "mo"], ["ya", "", "yu", "", "yo"],
  ["ra", "ri", "ru", "re", "ro"], ["wa", "", "", "", "wo"], ["n", "", "", "", ""]
];
const KANA_DAKU = [["ga", "gi", "gu", "ge", "go"], ["za", "ji", "zu", "ze", "zo"], ["da", "ji", "zu", "de", "do"], ["ba", "bi", "bu", "be", "bo"], ["pa", "pi", "pu", "pe", "po"]];
const KANA_YOON = [["kya", "kyu", "kyo"], ["sha", "shu", "sho"], ["cha", "chu", "cho"], ["nya", "nyu", "nyo"], ["hya", "hyu", "hyo"], ["mya", "myu", "myo"], ["rya", "ryu", "ryo"], ["gya", "gyu", "gyo"], ["ja", "ju", "jo"], ["bya", "byu", "byo"], ["pya", "pyu", "pyo"]];
const H = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもや ゆ よらりるれろわ   をん    ";
const HD = "がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ";
const HY = ["きゃきゅきょ", "しゃしゅしょ", "ちゃちゅちょ", "にゃにゅにょ", "ひゃひゅひょ", "みゃみゅみょ", "りゃりゅりょ", "ぎゃぎゅぎょ", "じゃじゅじょ", "びゃびゅびょ", "ぴゃぴゅぴょ"];
const toKata = s => s.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
function kanaCells(script) {
  const conv = script === "kata" ? toKata : (s => s);
  const cell = (k, r) => k && k.trim() ? `<button class="kana-cell" type="button" data-kana="${esc(k)}"><span class="k">${esc(conv(k))}</span><span class="r">${esc(r)}</span></button>` : `<span class="kana-cell empty"></span>`;
  const basic = KANA_ROWS.map((row, i) => row.map((r, j) => cell(H[i * 5 + j], r)).join("")).join("");
  const daku = KANA_DAKU.map((row, i) => row.map((r, j) => cell(HD[i * 5 + j], r)).join("")).join("");
  const yoon = KANA_YOON.map((row, i) => row.map((r, j) => cell(HY[i].slice(j * 2, j * 2 + 2), r)).join("")).join("");
  return { basic, daku, yoon };
}
function allKana(script) {
  const conv = script === "kata" ? toKata : (s => s);
  const out = [];
  KANA_ROWS.forEach((row, i) => row.forEach((r, j) => { const k = H[i * 5 + j]; if (k && k.trim()) out.push({ k: conv(k), h: k, r }); }));
  KANA_DAKU.forEach((row, i) => row.forEach((r, j) => out.push({ k: conv(HD[i * 5 + j]), h: HD[i * 5 + j], r })));
  KANA_YOON.forEach((row, i) => row.forEach((r, j) => { const h = HY[i].slice(j * 2, j * 2 + 2); out.push({ k: conv(h), h, r }); }));
  return out;
}
function pageKana(script) {
  setNav("toolkit");
  script = script === "kata" ? "kata" : "hira";
  const c = kanaCells(script);
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › Kana chart</p>
    <h1>${script === "kata" ? "Katakana カタカナ" : "Hiragana ひらがな"}</h1>
    <p>Tap any character to hear it. ${script === "kata" ? "Katakana is used for foreign words: コーヒー (kōhī, coffee), ホテル (hoteru, hotel), タクシー (takushī, taxi). You will see it on menus and signs everywhere." : "Hiragana is the basic Japanese alphabet. Every sound in the course can be written with it."} You don't have to read to speak, but recognising kana helps with signs, menus and station names.</p>
    <div class="row panel">
      <a class="btn ${script === "hira" ? "" : "ghost"}" href="#kana/hira">Hiragana</a>
      <a class="btn ${script === "kata" ? "" : "ghost"}" href="#kana/kata">Katakana</a>
      <span class="spacer"></span>
      <button class="btn ghost" id="kq" type="button">Quiz me (20)</button>
    </div>
    <div id="kpane">
    <h2>Basic sounds</h2>
    <div class="kana-grid">${c.basic}</div>
    <h2>With dakuten (゛) and handakuten (゜)</h2>
    <p class="mute">Two small dashes make a sound voiced: か ka → が ga. A small circle turns h into p: は ha → ぱ pa.</p>
    <div class="kana-grid">${c.daku}</div>
    <h2>Combined sounds</h2>
    <p class="mute">A small ゃ ゅ ょ after an i-sound merges them: き + ゃ = きゃ kya. A small っ doubles the next consonant: きって kitte (stamp). A long dash ー in katakana makes a vowel long: コーヒー kōhī.</p>
    <div class="kana-grid three">${c.yoon}</div>
    </div>`;
  app.querySelectorAll("[data-kana]").forEach(b => b.addEventListener("click", () => { synth && synth.cancel(); speak(b.dataset.kana, { rate: 0.8 }); }));
  $("#kq").addEventListener("click", () => kanaQuiz(script));
}
function kanaQuiz(script) {
  const pool = shuffle(allKana(script)).slice(0, 20);
  const all = allKana(script);
  let i = 0, score = 0;
  const pane = $("#kpane");
  const next = () => {
    if (i >= pool.length) {
      pane.innerHTML = `<div class="card center"><div class="result-big">${Math.round(100 * score / pool.length)}%</div><p>${score} of ${pool.length} correct.</p>
        <div class="row" style="justify-content:center"><button class="btn ghost" id="kagain" type="button">Again</button><a class="btn" href="#kana/${script}">Back to the chart</a></div></div>`;
      $("#kagain").addEventListener("click", () => kanaQuiz(script));
      return;
    }
    const q = pool[i];
    const mode = i % 2 ? "hear" : "read";
    const opts = shuffle([q, ...shuffle(all.filter(x => x.r !== q.r)).slice(0, 3)]);
    pane.innerHTML = `<div class="card center"><div class="prog"><span>Kana quiz</span><span>${i + 1} / ${pool.length}</span></div><div class="prog-bar"><i style="width:${100 * i / pool.length}%"></i></div>
      ${mode === "read" ? `<div class="prompt">Which sound is this?</div><div class="big-jp" style="font-size:72px">${esc(q.k)}</div>` : `<div class="prompt">Which character did you hear?</div><button class="play" id="kpl" type="button" aria-label="Play">▶</button>`}
      <div class="choices" style="margin-top:16px">${opts.map((o, n) => `<button class="choice" data-n="${n}" type="button">${mode === "read" ? esc(o.r) : `<span class="jp" style="font-size:30px">${esc(o.k)}</span>`}</button>`).join("")}</div><div id="kfb"></div></div>`;
    const play = () => { synth && synth.cancel(); speak(q.h, { rate: 0.8 }); };
    if (mode === "hear") { $("#kpl").addEventListener("click", play); setTimeout(play, 200); }
    let locked = false;
    pane.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
      if (locked) return; locked = true;
      const ok = opts[+b.dataset.n] === q; if (ok) score++;
      pane.querySelectorAll(".choice").forEach(x => { if (opts[+x.dataset.n] === q) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      if (mode === "read") play();
      $("#kfb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Correct!" : "Not quite."}</b> <span class="jp">${esc(q.k)}</span> = ${esc(q.r)}<div class="row" style="justify-content:center;margin-top:8px"><button class="btn" id="knx" type="button">Next</button></div></div>`;
      $("#knx").focus(); $("#knx").addEventListener("click", () => { i++; next(); });
    }));
  };
  next();
}

// romaji normaliser for dictation: macrons, long vowels and particles count as equal
const romaNorm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "")
  .replace(/ou|oo/g, "o").replace(/uu/g, "u").replace(/aa/g, "a").replace(/ii/g, "i").replace(/ee|ei/g, "e")
  .replace(/wa/g, "ha").replace(/wo/g, "o").replace(/m(?=[bpm])/g, "n").replace(/nn/g, "n").replace(/tch/g, "cch");
function dictScore(typed, it) {
  const t = String(typed || "").trim();
  if (!t) return 0;
  if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(t)) return similarity([t], [it.jp, it.kana]);
  const a = romaNorm(t), b = romaNorm(it.romaji);
  if (!a || !b) return 0;
  return 1 - lev(a, b) / Math.max(a.length, b.length);
}
function pageDictation(scope) {
  setNav("toolkit");
  const avail = ITEMS.filter(i => unlocked(i.mod));
  const cur = currentModule();
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › Dictation</p>
    <h1>Dictation</h1>
    <p>Listen to the Japanese and type what you hear, in romaji (like <i>sumimasen</i>) or in kana. Long vowels and macrons don't matter: <i>kohi</i>, <i>koohii</i> and <i>kōhī</i> all count. This trains your ear for real conversations.</p>
    <div class="panel row">
      <button class="btn" data-scope="current" type="button">Current module (${esc(cur.title)})</button>
      <button class="btn ghost" data-scope="words" type="button">15 words</button>
      <button class="btn ghost" data-scope="phrases" type="button">15 phrases</button>
      <button class="btn ghost" data-scope="weak" type="button">My weakest 15</button>
    </div>
    <div id="pane"></div>`;
  const start = sc => {
    let pool;
    if (sc === "current") pool = shuffle(cur.items).slice(0, 15);
    else if (sc === "words") pool = shuffle(avail.filter(i => i.kind === "word")).slice(0, 15);
    else if (sc === "phrases") pool = shuffle(avail.filter(i => i.kind === "phrase")).slice(0, 15);
    else pool = weakFirst(avail.filter(isSeen).length >= 5 ? avail.filter(isSeen) : avail).slice(0, 15);
    runDictation($("#pane"), pool);
  };
  app.querySelectorAll("[data-scope]").forEach(b => b.addEventListener("click", () => start(b.dataset.scope)));
  if (scope) start(scope);
}
function runDictation(pane, pool) {
  let i = 0, score = 0;
  const next = () => {
    if (i >= pool.length) {
      const pct = Math.round(100 * score / (pool.length * 2));
      pane.innerHTML = `<div class="card center"><div class="result-big">${pct}%</div><p>${pct >= 80 ? "Your ear is getting sharp!" : "Listening takes time. Use the slow button and try again."}</p>
        <div class="row" style="justify-content:center"><button class="btn ghost" id="dagain" type="button">Same words again</button><a class="btn" href="#toolkit">Back to the toolkit</a></div></div>`;
      $("#dagain").addEventListener("click", () => runDictation(pane, shuffle(pool)));
      return;
    }
    const it = pool[i];
    pane.innerHTML = `<div class="card center"><div class="prog"><span>Dictation</span><span>${i + 1} / ${pool.length}</span></div><div class="prog-bar"><i style="width:${100 * i / pool.length}%"></i></div>
      <div class="prompt">Type what you hear</div>
      <div class="row" style="justify-content:center"><button class="play" id="dpl" type="button" aria-label="Play">▶</button><button class="play slow" id="dpls" type="button" aria-label="Play slowly">0.7×</button></div>
      <form id="df" class="row" style="justify-content:center;margin-top:14px"><input id="din" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="romaji or kana" aria-label="Your answer" style="min-width:min(420px,80vw)"><button class="btn" type="submit">Check</button></form>
      <div class="row" style="justify-content:center;margin-top:6px"><button class="btn ghost small" id="dhint" type="button">Show English meaning</button><button class="btn ghost small" id="dskip" type="button">I don't know</button></div>
      <div id="dhintBox" class="mute"></div><div id="dfb"></div></div>`;
    $("#dpl").addEventListener("click", () => sayItem(it));
    $("#dpls").addEventListener("click", () => sayItem(it, true));
    $("#dhint").addEventListener("click", () => { $("#dhintBox").textContent = it.en; });
    setTimeout(() => sayItem(it), 250);
    $("#din").focus();
    let done = false;
    const check = (typed) => {
      if (done) return; done = true;
      const sc = typed === null ? 0 : dictScore(typed, it);
      const q = sc >= 0.75 ? 2 : sc >= 0.5 ? 1 : 0;
      score += q; grade(it, q);
      $("#dfb").innerHTML = `<div class="feedback ${q === 2 ? "good" : q === 1 ? "mid" : "bad"}"><b>${q === 2 ? (sc < 1 ? "Correct! (a small typo doesn't count)" : "Correct!") : q === 1 ? "Close!" : "Here's the answer:"}</b>
        ${typed ? `<div class="mute" style="font-size:14px">You typed: ${esc(typed)}</div>` : ""}
        <div class="big-jp" style="font-size:24px">${esc(it.jp)}</div><div class="ro">${esc(it.romaji)}</div><div class="mute">${esc(it.en)}</div>
        <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="dnx" type="button">Next</button></div></div>`;
      if (q < 2) sayItem(it, true);
      $("#dnx").focus(); $("#dnx").addEventListener("click", () => { i++; next(); });
    };
    $("#df").addEventListener("submit", e => { e.preventDefault(); check($("#din").value); });
    $("#dskip").addEventListener("click", () => check(null));
  };
  next();
}

// pronunciation lab: record yourself and compare with the example
let labRec = null, labStream = null, labUrl = "";
function stopLab() {
  try { labRec && labRec.state !== "inactive" && labRec.stop(); } catch (e) { }
  if (labStream) { labStream.getTracks().forEach(t => t.stop()); labStream = null; }
}
function pageLab() {
  setNav("toolkit");
  const cur = currentModule();
  const avail = ITEMS.filter(i => unlocked(i.mod));
  const canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › Pronunciation lab</p>
    <h1>Pronunciation lab</h1>
    <p>Listen to the example, record yourself, then play both back to back. Copy the rhythm and melody, not just the sounds: Japanese gives every syllable about the same length, and long vowels and double consonants really are longer.</p>
    ${canRec ? "" : `<p class="feedback bad">Recording isn't supported in this browser. Use Chrome or Edge.</p>`}
    <div class="panel row">
      <select id="labMod" aria-label="Module">${MODS.filter(unlocked).map(m => `<option value="${esc(m.id)}" ${m === cur ? "selected" : ""}>${m.nr}. ${esc(m.title)}</option>`).join("")}</select>
      <button class="btn ghost" id="labRand" type="button">Random phrase</button>
    </div>
    <div id="labCard"></div>
    <div class="list" id="labList"></div>`;
  let it = null;
  const showList = () => {
    const m = modById($("#labMod").value);
    $("#labList").innerHTML = m.items.map(x => `<button class="lab-pick ${x === it ? "on" : ""}" data-k="${esc(x.key)}" type="button"><span class="jp">${esc(x.jp)}</span> <span class="mute">${esc(x.en)}</span></button>`).join("");
    $("#labList").querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => pick(BYKEY[b.dataset.k])));
  };
  const pick = x => {
    it = x; stopLab(); if (labUrl) { URL.revokeObjectURL(labUrl); labUrl = ""; }
    $("#labCard").innerHTML = `<div class="card center">
      <div class="big-jp">${esc(it.jp)}</div>${it.kana !== it.jp ? `<div class="kana">${esc(it.kana)}</div>` : ""}<div class="ro">${esc(it.romaji)}</div><div class="mute">${esc(it.en)}</div>
      <div class="lab-steps">
        <div><span class="step-nr">1</span><div class="row"><button class="play" id="lp" type="button" aria-label="Play example">▶</button><button class="play slow" id="lps" type="button" aria-label="Play slowly">0.7×</button></div><div class="mute small">Listen</div></div>
        <div><span class="step-nr">2</span><button class="mic" id="lrec" type="button" ${canRec ? "" : "disabled"}>Record</button><div class="mute small" id="lrecHint">Press, speak, press again</div></div>
        <div><span class="step-nr">3</span><div class="row"><button class="btn" id="lcmp" type="button" disabled>Compare</button><button class="btn ghost small" id="lme" type="button" disabled>Only me</button></div><div class="mute small">Example, then you</div></div>
      </div>
      <div class="row" style="justify-content:center;margin-top:8px"><button class="btn ghost small" id="lshadow" type="button" ${canRec ? "" : "disabled"}>Shadowing: play and record at once</button></div>
      <audio id="laud" hidden></audio></div>`;
    $("#lp").addEventListener("click", () => sayItem(it));
    $("#lps").addEventListener("click", () => sayItem(it, true));
    const aud = $("#laud");
    const playMe = () => new Promise(r => { if (!labUrl) return r(); aud.src = labUrl; aud.onended = r; aud.onerror = r; aud.play().catch(r); });
    $("#lme").addEventListener("click", playMe);
    $("#lcmp").addEventListener("click", async () => { await sayItem(it); await sleep(400); await playMe(); });
    const recBtn = $("#lrec");
    const startRec = async (autoStopMs) => {
      try {
        labStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e) { $("#lrecHint").textContent = "Microphone blocked. Allow it in the address bar and try again."; return false; }
      const chunks = [];
      labRec = new MediaRecorder(labStream);
      labRec.ondataavailable = e => e.data.size && chunks.push(e.data);
      labRec.onstop = () => {
        if (labStream) { labStream.getTracks().forEach(t => t.stop()); labStream = null; }
        if (labUrl) URL.revokeObjectURL(labUrl);
        labUrl = URL.createObjectURL(new Blob(chunks, { type: labRec.mimeType || "audio/webm" }));
        recBtn.classList.remove("live"); recBtn.textContent = "Record again";
        $("#lrecHint").textContent = "Recorded. Now compare.";
        $("#lcmp").disabled = false; $("#lme").disabled = false;
        const k = dayKey(Date.now()); S.days[k] = (S.days[k] || 0) + 1; save();
      };
      labRec.start();
      recBtn.classList.add("live"); recBtn.textContent = "Stop";
      $("#lrecHint").textContent = "Recording…";
      if (autoStopMs) setTimeout(() => { try { labRec.state === "recording" && labRec.stop(); } catch (e) { } }, autoStopMs);
      return true;
    };
    recBtn.addEventListener("click", async () => {
      if (labRec && labRec.state === "recording") { labRec.stop(); return; }
      synth && synth.cancel();
      await startRec();
    });
    $("#lshadow").addEventListener("click", async () => {
      if (labRec && labRec.state === "recording") return;
      const ms = 1800 + sayText(it).length * 420 / S.settings.rate;
      if (await startRec(ms)) sayItem(it, false);
    });
    showList();
  };
  $("#labMod").addEventListener("change", () => { const m = modById($("#labMod").value); pick(m.items.find(x => x.kind === "phrase") || m.items[0]); });
  $("#labRand").addEventListener("click", () => { const ph = avail.filter(x => x.kind === "phrase"); pick(ph[Math.floor(Math.random() * ph.length)]); });
  pick(cur.items.find(x => x.kind === "phrase") || cur.items[0]);
}

// printable survival card
const SURVIVAL = [
  ["Basics", ["すみません", "ありがとうございます", "はい", "いいえ", "大丈夫です", "お願いします", "日本語が少しだけ話せます", "もう一度お願いします", "ゆっくり話してください", "英語を話せますか"]],
  ["Getting around", ["トイレはどこですか", "駅はどこですか", "この電車は大阪に行きますか", "駅に行きたいんですが", "ここでいいです"]],
  ["Food and shopping", ["これをください", "いくらですか", "カードで払えますか", "水をください", "お会計お願いします", "英語のメニューはありますか", "おすすめは何ですか", "袋はいりません", "いただきます", "ごちそうさまでした"]],
  ["Problems and emergencies", ["助けて！", "道に迷いました", "病院に行きたいです", "救急車を呼んでください", "財布をなくしました"]]
];
function survivalItems() {
  const used = new Set();
  const find = jp => {
    const n = norm(jp);
    return ITEMS.find(i => norm(i.jp) === n && !used.has(i.key)) || ITEMS.find(i => norm(i.jp).startsWith(n) && i.jp.length <= jp.length + 3 && !used.has(i.key));
  };
  return SURVIVAL.map(([title, list]) => [title, list.map(jp => { const it = find(jp); if (it) used.add(it.key); return it; }).filter(Boolean)]);
}
function pageCard() {
  setNav("toolkit");
  const groups = survivalItems();
  app.innerHTML = `<p class="crumb noprint"><a href="#toolkit">Toolkit</a> › Survival card</p>
    <div class="noprint"><h1>Survival card</h1>
    <p>The ${groups.reduce((s, g) => s + g[1].length, 0)} phrases you'll use most, on one page. Print it, fold it and keep it in your wallet or passport cover, or take a screenshot for your phone. Tap ▶ to hear a phrase, or tap the Japanese to show it full screen to someone.</p>
    <div class="row panel"><button class="btn" id="print" type="button">Print</button></div></div>
    <div class="survival">
      <div class="sv-head"><span class="jp">旅の日本語</span> Japanese survival card</div>
      ${groups.map(([t, list]) => `<section><h3>${esc(t)}</h3>${list.map(it => `<div class="sv-row"><button class="play noprint" data-say="${esc(it.key)}" type="button" aria-label="Play">▶</button><span class="sv-jp jp" data-show="${esc(it.key)}" title="Tap to show full screen">${esc(it.jp)}</span><span class="sv-ro">${esc(it.romaji)}</span><span class="sv-en">${esc(it.en)}</span></div>`).join("")}</section>`).join("")}
      <section class="sv-emerg"><h3>Emergency numbers</h3>
        <div class="sv-row"><span class="sv-jp">110</span><span class="sv-ro">Police</span><span class="sv-en">keisatsu</span></div>
        <div class="sv-row"><span class="sv-jp">119</span><span class="sv-ro">Ambulance and fire</span><span class="sv-en">kyūkyūsha / shōbō</span></div>
        <div class="sv-row"><span class="sv-jp">050-3816-2787</span><span class="sv-ro">Japan Visitor Hotline</span><span class="sv-en">24/7, English</span></div>
      </section>
    </div>`;
  $("#print").addEventListener("click", () => window.print());
}

// progress overview
function pageProgress() {
  setNav("progress");
  const done = MODS.filter(m => mst(m.id).done).length;
  const seen = ITEMS.filter(isSeen);
  const strong = ITEMS.filter(i => boxOf(i) >= 4).length;
  const total = Object.values(S.days).reduce((s, n) => s + n, 0);
  const parts = JP.parts.map(p => { const ms = MODS.filter(m => m.part === p.name); return { name: p.name, n: ms.length, done: ms.filter(m => mst(m.id).done).length, mastery: ms.length ? Math.round(ms.reduce((s, m) => s + modMastery(m), 0) / ms.length) : 0 }; });
  const boxes = [0, 1, 2, 3, 4, 5, 6].map(b => seen.filter(i => boxOf(i) === b).length);
  const maxBox = Math.max(1, ...boxes);
  const days = []; for (let d = 27; d >= 0; d--) { const t = today() - d * DAY; days.push({ t, n: S.days[dayKey(t)] || 0 }); }
  const maxDay = Math.max(1, ...days.map(d => d.n));
  const lvl = n => n === 0 ? 0 : n <= maxDay * 0.25 ? 1 : n <= maxDay * 0.5 ? 2 : n <= maxDay * 0.75 ? 3 : 4;
  const fmt = t => new Date(t).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const medals = { gold: 0, silver: 0, bronze: 0 }; MODS.forEach(m => { const md = medal(m); if (md) medals[md]++; });
  const BOXNAME = ["New / forgotten", "Level 1", "Level 2", "Level 3", "Level 4", "Level 5", "Level 6 (long-term)"];
  app.innerHTML = `<h1>Your progress</h1>
    ${climbViz(false)}
    <h2>The numbers</h2>
    <div class="stats">
      <div class="stat"><b>${done}</b><span>of ${MODS.length} modules done</span></div>
      <div class="stat"><b>${seen.length}</b><span>of ${ITEMS.length} words and phrases practised</span></div>
      <div class="stat"><b>${strong}</b><span>known well (level 4+)</span></div>
      <div class="stat"><b>${daysDone()}</b><span>of ${DAYS} daily lessons done</span></div>
      <div class="stat"><b>${DWORDS.filter(i => boxOf(i) >= 4).length}</b><span>of ${DWORDS.length} daily words known well</span></div>
      <div class="stat"><b>${streak()}</b><span>day streak</span></div>
      <div class="stat"><b>${total}</b><span>answers in total</span></div>
      <div class="stat"><b>${medals.gold} / ${medals.silver} / ${medals.bronze}</b><span>gold / silver / bronze medals</span></div>
    </div>
    <h2>Last 4 weeks</h2>
    <p class="mute">Each square is one day. Darker means more practice.</p>
    <div class="heat" role="img" aria-label="Practice per day over the last 28 days">${days.map(d => `<i class="l${lvl(d.n)}${d.t === today() ? " today" : ""}" title="${esc(fmt(d.t))}: ${d.n} answers"></i>`).join("")}</div>
    <h2>Per part</h2>
    <div class="hbars">${parts.map(p => `<div class="hbar" title="${esc(p.name)}: ${p.done} of ${p.n} modules done, ${p.mastery}% mastery">
      <span class="hb-label">${esc(p.name)}</span><span class="hb-track"><i style="width:${p.n ? 100 * p.done / p.n : 0}%"></i></span><span class="hb-val">${p.done}/${p.n}</span></div>`).join("")}</div>
    <h2>Memory levels</h2>
    <p class="mute">Every correct answer moves a word up a level and spaces out its next review (1, 2, 4, 8, 16 and 35 days). A wrong answer moves it down two levels.</p>
    <div class="hbars">${boxes.map((n, b) => `<div class="hbar" title="${esc(BOXNAME[b])}: ${n} items"><span class="hb-label">${esc(BOXNAME[b])}</span><span class="hb-track"><i style="width:${100 * n / maxBox}%"></i></span><span class="hb-val">${n}</span></div>`).join("")}</div>
    <details class="panel"><summary>Table view</summary>
      <table class="tbl"><thead><tr><th>Part</th><th>Modules done</th><th>Mastery</th></tr></thead><tbody>${parts.map(p => `<tr><td>${esc(p.name)}</td><td>${p.done} / ${p.n}</td><td>${p.mastery}%</td></tr>`).join("")}</tbody></table>
    </details>`;
}

function pageToolkit() {
  setNav("toolkit");
  const tools = [
    ["#kana/hira", "あ", "Kana chart", "Hiragana and katakana with audio, plus a quick quiz."],
    ["#dictation", "✎", "Dictation", "Hear Japanese and type it. Trains your ear for real conversations."],
    ["#lab", "🎙", "Pronunciation lab", "Record yourself and compare with the example, or shadow along."],
    ["#card", "🗂", "Survival card", "The 30 most useful phrases and emergency numbers on one printable page."],
    ["#map", "🗾", "Map of the course", "The places from the modules on a map of Japan, with links to the lessons."],
    ["#progress", "▦", "Progress", "Your streak, practice per day, parts finished and memory levels."],
    ["#narrator", "▶", "Narrator", "Hands-free listening: let the app read modules aloud while you repeat."],
    ["#loan", "カ", "Loanwords", "Katakana words from English (and Dutch): how they change, false friends, and practice."],
    ["#signs", "止", "Read the signs", "Drawings of real Japanese signs: exits, toilets, push and pull, open and closed. Browse or take the quiz."],
    ["#numbers", "¥", "Numbers by ear", "Learn the patterns, practise prices, times, platforms, rooms and dates, then take the test."],
    ["#weak", "⚑", "Weak points", "What often goes wrong for you, found automatically, with focused practice."],
    ["#count", "数", "Counting", "1 to 10,000, hitotsu-futatsu, and the counters for tickets, bottles, glasses, people and nights."],
    ["#phone", "📱", "On every device", "iPhone, Android, Mac and Windows: install the app and use it offline."]
  ];
  app.innerHTML = `<h1>Toolkit</h1>${onlineNote}<p>Extra ways to practise next to the course. Everything uses the modules you have unlocked.</p>
    <div class="tools">${tools.map(([h, ic, t, d]) => `<a class="tool" href="${h}"><span class="tool-ic" aria-hidden="true">${ic}</span><b>${esc(t)}</b><span class="mute">${esc(d)}</span></a>`).join("")}</div>`;
}

// ---------- visuals: part emblems and a map of Japan ----------
const ICON_PATHS = [
  // 1 Foundations: torii gate
  '<path d="M6 14h36M9 9c10 2 20 2 30 0M14 14v26M34 14v26M11 21h26"/>',
  // 2 Getting around: train
  '<rect x="11" y="7" width="26" height="26" rx="6"/><path d="M11 21h26M17 27h.01M31 27h.01M16 33l-5 8M32 33l5 8"/>',
  // 3 Staying and daily life: house with roof
  '<path d="M5 22 24 8l19 14M10 19v21h28V19M20 40V28h8v12"/>',
  // 4 Building blocks: stacked blocks
  '<rect x="7" y="26" width="15" height="14" rx="2"/><rect x="26" y="26" width="15" height="14" rx="2"/><rect x="16" y="9" width="15" height="14" rx="2"/>',
  // 5 Real conversations: two speech bubbles
  '<path d="M7 10h22v14H16l-6 5v-5H7z"/><path d="M33 18h8v14h-3v5l-6-5H21v-4"/>',
  // 6 Natural speech: sound waves
  '<path d="M8 24h4M16 16v16M22 10v28M28 15v18M34 19v10M40 22v4"/>',
  // 7 Understanding Japan around you: lantern
  '<path d="M24 4v4M18 8h12M18 40h12M24 40v4"/><ellipse cx="24" cy="24" rx="12" ry="16"/><path d="M13 18h22M13 30h22"/>',
  // 8 Deeper conversations: tea cup
  '<path d="M9 18h26v6a13 13 0 0 1-26 0zM35 21h3a4 4 0 0 1 0 8h-4M17 6c-2 3 2 5 0 8M25 6c-2 3 2 5 0 8"/>',
  // 9 Travel scenarios: suitcase
  '<rect x="8" y="15" width="32" height="24" rx="4"/><path d="M18 15V9h12v6M16 15v24M32 15v24"/>',
  // 10 Fluency and confidence: Mt Fuji
  '<path d="M3 40 18 14h12l15 26z"/><path d="M18 14l3 6 3-3 3 3 3-6"/><circle cx="38" cy="9" r="4"/>'
];
function partIcon(i) {
  return `<svg class="part-ic" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[i % ICON_PATHS.length]}</svg>`;
}

// Schematic outline of the four main islands (approximate coastlines, lat/lon)
const ISLANDS = [
  [[41.5, 140.9], [40.5, 141.5], [39.5, 142.0], [38.3, 141.5], [37.0, 141.0], [35.7, 140.9], [35.0, 139.9], [35.3, 139.6], [34.6, 138.9], [35.0, 138.5], [34.6, 137.9], [34.7, 137.0], [34.3, 136.8], [33.5, 135.8], [34.3, 135.1], [34.7, 134.5], [34.4, 133.0], [34.0, 132.0], [33.95, 130.95], [34.4, 131.4], [35.5, 133.0], [35.6, 134.5], [35.7, 135.6], [36.3, 136.0], [37.4, 136.7], [36.8, 137.3], [37.2, 138.3], [38.0, 139.3], [39.0, 139.9], [40.0, 139.9], [40.6, 140.0], [41.2, 140.4]],
  [[41.4, 140.1], [42.0, 140.0], [42.5, 140.3], [43.2, 140.4], [43.3, 141.3], [44.4, 141.7], [45.4, 141.9], [44.5, 142.9], [44.0, 144.3], [44.3, 145.3], [43.4, 145.8], [42.9, 144.5], [42.0, 143.3], [42.6, 141.6], [42.3, 140.9], [41.8, 141.1]],
  [[34.2, 134.6], [33.8, 134.7], [33.3, 134.2], [33.5, 133.6], [32.7, 132.9], [33.4, 132.4], [33.9, 132.7], [34.2, 133.4], [34.3, 134.1]],
  [[33.9, 130.9], [33.6, 131.7], [32.9, 132.0], [31.6, 131.4], [31.0, 131.1], [31.2, 130.6], [31.4, 130.2], [32.2, 130.2], [32.6, 129.8], [33.2, 129.6], [33.5, 129.9], [33.9, 130.5]]
];
const PLACES = [
  ["Tokyo", "東京", 35.68, 139.69, "Capital and biggest city. Shinjuku, Shibuya, Asakusa, Ueno and Ginza are all districts of Tokyo.", /tokyo|東京|shinjuku|新宿|shibuya|渋谷|asakusa|浅草|ueno|上野|ginza|銀座/i],
  ["Kamakura", "鎌倉", 35.32, 139.55, "Seaside town with temples and the Great Buddha, an easy day trip from Tokyo.", /kamakura|鎌倉/i],
  ["Hakone", "箱根", 35.23, 139.02, "Hot springs, lake cruises and views of Mt Fuji. The Hakone Free Pass covers most transport.", /hakone|箱根/i],
  ["Mt Fuji", "富士山", 35.36, 138.73, "Japan's highest mountain (3,776 m). The climbing season is in July and August.", /fuji|富士/i],
  ["Nikko", "日光", 36.75, 139.6, "Ornate shrines and temples in the mountains north of Tokyo.", /nikk[oō]|日光/i],
  ["Kyoto", "京都", 35.01, 135.77, "Old capital with over a thousand temples, including Kinkakuji and Fushimi Inari.", /kyoto|京都|kinkakuji|金閣寺|gion|祇園/i],
  ["Nara", "奈良", 34.68, 135.80, "Ancient capital with the huge Buddha of Tōdaiji and the free-roaming deer.", /\bnara\b|奈良/i],
  ["Osaka", "大阪", 34.69, 135.50, "Food city of Kansai: takoyaki, okonomiyaki and the bright lights of Dōtonbori.", /osaka|大阪/i],
  ["Kobe", "神戸", 34.69, 135.19, "Port city, famous for Kobe beef.", /kobe|神戸/i],
  ["Hiroshima", "広島", 34.39, 132.46, "Peace Memorial Park, and the floating torii gate of Miyajima nearby.", /hiroshima|広島|miyajima|宮島/i],
  ["Fukuoka", "福岡", 33.59, 130.40, "Biggest city of Kyushu, known for its yatai food stalls and tonkotsu ramen.", /fukuoka|福岡/i],
  ["Nagasaki", "長崎", 32.75, 129.87, "Home of Dejima, the Dutch trading post from 1641 to 1859.", /nagasaki|長崎|dejima|出島/i],
  ["Sapporo", "札幌", 43.06, 141.35, "Capital of Hokkaido: snow festival, beer and miso ramen.", /sapporo|札幌|hokkaido|北海道/i]
];
function mapXY(lat, lon) { return [(lon - 127.8) * 30, (45.9 - lat) * 36]; }
const LABEL = { Kobe: [-9, 4, "end"], Osaka: [-8, 15, "end"], Nara: [4, 18, "start"], Kyoto: [8, -6, "start"], Hakone: [-8, 14, "end"], "Mt Fuji": [-8, -6, "end"], Kamakura: [6, 15, "start"], Tokyo: [9, 2, "start"], Hiroshima: [-9, 4, "end"], Fukuoka: [-6, -8, "end"], Nagasaki: [-8, 4, "end"] };
function modText(m) {
  if (!m._txt) m._txt = JSON.stringify([m.title, m.goal, m.notes, m.tips, m.words, m.phrases, m.dialogue]);
  return m._txt;
}
function pageMap(sel) {
  setNav("toolkit");
  const outline = ISLANDS.map(isl => `<path d="M${isl.map(([la, lo]) => mapXY(la, lo).map(v => v.toFixed(1)).join(",")).join("L")}Z"/>`).join("");
  const hits = PLACES.map(p => MODS.filter(m => p[5].test(modText(m))));
  const cur = PLACES.findIndex(p => p[0].toLowerCase().replace(/\s/g, "") === (sel || "").toLowerCase()) ;
  const pick = cur >= 0 ? cur : 0;
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › Map</p>
    <h1>Map of the course</h1>
    <p>The places that come up in the modules. Tap a place to see what it's known for and which modules use it. The map is a simplified sketch, not to exact scale.</p>
    <div class="map-wrap">
      <svg class="jmap" viewBox="0 0 560 540" role="img" aria-label="Simplified map of Japan with places from the course">
        <g class="land">${outline}</g>
        ${PLACES.map((p, i) => { const [x, y] = mapXY(p[2], p[3]); const [dx, dy, an] = LABEL[p[0]] || [9, 4, "start"]; return `<g class="pin ${i === pick ? "on" : ""}" data-p="${i}" tabindex="0" role="button" aria-label="${esc(p[0])}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === pick ? 7 : 5}"/><text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${an}">${esc(p[0])}</text></g>`; }).join("")}
      </svg>
      <div id="mapInfo" class="card"></div>
    </div>`;
  const show = i => {
    const p = PLACES[i], ms = hits[i];
    app.querySelectorAll(".pin").forEach(g => { const on = +g.dataset.p === i; g.classList.toggle("on", on); g.querySelector("circle").setAttribute("r", on ? 7 : 5); });
    $("#mapInfo").innerHTML = `<h2>${esc(p[0])} <span class="jp mute">${esc(p[1])}</span></h2><p>${esc(p[4])}</p>
      <h3>In the course</h3>${ms.length ? `<ul class="map-mods">${ms.map(m => `<li><a href="${unlocked(m) ? "#m/" + esc(m.id) + "/learn" : "#home"}">${m.nr}. ${esc(m.title)}</a>${unlocked(m) ? "" : ' <span class="mute">(locked)</span>'}</li>`).join("")}</ul>` : `<p class="mute">Not used in a module yet.</p>`}`;
  };
  app.querySelectorAll(".pin").forEach(g => { g.addEventListener("click", () => show(+g.dataset.p)); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(+g.dataset.p); } }); });
  show(pick);
}

// ---------- daily lessons: 5,100 words in 300 days ----------
const DPER = JP.dailyPer || 17;
const DAILY_MOD = { id: "daily", title: "Daily lessons", nr: 0 };
const DWORDS = (JP.daily || []).map((r, n) => {
  const it = { key: "d|" + r[0] + "|" + r[1], mod: DAILY_MOD, kind: "word", jp: r[0], kana: r[1], romaji: r[2], en: r[3], note: r[4], day: Math.floor(n / DPER) + 1, n };
  if (r[5]) it.ex = { jp: r[5], kana: r[6], en: r[7], romaji: r[8] || "" };
  BYKEY[it.key] = it;
  return it;
});
const DAYS = Math.ceil(DWORDS.length / DPER);
const dayWords = d => DWORDS.slice((d - 1) * DPER, d * DPER);
S.daily = S.daily || {};
const dst = d => S.daily[d] || (S.daily[d] = { best: 0, done: false });
const dayDone = d => !!(S.daily[d] && S.daily[d].done);
const dayUnlocked = d => d === 1 || S.settings.unlockAll || dayDone(d - 1) || dayDone(d);
const nextDay = () => { for (let d = 1; d <= DAYS; d++) if (!dayDone(d)) return d; return DAYS; };
const daysDone = () => Object.keys(S.daily).filter(d => S.daily[d].done).length;
// Daily sentences: 60 grammar steps x 5 days, 5 sentences a day, from "It's water." to real conversations.
const SUNITS = JP.sentenceUnits || [];
const SITEMS = [], SDAY = [];
SUNITS.forEach((u, ui) => u.d.forEach((day, di) => {
  const dn = ui * 5 + di + 1;
  SDAY[dn] = day.map(r => {
    const key = "s|" + r[0];
    if (BYKEY[key]) return BYKEY[key];
    const it = { key, mod: DAILY_MOD, kind: "sentence", jp: r[0], kana: r[1], romaji: r[2], en: r[3], note: "", words: r[4] || [], day: dn, unit: ui };
    BYKEY[key] = it; SITEMS.push(it);
    return it;
  });
}));
// Conversation turns: in each step's conversation, the line you say right after the other person speaks.
const CTURNS = SUNITS.map((u, ui) => {
  if (!u.g) return [];
  const out = [];
  u.g.l.forEach((l, n) => {
    const prev = u.g.l[n - 1];
    if (l[0] !== "B" || !prev || prev[0] !== "A") return;
    const key = "cv|" + ui + "|" + n;
    const it = BYKEY[key] || (BYKEY[key] = { key, mod: DAILY_MOD, kind: "sentence", jp: l[1], kana: l[2], romaji: l[3], en: l[4], note: "", words: [], unit: ui, day: ui * 5 + 1, turn: true,
      ctx: { who: u.g.r[0], jp: prev[1], kana: prev[2], romaji: prev[3], en: prev[4] } });
    out.push(it);
  });
  return out;
});
// Conversation keepers: what to say when you don't understand, so a real conversation keeps going. One a day, in rotation.
const RESCUE = [
  ["もう一度お願いします。", "もういちどおねがいします。", "Mō ichido onegaishimasu.", "Once more, please."],
  ["ゆっくりお願いします。", "ゆっくりおねがいします。", "Yukkuri onegaishimasu.", "Slowly, please."],
  ["すみません、分かりません。", "すみません、わかりません。", "Sumimasen, wakarimasen.", "Sorry, I don't understand."],
  ["英語は大丈夫ですか。", "えいごはだいじょうぶですか。", "Eigo wa daijōbu desu ka.", "Is English OK?"],
  ["書いてください。", "かいてください。", "Kaite kudasai.", "Please write it down."],
  ["ちょっと待ってください。", "ちょっとまってください。", "Chotto matte kudasai.", "Just a moment, please."],
  ["これは日本語で何ですか。", "これはにほんごでなんですか。", "Kore wa nihongo de nan desu ka.", "What is this in Japanese?"],
  ["日本語が少し分かります。", "にほんごがすこしわかります。", "Nihongo ga sukoshi wakarimasu.", "I understand a little Japanese."],
  ["なるほど。", "なるほど。", "Naruhodo.", "I see. (showing you follow)"],
  ["そうですか。", "そうですか。", "Sō desu ka.", "Is that so? / Oh, really?"],
  ["すみません、もう一度言ってください。", "すみません、もういちどいってください。", "Sumimasen, mō ichido itte kudasai.", "Sorry, could you say that again?"],
  ["もう少しゆっくり話してください。", "もうすこしゆっくりはなしてください。", "Mō sukoshi yukkuri hanashite kudasai.", "Please speak a little more slowly."],
].map((r, n) => { const key = "rs|" + n; return BYKEY[key] || (BYKEY[key] = { key, mod: DAILY_MOD, kind: "phrase", jp: r[0], kana: r[1], romaji: r[2], en: r[3], note: "Keeps a conversation going" }); });
const daySent = d => SDAY[d] || [];
const dayUnit = d => SUNITS[Math.floor((d - 1) / 5)];
const unitNr = d => Math.floor((d - 1) / 5) + 1;
function dayReviewItems(d) {
  // spaced: sentences from 1, 2, 4, 7, 14 and 30 days back and words from 1, 3, 7, 14 and 30 days back, plus anything due
  const pick = (back, getter, all, n) => {
    const pool = back.map(k => d - k).filter(k => k >= 1).flatMap(getter);
    const due = all.filter(i => i.day < d && isDue(i));
    return weakFirst([...new Map([...due, ...pool].map(i => [i.key, i])).values()]).slice(0, n);
  };
  const wk = weakItems(10), sent = pick([1, 2, 4, 7, 14, 30], daySent, SITEMS, 6), words = pick([1, 3, 7, 14, 30], dayWords, DWORDS, 6);
  const ws = wk.filter(i => i.kind !== "word" && !sent.includes(i)).slice(0, 3), ww = wk.filter(i => i.kind === "word" && !words.includes(i)).slice(0, 2);
  return { sent: ws.concat(sent).slice(0, 7), words: ww.concat(words).slice(0, 7), weak: new Set([...ws, ...ww].map(i => i.key)) };
}
function exRow(it) {
  if (!it.ex) return "";
  return `<div class="ex"><button class="play slow" data-say="ex" data-line="${esc(it.ex.jp)}" type="button" aria-label="Play the example">▶</button>
    <div><div class="jp">${esc(it.ex.jp)}</div><div class="kana">${esc(it.ex.kana)}</div><div class="ro">${esc(it.ex.romaji)}</div><div class="en">${esc(it.ex.en)}</div></div></div>`;
}
function dayItemRow(it) {
  return `<div class="item day-item">
    <div class="row"><button class="play" data-say="${esc(it.key)}" aria-label="Play">▶</button><button class="play slow" data-say-slow="${esc(it.key)}" aria-label="Play slowly">0.7×</button></div>
    <div>
      <div class="jpl">${esc(it.jp)}</div>
      ${it.kana !== it.jp ? `<div class="kana">${esc(it.kana)}</div>` : ""}
      <div class="ro">${esc(it.romaji)}</div>
      <div class="en">${esc(it.en)} <span class="tag">${esc(it.note)}</span></div>
    </div>
    ${dots(it)}
  </div>`;
}
function sentRow(it, n) {
  return `<div class="item sent-item">
    <div class="row"><button class="play" data-say="${esc(it.key)}" aria-label="Play">▶</button><button class="play slow" data-say-slow="${esc(it.key)}" aria-label="Play slowly">0.7×</button></div>
    <div>
      <div class="jpl">${n ? `<span class="sn">${n}</span>` : ""}${esc(it.jp)} <button class="show-btn" data-show="${esc(it.key)}" type="button" aria-label="Show big">⤢</button></div>
      ${it.kana !== it.jp ? `<div class="kana">${esc(it.kana)}</div>` : ""}
      <div class="ro">${esc(it.romaji)}</div>
      <div class="en">${esc(it.en)}</div>
      ${it.words.length ? `<div class="wds">${it.words.map(w => `<span class="wd"><b>${esc(w[0])}</b>${w[1] && w[1] !== w[0] ? ` ${esc(w[1])}` : ""} · ${esc(w[2])}</span>`).join("")}</div>` : ""}
    </div>
    ${dots(it)}
  </div>`;
}
const grammarCard = d => { const u = dayUnit(d); return u ? `<div class="grammar"><span class="k">Step ${unitNr(d)} of ${SUNITS.length} · day ${(d - 1) % 5 + 1} of 5</span><h3>${esc(u.t)}</h3><p>${esc(u.n)}</p></div>` : ""; };
function pageDaily() {
  setNav("daily");
  const nd = nextDay(), done = daysDone();
  const sKnown = SITEMS.filter(i => boxOf(i) >= 3).length, wKnown = DWORDS.filter(i => boxOf(i) >= 3).length;
  const months = [];
  for (let s = 1; s <= DAYS; s += 30) months.push([s, Math.min(DAYS, s + 29)]);
  const first = daySent(nd)[0];
  app.innerHTML = `<h1>Daily lessons</h1>
    <p>${DAYS} short lessons that build up step by step, from “It's water.” to real conversations. Every day has two parts:</p>
    <div class="two-parts">
      <div><b>🗣 5 sentences to say.</b> The main part. Each step adds one piece of grammar, and you practise saying whole sentences: first after the voice, then from memory.</div>
      <div><b>👂 ${DPER} words to recognise.</b> Common words you only need to understand when you hear or read them. No need to say them.</div>
    </div>
    <p class="mute">Each day also starts with a short review of earlier days. A day is done at 70% in Practice, and then the next day opens. About 15 minutes a day.</p>
    <div class="stats">
      <div class="stat"><b>${done}</b><span>of ${DAYS} days done</span></div>
      <div class="stat"><b>${sKnown.toLocaleString("en-GB")}</b><span>sentences you can say well</span></div>
      <div class="stat"><b>${wKnown.toLocaleString("en-GB")}</b><span>words you recognise well</span></div>
      <div class="stat"><b>${SITEMS.concat(DWORDS).filter(i => i.day < nd && isDue(i)).length}</b><span>due for review</span></div>
    </div>
    <div class="next" style="margin:18px 0">
      <span class="k">${done === DAYS ? "All days done" : "Today"} · Day ${nd} · Step ${unitNr(nd)}: ${esc(dayUnit(nd) ? dayUnit(nd).t : "")}</span>
      ${first ? `<h2>${esc(first.jp)}</h2><p>${esc(first.en)} … and 4 more sentences, plus ${DPER} words.</p>` : ""}
      <a class="btn" href="#day/${nd}">${dst(nd).best ? "Continue" : "Start"} day ${nd}</a>
    </div>
    ${months.map(([a, b]) => `<h2>Days ${a}–${b}</h2><div class="days">${Array.from({ length: b - a + 1 }, (_, k) => {
      const d = a + k, open = dayUnlocked(d), st = S.daily[d], u = dayUnit(d);
      return `<a class="day ${st && st.done ? "done" : ""} ${d === nd && !(st && st.done) ? "current" : ""} ${open ? "" : "locked"} ${(d - 1) % 5 === 0 ? "unit-start" : ""}" href="${open ? "#day/" + d : "#daily"}" ${open ? "" : 'data-locked="1"'} title="Day ${d} · ${u ? esc(u.t) : ""}${st && st.best ? " · best " + st.best + "%" : ""}">${d}</a>`;
    }).join("")}</div>`).join("")}
    <details class="panel"><summary>The 60 steps</summary><ol class="steps">${SUNITS.map((u, i) => `<li><a href="#day/${i * 5 + 1}" ${dayUnlocked(i * 5 + 1) ? "" : 'data-locked="1"'}>${esc(u.t)}</a>${(S.stepTest || {})[i + 1] ? ` <span class="tag" style="${S.stepTest[i + 1] >= 70 ? "background:var(--okSoft);color:var(--ok)" : ""}">test ${S.stepTest[i + 1]}%</span>` : ""}</li>`).join("")}</ol></details>
    <details class="panel"><summary>Where the sentences and words come from</summary>
      <p>The sentences were written for this app and checked by hand: short, polite Japanese you can use on a trip, ordered so each step builds on the one before. Readings and romaji were made with the kuromoji analyser and corrected where needed. The word explanations under each sentence come from the app's own word lists and from <a href="https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project">JMdict</a> (EDRDG, CC BY-SA 4.0).</p>
      <p>The ${DPER} words a day come from JMdict as well, ordered by how often they are spoken in film and TV subtitles (FrequencyWords, CC BY-SA 4.0) and by JMdict's newspaper frequency. Words already taught in the course modules are left out. The extra example sentences are from <a href="https://tatoeba.org">Tatoeba</a> (CC BY 2.0 FR); their readings were generated automatically, so trust the audio and the Japanese text first.</p>
    </details>`;
  app.querySelectorAll("[data-locked]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); toast("Finish the day before this one first (or unlock all in Settings)."); }));
}
// The day's speaking practice: sentences out loud, then answering in the step's conversation,
// a phrase to keep a conversation going, a few words, and weak points from earlier.
// Everyday extras in the daily lesson: a counting phrase to say, a number to catch by ear, and on even days a loanword to say.
const NUMORDER = ["price", "time", "platform", "people", "room", "date"];
const COUNT_DAY = () => CITEMS.filter(i => [2, 5, 6, 7, 8, 10].includes(i.grp));
function dayExtras(d) {
  const cs = COUNT_DAY(), c = cs[(d - 1) % cs.length], out = [];
  out.push({ it: c, type: boxOf(c) >= 1 ? "speak" : "repeat", label: "count it" });
  out.push({ it: c, type: "num", kind: NUMORDER[(d - 1) % NUMORDER.length], label: "catch the number" });
  if (d % 2 === 0 && LITEMS.length) { const l = LITEMS[(d / 2 - 1) % LITEMS.length]; out.push({ it: l, type: boxOf(l) >= 1 ? "speak" : "repeat", label: "say a loanword the Japanese way" }); }
  return out;
}
function dayPlan(d) {
  const sents = daySent(d), words = dayWords(d), pos = (d - 1) % 5;
  const turns = (CTURNS[unitNr(d) - 1] || []).slice();
  const reply = shuffle(turns).slice(0, Math.min(3, turns.length));
  const rescue = RESCUE[(d - 1) % RESCUE.length];
  const own = new Set([...sents, ...reply, rescue].map(i => i.key));
  const weak = weakItems(8).filter(i => !own.has(i.key) && i.kind !== "word").slice(0, 2);
  const L = (n, t) => `Step ${n} of 5: ${t}`;
  return [
    ...sents.map(it => ({ it, type: "repeat", label: L(1, "say it after me") })),
    ...shuffle(sents).slice(0, 3).map(it => ({ it, type: "en2jp", label: L(2, "pick the right Japanese") })),
    ...shuffle(sents).map(it => ({ it, type: "speak", label: L(3, "say it from memory") })),
    ...reply.map(it => ({ it, type: "reply", ctx: it.ctx, label: L(4, "answer in the conversation") })),
    { it: rescue, type: pos === 0 || boxOf(rescue) < 1 ? "repeat" : "speak", label: L(4, "keep the conversation going") },
    ...dayExtras(d).map(q => Object.assign(q, { label: L(4, q.label) })),
    ...shuffle(words).slice(0, 4).map((it, k) => ({ it, type: k % 2 ? "listen" : "jp2en", label: L(5, "recognise today's words") })),
    ...weak.map(it => ({ it, type: it.ctx ? "reply" : "speak", ctx: it.ctx, weak: true, label: "Extra: one of your weak points" })),
  ];
}
const DTABS = [["review", "Review"], ["sentences", "🗣 Sentences to say"], ["listen", "🎧 Conversation"], ["words", "👂 Words to recognise"], ["practice", "💬 Speaking practice"], ["test", "🏁 Step test"], ["dictation", "Dictation"], ["examples", "Extra examples"]];
function pageDay(n, tab) {
  setNav("daily");
  const d = Math.max(1, Math.min(DAYS, parseInt(n, 10) || 1));
  if (!dayUnlocked(d)) { toast("This day is still locked."); location.hash = "#daily"; return; }
  const words = dayWords(d), sents = daySent(d), st = dst(d);
  const lastOfStep = d % 5 === 0 || d === DAYS;
  const tabs = DTABS.filter(([k]) => !(k === "review" && d === 1) && !(k === "examples" && !words.some(w => w.ex)) && !(k === "listen" && !(dayUnit(d) || {}).g) && !(k === "test" && !lastOfStep));
  if (!tab) tab = d === 1 || st.best ? "sentences" : "review";
  if (!tabs.some(([k]) => k === tab)) tab = "sentences";
  const nextTab = { review: "sentences", sentences: (dayUnit(d) || {}).g ? "listen" : "words", listen: "words", words: "practice" };
  if (lastOfStep && st.done) nextTab.practice = "test";
  app.innerHTML = `<div class="crumb"><a href="#daily">Daily lessons</a> · Day ${d} of ${DAYS}</div>
    <h1>Day ${d}${st.done ? ` <span class="medal bronze">done</span>` : ""}</h1>
    <p class="mute">Step ${unitNr(d)}: ${esc(dayUnit(d) ? dayUnit(d).t : "")} · ${sents.length} sentences and ${words.length} words${st.best ? ` · best practice score ${st.best}%` : ""}.</p>
    ${dayUnit(d) && dayUnit(d).g ? `<p class="goal">🎯 Today's goal: take part in “${esc(dayUnit(d).g.s)}” and say ${sents.length} sentences so you're understood. Finish with 70% in Speaking practice.</p>` : `<p class="mute">Finish with 70% in Speaking practice.</p>`}
    <nav class="tabs" aria-label="Day steps">${tabs.map(([k, l]) => `<a href="#day/${d}/${k}" class="${k === tab ? "on" : ""}">${l}</a>`).join("")}</nav>
    <div id="pane"></div>
    <div class="row" style="margin-top:20px;justify-content:space-between">
      ${d > 1 ? `<a class="btn ghost" href="#day/${d - 1}/sentences">← Day ${d - 1}</a>` : "<span></span>"}
      ${nextTab[tab] ? `<a class="btn" href="#day/${d}/${nextTab[tab]}">Next: ${tabs.find(t => t[0] === nextTab[tab])[1]} →</a>` : (d < DAYS && dayUnlocked(d + 1) ? `<a class="btn ghost" href="#day/${d + 1}">Day ${d + 1} →</a>` : "")}
    </div>`;
  const pane = $("#pane");
  const finishDay = sc => {
    st.best = Math.max(st.best, sc);
    if (sc >= 70 && !st.done) { st.done = true; toast(`Day ${d} done! Day ${d + 1} is open.`); }
    save();
  };
  if (tab === "review") {
    const r = dayReviewItems(d);
    const plan = [
      ...r.sent.map(it => r.weak.has(it.key) ? { it, type: it.ctx ? "reply" : "speak", ctx: it.ctx, label: "Review: your weak points" } : { it, type: boxOf(it) >= 2 ? "speak" : "en2jp", label: "Review: sentences from earlier days" }),
      ...r.words.map((it, k) => ({ it, type: k % 2 ? "jp2en" : "listen", label: r.weak.has(it.key) ? "Review: your weak points" : "Review: words from earlier days" })),
    ];
    pane.innerHTML = `<p>A short warm-up with sentences and words from earlier days (spaced: 1, 2, 4, 7, 14 and 30 days back, plus anything due).</p><div id="rq"></div>`;
    runQuiz($("#rq"), plan.map(q => q.it), { plan, title: `Day ${d}: review`, next: `#day/${d}/sentences`, nextLabel: "On to today's sentences" });
  } else if (tab === "sentences") {
    pane.innerHTML = `${grammarCard(d)}
      <p><b>Learn to say these ${sents.length} sentences.</b> Listen to each one, say it out loud a few times, and look at the words underneath. In Practice you will say them after the voice and then from memory.</p>
      <div class="row" style="margin:12px 0"><button class="btn blue" id="playAll" type="button">▶ Read all sentences aloud</button></div>
      <div class="list">${sents.map((s, k) => sentRow(s, k + 1)).join("")}</div>`;
    $("#playAll").addEventListener("click", () => narrate(sents, { title: `Day ${d}: sentences` }));
  } else if (tab === "words") {
    pane.innerHTML = `<p><b>Recognise these ${words.length} words.</b> You only need to understand them when you hear or read them. Listen to each one once or twice. In Practice you pick the meaning.</p>
      <div class="row" style="margin:12px 0"><button class="btn blue" id="playAll" type="button">▶ Read all words aloud</button></div>
      <div class="list">${words.map(dayItemRow).join("")}</div>
      ${(() => { const sg = SIGNS[(d - 1) % SIGNS.length]; return `<div class="card sotd"><div class="sotd-pic">${drawSign(sg)}</div><div><span class="k">Sign of the day</span><div class="jpl">${esc(sg[0])}</div><div class="ro">${esc(sg[2])} · ${esc(sg[3])}</div><p class="mute small">${esc(sg[4])}</p><button class="btn ghost small" data-kw="${esc(sg[1])}" type="button">▶ Play</button> <a class="btn ghost small" href="#signs">All signs</a></div></div>`; })()}`;
    $("#playAll").addEventListener("click", () => narrate(words, { title: `Day ${d}: words` }));
    pane.querySelectorAll("[data-kw]").forEach(b => b.addEventListener("click", () => { synth && synth.cancel(); speak(b.dataset.kw); }));
  } else if (tab === "practice") {
    const plan = dayPlan(d);
    const turns = plan.filter(q => q.type === "reply").length;
    runQuiz(pane, plan.map(q => q.it), { plan, replan: () => dayPlan(d), title: `Day ${d}: speaking practice`,
      intro: `<div class="prompt" style="margin-top:0">Speaking practice for day ${d}</div>
        <p>Today's goal: say these sentences so a Japanese person understands you, and answer in a real conversation.</p>
        <ol><li><b>Say it after me:</b> today's sentences, with text and audio.</li><li><b>Pick the right Japanese</b> for a few of them.</li><li><b>Say it from memory.</b> Use Hint if you get stuck.</li>
        ${turns ? `<li><b>Answer in the conversation:</b> the other person speaks, you reply out loud (${turns}×).</li>` : ""}<li><b>Keep the conversation going:</b> one phrase for when you don't understand, plus a <a href="#count">counting</a> phrase and a number by ear${d % 2 === 0 ? ", and a loanword" : ""}.</li><li><b>Recognise 4 words</b> from today.</li></ol>
        ${plan.some(q => q.weak) ? `<p class="mute small">Plus a few of <a href="#weak">your weak points</a>, so they keep coming back until you know them.</p>` : ""}
        <p class="mute small">Score 70% or more to finish the day. Small pronunciation differences are accepted.</p>`,
      onDone: finishDay, next: lastOfStep ? `#day/${d}/test` : d < DAYS ? `#day/${d + 1}` : "#daily", nextLabel: lastOfStep ? "Take the step test" : d < DAYS ? `Go to day ${d + 1}` : "Back to the overview" });
  } else if (tab === "listen") {
    paneDayListen(d, pane);
  } else if (tab === "test") {
    paneStepTest(d, pane);
  } else if (tab === "dictation") {
    pane.innerHTML = `<p>Hear each sentence and word, and type it in romaji or kana.</p><div id="dq"></div>`;
    runDictation($("#dq"), shuffle(sents).concat(shuffle(words).slice(0, 7)));
  } else if (tab === "examples") {
    const ex = words.filter(w => w.ex);
    pane.innerHTML = `<p>Extra, harder example sentences with today's words, from real usage. Just for listening and reading. You don't need to learn them.</p>
      <div class="row" style="margin:12px 0"><button class="btn blue" id="playEx" type="button">▶ Play all examples</button></div>
      <div class="list">${ex.map(w => `<div class="item"><div></div><div><div class="mute small">${esc(w.jp)} · ${esc(w.en.split(";")[0])}</div>${exRow(w)}</div><span></span></div>`).join("")}</div>`;
    $("#playEx").addEventListener("click", () => narrate(ex.map(w => ({ key: "ex|" + w.key, jp: w.ex.jp, kana: w.ex.kana, romaji: w.ex.romaji, en: w.ex.en })), { title: `Day ${d}: examples` }));
  }
}

// ---------- loanwords (katakana words from English and other languages) ----------
const LOAN = JP.loan || null;
const LOAN_MOD = { id: "loan", title: "Loanwords", nr: 0 };
const LITEMS = [];
if (LOAN) {
  const add = (r, grp) => {
    const key = "l|" + r[0];
    if (BYKEY[key]) { if (r[3] && !BYKEY[key].note) BYKEY[key].note = r[3]; return; }
    const it = { key, mod: LOAN_MOD, kind: "loan", jp: r[0], kana: r[0], romaji: r[1], en: r[2], note: r[3] || "", grp };
    BYKEY[key] = it; LITEMS.push(it);
  };
  LOAN.groups.forEach((g, gi) => g[2].forEach(r => add(r, gi)));
  LOAN.fakes.forEach(r => add(r, "fake"));
  LOAN.dutch.forEach(r => add([r[0], r[1], r[2], "From Dutch " + r[3]], "dutch"));
}
const LOAN_SENT = LOAN ? LOAN.sents.map(r => ({ key: "ls|" + r[0], mod: LOAN_MOD, kind: "loansent", jp: r[0], kana: r[1], romaji: r[2], en: r[3], note: "", words: r[4] || [] })) : [];
LOAN_SENT.forEach(it => { if (!BYKEY[it.key]) BYKEY[it.key] = it; });
// ---------- counting: numbers, the native つ counter and the counters you need on a trip ----------
const COUNT_MOD = { id: "count", title: "Counting", nr: 0 };
const CGROUPS = [
  ["Numbers 0–10", "The base of everything. Where there are two readings, the first one is the safest to use.", [
    ["ゼロ", "ぜろ", "zero", "0", "also rei (零)"], ["一", "いち", "ichi", "1"], ["二", "に", "ni", "2"], ["三", "さん", "san", "3"], ["四", "よん", "yon", "4", "also shi"], ["五", "ご", "go", "5"],
    ["六", "ろく", "roku", "6"], ["七", "なな", "nana", "7", "also shichi"], ["八", "はち", "hachi", "8"], ["九", "きゅう", "kyū", "9", "also ku"], ["十", "じゅう", "jū", "10"]]],
  ["Bigger numbers", "Tens are “two ten”, “three ten”: 20 is ni-jū. Watch the sound changes with 300, 600, 800, 3,000 and 8,000. Japanese counts large amounts in units of 10,000 (man).", [
    ["十一", "じゅういち", "jūichi", "11"], ["二十", "にじゅう", "nijū", "20"], ["四十", "よんじゅう", "yonjū", "40"], ["九十九", "きゅうじゅうきゅう", "kyūjūkyū", "99"],
    ["百", "ひゃく", "hyaku", "100"], ["三百", "さんびゃく", "sanbyaku", "300", "hyaku → byaku"], ["六百", "ろっぴゃく", "roppyaku", "600"], ["八百", "はっぴゃく", "happyaku", "800"],
    ["千", "せん", "sen", "1,000"], ["三千", "さんぜん", "sanzen", "3,000", "sen → zen"], ["八千", "はっせん", "hassen", "8,000"], ["一万", "いちまん", "ichiman", "10,000", "man = 10,000"], ["五万", "ごまん", "goman", "50,000"]]],
  ["Things: hitotsu, futatsu…", "The all-round counter for 1 to 10 things. If you don't know the right counter, this one always works: point and say it with kudasai.", [
    ["一つ", "ひとつ", "hitotsu", "one (thing)"], ["二つ", "ふたつ", "futatsu", "two (things)"], ["三つ", "みっつ", "mittsu", "three (things)"], ["四つ", "よっつ", "yottsu", "four (things)"], ["五つ", "いつつ", "itsutsu", "five (things)"],
    ["六つ", "むっつ", "muttsu", "six (things)"], ["七つ", "ななつ", "nanatsu", "seven (things)"], ["八つ", "やっつ", "yattsu", "eight (things)"], ["九つ", "ここのつ", "kokonotsu", "nine (things)"], ["十", "とお", "tō", "ten (things)"]]],
  ["Small items: 個 (ko)", "For small, roundish things: fruit, sweets, eggs, pieces.", [
    ["一個", "いっこ", "ikko", "1 piece"], ["二個", "にこ", "niko", "2 pieces"], ["三個", "さんこ", "sanko", "3 pieces"], ["六個", "ろっこ", "rokko", "6 pieces"], ["八個", "はっこ", "hakko", "8 pieces"], ["十個", "じゅっこ", "jukko", "10 pieces"]]],
  ["Flat things: 枚 (mai)", "Tickets, sheets of paper, plates, T-shirts.", [
    ["一枚", "いちまい", "ichimai", "1 ticket / sheet"], ["二枚", "にまい", "nimai", "2 tickets / sheets"], ["三枚", "さんまい", "sanmai", "3 tickets / sheets"]]],
  ["Long things: 本 (hon)", "Bottles, umbrellas, pens, trains. The sound changes: ippon, sanbon, roppon.", [
    ["一本", "いっぽん", "ippon", "1 bottle / long thing"], ["二本", "にほん", "nihon", "2 bottles"], ["三本", "さんぼん", "sanbon", "3 bottles"], ["六本", "ろっぽん", "roppon", "6 bottles"], ["八本", "はっぽん", "happon", "8 bottles"], ["十本", "じゅっぽん", "juppon", "10 bottles"]]],
  ["Cups and glasses: 杯 (hai)", "Glasses of beer, cups of coffee, bowls of rice. Also: mō ippai, one more.", [
    ["一杯", "いっぱい", "ippai", "1 glass / cup"], ["二杯", "にはい", "nihai", "2 glasses"], ["三杯", "さんばい", "sanbai", "3 glasses"]]],
  ["People: 人", "One and two are special. You'll say this at every restaurant door.", [
    ["一人", "ひとり", "hitori", "1 person"], ["二人", "ふたり", "futari", "2 people"], ["三人", "さんにん", "sannin", "3 people"], ["四人", "よにん", "yonin", "4 people"]]],
  ["Nights and times: 泊, 回, 階", "Nights at a hotel, how many times, and floors in a building.", [
    ["一泊", "いっぱく", "ippaku", "1 night (stay)"], ["二泊", "にはく", "nihaku", "2 nights"], ["三泊", "さんぱく", "sanpaku", "3 nights"],
    ["一回", "いっかい", "ikkai", "once / 1 time"], ["二回", "にかい", "nikai", "twice / 2 times"], ["三階", "さんがい", "sangai", "3rd floor", "floors use 階: ikkai, nikai, sangai"]]],
  ["Asking how many", "Questions you'll hear or need.", [
    ["いくつですか。", "いくつですか", "Ikutsu desu ka.", "How many?"], ["何人ですか。", "なんにんですか", "Nannin desu ka.", "How many people?"],
    ["何名様ですか。", "なんめいさまですか", "Nanmei-sama desu ka.", "How many people? (very polite, said by staff)"], ["何枚ですか。", "なんまいですか", "Nanmai desu ka.", "How many (tickets)?"], ["いくらですか。", "いくらですか", "Ikura desu ka.", "How much is it?"]]],
  ["In sentences", "Counting the way you'll really use it on the trip.", [
    ["ビールを二つください。", "びーるをふたつください", "Bīru o futatsu kudasai.", "Two beers, please."], ["二人です。", "ふたりです", "Futari desu.", "Two people. (at the restaurant door)"],
    ["大人二枚ください。", "おとなにまいください", "Otona nimai kudasai.", "Two adult tickets, please."], ["水を一本ください。", "みずをいっぽんください", "Mizu o ippon kudasai.", "One bottle of water, please."],
    ["これを三つください。", "これをみっつください", "Kore o mittsu kudasai.", "Three of these, please."], ["二泊です。", "にはくです", "Nihaku desu.", "Two nights. (at hotel check-in)"], ["もう一杯ください。", "もういっぱいください", "Mō ippai kudasai.", "One more glass, please."]]],
];
const CITEMS = [];
CGROUPS.forEach((g, gi) => g[2].forEach(r => {
  const key = "c|" + gi + "|" + r[0];
  if (BYKEY[key]) return;
  const it = { key, mod: COUNT_MOD, kind: "count", jp: r[0], kana: r[1], romaji: r[2], en: r[3], note: r[4] || "", grp: gi };
  BYKEY[key] = it; CITEMS.push(it);
}));
const CTABS = [["learn", "Learn"], ["practice", "Practise"], ["sentences", "In sentences"]];
function pageCount(tab, g) {
  setNav("toolkit");
  tab = CTABS.some(t => t[0] === tab) ? tab : "learn";
  const known = CITEMS.filter(i => boxOf(i) >= 3).length;
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › Counting</p>
    <h1>Counting <span class="jp mute" style="font-size:.6em">数え方 kazoekata</span></h1>
    <p>Japanese counts things with a small word after the number: 2 tickets is <i>nimai</i>, 2 bottles <i>nihon</i>, 2 people <i>futari</i>. You don't need them all: <b>hitotsu, futatsu, mittsu</b> works for almost anything. ${CITEMS.length} items · ${known} known well. For hearing prices and times, see <a href="#numbers">Numbers by ear</a>.</p>
    <nav class="tabs">${CTABS.map(([k, l]) => `<a href="#count/${k}" class="${k === tab ? "on" : ""}">${l}</a>`).join("")}</nav>
    <div id="cp"></div>`;
  const cp = $("#cp");
  const row = it => `<div class="item"><div class="row"><button class="play" data-say="${esc(it.key)}" aria-label="Play">▶</button><button class="play slow" data-say-slow="${esc(it.key)}" aria-label="Play slowly">0.7×</button></div>
    <div><div class="jpl">${esc(it.jp)}</div>${it.kana !== it.jp ? `<div class="kana">${esc(it.kana)}</div>` : ""}<div class="ro">${esc(it.romaji)}</div><div class="en">${esc(it.en)}${it.note ? ` <span class="tag">${esc(it.note)}</span>` : ""}</div></div>${dots(it)}</div>`;
  const last = CGROUPS.length - 1;
  if (tab === "learn") {
    cp.innerHTML = CGROUPS.slice(0, last).map((gr, gi) => `<h2>${esc(gr[0])}</h2><p class="mute">${esc(gr[1])}</p>
      <div class="row" style="margin:8px 0"><button class="btn blue small" data-cg="${gi}" type="button">▶ Read aloud</button><a class="btn ghost small" href="#count/practice/${gi}">Practise this list</a></div>
      <div class="list">${CITEMS.filter(i => i.grp === gi).map(row).join("")}</div>`).join("") + `<div class="row" style="margin-top:16px"><a class="btn" href="#count/practice">Next: Practise →</a></div>`;
    cp.querySelectorAll("[data-cg]").forEach(b => b.addEventListener("click", () => narrate(CITEMS.filter(i => i.grp === +b.dataset.cg), { title: CGROUPS[+b.dataset.cg][0] })));
  } else if (tab === "practice") {
    const gi = g === undefined || g === "" ? undefined : +g;
    const pool = gi === undefined ? CITEMS : CITEMS.filter(i => i.grp === gi);
    const mk = list => [
      ...list.slice(0, 4).map(it => ({ it, type: "listen", label: "Part 1 of 3: hear it, pick the meaning" })),
      ...list.slice(4, 7).map(it => ({ it, type: "en2jp", label: "Part 2 of 3: pick the Japanese" })),
      ...list.slice(7, 10).map(it => ({ it, type: "speak", label: "Part 3 of 3: say it yourself" })),
    ];
    const pick = weakFirst(pool).slice(0, 10);
    cp.innerHTML = `<div class="row" style="gap:8px;margin:10px 0">${["All", ...CGROUPS.map(x => x[0])].map((n, k) => `<a class="chip${(k === 0 ? gi === undefined : gi === k - 1) ? " on" : ""}" href="#count/practice${k ? "/" + (k - 1) : ""}">${esc(n)}</a>`).join("")}</div><div id="cq"></div>`;
    runQuiz($("#cq"), pick, { plan: mk(pick), replan: () => mk(weakFirst(pool).slice(0, 10)), title: "Counting",
      intro: `<div class="prompt" style="margin-top:0">Practise ${gi === undefined ? "counting" : esc(CGROUPS[gi][0].toLowerCase())}</div><p>10 items, the ones you know least first: hear them, recognise them, then say them yourself.</p>`,
      next: "#count/sentences", nextLabel: "Next: In sentences" });
  } else {
    const ss = CITEMS.filter(i => i.grp === last);
    cp.innerHTML = `<p>${esc(CGROUPS[last][1])} Listen, then say them out loud.</p>
      <div class="row" style="margin:12px 0;gap:10px"><button class="btn blue" id="csAll" type="button">▶ Read all aloud</button>${speedCtl()}<a class="btn ghost" href="#count/practice/${last}">Practise these</a></div>
      <div class="list">${ss.map(row).join("")}</div>`;
    $("#csAll").addEventListener("click", () => narrate(ss, { title: "Counting" }));
  }
}

const LTABS = [["how", "How it works"], ["words", "Word lists"], ["fakes", "False friends"], ["practice", "Practice"], ["sentences", "In sentences"]];
function loanRow(it) {
  return `<div class="item"><div class="row"><button class="play" data-say="${esc(it.key)}" aria-label="Play">▶</button><button class="play slow" data-say-slow="${esc(it.key)}" aria-label="Play slowly">0.7×</button></div>
    <div><div class="jpl">${esc(it.jp)}</div><div class="ro">${esc(it.romaji)}</div><div class="en">${esc(it.en)}${it.note ? ` <span class="tag">${esc(it.note)}</span>` : ""}</div></div>${dots(it)}</div>`;
}
function pageLoan(tab) {
  setNav("toolkit");
  if (!LOAN) { app.innerHTML = "<p>The loanword file is missing.</p>"; return; }
  tab = LTABS.some(t => t[0] === tab) ? tab : "how";
  const known = LITEMS.filter(i => boxOf(i) >= 3).length;
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › Loanwords</p>
    <h1>Loanwords <span class="jp mute" style="font-size:.6em">外来語 gairaigo</span></h1>
    <p>Japanese has thousands of words from English and other languages, written in katakana. Once you know how they change, you understand many words right away, and when you don't know a Japanese word, a loanword often works. ${LITEMS.length} words · ${known} known well.</p>
    <nav class="tabs">${LTABS.map(([k, l]) => `<a href="#loan/${k}" class="${k === tab ? "on" : ""}">${l}</a>`).join("")}</nav>
    <div id="lp"></div>`;
  const lp = $("#lp");
  const bindPlay = () => lp.querySelectorAll("[data-kw]").forEach(b => b.addEventListener("click", () => { synth && synth.cancel(); speak(b.dataset.kw); }));
  if (tab === "how") {
    lp.innerHTML = `<p>English words change in a few regular ways when they become Japanese. Tap ▶ to hear each example, and try to guess the English before you read it.</p>
      <div class="rules">${LOAN.rules.map((r, i) => `<div class="card rule"><h3 style="margin-top:0">${i + 1}. ${esc(r[0])}</h3><p>${esc(r[1])}</p>
        ${r[2].length ? `<div class="row" style="gap:8px">${r[2].map(x => `<button class="btn ghost small" data-kw="${esc(x[0])}" type="button">▶ <span class="jp">${esc(x[0])}</span>&nbsp;<span class="mute">${esc(x[1])} · ${esc(x[2])}</span></button>`).join("")}</div>` : ""}</div>`).join("")}</div>
      <div class="card"><h3 style="margin-top:0">From Dutch</h3><p>Between 1641 and 1853 the Dutch were the only Europeans allowed to trade with Japan, from the island of Dejima in Nagasaki. Some Dutch words are still used every day:</p>
        <div class="row" style="gap:8px">${LOAN.dutch.map(x => `<button class="btn ghost small" data-kw="${esc(x[0])}" type="button">▶ <span class="jp">${esc(x[0])}</span>&nbsp;<span class="mute">${esc(x[2])} · ${esc(x[3])}</span></button>`).join("")}</div></div>
      <div class="row" style="margin-top:16px"><a class="btn" href="#loan/words">Next: Word lists →</a></div>`;
    bindPlay();
  } else if (tab === "words") {
    lp.innerHTML = LOAN.groups.map((g, gi) => `<h2>${esc(g[0])}</h2><p class="mute">${esc(g[1])}</p>
      <div class="row" style="margin:8px 0"><button class="btn blue small" data-grp="${gi}" type="button">▶ Read the list aloud</button><a class="btn ghost small" href="#loan/practice" data-pg="${gi}">Practise this list</a></div>
      <div class="list">${LITEMS.filter(i => i.grp === gi).map(loanRow).join("")}</div>`).join("");
    lp.querySelectorAll("[data-grp]").forEach(b => b.addEventListener("click", () => narrate(LITEMS.filter(i => i.grp === +b.dataset.grp), { title: LOAN.groups[+b.dataset.grp][0] })));
    lp.querySelectorAll("[data-pg]").forEach(a => a.addEventListener("click", () => { pageLoan.grp = +a.dataset.pg; }));
  } else if (tab === "fakes") {
    lp.innerHTML = `<p><b>Made-in-Japan English</b> (和製英語 wasei eigo): these sound English but mean something else, or don't exist in English at all. Good to know so you aren't confused, and handy because Japanese people will understand them.</p>
      <div class="list">${LITEMS.filter(i => i.grp === "fake").map(loanRow).join("")}</div>
      <div class="row" style="margin-top:12px"><a class="btn" href="#loan/practice" id="pf">Practise false friends</a></div>`;
    $("#pf").addEventListener("click", () => { pageLoan.grp = "fake"; });
  } else if (tab === "practice") {
    const g = pageLoan.grp; pageLoan.grp = undefined;
    const pool = g === undefined ? LITEMS : LITEMS.filter(i => i.grp === g);
    const pick = weakFirst(pool).slice(0, 10);
    const mk = list => [
      ...list.slice(0, 4).map(it => ({ it, type: "listen", label: "Part 1 of 3: hear it, pick the meaning" })),
      ...list.slice(4, 7).map(it => ({ it, type: "en2jp", label: "Part 2 of 3: pick the katakana" })),
      ...list.slice(7, 10).map(it => ({ it, type: "speak", label: "Part 3 of 3: say it the Japanese way" })),
    ];
    const name = g === undefined ? "all loanwords" : g === "fake" ? "false friends" : LOAN.groups[g][0].toLowerCase();
    runQuiz(lp, pick, { plan: mk(pick), replan: () => mk(weakFirst(pool).slice(0, 10)), title: "Loanwords",
      intro: `<div class="prompt" style="margin-top:0">Practise ${esc(name)}</div><p>10 words, the ones you know least first: hear them, recognise them, and say them the Japanese way (even syllables, flat, no English stress).</p>`,
      next: "#loan/sentences", nextLabel: "Next: In sentences" });
  } else if (tab === "sentences") {
    lp.innerHTML = `<p>Useful trip sentences with loanwords. Listen, then say them out loud.</p>
      <div class="row" style="margin:12px 0;gap:10px"><button class="btn blue" id="lsAll" type="button">▶ Read all aloud</button>${speedCtl()}</div>
      <div class="list">${LOAN_SENT.map((s, k) => sentRow(s, k + 1)).join("")}</div>`;
    $("#lsAll").addEventListener("click", () => narrate(LOAN_SENT, { title: "Loanwords" }));
  }
}

// ---------- speech speed: one tap between slow, learner and natural pace ----------
const SPEEDS = [[0.75, "Slow"], [0.9, "Learner"], [1.1, "Natural"]];
function speedCtl() {
  const cur = SPEEDS.reduce((a, b) => Math.abs(b[0] - S.settings.rate) < Math.abs(a[0] - S.settings.rate) ? b : a)[0];
  return `<div class="speed" role="group" aria-label="Speech speed"><span>Speed</span>${SPEEDS.map(([v, l]) => `<button type="button" data-rate="${v}" class="${v === cur ? "on" : ""}" aria-pressed="${v === cur}">${l}</button>`).join("")}</div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-rate]"); if (!b) return;
  S.settings.rate = +b.dataset.rate; save();
  document.querySelectorAll("[data-rate]").forEach(x => { const on = +x.dataset.rate === S.settings.rate; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
  const r = $("#rate"); if (r) { r.value = S.settings.rate; const rv = $("#rv"); if (rv) rv.textContent = S.settings.rate; }
  speak(b.dataset.rate > 1 ? "自然な速さです。" : b.dataset.rate < 0.8 ? "ゆっくり話します。" : "練習の速さです。");
});

// ---------- daily conversation: listen, answer questions, then play your part ----------
function dlgOf(d) {
  const u = dayUnit(d); if (!u || !u.g) return null;
  return { id: "step" + unitNr(d), title: u.g.s, dialogue: { title: u.g.s, roles: { A: u.g.r[0], B: u.g.r[1] }, lines: u.g.l } };
}
function paneDayListen(d, pane) {
  const m = dlgOf(d), g = dayUnit(d).g, pos = (d - 1) % 5 + 1, u = unitNr(d);
  const L = S.listen || (S.listen = {}), lst = L[u] || (L[u] = {});
  let open = pos === 1;
  pane.innerHTML = `<div class="grammar"><span class="k">Listening · step ${u} · day ${pos} of 5</span><h3>🎧 ${esc(g.s)}</h3>
      <p>${pos === 1 ? "A short, real-life conversation that uses this step's grammar. Read along this first time, then answer the questions." : "The same conversation as on day 1 of this step. Listen first without the text, then answer. Open the text only if you need it. Each day it gets easier, and that is the point."}</p></div>
    <div class="row" style="margin:12px 0;gap:10px">
      <button class="btn blue" id="dPlay" type="button">▶ Play the conversation</button>
      <button class="btn ghost" id="dText" type="button">${open ? "Hide text" : "Show text"}</button>
      ${speedCtl()}
    </div>
    <div id="dTr" ${open ? "" : "hidden"}><div class="chat">${g.l.map((l, n) => `<div class="bubble ${l[0] === "B" ? "me" : ""}">
      <div class="who">${esc(m.dialogue.roles[l[0]])}</div><div class="jpl">${esc(l[1])}</div>
      <div class="mute ro" style="font-size:14px">${esc(l[3])}</div><div style="font-size:15px">${esc(l[4])}</div>
      <button class="btn ghost small" data-dl="${n}" type="button" style="margin-top:6px">▶ Play</button></div>`).join("")}</div></div>
    <h2 style="margin-top:24px">Did you understand?</h2>
    <div id="dQ">${g.q.map((q, qi) => `<div class="card dq" data-q="${qi}"><div class="prompt" style="margin-top:0">${qi + 1}. ${esc(q[0])}</div>
      <div class="choices">${shuffle(q.slice(1)).map(o => `<button class="choice" type="button" data-ok="${o === q[1] ? 1 : 0}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div>
    <div id="dRes"></div>
    <div class="card" style="margin-top:20px"><h2 style="margin-top:0">🎭 Role-play: now you talk</h2>
      <p>You are “${esc(g.r[1])}”. ${esc(g.r[0])} speaks, and you answer out loud${SR ? " with the microphone" : ""}. Stuck? Use Hint or Show line.${lst.role ? ` <span class="tag" style="background:var(--okSoft);color:var(--ok)">done before</span>` : ""}</p>
      <div id="dRP"><button class="btn" id="dRole" type="button">Start the role-play</button></div></div>`;
  $("#dPlay").addEventListener("click", () => narrateDialogue(m));
  $("#dText").addEventListener("click", e => { open = !open; $("#dTr").hidden = !open; e.target.textContent = open ? "Hide text" : "Show text"; });
  pane.querySelectorAll("[data-dl]").forEach(b => b.addEventListener("click", () => { const l = g.l[+b.dataset.dl]; sayLine(l[1], false, l[0] === "A" ? 1 : 1.15); }));
  let answered = 0, right = 0;
  pane.querySelectorAll(".dq").forEach(card => card.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
    if (card.dataset.done) return; card.dataset.done = 1;
    const ok = b.dataset.ok === "1";
    card.querySelectorAll(".choice").forEach(x => { if (x.dataset.ok === "1") x.classList.add("right"); });
    if (!ok) b.classList.add("wrong");
    answered++; if (ok) right++;
    if (answered === g.q.length) {
      lst.best = Math.max(lst.best || 0, Math.round(100 * right / answered)); lst.days = Array.from(new Set([...(lst.days || []), d])); save();
      $("#dRes").innerHTML = `<div class="feedback ${right === answered ? "good" : "mid"}"><b>${right} of ${answered} right.</b> ${right === answered ? "You understood the conversation." : "Play it once more with the text open, then try again tomorrow."}</div>`;
    }
  })));
  $("#dRole").addEventListener("click", () => {
    paneConvo(m, $("#dRP"), { next: `#day/${d}/words`, nextLabel: "Next: Words", onDone: () => { if (!lst.role) { lst.role = true; save(); toast("Role-play done!"); } } });
  });
}

// ---------- step test: after every 5 days, a mixed check of the whole step ----------
function paneStepTest(d, pane) {
  const u = unitNr(d), first = (u - 1) * 5 + 1, all = [];
  for (let k = first; k < first + 5 && k <= DAYS; k++) all.push(...daySent(k));
  const mk = list => [
    ...list.slice(0, 4).map(it => ({ it, type: "listen", label: "Part 1 of 3: understand what you hear" })),
    ...list.slice(4, 8).map(it => ({ it, type: "en2jp", label: "Part 2 of 3: pick the right Japanese" })),
    ...list.slice(8, 11).map(it => ({ it, type: "speak", label: "Part 3 of 3: say it from memory" })),
  ];
  const T = S.stepTest || (S.stepTest = {}), plan = mk(shuffle(all)), best = T[u];
  runQuiz(pane, plan.map(q => q.it), {
    plan, replan: () => mk(shuffle(all)), title: `Step ${u} test`,
    intro: `<div class="prompt" style="margin-top:0">Step ${u} test: ${esc(dayUnit(d).t)}</div>
      <p>A check of all ${all.length} sentences from days ${first}–${first + 4}: 4 to understand by ear, 4 to recognise in Japanese and 3 to say from memory. 70% or more means you have this step down.</p>
      ${best ? `<p class="mute">Your best so far: ${best}%</p>` : ""}<p class="mute small">The test doesn't lock anything. If you score low, repeat the Practice of the days that felt hard.</p>`,
    onDone: pct => { T[u] = Math.max(T[u] || 0, pct); save(); if (pct >= 70) toast(`Step ${u} passed!`); },
    next: d < DAYS ? `#day/${d + 1}` : "#daily", nextLabel: d < DAYS ? `Go to day ${d + 1}` : "Back to the overview"
  });
}

// ---------- numbers by ear: prices, times, platforms, rooms, people, dates ----------
const HOURK = ["", "いちじ", "にじ", "さんじ", "よじ", "ごじ", "ろくじ", "しちじ", "はちじ", "くじ", "じゅうじ", "じゅういちじ", "じゅうにじ"];
const MONTHK = ["", "いちがつ", "にがつ", "さんがつ", "しがつ", "ごがつ", "ろくがつ", "しちがつ", "はちがつ", "くがつ", "じゅうがつ", "じゅういちがつ", "じゅうにがつ"];
const DATEK = ["", "ついたち", "ふつか", "みっか", "よっか", "いつか", "むいか", "なのか", "ようか", "ここのか", "とおか", "じゅういちにち", "じゅうににち", "じゅうさんにち", "じゅうよっか", "じゅうごにち", "じゅうろくにち", "じゅうしちにち", "じゅうはちにち", "じゅうくにち", "はつか", "にじゅういちにち", "にじゅうににち", "にじゅうさんにち", "にじゅうよっか", "にじゅうごにち", "にじゅうろくにち", "にじゅうしちにち", "にじゅうはちにち"];
const PEOPLEK = ["", "ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ろくにん", "ななにん", "はちにん"];
function minKana(m) {
  if (m === 30) return "はん";
  const te = Math.floor(m / 10), on = m % 10;
  const P = ["じゅっぷん", "いっぷん", "にふん", "さんぷん", "よんぷん", "ごふん", "ろっぷん", "ななふん", "はっぷん", "きゅうふん"];
  if (!on) return (te === 1 ? "" : NUMK[te]) + "じゅっぷん";
  return (te ? (te === 1 ? "" : NUMK[te]) + "じゅう" : "") + P[on];
}
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const NUMKINDS = {
  price: { label: "Prices", hint: "The price in yen, e.g. 350", gen() {
    const n = Math.random() < 0.45 ? rnd(5, 99) * 10 : rnd(10, 99) * 100 + (Math.random() < 0.3 ? 50 : 0);
    return { ans: String(n), jp: `${n.toLocaleString("en-GB")}円`, kana: numKana(n) + "えん", en: `¥${n.toLocaleString("en-GB")}` }; } },
  time: { label: "Times", hint: "The time as h:mm, e.g. 9:30", gen() {
    const h = rnd(1, 12), m = [0, 0, 30, 30, 15, 45, 10, 20, 40, 50, 5, 25, 35, 55][rnd(0, 13)];
    return { ans: `${h}:${String(m).padStart(2, "0")}`, jp: `${h}時` + (m === 30 ? "半" : m ? `${m}分` : ""), kana: HOURK[h] + (m ? minKana(m) : ""), en: `${h}:${String(m).padStart(2, "0")}` }; } },
  platform: { label: "Platforms", hint: "The platform number", gen() {
    const n = rnd(1, 20); return { ans: String(n), jp: `${n}番線`, kana: numKana(n) + "ばんせん", en: `Platform ${n}` }; } },
  room: { label: "Room numbers", hint: "The room number, e.g. 512", gen() {
    const n = rnd(2, 12) * 100 + rnd(1, 20); return { ans: String(n), jp: `${n}号室`, kana: numKana(n) + "ごうしつ", en: `Room ${n}` }; } },
  people: { label: "People", hint: "How many people", gen() {
    const n = rnd(1, 8); return { ans: String(n), jp: `${n}人`, kana: PEOPLEK[n], en: `${n} ${n === 1 ? "person" : "people"}` }; } },
  date: { label: "Dates", hint: "Month/day, e.g. 4/20", gen() {
    const mo = rnd(1, 12), da = rnd(1, 28); return { ans: `${mo}/${da}`, jp: `${mo}月${da}日`, kana: MONTHK[mo] + DATEK[da], en: new Date(2027, mo - 1, da).toLocaleDateString("en-GB", { day: "numeric", month: "long" }) }; } },
};
function normNumAns(s, kind) {
  s = String(s).normalize("NFKC").trim().replace(/[,¥円\s]/g, "");
  if (kind === "time") { s = s.replace(/[.h時]/g, ":").replace(/分$/, ""); if (/^\d{3,4}$/.test(s)) s = s.slice(0, -2) + ":" + s.slice(-2); if (/^\d{1,2}$/.test(s)) s += ":00"; const [h, m] = s.split(":"); return h && m ? `${+h}:${String(+m).padStart(2, "0")}` : s; }
  if (kind === "date") { const p = s.split(/[\/\-.月日]/).filter(Boolean); return p.length >= 2 ? `${+p[0]}/${+p[1]}` : s; }
  return String(+s.replace(/[^\d]/g, "") || s);
}
// What to learn first, per kind: the pattern and the irregular readings (from standard Japanese counting rules).
const NUMLEARN = {
  price: { intro: "Prices are a number plus 円 (en, yen). Learn 1–10, then hundreds and thousands. Watch the sound changes in bold.", rows: [
    ["一〜十", "いち、に、さん、よん、ご、ろく、なな、はち、きゅう、じゅう", "1 to 10 (4 is usually yon, 7 nana, 9 kyū)"],
    ["百", "ひゃく", "100"], ["三百", "さんびゃく", "300: hyaku becomes **byaku**"], ["六百", "ろっぴゃく", "600: **roppyaku**"], ["八百", "はっぴゃく", "800: **happyaku**"],
    ["千", "せん", "1,000"], ["三千", "さんぜん", "3,000: sen becomes **zen**"], ["八千", "はっせん", "8,000: **hassen**"],
    ["350円", "さんびゃくごじゅうえん", "¥350"], ["1,280円", "せんにひゃくはちじゅうえん", "¥1,280"], ["4,600円", "よんせんろっぴゃくえん", "¥4,600"]] },
  time: { intro: "Times are hours with 時 (ji) and minutes with 分 (fun or pun). 半 (han) means half past.", rows: [
    ["4時", "よじ", "4 o'clock: **yo**ji, not yonji"], ["7時", "しちじ", "7 o'clock: **shichi**ji"], ["9時", "くじ", "9 o'clock: **ku**ji"], ["10時半", "じゅうじはん", "10:30, half past ten"],
    ["1分", "いっぷん", "1 minute: **ippun**"], ["3分", "さんぷん", "3 minutes: **sanpun**"], ["5分", "ごふん", "5 minutes: gofun"], ["6分", "ろっぷん", "6 minutes: **roppun**"], ["8分", "はっぷん", "8 minutes: **happun**"], ["10分", "じゅっぷん", "10 minutes: **juppun**"],
    ["2時15分", "にじじゅうごふん", "2:15"], ["8時45分", "はちじよんじゅうごふん", "8:45"]] },
  platform: { intro: "Platforms are a number plus 番線 (bansen). You hear them in every station announcement.", rows: [
    ["1番線", "いちばんせん", "Platform 1"], ["4番線", "よんばんせん", "Platform 4"], ["7番線", "ななばんせん", "Platform 7"], ["9番線", "きゅうばんせん", "Platform 9"], ["14番線", "じゅうよんばんせん", "Platform 14"]] },
  room: { intro: "Room numbers are a number plus 号室 (gōshitsu). The first digit is usually the floor.", rows: [
    ["305号室", "さんびゃくごごうしつ", "Room 305"], ["612号室", "ろっぴゃくじゅうにごうしつ", "Room 612"], ["818号室", "はっぴゃくじゅうはちごうしつ", "Room 818"], ["1004号室", "せんよんごうしつ", "Room 1004"]] },
  people: { intro: "Counting people uses 人. One and two are special: hitori and futari. You'll hear 何名様ですか (nanmei-sama desu ka, how many people?) in restaurants.", rows: [
    ["1人", "ひとり", "1 person: **hitori**"], ["2人", "ふたり", "2 people: **futari**"], ["3人", "さんにん", "3 people"], ["4人", "よにん", "4 people: **yonin**"], ["7人", "ななにん", "7 people"]] },
  date: { intro: "Months are a number plus 月 (gatsu). Days 1–10, 14, 20 and 24 have special readings: learn these by heart.", rows: [
    ["4月", "しがつ", "April: **shi**gatsu"], ["7月", "しちがつ", "July: **shichi**gatsu"], ["9月", "くがつ", "September: **ku**gatsu"],
    ["1日", "ついたち", "the 1st: tsuitachi"], ["2日", "ふつか", "the 2nd"], ["3日", "みっか", "the 3rd"], ["4日", "よっか", "the 4th"], ["5日", "いつか", "the 5th"], ["6日", "むいか", "the 6th"], ["7日", "なのか", "the 7th"], ["8日", "ようか", "the 8th"], ["9日", "ここのか", "the 9th"], ["10日", "とおか", "the 10th"],
    ["14日", "じゅうよっか", "the 14th"], ["20日", "はつか", "the 20th: hatsuka"], ["24日", "にじゅうよっか", "the 24th"], ["15日", "じゅうごにち", "the 15th: regular, number + nichi"]] },
};
const NUM_NEED = 8, NUM_WIN = 10; // mastered = 8 of the last 10 practice answers right
const numM = k => { const M = S.numM || (S.numM = {}); return M[k] || (M[k] = { r: [], n: 0 }); };
const numScore = k => numM(k).r.reduce((a, b) => a + b, 0);
const numReady = k => numM(k).r.length >= NUM_WIN && numScore(k) >= NUM_NEED;
function numNote(k, ok) { const m = numM(k); m.r.push(ok ? 1 : 0); if (m.r.length > NUM_WIN) m.r.shift(); m.n++; save(); }
const bold = t => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function pageNumbers(tab) {
  setNav("toolkit");
  const KINDS = Object.keys(NUMKINDS);
  if (!KINDS.includes(S.numFocus)) S.numFocus = "price";
  tab = ["learn", "practice", "test"].includes(tab) ? tab : (KINDS.some(k => numM(k).n) ? "practice" : "learn");
  const ready = KINDS.filter(numReady);
  const T = S.numTest || {};
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › Numbers by ear</p>
    <h1>Numbers by ear</h1>
    <p>Prices at the till, the time of your train, your platform and your room number: numbers come fast in Japan. First <b>learn</b> the patterns, then <b>practise</b> without a score until you know them, and only then take the <b>test</b>.</p>
    <nav class="tabs"><a href="#numbers/learn" class="${tab === "learn" ? "on" : ""}">1. Learn</a><a href="#numbers/practice" class="${tab === "practice" ? "on" : ""}">2. Practise</a><a href="#numbers/test" class="${tab === "test" ? "on" : ""}">3. Test${ready.length ? "" : " 🔒"}</a></nav>
    <div class="nummeters">${KINDS.map(k => { const m = numM(k), sc = numScore(k); return `<button type="button" class="nm${k === S.numFocus && tab !== "test" ? " on" : ""}" data-focus="${k}" title="${esc(NUMKINDS[k].label)}: ${sc} of the last ${m.r.length} right">
      <span>${esc(NUMKINDS[k].label)}${numReady(k) ? " ✓" : ""}</span><i><b style="width:${100 * Math.min(sc, NUM_NEED) / NUM_NEED}%"></b></i><small>${numReady(k) ? "ready for the test" : m.r.length ? `${sc}/${NUM_NEED} needed` : "not practised yet"}</small></button>`; }).join("")}</div>
    <div id="nq"></div>`;
  app.querySelectorAll("[data-focus]").forEach(b => b.addEventListener("click", () => { S.numFocus = b.dataset.focus; save(); if (tab === "test") location.hash = "#numbers/practice"; else pageNumbers(tab); }));
  const nq = $("#nq");
  const sayK = (kana, slow) => { synth && synth.cancel(); speak(kana, { rate: slow ? 0.75 : 1 }); };
  if (tab === "learn") {
    const L = NUMLEARN[S.numFocus];
    nq.innerHTML = `<div class="card"><h2 style="margin-top:0">${esc(NUMKINDS[S.numFocus].label)}</h2><p>${esc(L.intro)}</p>
      <div class="list">${L.rows.map((r, i) => `<div class="item"><div class="row"><button class="play" data-nk="${i}" type="button" aria-label="Play">▶</button><button class="play slow" data-nks="${i}" type="button" aria-label="Play slowly">0.7×</button></div>
        <div><div class="jpl">${esc(r[0])}</div><div class="kana">${esc(r[1])}</div><div class="en">${bold(r[2])}</div></div><span></span></div>`).join("")}</div>
      <div class="row" style="margin-top:14px"><button class="btn blue" id="nAll" type="button">▶ Read the list aloud</button><a class="btn" href="#numbers/practice">Next: practise ${esc(NUMKINDS[S.numFocus].label.toLowerCase())} →</a></div></div>`;
    nq.querySelectorAll("[data-nk]").forEach(b => b.addEventListener("click", () => sayK(L.rows[+b.dataset.nk][1])));
    nq.querySelectorAll("[data-nks]").forEach(b => b.addEventListener("click", () => sayK(L.rows[+b.dataset.nks][1], true)));
    $("#nAll").addEventListener("click", async e => { const b = e.target; for (const r of L.rows) { if (!document.contains(b)) break; await speak(r[1]); await sleep(700); } });
    return;
  }
  if (tab === "practice") {
    const kind = S.numFocus;
    let cur = null;
    const ask = (same) => {
      if (!same) cur = NUMKINDS[kind].gen();
      const m = numM(kind), sc = numScore(kind);
      nq.innerHTML = `<div class="card">
        <div class="prog"><span>Practise: ${esc(NUMKINDS[kind].label)} · no score, take your time</span><span>${numReady(kind) ? "✓ ready for the test" : `${sc} of ${NUM_NEED} needed (last ${NUM_WIN})`}</span></div>
        <div class="row" style="margin:8px 0">${speedCtl()}</div>
        <div class="prompt">What number do you hear?${same ? " (once more)" : ""}</div>
        <div class="row"><button class="play" id="nPl" type="button" aria-label="Play">▶</button><button class="play slow" id="nPs" type="button" aria-label="Play slowly">0.7×</button><button class="btn ghost small" id="nKana" type="button">Show the kana</button></div>
        <div id="nKb" class="kana" hidden style="margin-top:8px">${esc(cur.kana)}</div>
        <form id="nF" class="row" style="margin-top:14px;gap:8px"><input id="nIn" type="text" inputmode="${kind === "time" || kind === "date" ? "text" : "numeric"}" autocomplete="off" placeholder="${esc(NUMKINDS[kind].hint)}" aria-label="${esc(NUMKINDS[kind].hint)}" style="max-width:260px"><button class="btn" type="submit">Check</button><button class="btn ghost" id="nGive" type="button">Show answer</button></form>
        <div id="nFb"></div>
        <p class="mute small" style="margin-top:12px">Every answer without help counts toward mastery. With ${NUM_NEED} of your last ${NUM_WIN} right, the test for ${esc(NUMKINDS[kind].label.toLowerCase())} opens. <a href="#numbers/learn">Look at the patterns again</a></p></div>`;
      let helped = false;
      $("#nPl").addEventListener("click", () => sayK(cur.kana));
      $("#nPs").addEventListener("click", () => sayK(cur.kana, true));
      $("#nKana").addEventListener("click", e => { helped = true; $("#nKb").hidden = false; e.target.remove(); });
      const done = ok => {
        const wasReady = numReady(kind);
        if (!same) numNote(kind, ok && !helped);
        $("#nF").querySelectorAll("input,button").forEach(x => x.disabled = true);
        $("#nFb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? (helped ? "Correct, with the kana as help." : "Correct!") : "The answer was " + esc(cur.ans)}</b>
          <div class="big-jp" style="font-size:26px">${esc(cur.jp)}</div><div class="mute">${esc(cur.kana)} · ${esc(cur.en)}</div>
          <div class="row" style="margin-top:10px"><button class="btn" id="nNx" type="button">Next number</button>${ok ? "" : `<button class="btn ghost" id="nSame" type="button">Try this one again</button>`}<button class="btn ghost" id="nRe" type="button">▶ Hear it again</button></div></div>`;
        if (!ok) sayK(cur.kana, true);
        $("#nNx").addEventListener("click", () => ask(false)); $("#nRe").addEventListener("click", () => sayK(cur.kana));
        const sm = $("#nSame"); sm && sm.addEventListener("click", () => ask(true));
        $("#nNx").focus();
        if (!wasReady && numReady(kind)) { toast(`${NUMKINDS[kind].label}: ready for the test!`); app.querySelector(`[data-focus="${kind}"] small`).textContent = "ready for the test"; }
      };
      $("#nF").addEventListener("submit", e => { e.preventDefault(); const v = $("#nIn").value; if (!v.trim()) return; done(normNumAns(v, kind) === cur.ans); });
      $("#nGive").addEventListener("click", () => { helped = true; done(false); });
      $("#nIn").focus();
      setTimeout(() => sayK(cur.kana), 250);
    };
    ask(false);
    return;
  }
  // test: only the kinds you have mastered in practice
  if (!ready.length) {
    nq.innerHTML = `<div class="card center"><p style="font-size:30px;margin:0">🔒</p><p><b>The test opens once you know at least one kind of number.</b></p>
      <p class="mute">Practise until you have ${NUM_NEED} of your last ${NUM_WIN} answers right without help. The bars above show how close you are.</p><a class="btn" href="#numbers/practice">Practise ${esc(NUMKINDS[S.numFocus].label.toLowerCase())}</a></div>`;
    return;
  }
  const ROUNDS = 10;
  let kinds = ready.slice(), round = 0, right = 0, cur = null, kind = null, plays = 0;
  const misses = {};
  const intro = () => {
    nq.innerHTML = `<div class="card"><div class="prompt" style="margin-top:0">Test: ${ROUNDS} numbers at natural speed</div>
      <p>No hints and no slow button, like at a real till or station. You can play each number twice.${T.best != null ? ` <span class="mute">Best so far: ${T.best} / ${ROUNDS}</span>` : ""}</p>
      <div class="row" style="gap:8px;margin:10px 0">${ready.map(k => `<label class="chip"><input type="checkbox" data-tk="${k}" checked> ${esc(NUMKINDS[k].label)}</label>`).join("")}</div>
      ${KINDS.length > ready.length ? `<p class="mute small">Not in the test yet (practise first): ${KINDS.filter(k => !ready.includes(k)).map(k => esc(NUMKINDS[k].label)).join(", ")}.</p>` : ""}
      <button class="btn" id="tGo" type="button">Start the test</button></div>`;
    $("#tGo").addEventListener("click", () => { kinds = [...nq.querySelectorAll("[data-tk]:checked")].map(x => x.dataset.tk); if (!kinds.length) { toast("Pick at least one."); return; } ask(); });
  };
  const play = () => { if (plays >= 2) { toast("Twice is the limit in the test."); return; } plays++; synth && synth.cancel(); speak(cur.kana, { rate: 1.05 }); };
  const ask = () => {
    if (round >= ROUNDS) {
      T.best = Math.max(T.best || 0, right); T.last = right; T.at = Date.now(); S.numTest = T; save();
      const weak = Object.keys(misses);
      nq.innerHTML = `<div class="card center"><div class="result-big">${right} / ${ROUNDS}</div><p>${right >= 8 ? "You understand numbers like in real life. すばらしい！" : "Not there yet. Practise the kinds below a bit more and try again."}</p>
        ${weak.length ? `<p class="mute">Went wrong: ${weak.map(k => `${esc(NUMKINDS[k].label)} (${misses[k]}×)`).join(", ")}. These count as practice answers too, so they come back in Practise.</p>` : ""}
        <div class="row" style="justify-content:center"><button class="btn ghost" id="nAgain" type="button">Test again</button>${weak.length ? `<a class="btn" href="#numbers/practice" id="nFix">Practise ${esc(NUMKINDS[weak[0]].label.toLowerCase())}</a>` : ""}</div></div>`;
      $("#nAgain").addEventListener("click", () => { round = 0; right = 0; Object.keys(misses).forEach(k => delete misses[k]); ask(); });
      const fx = $("#nFix"); fx && fx.addEventListener("click", () => { S.numFocus = weak[0]; save(); });
      return;
    }
    kind = kinds[rnd(0, kinds.length - 1)]; cur = NUMKINDS[kind].gen(); plays = 0;
    nq.innerHTML = `<div class="card">
      <div class="prog"><span>Test · ${esc(NUMKINDS[kind].label)}</span><span>${round + 1} / ${ROUNDS}</span></div><div class="prog-bar"><i style="width:${100 * round / ROUNDS}%"></i></div>
      <div class="prompt">What number do you hear?</div>
      <div class="row"><button class="play" id="nPl" type="button" aria-label="Play">▶</button></div>
      <form id="nF" class="row" style="margin-top:14px;gap:8px"><input id="nIn" type="text" inputmode="${kind === "time" || kind === "date" ? "text" : "numeric"}" autocomplete="off" placeholder="${esc(NUMKINDS[kind].hint)}" aria-label="${esc(NUMKINDS[kind].hint)}" style="max-width:260px"><button class="btn" type="submit">Check</button></form>
      <div id="nFb"></div></div>`;
    $("#nPl").addEventListener("click", play);
    const done = ok => {
      round++; if (ok) right++; else misses[kind] = (misses[kind] || 0) + 1;
      numNote(kind, ok);
      $("#nF").querySelectorAll("input,button").forEach(x => x.disabled = true);
      $("#nFb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Correct!" : "The answer was " + esc(cur.ans)}</b>
        <div class="big-jp" style="font-size:26px">${esc(cur.jp)}</div><div class="mute">${esc(cur.kana)} · ${esc(cur.en)}</div>
        <div class="row" style="margin-top:10px"><button class="btn" id="nNx" type="button">Next</button></div></div>`;
      $("#nNx").addEventListener("click", ask); $("#nNx").focus();
    };
    $("#nF").addEventListener("submit", e => { e.preventDefault(); const v = $("#nIn").value; if (!v.trim()) return; done(normNumAns(v, kind) === cur.ans); });
    $("#nIn").focus();
    setTimeout(play, 250);
  };
  intro();
}

// ---------- signs: recognise the Japanese you see around you ----------
// Pictures are simple drawings in the style of real Japanese signs (colours as commonly used).
const SIGN_IC = {
  arrow: '<path d="M6 25h34M28 13l12 12-12 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  man: '<circle cx="25" cy="8" r="6"/><path d="M16 17h18v17h-4v14h-10v-14h-4z"/>',
  woman: '<circle cx="25" cy="8" r="6"/><path d="M19 17h12l7 21h-7v10h-12v-10h-7z"/>',
  runner: '<circle cx="33" cy="7" r="5.5"/><path d="M30 15l-9 13 9 7-5 12M21 28l-12 3M30 15l10 9 6-2M21 28l-6 14" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  cig: '<rect x="6" y="27" width="30" height="7"/><rect x="37" y="27" width="7" height="7" opacity=".7"/><path d="M40 22c-4-4 4-6 0-11" fill="none" stroke="currentColor" stroke-width="2.5"/>',
  camera: '<rect x="6" y="16" width="38" height="25" rx="4"/><rect x="17" y="10" width="14" height="7" rx="1"/><circle cx="25" cy="29" r="7" fill="#fff"/>',
  shoe: '<path d="M6 24h17l9 7h10a3 3 0 0 1 3 3v6H6z"/>',
  person: '<circle cx="25" cy="8" r="6"/><path d="M16 17h18v17h-4v14h-10v-14h-4z"/>',
  train: '<rect x="11" y="5" width="28" height="31" rx="6"/><rect x="15" y="10" width="20" height="10" rx="2" fill="#fff" opacity=".85"/><circle cx="18" cy="28" r="2.5" fill="#fff"/><circle cx="32" cy="28" r="2.5" fill="#fff"/><path d="M16 37l-5 9M34 37l5 9" stroke="currentColor" stroke-width="3.5"/>',
  ticket: '<rect x="5" y="14" width="40" height="22" rx="3"/><path d="M31 14v22" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>',
  gate: '<rect x="6" y="14" width="8" height="32"/><rect x="36" y="14" width="8" height="32"/><path d="M14 26h10M26 26h10" stroke="currentColor" stroke-width="4"/>',
  transfer: '<path d="M6 16h32M30 8l8 8-8 8M44 34H12M20 26l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>',
  seat: '<circle cx="21" cy="8" r="6"/><path d="M15 17h10v14h12v16h-6v-10H15z"/><path d="M10 20v22h20" fill="none" stroke="currentColor" stroke-width="3"/>',
  warn: '<path d="M25 4 47 44H3z"/><path d="M25 17v13M25 36v2" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  info: '<circle cx="25" cy="25" r="21"/><text x="25" y="35" text-anchor="middle" font-size="30" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">?</text>',
  trash: '<path d="M10 14h30l-3 32H13z"/><rect x="7" y="8" width="36" height="5" rx="2"/><path d="M20 6h10" stroke="currentColor" stroke-width="3"/>',
  flame: '<path d="M25 4c4 10 14 14 14 27a14 14 0 0 1-28 0c0-7 4-10 7-15 1 5 3 7 5 8 0-8 0-13 2-20z"/>',
  onsen: '<path d="M8 32c0 7 8 12 17 12s17-5 17-12" fill="none" stroke="currentColor" stroke-width="4.5"/><circle cx="25" cy="34" r="4"/><path d="M16 26c-4-5 4-8 0-14M25 26c-4-5 4-8 0-15M34 26c-4-5 4-8 0-14" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>',
  yen: '<text x="25" y="40" text-anchor="middle" font-size="40" font-weight="800" font-family="system-ui,sans-serif" fill="currentColor">¥</text>',
};
const NO_RING = '<circle cx="25" cy="25" r="23" fill="none" stroke="#d7261e" stroke-width="5"/><path d="M9 9l32 32" stroke="#d7261e" stroke-width="5"/>';
const SIGNS = [
  // [jp, kana, romaji, English, where you see it, drawing]
  ["入口", "いりぐち", "iriguchi", "Entrance", "Stations, shops, car parks and museums.", { k: "board", bg: "#1f6f43", fg: "#fff", ic: "arrow" }],
  ["出口", "でぐち", "deguchi", "Exit", "Everywhere; in stations often on yellow signs with the exit number.", { k: "board", bg: "#f6c700", fg: "#111", ic: "arrow" }],
  ["非常口", "ひじょうぐち", "hijōguchi", "Emergency exit", "Above doors in every building, with the green running figure.", { k: "board", bg: "#0a8a3c", fg: "#fff", ic: "runner" }],
  ["東口", "ひがしぐち", "higashiguchi", "East exit", "Big stations name their exits by direction: 東 east, 西 west, 南 south, 北 north.", { k: "board", bg: "#f6c700", fg: "#111", ic: "arrow" }],
  ["西口", "にしぐち", "nishiguchi", "West exit", "Big stations, for example Shinjuku 西口.", { k: "board", bg: "#f6c700", fg: "#111", ic: "arrow" }],
  ["お手洗い", "おてあらい", "otearai", "Toilets", "Stations, restaurants, shops. Also written トイレ.", { k: "board", bg: "#fff", fg: "#1b1b1f", ic: "mw", line: "#1b1b1f" }],
  ["男", "おとこ", "otoko", "Men", "Toilet doors and the blue curtain at a bath (often 男湯, men's bath).", { k: "noren", bg: "#1d3f8f", fg: "#fff" }],
  ["女", "おんな", "onna", "Women", "Toilet doors and the red curtain at a bath (often 女湯, women's bath).", { k: "noren", bg: "#c4252b", fg: "#fff" }],
  ["ゆ", "ゆ", "yu", "Bath (hot water)", "On the curtain of a public bath or hot spring. Written in full as 湯.", { k: "noren", bg: "#5a3b8c", fg: "#fff" }],
  ["温泉", "おんせん", "onsen", "Hot spring", "Ryokan and spa towns. The ♨ symbol means the same.", { k: "board", bg: "#fff", fg: "#c4252b", ic: "onsen", line: "#c4252b" }],
  ["押", "おす", "osu", "Push", "On doors. Short for 押す, to push.", { k: "door" }],
  ["引", "ひく", "hiku", "Pull", "On doors. Short for 引く, to pull.", { k: "door" }],
  ["営業中", "えいぎょうちゅう", "eigyōchū", "Open", "Hanging on the door of shops and restaurants.", { k: "plate" }],
  ["準備中", "じゅんびちゅう", "junbichū", "Closed (getting ready)", "Restaurant doors between lunch and dinner.", { k: "plate" }],
  ["本日休業", "ほんじつきゅうぎょう", "honjitsu kyūgyō", "Closed today", "Shop doors and shutters.", { k: "plate" }],
  ["禁煙", "きんえん", "kin'en", "No smoking", "Most restaurants, stations and trains.", { k: "board", bg: "#fff", fg: "#1b1b1f", ic: "cig", no: true, line: "#d7261e" }],
  ["喫煙所", "きつえんじょ", "kitsuenjo", "Smoking area", "Smoking is often only allowed here, also outdoors in cities.", { k: "board", bg: "#3b4a5a", fg: "#fff", ic: "cig" }],
  ["撮影禁止", "さつえいきんし", "satsuei kinshi", "No photos", "Temples, museums and some shops.", { k: "board", bg: "#fff", fg: "#1b1b1f", ic: "camera", no: true, line: "#d7261e" }],
  ["立入禁止", "たちいりきんし", "tachiiri kinshi", "No entry", "Building sites, private areas and closed paths.", { k: "board", bg: "#fff", fg: "#1b1b1f", ic: "person", no: true, line: "#d7261e" }],
  ["土足禁止", "どそくきんし", "dosoku kinshi", "No shoes, take them off", "Temples, ryokan, some restaurants and fitting rooms.", { k: "board", bg: "#fff", fg: "#1b1b1f", ic: "shoe", no: true, line: "#d7261e" }],
  ["危険", "きけん", "kiken", "Danger", "Building sites, cliffs, railway edges.", { k: "board", bg: "#f6c700", fg: "#111", ic: "warn" }],
  ["駅", "えき", "eki", "Station", "On street signs pointing to the station.", { k: "board", bg: "#233a6b", fg: "#fff", ic: "train" }],
  ["改札", "かいさつ", "kaisatsu", "Ticket gates", "In every station: where you tap your IC card.", { k: "board", bg: "#233a6b", fg: "#fff", ic: "gate" }],
  ["切符売り場", "きっぷうりば", "kippu uriba", "Ticket machines / ticket office", "Near the ticket gates.", { k: "board", bg: "#233a6b", fg: "#fff", ic: "ticket" }],
  ["乗り換え", "のりかえ", "norikae", "Transfer (to another line)", "Station signs, usually orange or yellow, with the line names.", { k: "board", bg: "#e8730c", fg: "#fff", ic: "transfer" }],
  ["精算", "せいさん", "seisan", "Fare adjustment", "Machines next to the ticket gates, if your card or ticket is short.", { k: "board", bg: "#233a6b", fg: "#fff", ic: "yen" }],
  ["自由席", "じゆうせき", "jiyūseki", "Non-reserved seats", "Platform signs and boards for the shinkansen.", { k: "board", bg: "#1b1b1f", fg: "#ffd34d" }],
  ["指定席", "していせき", "shiteiseki", "Reserved seats", "Platform signs and boards for the shinkansen.", { k: "board", bg: "#1b1b1f", fg: "#ff8d7a" }],
  ["優先席", "ゆうせんせき", "yūsenseki", "Priority seats", "In trains: keep them free for older people, pregnant women and people with disabilities.", { k: "board", bg: "#fff", fg: "#1b1b1f", ic: "seat", line: "#e8730c" }],
  ["女性専用車", "じょせいせんようしゃ", "josei sen'yōsha", "Women-only car", "Some train cars in rush hour, marked in pink.", { k: "board", bg: "#e85a9b", fg: "#fff" }],
  ["止まれ", "とまれ", "tomare", "Stop", "Road sign: a red triangle pointing down.", { k: "stop" }],
  ["空車", "くうしゃ", "kūsha", "Taxi available", "The light behind a taxi's windscreen. Shown in red when it is free.", { k: "taxi" }],
  ["満席", "まんせき", "manseki", "Full (no seats)", "Restaurant doors, ticket machines and booking screens.", { k: "board", bg: "#c4252b", fg: "#fff" }],
  ["売切", "うりきれ", "urikire", "Sold out", "A small red light on vending machine buttons. Also written 売り切れ.", { k: "lit" }],
  ["無料", "むりょう", "muryō", "Free (no charge)", "Wi-Fi, water, toilets, entry.", { k: "board", bg: "#1f6f43", fg: "#fff" }],
  ["有料", "ゆうりょう", "yūryō", "Paid (there is a charge)", "Toilets, lockers, car parks, bags.", { k: "board", bg: "#fff", fg: "#1b1b1f", ic: "yen", line: "#1b1b1f" }],
  ["会計", "かいけい", "kaikei", "Pay here / cashier", "In restaurants and shops: where you pay the bill.", { k: "board", bg: "#7a4b1e", fg: "#fff", ic: "yen" }],
  ["案内所", "あんないじょ", "annaijo", "Information desk", "Stations and airports, often 観光案内所 (tourist information).", { k: "board", bg: "#233a6b", fg: "#fff", ic: "info" }],
  ["燃えるゴミ", "もえるごみ", "moeru gomi", "Burnable rubbish", "Bins at hotels and stations. Bottles and cans go in a separate bin.", { k: "board", bg: "#fff", fg: "#1b1b1f", ic: "flame", line: "#e8730c" }],
];
function drawSign(s) {
  const [jp, , , en, , sp] = s, F = 'font-family="Noto Sans JP,Yu Gothic UI,Meiryo,Hiragino Sans,sans-serif" font-weight="700"';
  const fit = (w, max) => Math.min(max, Math.floor(w * 0.92 / [...jp].length));
  const T = (x, y, size, fill) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${size}" fill="${fill}" ${F}>${esc(jp)}</text>`;
  const knock = sp.bg && sp.bg !== "#fff" ? sp.bg : "#fff";
  const ic = (name, x, y, col, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})" fill="${col}" style="color:${col}">${name === "mw" ? `<g transform="translate(-14 0)">${SIGN_IC.man.replace(/<path/, `<path fill="#1d55b8"`).replace(/<circle/, `<circle fill="#1d55b8"`)}</g><g transform="translate(18 0)">${SIGN_IC.woman.replace(/<path/, `<path fill="#c4252b"`).replace(/<circle/, `<circle fill="#c4252b"`)}</g>` : SIGN_IC[name].replace(/#fff/g, knock)}</g>`;
  let body = "";
  if (sp.k === "board") {
    body = `<rect x="6" y="18" width="228" height="104" rx="10" fill="${sp.bg}" ${sp.line ? `stroke="${sp.line}" stroke-width="4"` : ""}/>`;
    if (sp.ic) body += ic(sp.ic, sp.ic === "mw" ? 22 : 18, 45, sp.no ? "#1b1b1f" : sp.fg, 1) + (sp.no ? `<g transform="translate(18 45)">${NO_RING}</g>` : "") + T(sp.ic === "mw" ? 162 : 152, 70, fit(sp.ic === "mw" ? 140 : 150, 56), sp.fg);
    else body += T(120, 70, fit(205, 64), sp.fg);
  } else if (sp.k === "noren") {
    body = `<path d="M22 12h196" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/><rect x="34" y="15" width="172" height="117" fill="${sp.bg}"/><path d="M91 80v52M149 80v52" style="stroke:var(--bg)" stroke-width="4"/>${T(120, 50, 52, sp.fg)}`;
  } else if (sp.k === "plate") {
    body = `<circle cx="120" cy="8" r="4" fill="#666"/><path d="M120 8 58 40M120 8l62 32" stroke="#666" stroke-width="2" fill="none"/><rect x="40" y="38" width="160" height="88" rx="8" fill="#d7ae74" stroke="#7a5a2e" stroke-width="3"/>${T(120, 82, fit(140, 50), "#2a1a08")}`;
  } else if (sp.k === "door") {
    body = `<rect x="64" y="4" width="112" height="134" rx="4" fill="#c9d3da" stroke="#8a98a3" stroke-width="3"/><rect x="${jp === "押" ? 150 : 150}" y="66" width="8" height="34" rx="3" fill="#6f7b84"/><rect x="88" y="30" width="56" height="56" rx="6" fill="#fff" stroke="#1b1b1f" stroke-width="2"/>${T(116, 58, 40, "#c4252b")}`;
  } else if (sp.k === "stop") {
    body = `<path d="M16 14h208L120 134z" fill="#d7261e" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>${T(120, 50, 32, "#fff")}`;
  } else if (sp.k === "taxi") {
    body = `<rect x="20" y="26" width="200" height="88" rx="14" fill="#151515"/><rect x="40" y="42" width="160" height="56" rx="6" fill="#2a0806"/>${T(120, 70, 42, "#ff3b2f")}`;
  } else if (sp.k === "lit") {
    body = `<rect x="30" y="22" width="180" height="96" rx="10" fill="#d9dde1" stroke="#9aa3ab" stroke-width="3"/><rect x="70" y="44" width="100" height="52" rx="6" fill="#e0241b"/>${T(120, 70, 34, "#fff")}`;
  }
  return `<svg class="sign" viewBox="0 0 240 140" role="img" aria-label="A Japanese sign that says ${esc(jp)}">${body}</svg>`;
}
function pageSigns(mode) {
  setNav("toolkit");
  const quiz = mode === "quiz";
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › Signs</p>
    <h1>Read the signs</h1>
    <p>${SIGNS.length} signs you will really see in Japan: in stations, on doors, in restaurants and at the bath. You don't need to say them, just recognise them at a glance.</p>
    <nav class="tabs"><a href="#signs" class="${quiz ? "" : "on"}">All signs</a><a href="#signs/quiz" class="${quiz ? "on" : ""}">Quiz</a></nav>
    <div id="sp"></div>`;
  const sp = $("#sp");
  const sayS = s => { synth && synth.cancel(); speak(s[1]); };
  if (!quiz) {
    sp.innerHTML = `<div class="signs">${SIGNS.map((s, i) => `<div class="sign-card">${drawSign(s)}
      <div class="row" style="gap:8px;align-items:center"><button class="play" data-sg="${i}" type="button" aria-label="Play">▶</button><div><div class="jp" style="font-size:20px">${esc(s[0])} <span class="mute" style="font-size:14px">${esc(s[1])}</span></div><div class="ro mute small">${esc(s[2])}</div></div></div>
      <b>${esc(s[3])}</b><div class="mute small">${esc(s[4])}</div></div>`).join("")}</div>
      <div class="row" style="margin-top:18px"><a class="btn" href="#signs/quiz">Start the quiz</a></div>`;
    sp.querySelectorAll("[data-sg]").forEach(b => b.addEventListener("click", () => sayS(SIGNS[+b.dataset.sg])));
    return;
  }
  const qs = shuffle(SIGNS).slice(0, 12);
  let i = 0, right = 0;
  const ask = () => {
    if (i >= qs.length) {
      sp.innerHTML = `<div class="card center"><div class="result-big">${right} / ${qs.length}</div><p>${right >= 10 ? "You can read Japan's signs. すごい！" : "Look through All signs once more, then try again."}</p><div class="row" style="justify-content:center"><a class="btn ghost" href="#signs">All signs</a><button class="btn" id="sAgain" type="button">New quiz</button></div></div>`;
      $("#sAgain").addEventListener("click", () => pageSigns("quiz"));
      return;
    }
    const s = qs[i], rev = i % 3 === 2;
    const opts = shuffle([s, ...shuffle(SIGNS.filter(x => x !== s && x[3] !== s[3])).slice(0, rev ? 2 : 3)]);
    sp.innerHTML = `<div class="card">
      <div class="prog"><span>Signs</span><span>${i + 1} / ${qs.length}</span></div><div class="prog-bar"><i style="width:${100 * i / qs.length}%"></i></div>
      ${rev ? `<div class="prompt">Which sign means: “${esc(s[3])}”?</div><div class="sign-pick">${opts.map((o, n) => `<button class="choice" data-n="${n}" type="button">${drawSign(o)}</button>`).join("")}</div>`
        : `<div class="prompt">What does this sign mean?</div><div class="sign-big">${drawSign(s)}</div><div class="choices" style="margin-top:14px">${opts.map((o, n) => `<button class="choice" data-n="${n}" type="button">${esc(o[3])}</button>`).join("")}</div>`}
      <div id="sFb"></div></div>`;
    let locked = false;
    sp.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
      if (locked) return; locked = true;
      const ok = opts[+b.dataset.n] === s; if (ok) right++;
      sp.querySelectorAll(".choice").forEach(x => { if (opts[+x.dataset.n] === s) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      sayS(s);
      $("#sFb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Correct!" : "Not quite."}</b>
        <div class="big-jp" style="font-size:26px">${esc(s[0])} <span class="mute" style="font-size:16px">${esc(s[1])} · ${esc(s[2])}</span></div>
        <div><b>${esc(s[3])}</b></div><div class="mute small">${esc(s[4])}</div>
        <div class="row" style="margin-top:10px"><button class="btn" id="sNx" type="button">Next</button></div></div>`;
      $("#sNx").focus(); $("#sNx").addEventListener("click", () => { i++; ask(); });
    }));
  };
  ask();
}

// ---------- on your phone ----------
function pagePhone() {
  setNav("toolkit");
  const SITE = "https://tijmen-brok.github.io/Japans/";
  app.innerHTML = `<p class="crumb"><a href="#toolkit">Toolkit</a> › On your phone</p>
    <h1>Use the app on every device</h1>
    <p>The app works on iPhone, iPad, Android, Mac and Windows. Open the website once, add it to your home screen, and after that it also works offline.</p>
    <div class="card"><h2 style="margin-top:0">The website</h2>
      <p><a href="${SITE}">${SITE}</a></p>
      <ul>
        <li><b>iPhone / iPad (Safari):</b> tap the Share button <span aria-hidden="true">⎋</span>, then <b>Add to Home Screen</b>.</li>
        <li><b>Android (Chrome):</b> menu <b>⋮</b> › <b>Install app</b> or <b>Add to Home screen</b>.</li>
        <li><b>Mac:</b> Safari › File › <b>Add to Dock</b>, or in Chrome the install icon in the address bar.</li>
        <li><b>Windows:</b> Edge or Chrome › the install icon in the address bar.</li>
      </ul>
      <p class="mute small">Open it once with internet, so it can save itself on the device. After that it works without internet, also in Japan.</p></div>
    <div class="card"><h2 style="margin-top:0">Speaking with the microphone</h2>
      <ul>
        <li><b>Android, Windows, Mac:</b> use Chrome or Edge.</li>
        <li><b>iPhone, iPad and Mac with Safari:</b> works when Siri or Dictation is on (Settings › Siri, or Settings › General › Keyboard › Enable Dictation). If the microphone doesn't respond in the home-screen app, open the website in Safari itself.</li>
        <li><b>Firefox:</b> has no speech recognition. Say the sentence out loud and press “I said it right”.</li>
      </ul>
      <p class="mute small">Speech recognition needs internet, because the browser uses its own speech service. Listening and all other exercises work offline.</p></div>
    <div class="card"><h2 style="margin-top:0">A Japanese voice</h2>
      <ul><li><b>iPhone / iPad / Mac:</b> Settings › Accessibility › Spoken Content › Voices › Japanese: download Kyoko or Otoya (an enhanced voice sounds best).</li>
      <li><b>Android:</b> Settings › Text-to-speech › Speech Services by Google › Install voice data › Japanese.</li>
      <li><b>Windows:</b> Edge has natural voices (Nanami, Keita) built in.</li></ul>
      <p class="mute small">On iPhone the very first sound only plays after you tap something. That is a rule of iOS, not a fault.</p></div>
    <div class="card"><h2 style="margin-top:0">Your progress</h2>
      <p>Progress is saved on each device and in each browser, so everyone who uses the link has their own. On iPhone the home-screen app keeps its own progress, separate from Safari. To move it, use <a href="#settings">Export progress and Import progress</a> in Settings.</p></div>`;
}
// ---------- progress visual: the climb up Mt Fuji and skill meters ----------
const STAGES = ["First sentences", "Places and things", "Describing and the past", "Actions in progress", "Rules and advice", "Real conversations"];
function skillStats() {
  const L = S.listen || {};
  const sk = [
    ["Speaking", "sentences you can say well", SITEMS.filter(i => boxOf(i) >= 3).length, SITEMS.length],
    ["Understanding", "conversations understood", Object.values(L).filter(x => (x.best || 0) >= 50).length, SUNITS.filter(u => u.g).length],
    ["Vocabulary", "daily words you recognise well", DWORDS.filter(i => boxOf(i) >= 3).length, DWORDS.length],
    ["Travel situations", "course modules completed", MODS.filter(m => mst(m.id).done).length, MODS.length],
    ["Loanwords", "katakana words known well", LITEMS.filter(i => boxOf(i) >= 3).length, LITEMS.length],
  ];
  const ready = Math.round(100 * sk.reduce((s, x) => s + (x[3] ? x[2] / x[3] : 0), 0) / sk.length);
  return { sk, ready };
}
function climbViz(compact) {
  const done = daysDone(), nd = nextDay(), frac = done / DAYS;
  const { sk, ready } = skillStats();
  // trail up the mountain (zigzag), stations at the start of each stage
  const trail = "M40 262 L150 250 L110 222 L230 206 L190 178 L300 160 L262 134 L360 116 L330 92 L410 76 L380 56 L440 40";
  const svg = `<svg class="climb" viewBox="0 0 600 290" role="img" aria-label="Your climb: ${done} of ${DAYS} daily lessons done, ${ready}% trip ready">
    <defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--panel)"/><stop offset="1" stop-color="var(--bg)"/></linearGradient></defs>
    <rect width="600" height="290" rx="16" fill="url(#skyG)"/>
    <circle cx="530" cy="58" r="26" fill="#e8452b" opacity=".9"/>
    <path d="M0 290 L230 120 Q300 30 370 30 Q440 30 500 120 L600 200 L600 290Z" fill="var(--ai)" opacity=".16"/>
    <path d="M10 290 L330 40 Q440 22 470 40 L600 160 L600 290Z" fill="var(--ai)" opacity=".28"/>
    <path d="M330 40 Q440 22 470 40 L486 56 L466 52 L448 64 L428 54 L404 66 L384 54 L360 62 L344 52Z" fill="#fff" opacity=".95"/>
    <path id="trailBase" d="${trail}" fill="none" stroke="var(--mute)" stroke-opacity=".45" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>
    <path id="trailDone" d="${trail}" fill="none" stroke="var(--red)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g id="stations"></g>
    <g id="climber"><circle r="11" fill="var(--red)" stroke="#fff" stroke-width="3"/></g>
    <path d="M440 40 V12" stroke="var(--ink)" stroke-width="2.5"/><path d="M440 12 h22 l-6 6 l6 6 h-22z" fill="var(--red)"/>
    <text x="432" y="24" text-anchor="end" font-size="${isPhone() ? 18 : 13}" font-weight="700" fill="var(--ink)">Ready for Japan</text>
  </svg>`;
  const meters = `<div class="meters">${sk.map(([t, d, n, of]) => { const p = of ? Math.round(100 * n / of) : 0; return `<div class="meter"><div class="mh"><b>${t}</b><span>${n.toLocaleString("en-GB")} / ${of.toLocaleString("en-GB")}</span></div><div class="mbar" role="progressbar" aria-label="${t}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(p, n ? 2 : 0)}%"></i></div><div class="md">${d} · ${p}%</div></div>`; }).join("")}</div>`;
  const head = `<div class="climb-head"><div class="ready"><b>${ready}%</b><span>trip ready</span></div><div><b>Day ${Math.min(nd, DAYS)} of ${DAYS}</b> · stage ${Math.min(6, Math.floor((nd - 1) / 50) + 1)} of 6: ${esc(STAGES[Math.min(5, Math.floor((nd - 1) / 50))])}<div class="mute small">${done} daily lessons done. Each stage is 10 steps of 5 days; the summit is day ${DAYS}.</div></div></div>`;
  setTimeout(() => {
    const base = $("#trailBase"), dn = $("#trailDone"), st = $("#stations"), cl = $("#climber");
    if (!base || !base.getTotalLength) return;
    const len = base.getTotalLength();
    dn.setAttribute("stroke-dasharray", `${len * frac} ${len}`);
    const p = base.getPointAtLength(len * frac); cl.setAttribute("transform", `translate(${p.x} ${p.y})`);
    st.innerHTML = STAGES.map((s, i) => { const q = base.getPointAtLength(len * i / 6), reached = frac >= i / 6; return `<g transform="translate(${q.x} ${q.y})"><circle r="6.5" fill="${reached ? "var(--red)" : "var(--bg)"}" stroke="var(--red)" stroke-width="2.5"/>${compact ? "" : `<text x="${i % 2 && q.x > 220 ? -12 : 12}" y="${i === 1 && q.x <= 220 ? -10 : 4}" text-anchor="${i % 2 && q.x > 220 ? "end" : "start"}" font-size="${isPhone() ? 19 : 12.5}" fill="var(--ink)" font-weight="600">${i + 1}. ${esc(s)}</text>`}</g>`; }).join("");
  }, 0);
  return `<section class="climb-wrap ${compact ? "compact" : ""}">${head}${svg}${compact ? `<a class="btn ghost small" href="#progress">See all your progress →</a>` : meters}</section>`;
}


// ---------- phone layout: compact header, tab bar at the bottom, Today and More screens ----------
const PHONE_FORCED = document.documentElement.dataset.phone === "1";
const phoneMQ = window.matchMedia ? matchMedia("(max-width: 700px)") : { matches: false, addEventListener() { } };
const isPhone = () => PHONE_FORCED || phoneMQ.matches;
const PTABS = [["today", "#today", "Today", '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'],
  ["daily", "#daily", "Lessons", '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'],
  ["course", "#home", "Course", '<path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-5a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h5z"/>'],
  ["review", "#review", "Review", '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>'],
  ["more", "#more", "More", '<path d="M4 7h16M4 12h16M4 17h16"/>']];
function phoneInit() {
  const bar = document.createElement("nav");
  bar.className = "tabbar"; bar.setAttribute("aria-label", "Main");
  bar.innerHTML = PTABS.map(([k, h, l, ic]) => `<a href="${h}" data-ptab="${k}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg><span>${l}</span>${k === "review" ? '<b class="tb-badge" id="tbBadge"></b>' : ""}</a>`).join("");
  document.body.appendChild(bar);
  const apply = () => { document.body.classList.toggle("phone", isPhone()); document.body.classList.toggle("phone-frame", PHONE_FORCED && !phoneMQ.matches); };
  apply();
  phoneMQ.addEventListener && phoneMQ.addEventListener("change", () => { apply(); route(); });
}
function phoneTab(p) {
  const k = p === "today" ? "today" : (p === "daily" || p === "day") ? "daily" : (p === "home" || p === "m") ? "course" : p === "review" ? "review" : "more";
  document.querySelectorAll("[data-ptab]").forEach(a => a.classList.toggle("on", a.dataset.ptab === k));
  const tb = $("#tbBadge"); if (tb) { const n = dueItems().length; tb.textContent = n ? (n > 99 ? "99+" : n) : ""; }
}
// ---------- weak points: found automatically from your answers ----------
const TYPENAME = { num: "Numbers by ear", listen: "Understanding by ear", jp2en: "Reading the meaning", en2jp: "Picking the right Japanese", repeat: "Saying it after the voice", speak: "Saying it from memory", reply: "Answering in a conversation" };
function soundPool(k) {
  const re = SOUNDS[k].re, upto = nextDay() + 2;
  const pool = SITEMS.filter(i => i.day <= upto && re.test(norm(i.kana))).concat(ITEMS.filter(i => i.kind === "phrase" && isSeen(i) && re.test(norm(i.kana))), RESCUE.filter(i => re.test(norm(i.kana))));
  return shuffle(pool).sort((a, b) => a.kana.length - b.kana.length).slice(0, 12);
}
function deepPlan(list) {
  // three passes per item: hear it, say it after the voice, then say it from memory (or answer in the conversation)
  return [
    ...list.map(it => ({ it, type: it.kind === "word" ? "jp2en" : "listen", label: "Pass 1 of 3: hear it and understand it" })),
    ...list.map(it => ({ it, type: "repeat", label: "Pass 2 of 3: say it after me" })),
    ...shuffle(list).map(it => ({ it, type: it.ctx ? "reply" : "speak", ctx: it.ctx, label: "Pass 3 of 3: say it on your own" })),
  ];
}
function pageWeak(a) {
  setNav("review");
  const W = weakState(), items = weakItems(40), sounds = Object.entries(W.sounds).filter(([k]) => SOUNDS[k]).sort((x, y) => y[1].n - x[1].n);
  const nums = Object.keys(NUMKINDS).filter(k => numM(k).r.length >= 3 && !numReady(k) && numScore(k) < numM(k).r.length * 0.8);
  const types = Object.entries(W.types).filter(([k, v]) => TYPENAME[k] && v.length >= 5).map(([k, v]) => [k, Math.round(100 * v.reduce((x, y) => x + y, 0) / v.length), v.length]).sort((x, y) => x[1] - y[1]);
  const prog = o => `<span class="wdots" title="${o.ok || 0} of 3 correct in a row">${[0, 1, 2].map(i => `<i class="${i < (o.ok || 0) ? "on" : ""}"></i>`).join("")}</span>`;
  const empty = !items.length && !sounds.length && !nums.length;
  app.innerHTML = `<p class="crumb"><a href="#review">Review</a> › Weak points</p>
    <h1>Your weak points</h1>
    <p>The app keeps track of what goes wrong: words and sentences, sounds the microphone didn't catch, kinds of numbers and types of exercise. They come back automatically in your daily review and daily lessons until you know them. Something counts as mastered after <b>3 correct answers in a row</b>, spread over at least two days.${W.mastered ? ` <span class="tag" style="background:var(--okSoft);color:var(--ok)">${W.mastered} mastered so far</span>` : ""}</p>
    ${empty ? `<div class="card center"><p><b>No weak points right now.</b></p><p class="mute">Do a daily lesson or a review: anything that goes wrong shows up here.</p><a class="btn" href="#today">Back to Today</a></div>` : ""}
    <div id="wq"></div>
    ${items.length ? `<h2>Words and sentences (${items.length})</h2>
      <div class="row" style="margin:8px 0"><button class="btn" id="wGo" type="button">Practise my ${Math.min(6, items.length)} weakest in depth</button></div>
      <div class="list">${items.map(it => { const o = W.items[it.key]; return `<div class="item"><div class="row"><button class="play" data-say="${esc(it.key)}" type="button" aria-label="Play">▶</button><button class="play slow" data-say-slow="${esc(it.key)}" type="button" aria-label="Play slowly">0.7×</button></div>
        <div><div class="jpl">${esc(it.jp)}</div><div class="ro">${esc(it.romaji)}</div><div class="en">${esc(it.en)}${it.ctx ? ` <span class="tag">answer to: ${esc(it.ctx.jp)}</span>` : ""}</div></div>
        <div class="center small mute">${o.n}× wrong<br>${prog(o)}</div></div>`; }).join("")}</div>` : ""}
    ${sounds.length ? `<h2>Sounds to work on</h2><p class="mute">Found by comparing what the microphone heard with the target sentence.</p>
      <div class="rules">${sounds.map(([k, o]) => `<div class="card rule"><h3 style="margin-top:0">${esc(SOUNDS[k].name)} ${prog(o)}</h3><p>${esc(SOUNDS[k].tip)}</p><p class="mute small">Missed ${o.n}×</p>
        <button class="btn ghost small" data-snd="${k}" type="button">Practise this sound</button></div>`).join("")}</div>` : ""}
    ${nums.length ? `<h2>Numbers</h2><p>These kinds of numbers often go wrong: ${nums.map(k => `<a href="#numbers/practice" data-nf="${k}">${esc(NUMKINDS[k].label)}</a>`).join(", ")}.</p>` : ""}
    ${types.length ? `<h2>By type of exercise</h2><p class="mute">Your last answers per type. The lowest one is where extra practice helps most.</p>
      <div class="hbars">${types.map(([k, pc, n]) => `<div class="hbar" title="${esc(TYPENAME[k])}: ${pc}% right over the last ${n}"><span class="hb-label">${esc(TYPENAME[k])}</span><span class="hb-track"><i style="width:${pc}%"></i></span><span class="hb-val">${pc}%</span></div>`).join("")}</div>
      ${types[0][1] < 70 ? `<p>Tip: “${esc(TYPENAME[types[0][0]])}” is your hardest part right now. ${/speak|reply|repeat/.test(types[0][0]) ? "Try the role-play in today's lesson and the Pronunciation lab." : "Try Dictation and the conversation in today's lesson with the text hidden."}</p>` : ""}` : ""}`;
  app.querySelectorAll("[data-nf]").forEach(x => x.addEventListener("click", () => { S.numFocus = x.dataset.nf; save(); }));
  const wq = $("#wq");
  const run = (list, title) => { const plan = deepPlan(list); wq.scrollIntoView({ block: "start" }); runQuiz(wq, list, { plan, replan: l => deepPlan(l), title, next: "#weak", nextLabel: "Back to weak points" }); };
  const go = $("#wGo"); go && go.addEventListener("click", () => run(items.slice(0, 6), "Weak points"));
  app.querySelectorAll("[data-snd]").forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.snd, pool = soundPool(k).slice(0, 5);
    if (!pool.length) { toast("No sentences with this sound yet."); return; }
    const plan = [...pool.map(it => ({ it, type: "repeat", label: `${SOUNDS[k].name}: say it after me` })), ...shuffle(pool).map(it => ({ it, type: "speak", label: `${SOUNDS[k].name}: say it from memory` }))];
    wq.innerHTML = ""; wq.scrollIntoView({ block: "start" });
    runQuiz(wq, pool, { plan, title: SOUNDS[k].name, intro: `<div class="prompt" style="margin-top:0">${esc(SOUNDS[k].name)}</div><p>${esc(SOUNDS[k].tip)}</p><p class="mute small">${pool.length} sentences with this sound: first after the voice, then on your own.</p>`, next: "#weak", nextLabel: "Back to weak points" });
  }));
}
function greet() { const h = new Date().getHours(); return h < 11 ? ["おはようございます", "Good morning"] : h < 18 ? ["こんにちは", "Good afternoon"] : ["こんばんは", "Good evening"]; }
function pageToday() {
  setNav("today");
  const nd = nextDay(), u = dayUnit(nd), first = daySent(nd)[0], dsn = dst(nd);
  const due = dueItems().length, cur = currentModule(), cs = mst(cur.id);
  const done = MODS.filter(m => mst(m.id).done).length;
  const [gj, ge] = greet();
  const quick = [["#count", "数", "Counting"], ["#numbers", "¥", "Numbers"], ["#signs", "止", "Signs"], ["#loan", "カ", "Loanwords"], ["#card", "🗂", "Survival card"], ["#narrator", "▶", "Listen"], ["#kana/hira", "あ", "Kana"]];
  app.innerHTML = `<div class="today">
    <p class="greet"><span class="jp">${gj}</span> <span class="mute">${ge}${S.settings.nameSet ? ", " + esc(ME.en) : ""}</span></p>
    ${S.settings.nameSet ? "" : `<a class="tcard" href="#settings"><span class="k">New here?</span><b class="t2">Set your name</b><span class="sub">So lessons like “I'm …” use your own name in Japanese →</span></a>`}
    ${tripLine(done)}
    <a class="tcard main" href="#day/${nd}">
      <span class="k">Today's lesson · day ${nd} of ${DAYS}</span>
      <b class="t">Step ${unitNr(nd)}: ${esc(u ? u.t : "")}</b>
      ${first ? `<span class="jp big">${esc(first.jp)}</span><span class="sub">${esc(first.en)} … ${u && u.g ? `Conversation: ${esc(u.g.s)} · ` : ""}5 sentences to say, ${DPER} words to recognise</span>` : ""}
      <span class="go">${dsn.best ? "Continue" : "Start"} day ${nd} →</span>
    </a>
    <div class="tgrid">
      <a class="tcard" href="#review"><span class="k">Daily review</span><b class="n">${due}</b><span class="sub">${due ? "due now · a few minutes" : "nothing due, well done"}</span></a>
      <a class="tcard" href="#m/${esc(cur.id)}/${cur.nr > 1 && cs.warm !== dayKey(Date.now()) ? "warmup" : "learn"}"><span class="k">Module ${cur.nr}</span><b class="t2">${esc(cur.title)}</b><span class="sub">${cs.listen || cs.speak ? "Continue" : "Start"} →</span></a>
    </div>
    ${(() => { const W = weakState(), n = weakItems(99).length, ns = Object.keys(W.sounds).length; return n || ns ? `<a class="tcard weakcard" href="#weak"><span class="k">Your weak points</span><b class="t2">${n} to practise${ns ? ` · ${ns} sound${ns > 1 ? "s" : ""}` : ""}</b><span class="sub">Found from your answers. They also come back in your lessons →</span></a>` : ""; })()}
    ${climbViz(true)}
    <h2 class="th">Quick practice</h2>
    <div class="quick">${quick.map(([h, ic, l]) => `<a href="${h}"><span class="qi">${ic}</span><span>${l}</span></a>`).join("")}</div>
    <div class="tstats"><div><b>${streak()}</b><span>day streak</span></div><div><b>${daysDone()}</b><span>days done</span></div><div><b>${ITEMS.concat(DWORDS, SITEMS, LITEMS).filter(i => boxOf(i) >= 3).length}</b><span>known well</span></div></div>
  </div>`;
}
function pageMore() {
  setNav("toolkit");
  if (!isPhone()) { location.replace("#toolkit"); return; }
  const rows = [
    ["Learn", [["#words", "語", "Words", "Search all words and phrases"], ["#loan", "カ", "Loanwords", "Katakana words from English"], ["#narrator", "▶", "Narrator", "Hands-free listening"]]],
    ["Practise", [["#signs", "止", "Read the signs", "39 real signs with a quiz"], ["#numbers", "¥", "Numbers by ear", "Prices, times, platforms"], ["#count", "数", "Counting", "Things, tickets, glasses, people"], ["#dictation", "✎", "Dictation", "Hear it, type it"], ["#lab", "🎙", "Pronunciation lab", "Record and compare"], ["#weak", "⚑", "Weak points", "What often goes wrong, with practice"], ["#kana/hira", "あ", "Kana chart", "Hiragana and katakana"]]],
    ["On the trip", [["#card", "🗂", "Survival card", "30 phrases and emergency numbers"], ["#map", "🗾", "Map", "Places from the course"]]],
    ["You", [["#progress", "▦", "Progress", "Streak and memory levels"], ["#settings", "⚙", "Settings", "Voices, speed, trip date"], ["#resources", "↗", "Resources", "Free courses and links"], ["#phone", "📱", "On every device", "Install, offline, voices"]]],
  ];
  app.innerHTML = `<h1>More</h1>${rows.map(([t, list]) => `<h2 class="th">${t}</h2><div class="mlist">${list.map(([h, ic, l, d]) => `<a href="${h}"><span class="qi">${ic}</span><span><b>${l}</b><small>${d}</small></span><span class="chev">›</span></a>`).join("")}</div>`).join("")}`;
}


function route() {
  bodyCls();
  if (narr.on === false) $("#player").hidden = true;
  const h = location.hash.slice(1) || "today";
  const [p, a, b] = h.split("/");
  if (p === "m") pageModule(a, b || "learn");
  else if (p === "review") pageReview();
  else if (p === "words") pageWords();
  else if (p === "narrator") pageNarrator();
  else if (p === "resources") pageResources();
  else if (p === "settings") pageSettings();
  else if (p === "toolkit") pageToolkit();
  else if (p === "kana") pageKana(a);
  else if (p === "dictation") pageDictation(a);
  else if (p === "lab") pageLab();
  else if (p === "card") pageCard();
  else if (p === "progress") pageProgress();
  else if (p === "map") pageMap(a);
  else if (p === "daily") pageDaily();
  else if (p === "day") pageDay(a, b);
  else if (p === "numbers") pageNumbers(a);
  else if (p === "signs") pageSigns(a);
  else if (p === "phone") pagePhone();
  else if (p === "loan") pageLoan(a);
  else if (p === "count") pageCount(a, b);
  else if (p === "today") pageToday();
  else if (p === "weak") pageWeak(a);
  else if (p === "more") pageMore();
  else pageHome();
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
  updateBadge();
  phoneTab(p);
  const tOn = document.querySelector("main .tabs a.on");
  if (tOn && isPhone()) { const tb = tOn.parentElement; tb.scrollLeft = tOn.offsetLeft - tb.offsetLeft - (tb.clientWidth - tOn.offsetWidth) / 2; }
}
window.addEventListener("hashchange", () => { if (listen.stop) listen.stop(); if (toast.t && Date.now() - (toast.at || 0) > 900) { clearTimeout(toast.t); $("#toast").classList.remove("show"); } stopLab(); const bs = $("#bigShow"); if (bs) bs.hidden = true; route(); });
phoneInit();
route();
folderInit();
}
