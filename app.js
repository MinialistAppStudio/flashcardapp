(() => {
  "use strict";
  const KEY = "flashcardapp-v1";
  const DAY = 86400000;
  const INTERVALS = [0, 1, 2, 4, 8, 16]; // Leitner box -> days until next review
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const today = () => new Date().toDateString();

  let state = load();
  let dseMode = false;
  function load() {
    try { return Object.assign({ progress: {}, custom: {}, xp: 0, streak: 0, lastDay: null, dark: false }, JSON.parse(localStorage.getItem(KEY))); }
    catch { return { progress: {}, custom: {}, xp: 0, streak: 0, lastDay: null, dark: false }; }
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));

  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800); }

  // ---------- Data ----------
  function allDecks() {
    const decks = {};
    for (const [name, words] of Object.entries(BUILTIN_DECKS)) decks[name] = words;
    for (const [name, words] of Object.entries(state.custom)) decks[name] = [...(decks[name] || []), ...words];
    return decks;
  }
  function cardsOf(deck) {
    if (dseMode) {
      return (BIOLOGY_CHAPTERS[deck] || []).map(([word, def]) => ({
        id: `hkdse-biology::${deck}::${word}`, word, def
      }));
    }
    return (allDecks()[deck] || []).map(([word, pos, def, ex, picture]) => ({
      id: deck + "::" + word, deck, word, pos, def, ex, picture: picture || DECK_CHARACTERS[deck] || "🌟"
    }));
  }
  const prog = (id) => state.progress[id] || { box: 0, due: 0 };
  const isDue = (c) => prog(c.id).due <= Date.now();
  const mastered = (c) => prog(c.id).box >= 4;

  function addXP(n) {
    state.xp += n;
    const t = today();
    if (state.lastDay !== t) {
      const y = new Date(Date.now() - DAY).toDateString();
      state.streak = state.lastDay === y ? state.streak + 1 : 1;
      state.lastDay = t;
    }
    save(); renderStats();
  }
  function renderStats() {
    const y = new Date(Date.now() - DAY).toDateString();
    if (state.lastDay && state.lastDay !== today() && state.lastDay !== y) state.streak = 0;
    $("#xp").textContent = state.xp; $("#streak").textContent = state.streak;
  }

  // ---------- Navigation ----------
  function show(view) {
    if (view === "home" || view === "dse") {
      const nextMode = view === "dse";
      if (nextMode !== dseMode) clearQuiz();
      dseMode = nextMode;
    }
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === view));
    $$("nav button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    $$(".dse-context").forEach((heading) => heading.classList.toggle("hidden", !dseMode));
    $('nav [data-view="study"]').textContent = dseMode ? "Biology study" : "🃏 Play & learn";
    $('nav [data-view="quiz"]').textContent = dseMode ? "Biology quiz" : "🎈 Word game";
    $("#startQuiz").textContent = dseMode ? "Start quiz" : "Let's play! 🎉";
    if (view === "home" || view === "dse") renderHome();
    if (view === "manage") renderManage();
    if (view === "study") startStudy();
  }
  $$("nav button").forEach((b) => b.addEventListener("click", () => show(b.dataset.view)));

  function fillDeckSelects() {
    const customAndStarterNames = Object.keys(allDecks());
    const names = dseMode ? Object.keys(BIOLOGY_CHAPTERS) : customAndStarterNames;
    for (const sel of [$("#studyDeck"), $("#quizDeck")]) {
      const cur = sel.value;
      sel.innerHTML = names.map((n) => `<option>${esc(n)}</option>`).join("");
      if (names.includes(cur)) sel.value = cur;
    }
    $("#deckNames").innerHTML = customAndStarterNames.map((n) => `<option value="${esc(n)}">`).join("");
  }

  // ---------- Home ----------
  function renderHome() {
    fillDeckSelects();
    const decks = dseMode ? BIOLOGY_CHAPTERS : allDecks();
    if (dseMode) {
      const chapters = Object.values(decks);
      const total = chapters.reduce((sum, cards) => sum + cards.length, 0);
      $("#dseCount").textContent = `${total} vocabulary cards across ${chapters.length} chapters`;
    }
    $(dseMode ? "#dseDeckList" : "#deckList").innerHTML = Object.keys(decks).map((name) => {
      const cards = cardsOf(name);
      const m = cards.filter(mastered).length, due = cards.filter(isDue).length;
      const pct = cards.length ? Math.round((m / cards.length) * 100) : 0;
      return `<div class="deck" data-deck="${esc(name)}">
        ${dseMode ? "" : `<div class="deck-mascot" aria-hidden="true">${esc(DECK_CHARACTERS[name] || "🌟")}</div>`}
        <h3>${esc(name)}</h3>
        <div class="muted">${cards.length} ${dseMode ? "terms" : "little words"} · ${due} to practise</div>
        <div class="bar"><div style="width:${pct}%"></div></div>
        <div class="muted">${pct}% learned</div>
        <div class="row"><button data-act="study">${dseMode ? "Study" : "Play"}</button><button data-act="quiz" class="secondary">${dseMode ? "Quiz" : "Word game"}</button></div>
      </div>`;
    }).join("");
  }
  function openDeck(e) {
    const d = e.target.closest(".deck"); if (!d) return;
    const act = e.target.dataset.act || "study";
    $("#studyDeck").value = d.dataset.deck; $("#quizDeck").value = d.dataset.deck;
    show(act);
    if (act === "quiz") startQuiz();
  }
  for (const list of [$("#deckList"), $("#dseDeckList")]) list.addEventListener("click", openDeck);

  // ---------- Study (spaced repetition) ----------
  let queue = [], current = null, forceAll = false;
  function startStudy() {
    fillDeckSelects();
    const cards = cardsOf($("#studyDeck").value);
    queue = shuffle($("#dueOnly").checked && !forceAll ? cards.filter(isDue) : cards);
    forceAll = false;
    nextCard();
  }
  function nextCard() {
    $("#card").classList.remove("flipped");
    current = queue.shift();
    const done = !current;
    $("#cardArea").classList.toggle("hidden", done);
    $("#studyDone").classList.toggle("hidden", !done);
    $("#studyInfo").textContent = done ? "" : `${queue.length + 1} card(s) left in this session`;
    if (done) return;
    const front = `<div class="box">⭐ ${prog(current.id).box}</div>${pictureMarkup(current, "picture")}<div class="word">${esc(current.word)}</div>${current.pos ? `<div class="pos">${esc(current.pos)}</div>` : ""}`;
    const back = `<div class="def">${esc(current.def)}</div>${current.ex ? `<div class="ex">“${esc(current.ex)}”</div>` : ""}`;
    const rev = $("#reverse").checked;
    setTimeout(() => {
      $("#cardFront").innerHTML = rev ? back : front;
      $("#cardBack").innerHTML = rev ? front : back;
    }, 150);
  }
  function rate(r) {
    if (!current) return;
    const p = prog(current.id);
    p.box = r === 0 ? 0 : Math.min(5, p.box + r);
    p.due = Date.now() + INTERVALS[p.box] * DAY;
    state.progress[current.id] = p;
    if (r === 0) queue.splice(Math.min(3, queue.length), 0, current); // see again soon
    addXP(r === 0 ? 1 : 5);
    nextCard();
  }
  function speak(text) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      toast("This device can't read words aloud. Ask a grown-up for help.");
      return;
    }

    const speaker = window.speechSynthesis;
    const voices = speaker.getVoices();
    if (!voices.length) {
      toast("No reading voice is available. Turn on a text-to-speech voice in device settings.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find((item) => /^en(-|_)/i.test(item.lang)) || voices[0];
    utterance.voice = voice;
    utterance.lang = voice.lang || "en-US";
    utterance.rate = 0.82;
    utterance.onstart = () => toast(`Listen: ${text}`);
    utterance.onerror = (event) => {
      if (event.error === "voice-unavailable") {
        toast("This reading voice is unavailable. Choose another voice in device settings.");
      } else if (event.error === "not-allowed") {
        toast("Allow sound in your browser settings, then tap Hear the word again.");
      } else if (event.error !== "canceled" && event.error !== "interrupted") {
        toast("Couldn't play the word. Check your device sound settings and try again.");
      }
    };

    speaker.cancel();
    speaker.resume();
    setTimeout(() => speaker.speak(utterance), 80);
  }
  $("#card").addEventListener("click", () => $("#card").classList.toggle("flipped"));
  $("#rateBtns").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) rate(+b.dataset.rate); });
  $("#speakBtn").addEventListener("click", () => current && speak(current.word));
  $("#studyDeck").addEventListener("change", startStudy);
  $("#dueOnly").addEventListener("change", startStudy);
  $("#reverse").addEventListener("change", startStudy);
  $("#studyAll").addEventListener("click", () => { forceAll = true; startStudy(); });
  document.addEventListener("keydown", (e) => {
    if (!$("#study").classList.contains("active") || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.code === "Space") { e.preventDefault(); $("#card").classList.toggle("flipped"); }
    if (["1", "2", "3"].includes(e.key)) rate(+e.key - 1);
  });

  // ---------- Quiz ----------
  let quiz = null;
  function clearQuiz() {
    quiz = null;
    $("#quizBox").classList.add("hidden");
    $("#quizResult").classList.add("hidden");
  }
  function pictureMarkup(card, className = "") {
    return card.picture ? `<span class="${className}" aria-hidden="true">${esc(card.picture)}</span>` : "";
  }
  function startQuiz() {
    fillDeckSelects();
    const deck = $("#quizDeck").value, cards = cardsOf(deck);
    if (cards.length < 4) return toast("A deck needs at least 4 words for a quiz");
    quiz = { cards: shuffle(cards).slice(0, 10), i: 0, score: 0, type: $("#quizType").value, pool: cards, wrong: [] };
    $("#quizResult").classList.add("hidden"); $("#quizBox").classList.remove("hidden");
    renderQ();
  }
  function renderQ() {
    const q = quiz.cards[quiz.i];
    quiz.answered = false;
    $("#quizProgress").style.width = (quiz.i / quiz.cards.length) * 100 + "%";
    $("#quizCount").textContent = `Word ${quiz.i + 1} of ${quiz.cards.length} · Stars ${quiz.score}`;
    $("#quizFeedback").textContent = ""; $("#nextQ").classList.add("hidden");
    $("#quizQ").innerHTML = `Which word means: <b>${esc(q.def)}</b>?`;
    const mc = quiz.type === "mc";
    $("#quizOptions").classList.toggle("hidden", !mc); $("#typeForm").classList.toggle("hidden", mc);
    if (mc) {
      const opts = shuffle([q, ...shuffle(quiz.pool.filter((c) => c.word !== q.word)).slice(0, 3)]);
      $("#quizOptions").innerHTML = opts.map((o) => `<button data-w="${esc(o.word)}">${pictureMarkup(o)} ${esc(o.word)}</button>`).join("");
    } else {
      $("#typeInput").value = ""; $("#typeInput").disabled = false; $("#typeInput").focus();
    }
  }
  function answer(given) {
    if (quiz.answered) return; quiz.answered = true;
    const q = quiz.cards[quiz.i];
    const ok = given.trim().toLowerCase() === q.word.toLowerCase();
    if (ok) { quiz.score++; addXP(10); } else quiz.wrong.push(q);
    $("#quizFeedback").innerHTML = ok ? "✅ Correct!" : `❌ The answer is <b>${esc(q.word)}</b>`;
    $("#quizFeedback").style.color = ok ? "var(--good)" : "var(--bad)";
    $$("#quizOptions button").forEach((b) => {
      if (b.dataset.w === q.word) b.classList.add("correct");
      else if (b.dataset.w === given) b.classList.add("wrong");
    });
    $("#typeInput").disabled = true;
    $("#nextQ").classList.remove("hidden"); $("#nextQ").focus();
  }
  function nextQ() {
    if (++quiz.i < quiz.cards.length) return renderQ();
    $("#quizBox").classList.add("hidden");
    const pct = Math.round((quiz.score / quiz.cards.length) * 100);
    const msg = pct === 100 ? "🏆 Perfect score!" : pct >= 70 ? "🌟 Well done!" : "💪 Keep practising!";
    $("#quizResult").innerHTML = `<h2>${msg}</h2><p>You scored <b>${quiz.score}/${quiz.cards.length}</b> (${pct}%)</p>
      ${quiz.wrong.length ? `<p class="muted">Let's practise: ${quiz.wrong.map((w) => `<b>${esc(w.word)}</b>`).join(", ")}</p>` : ""}
      <button id="againQuiz">Try again</button>`;
    $("#quizResult").classList.remove("hidden");
    $("#againQuiz").onclick = startQuiz;
  }
  $("#startQuiz").addEventListener("click", startQuiz);
  $("#quizDeck").addEventListener("change", clearQuiz);
  $("#quizOptions").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) answer(b.dataset.w); });
  $("#typeForm").addEventListener("submit", (e) => { e.preventDefault(); answer($("#typeInput").value); });
  $("#nextQ").addEventListener("click", nextQ);

  // ---------- Manage ----------
  function addWord(deck, word, def, ex = "", pos = "") {
    deck = deck.trim(); word = word.trim(); def = def.trim();
    if (!deck || !word || !def) return false;
    (state.custom[deck] ||= []).push([word, pos, def, ex.trim()]);
    return true;
  }
  function renderManage() {
    fillDeckSelects();
    const entries = Object.entries(state.custom);
    $("#customList").innerHTML = entries.length ? entries.map(([deck, words]) =>
      `<h3>${esc(deck)} <span class="muted">(${words.length})</span></h3>` +
      words.map((w, i) => `<div class="word-row"><span><b>${esc(w[0])}</b> – ${esc(w[2])}</span><button data-deck="${esc(deck)}" data-i="${i}" title="Delete">✕</button></div>`).join("")
    ).join("") : `<p class="muted">You haven't added any words yet. Ask a grown-up to add some for you!</p>`;
  }
  $("#addForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (addWord($("#newDeck").value, $("#newWord").value, $("#newDef").value, $("#newEx").value)) {
      save(); toast("Word added!"); $("#newWord").value = $("#newDef").value = $("#newEx").value = ""; $("#newWord").focus(); renderManage();
    }
  });
  $("#bulkBtn").addEventListener("click", () => {
    const deck = $("#newDeck").value;
    if (!deck.trim()) return toast("Enter a deck name first");
    let n = 0;
    for (const line of $("#bulkText").value.split("\n")) {
      const [w, d, ex] = line.split("|");
      if (w && d && addWord(deck, w, d, ex)) n++;
    }
    save(); $("#bulkText").value = ""; toast(`Imported ${n} word(s)`); renderManage();
  });
  $("#customList").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const list = state.custom[b.dataset.deck]; list.splice(+b.dataset.i, 1);
    if (!list.length) delete state.custom[b.dataset.deck];
    save(); renderManage();
  });
  $("#exportBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
    a.download = "flashcardapp-backup.json"; a.click();
  });
  $("#importFile").addEventListener("change", async (e) => {
    try {
      const data = JSON.parse(await e.target.files[0].text());
      if (typeof data !== "object" || !data.progress) throw 0;
      state = Object.assign(load(), data); save(); applyTheme(); renderStats(); renderManage(); toast("Data imported!");
    } catch { toast("Invalid backup file"); }
    e.target.value = "";
  });
  $("#resetBtn").addEventListener("click", () => {
    if (confirm("Reset all learning progress, XP and streak? (Your own words are kept.)")) {
      state.progress = {}; state.xp = 0; state.streak = 0; state.lastDay = null; save(); renderStats(); toast("Progress reset");
    }
  });

  // ---------- Theme ----------
  function applyTheme() { document.body.classList.toggle("dark", state.dark); $("#themeBtn").textContent = state.dark ? "☀️" : "🌙"; }
  $("#themeBtn").addEventListener("click", () => { state.dark = !state.dark; save(); applyTheme(); });

  applyTheme(); renderStats(); renderHome();
})();
