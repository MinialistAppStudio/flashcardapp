(() => {
  "use strict";
  const KEY = "flashcardapp-v1";
  const DAY = 86400000;
  const INTERVALS = [0, 1, 2, 4, 8, 16]; // Leitner box -> days until next review
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DECK_NAMES_ZH = {
    "Animal Friends": "動物朋友", "Colors & Shapes": "顏色與形狀",
    "Yummy Food": "美味食物", "My Little World": "我的小天地"
  };
  const BIOLOGY_CHAPTERS_ZH = {
    "Molecules of life": "生命分子",
    "Cell structure and organisation": "細胞的結構與組織",
    "Movement across cell membranes": "物質進出細胞膜",
    "Enzymes and metabolism": "酶與新陳代謝",
    "Cellular respiration": "細胞呼吸",
    "Human nutrition and digestion": "人體營養與消化",
    "Human gas exchange": "人體氣體交換",
    "Human transport and circulation": "人體運輸與循環",
    "Photosynthesis and plant nutrition": "光合作用與植物營養",
    "Plant transport, transpiration and support": "植物運輸、蒸騰與支持",
    "Cell cycle, mitosis and meiosis": "細胞週期、有絲分裂與減數分裂",
    "Reproduction in flowering plants": "開花植物的繁殖",
    "Practical skills and data interpretation": "實驗技巧與數據分析"
  };
  const localizedDeckName = (name) => BIOLOGY_CHAPTERS_ZH[name]
    ? `${BIOLOGY_CHAPTERS_ZH[name]}｜${name}`
    : DECK_NAMES_ZH[name] || name;
  const bilingual = (english, chinese, className = "translation") =>
    `<span lang="en">${esc(english)}</span>${chinese ? `<span class="${className}" lang="zh-Hant">${esc(chinese)}</span>` : ""}`;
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
        id: `hkdse-biology::${deck}::${word}`, word, def,
        wordZh: BIOLOGY_CHINESE[word]?.term || "",
        defZh: BIOLOGY_CHINESE[word]?.definition || ""
      }));
    }
    return (allDecks()[deck] || []).map(([word, pos, def, ex, picture, wordZh, defZh, exZh, posZh]) => ({
      id: deck + "::" + word, deck, word, pos, def, ex, wordZh, defZh, exZh, posZh,
      picture: picture || DECK_CHARACTERS[deck] || "🌟"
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
    if (view === "home" || view === "english" || view === "dse" || view === "maths") {
      const nextMode = view === "dse";
      if (nextMode !== dseMode) clearQuiz();
      dseMode = nextMode;
    }
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === view));
    $$("nav button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    $$(".dse-context").forEach((heading) => heading.classList.toggle("hidden", !dseMode));
    $('nav [data-view="study"]').textContent = dseMode ? "🃏 生物字卡" : "🃏 學習字卡";
    $('nav [data-view="quiz"]').textContent = dseMode ? "🎈 生物小測" : "🎈 單字遊戲";
    $("#startQuiz").textContent = "開始遊戲 🎉";
    if (view === "home" || view === "english" || view === "dse") renderHome();
    if (view === "manage") renderManage();
    if (view === "study") startStudy();
  }
  $$("nav button").forEach((b) => b.addEventListener("click", () => show(b.dataset.view)));
  $$("#home [data-campus-view]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(`nav [data-view="${button.dataset.campusView}"]`).click();
    });
  });

  function fillDeckSelects() {
    const customAndStarterNames = Object.keys(allDecks());
    const names = dseMode ? Object.keys(BIOLOGY_CHAPTERS) : customAndStarterNames;
    for (const sel of [$("#studyDeck"), $("#quizDeck")]) {
      const cur = sel.value;
      sel.innerHTML = names.map((n) => `<option value="${esc(n)}">${esc(localizedDeckName(n))}</option>`).join("");
      if (names.includes(cur)) sel.value = cur;
    }
    $("#deckNames").innerHTML = customAndStarterNames.map((n) => `<option value="${esc(n)}" label="${esc(localizedDeckName(n))}">`).join("");
  }

  // ---------- Home ----------
  function renderHome() {
    fillDeckSelects();
    const decks = dseMode ? BIOLOGY_CHAPTERS : allDecks();
    if (dseMode) {
      const chapters = Object.values(decks);
      const total = chapters.reduce((sum, cards) => sum + cards.length, 0);
      $("#dseCount").textContent = `${chapters.length} 個課題，共 ${total} 張中英雙語詞彙字卡`;
    }
    $(dseMode ? "#dseDeckList" : "#deckList").innerHTML = Object.keys(decks).map((name) => {
      const cards = cardsOf(name);
      const m = cards.filter(mastered).length, due = cards.filter(isDue).length;
      const pct = cards.length ? Math.round((m / cards.length) * 100) : 0;
      return `<div class="deck" data-deck="${esc(name)}">
        ${dseMode ? "" : `<div class="deck-mascot" aria-hidden="true">${esc(DECK_CHARACTERS[name] || "🌟")}</div>`}
        <h3>${esc(localizedDeckName(name))}</h3>
        <div class="muted">${cards.length} ${dseMode ? "個詞彙" : "個單字"} · ${due} 個待練習</div>
        <div class="bar"><div style="width:${pct}%"></div></div>
        <div class="muted">已學習 ${pct}%</div>
        <div class="row"><button data-act="study">${dseMode ? "溫習" : "開始玩"}</button><button data-act="quiz" class="secondary">${dseMode ? "小測" : "單字遊戲"}</button></div>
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
    $("#studyInfo").textContent = done ? "" : `本節還有 ${queue.length + 1} 張字卡`;
    if (done) return;
    const front = `<div class="box">⭐ ${prog(current.id).box}</div>${pictureMarkup(current, "picture")}<div class="word" lang="en">${esc(current.word)}</div>${current.wordZh ? `<div class="word-zh" lang="zh-Hant">${esc(current.wordZh)}</div>` : ""}${current.pos ? `<div class="pos">${bilingual(current.pos, current.posZh)}</div>` : ""}`;
    const back = `<div class="def">${bilingual(current.def, current.defZh)}</div>${current.ex ? `<div class="ex">${bilingual(`“${current.ex}”`, current.exZh ? `「${current.exZh}」` : "")}</div>` : ""}`;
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
      toast("此裝置無法朗讀單字，請找家長協助。");
      return;
    }

    const speaker = window.speechSynthesis;
    const voices = speaker.getVoices();
    if (!voices.length) {
      toast("找不到可用的語音。請在裝置設定中啟用文字轉語音。");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find((item) => /^en(-|_)/i.test(item.lang)) || voices[0];
    utterance.voice = voice;
    utterance.lang = voice.lang || "en-US";
    utterance.rate = 0.82;
    utterance.onstart = () => toast(`正在朗讀：${text}`);
    utterance.onerror = (event) => {
      if (event.error === "voice-unavailable") {
        toast("此語音目前無法使用，請在裝置設定中選擇其他語音。");
      } else if (event.error === "not-allowed") {
        toast("請在瀏覽器設定中允許播放聲音，再按一次「聆聽單字」。");
      } else if (event.error !== "canceled" && event.error !== "interrupted") {
        toast("無法播放單字。請檢查裝置音量後再試。");
      }
    };

    speaker.cancel();
    speaker.resume();
    setTimeout(() => speaker.speak(utterance), 80);
  }
  window.readEnglishWord = speak;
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
    if (cards.length < 4) return toast("每組字卡至少需要 4 個單字才能進行小測。");
    quiz = { cards: shuffle(cards).slice(0, 10), i: 0, score: 0, type: $("#quizType").value, pool: cards, wrong: [] };
    $("#quizResult").classList.add("hidden"); $("#quizBox").classList.remove("hidden");
    renderQ();
  }
  function renderQ() {
    const q = quiz.cards[quiz.i];
    quiz.answered = false;
    $("#quizProgress").style.width = (quiz.i / quiz.cards.length) * 100 + "%";
    $("#quizCount").textContent = `第 ${quiz.i + 1} 題／共 ${quiz.cards.length} 題 · 星星 ${quiz.score}`;
    $("#quizFeedback").textContent = ""; $("#nextQ").classList.add("hidden");
    $("#quizQ").innerHTML = `哪個英文單字符合以下意思？<div class="quiz-definition">${bilingual(q.def, q.defZh)}</div>`;
    const mc = quiz.type === "mc";
    $("#quizOptions").classList.toggle("hidden", !mc); $("#typeForm").classList.toggle("hidden", mc);
    if (mc) {
      const opts = shuffle([q, ...shuffle(quiz.pool.filter((c) => c.word !== q.word)).slice(0, 3)]);
      $("#quizOptions").innerHTML = opts.map((o) => `<button data-w="${esc(o.word)}">${pictureMarkup(o)} <span lang="en">${esc(o.word)}</span>${o.wordZh ? `<span class="translation" lang="zh-Hant">${esc(o.wordZh)}</span>` : ""}</button>`).join("");
    } else {
      $("#typeInput").value = ""; $("#typeInput").disabled = false; $("#typeInput").focus();
    }
  }
  function answer(given) {
    if (quiz.answered) return; quiz.answered = true;
    const q = quiz.cards[quiz.i];
    const ok = given.trim().toLowerCase() === q.word.toLowerCase();
    if (ok) { quiz.score++; addXP(10); } else quiz.wrong.push(q);
    $("#quizFeedback").innerHTML = ok ? "✅ 答對了！" : `❌ 正確答案是 <b lang="en">${esc(q.word)}</b>${q.wordZh ? `（${esc(q.wordZh)}）` : ""}`;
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
    const msg = pct === 100 ? "🏆 滿分！" : pct >= 70 ? "🌟 做得好！" : "💪 繼續努力練習！";
    $("#quizResult").innerHTML = `<h2>${msg}</h2><p>答對 <b>${quiz.score}/${quiz.cards.length}</b> 題（${pct}%）</p>
      ${quiz.wrong.length ? `<p class="muted">再練習這些單字：${quiz.wrong.map((w) => `<b lang="en">${esc(w.word)}</b>`).join("、")}</p>` : ""}
      <button id="againQuiz">再試一次</button>`;
    $("#quizResult").classList.remove("hidden");
    $("#againQuiz").onclick = startQuiz;
  }
  $("#startQuiz").addEventListener("click", startQuiz);
  $("#quizDeck").addEventListener("change", clearQuiz);
  $("#quizOptions").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) answer(b.dataset.w); });
  $("#typeForm").addEventListener("submit", (e) => { e.preventDefault(); answer($("#typeInput").value); });
  $("#nextQ").addEventListener("click", nextQ);

  // ---------- Manage ----------
  function addWord(deck, word, wordZh, def, defZh, ex = "", exZh = "") {
    deck = deck.trim(); word = word.trim(); def = def.trim(); defZh = defZh.trim();
    if (!deck || !word || !def) return false;
    (state.custom[deck] ||= []).push([word, "", def, ex.trim(), "", wordZh.trim(), defZh, exZh.trim(), ""]);
    return true;
  }
  function renderManage() {
    fillDeckSelects();
    const entries = Object.entries(state.custom);
    $("#customList").innerHTML = entries.length ? entries.map(([deck, words]) =>
      `<h3>${esc(deck)} <span class="muted">（${words.length} 張）</span></h3>` +
      words.map((w, i) => `<div class="word-row"><span><b lang="en">${esc(w[0])}</b>${w[5] ? `（${esc(w[5])}）` : ""} — ${esc(w[2])}${w[6] ? `｜${esc(w[6])}` : ""}</span><button data-deck="${esc(deck)}" data-i="${i}" title="刪除">✕</button></div>`).join("")
    ).join("") : `<p class="muted">你還沒有新增字卡，請找家長幫忙新增。</p>`;
  }
  $("#addForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (addWord($("#newDeck").value, $("#newWord").value, $("#newWordZh").value, $("#newDef").value, $("#newDefZh").value, $("#newEx").value, $("#newExZh").value)) {
      save(); toast("已新增單字！"); $("#newWord").value = $("#newWordZh").value = $("#newDef").value = $("#newDefZh").value = $("#newEx").value = $("#newExZh").value = ""; $("#newWord").focus(); renderManage();
    }
  });
  $("#bulkBtn").addEventListener("click", () => {
    const deck = $("#newDeck").value;
    if (!deck.trim()) return toast("請先輸入字卡組名稱。");
    let n = 0;
    for (const line of $("#bulkText").value.split("\n")) {
      const fields = line.split("|").map((field) => field.trim());
      if (fields.length >= 4) {
        const [word, wordZh, def, defZh, ex = "", exZh = ""] = fields;
        if (word && def && defZh && addWord(deck, word, wordZh, def, defZh, ex, exZh)) n++;
      } else {
        const [word, def, ex] = fields;
        if (word && def && addWord(deck, word, "", def, "", ex)) n++;
      }
    }
    save(); $("#bulkText").value = ""; toast(`已匯入 ${n} 個單字`); renderManage();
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
      state = Object.assign(load(), data); save(); applyTheme(); renderStats(); renderManage(); toast("資料匯入完成！");
    } catch { toast("備份檔案無效。"); }
    e.target.value = "";
  });
  $("#resetBtn").addEventListener("click", () => {
    if (confirm("確定要重設所有學習進度、星星及連續學習天數嗎？（自訂字卡會保留。）")) {
      state.progress = {}; state.xp = 0; state.streak = 0; state.lastDay = null; save(); renderStats(); toast("學習進度已重設。");
    }
  });

  // ---------- Theme ----------
  function applyTheme() { document.body.classList.toggle("dark", state.dark); $("#themeBtn").textContent = state.dark ? "☀️" : "🌙"; }
  $("#themeBtn").addEventListener("click", () => { state.dark = !state.dark; save(); applyTheme(); });

  applyTheme(); renderStats(); renderHome();
})();
