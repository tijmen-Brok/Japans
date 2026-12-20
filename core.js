// Core lesson registry. Lesson files call JP.part(...) once and JP.add({...}) per module.
// Module format (all fields except id, title and phrases are optional):
// {
//   id: "unique-id",              // never change after you started learning, progress is stored by id
//   title: "Module title",
//   goal: "What you can do after this module",
//   review: true,                 // review module: practice draws mostly from earlier modules
//   notes: ["explanation paragraph", ...],
//   tips: ["travel tip", ...],
//   words:   [["日本語", "にほんご", "nihongo", "Japanese language"], ...],
//   phrases: [["Japanese", "kana", "romaji", "English", "note"], ...],
//   dialogue: { title: "...", roles: { A: "Waiter", B: "You" },
//               lines: [["A", "Japanese", "kana", "romaji", "English"], ...] }
// }
window.JP = {
  modules: [],
  parts: [],
  _part: null,
  part(name, intro) {
    this._part = { name, intro: intro || "", modules: [] };
    this.parts.push(this._part);
  },
  add(m) {
    if (!m || !m.id || !m.title) { console.warn("Module skipped: needs id and title", m); return; }
    if (this.modules.some(x => x.id === m.id)) { console.warn("Duplicate module id skipped:", m.id); return; }
    if (!this._part) this.part("My modules");
    m.part = this._part.name;
    m.words = m.words || [];
    m.phrases = m.phrases || [];
    m.notes = m.notes || [];
    m.tips = m.tips || [];
    m.nr = this.modules.length + 1;
    this.modules.push(m);
    this._part.modules.push(m);
  }
};
