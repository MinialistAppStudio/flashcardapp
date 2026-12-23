(() => {
  "use strict";
  const ui = Object.fromEntries([...document.querySelectorAll("#primary6 [id]")].map((el) => [el.id.slice(2), el]));
  const key = "flashcardapp-primary6-v2";
  const directions = { forward: "詞義及用法", reverse: "看定義拼字" };
  const error = (text) => { ui.Error.textContent = text; };
  if ([typeof PRIMARY6_PACKS_1, typeof PRIMARY6_PACKS_2, typeof PRIMARY6_PACKS_3, typeof PRIMARY6_PACKS_4,
    typeof PRIMARY6_PACKS_5, typeof Primary6].includes("undefined")) {
    error("未能載入單字組。請重新整理頁面。");
    ui.ProfileForm.hidden = true;
    return;
  }
  const sourcePacks = [...PRIMARY6_PACKS_1, ...PRIMARY6_PACKS_2, ...PRIMARY6_PACKS_3, ...PRIMARY6_PACKS_4, ...PRIMARY6_PACKS_5];
  const SET_SIZE = 25;
  const packs = sourcePacks.flatMap((pack) => {
    const setCount = Math.ceil(pack.words.length / SET_SIZE);
    return Array.from({ length: setCount }, (_, part) => ({
      title: `${pack.title}（第 ${part + 1}／${setCount} 組）`,
      words: pack.words.slice(part * SET_SIZE, (part + 1) * SET_SIZE)
    }));
  });
  const allWords = packs.flatMap(({ words }) => words);
  const model = Primary6;
  const packTitle = (index) => `第 ${index + 1} 組：${packs[index].title}`;
  let state, saved, selected, activity;

  try {
    saved = localStorage.getItem(key);
    if (saved === null) {
      const oldSaved = localStorage.getItem("flashcardapp-primary6-v1");
      if (oldSaved !== null) {
        const oldState = JSON.parse(oldSaved);
        if (Array.isArray(oldState?.profiles)) {
          state = {
            active: Number.isInteger(oldState.active) ? oldState.active : null,
            profiles: oldState.profiles
              .filter((profile) => profile && typeof profile.name === "string")
              .map((profile) => ({
                name: profile.name,
                words: profile.words && typeof profile.words === "object" ? profile.words : {},
                packs: [],
                attempts: []
              }))
          };
          if (state.active !== null && !state.profiles[state.active]) state.active = null;
          saved = JSON.stringify(state);
          localStorage.setItem(key, saved);
        } else {
          state = { active: null, profiles: [] };
          saved = JSON.stringify(state);
        }
      } else {
        state = { active: null, profiles: [] };
        saved = JSON.stringify(state);
      }
    } else {
      state = JSON.parse(saved);
    }
    if (!Array.isArray(state?.profiles) ||
        (state.active !== null && (!Number.isInteger(state.active) || !state.profiles[state.active])) ||
        !state.profiles.every((p) => p && typeof p.name === "string" && Array.isArray(p.packs) &&
          Array.isArray(p.attempts) && p.words && typeof p.words === "object")) {
      throw new Error("Invalid Primary 6 records");
    }
  } catch (problem) {
    console.error("Could not read Primary 6 records", problem);
    error("無法讀取學習紀錄。請確認允許網站儲存資料，然後重新整理頁面。現有紀錄未有覆寫。");
    ui.ProfileForm.hidden = true;
    return;
  }

  const current = () => state.profiles[state.active];
  function update(change) {
    const next = JSON.parse(JSON.stringify(state));
    change(next, next.profiles[next.active]);
    try {
      if (localStorage.getItem(key) !== saved) {
        error("紀錄已在另一個分頁更新。請重新整理，以免覆寫新紀錄。");
        return false;
      }
      const value = JSON.stringify(next);
      localStorage.setItem(key, value);
      saved = value;
      state = next;
      error("");
      return true;
    } catch (problem) {
      console.error("Could not save Primary 6 records", problem);
      error("無法儲存，這次的進度未有記錄。請檢查瀏覽器的網站資料設定或剩餘空間後再試。");
      return false;
    }
  }

  function element(tag, text, lang) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (lang) el.lang = lang;
    return el;
  }
  function option(select, value, text, disabled = false) {
    const item = element("option", text);
    item.value = value;
    item.disabled = disabled;
    select.append(item);
  }
  const percent = (score, total) => `${Number((score * 100 / total).toFixed(1))}%`;
  const scoreText = (score, total) => score === undefined ? "—" : percent(score, total);
  const dateText = new Intl.DateTimeFormat("zh-HK", { dateStyle: "short", timeStyle: "short" });
  const dueWords = (profile) => {
    const today = model.day();
    return allWords.filter(([word]) => model.isDue(model.studied(profile, word), today));
  };
  function renderRecords(profile) {
    ui.Scores.replaceChildren();
    ui.Attempts.replaceChildren();
    ui.NoScores.hidden = profile.attempts.length > 0;
    ui.ScoreTable.hidden = !ui.NoScores.hidden;
    packs.forEach(({ words }, index) => {
      const data = profile.packs[index];
      if (data?.forward === undefined && data?.reverse === undefined) return;
      const row = document.createElement("tr");
      const name = element("th", packTitle(index));
      name.scope = "row";
      row.append(name, element("td", scoreText(data.forward, words.length * 2)),
        element("td", scoreText(data.reverse, words.length)),
        element("td", model.passed(data, words.length) ? "合格" : "未合格"));
      ui.Scores.append(row);
    });
    for (const result of profile.attempts) {
      ui.Attempts.append(element("li", `${dateText.format(result.date)} · 第 ${result.pack + 1} 組 · ${directions[result.direction]} · ${result.score}/${result.total}（${percent(result.score, result.total)}）`));
    }
  }
  function renderDashboard() {
    const profile = current();
    ui.Dashboard.hidden = !profile;
    if (!profile) return;
    ui.Profiles.replaceChildren();
    state.profiles.forEach(({ name }, i) => option(ui.Profiles, i, name));
    ui.Profiles.value = state.active;
    const limit = model.unlocked(profile, packs);
    if (selected === undefined || selected > limit) selected = limit;
    const size = packs[selected].words.length;
    const data = profile.packs[selected];
    const passes = packs.filter(({ words }, i) => model.passed(profile.packs[i], words.length)).length;
    const due = dueWords(profile).length;
    ui.Progress.textContent = `已學 ${Object.keys(profile.words).length} / ${allWords.length} 個單字 · 已合格 ${passes} / ${packs.length} 組`;
    ui.Pack.replaceChildren();
    packs.forEach((_, i) => option(ui.Pack, i, packTitle(i) + (i > limit ? "（未解鎖）" : ""), i > limit));
    ui.Pack.value = selected;
    ui.PackStatus.textContent = `${model.passed(data, size) ? "✓ 已合格" : "未合格"} · 詞義及用法 ${scoreText(data?.forward, size * 2)} · 看定義拼字 ${scoreText(data?.reverse, size)}`;
    ui.Review.disabled = due === 0;
    ui.Review.textContent = due ? `每日複習（${due} 個待複習）` : "今天沒有待複習單字";
    for (const [direction, button] of [["forward", ui.Forward], ["reverse", ui.Reverse]]) {
      const draft = data?.drafts[direction];
      button.textContent = draft ? `繼續：${directions[direction]}（${draft.index}/${draft.order.length}）`
        : `測驗：${directions[direction]}`;
    }
    renderRecords(profile);
  }

  function closeActivity() {
    activity = null;
    ui.Feedback.textContent = "";
    if (!ui.Activity.open) return;
    if (typeof ui.Activity.close === "function") ui.Activity.close();
    else {
      ui.Activity.removeAttribute("open");
      renderDashboard();
    }
  }
  function openActivity() {
    if (ui.Activity.open) return;
    try {
      ui.Activity.showModal();
    } catch {
      // Older browsers without <dialog> support: show it as a fixed overlay instead.
      ui.Activity.classList.add("p6-modal-fallback");
      ui.Activity.setAttribute("open", "");
    }
  }
  function chooseProfile(index) {
    if (index !== state.active && !update((next) => { next.active = index; })) {
      ui.Profiles.value = state.active;
      return;
    }
    closeActivity();
    selected = undefined;
    renderDashboard();
  }
  ui.ProfileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = ui.Name.value.trim().normalize("NFC");
    if (!name) {
      error("請輸入暱稱。");
      ui.Name.focus();
      return;
    }
    const known = state.profiles.findIndex((profile) => profile.name.toLowerCase() === name.toLowerCase());
    if (known >= 0) {
      chooseProfile(known);
      if (state.active !== known) return;
    } else {
      if (!update((next) => {
        next.active = next.profiles.length;
        next.profiles.push({ name, words: {}, packs: [], attempts: [] });
      })) return;
      closeActivity();
      selected = undefined;
      renderDashboard();
    }
    ui.Name.value = "";
    error("");
    ui.Profiles.focus();
  });
  ui.Profiles.addEventListener("change", () => chooseProfile(Number(ui.Profiles.value)));
  ui.Delete.addEventListener("click", () => {
    if (!window.confirm(`永久刪除「${current().name}」在此瀏覽器的學習紀錄？`)) return;
    if (!update((next) => {
      next.profiles.splice(next.active, 1);
      next.active = next.profiles.length ? 0 : null;
    })) return;
    closeActivity();
    selected = undefined;
    renderDashboard();
    (current() ? ui.Profiles : ui.Name).focus();
  });
  ui.Pack.addEventListener("change", () => {
    selected = Number(ui.Pack.value);
    closeActivity();
    renderDashboard();
  });
  ui.Close.addEventListener("click", () => closeActivity());
  ui.Dismiss.addEventListener("click", () => closeActivity());
  ui.Activity.addEventListener("close", () => {
    activity = null;
    ui.Feedback.textContent = "";
    renderDashboard();
  });
  document.querySelector('nav [data-view="primary6"]').addEventListener("click", renderDashboard);
  window.addEventListener("focus", renderDashboard);

  function setFlip(back) {
    ui.Card.classList.toggle("flipped", back);
    ui.Front.inert = back;
    ui.Back.inert = !back;
  }
  function allowFlip(on) {
    activity.canFlip = on;
    ui.Card.classList.toggle("can-flip", on);
    ui.Reveal.hidden = ui.FrontHint.hidden = !on;
  }
  function showActivity(title, position, total) {
    openActivity();
    ui.ActivityTitle.textContent = title;
    ui.ActivityProgress.textContent = `${position} / ${total}`;
    ui.ReadWord.hidden = true;
    ui.Feedback.textContent = "";
    ui.Answer.replaceChildren();
    ui.Prompt.replaceChildren();
    ui.Previous.hidden = ui.Next.hidden = ui.Quiz.hidden = true;
    setFlip(false);
    allowFlip(false);
    ui.ActivityTitle.focus();
  }
  function showSummary(title, total, text) {
    showActivity(title, total, total);
    ui.Prompt.replaceChildren(element("p", text, "zh-Hant"));
  }
  function revealWord([word, definition, gloss, sentence], correctAnswer = false) {
    const example = sentence.replace("____", sentence.startsWith("____") ? word[0].toUpperCase() + word.slice(1) : word);
    const answer = element("p", correctAnswer ? "正確答案：" : "", "zh-Hant");
    answer.append(element("strong", word, "en"));
    ui.Answer.replaceChildren(
      answer,
      element("p", definition),
      element("p", gloss, "zh-Hant"),
      element("p", example)
    );
  }
  function renderCard() {
    const { cards, index, mode } = activity;
    const [word, definition] = cards[index];
    const reviewing = mode === "review";
    showActivity(reviewing ? "每日複習：先回想單字" : packTitle(selected), index + 1, cards.length);
    ui.Prompt.textContent = reviewing ? definition : word;
    revealWord(cards[index]);
    ui.ReadWord.hidden = false;
    allowFlip(true);
    ui.Previous.hidden = reviewing || index === 0;
    ui.Next.hidden = reviewing || index === cards.length - 1;
    ui.Next.textContent = reviewing ? "完成這張複習" : "下一張";
  }
  function showCards(cards, mode, index = 0) {
    activity = { cards, mode, index };
    renderCard();
  }
  ui.Study.addEventListener("click", () => {
    const cards = packs[selected].words;
    const next = cards.findIndex(([word]) => !model.studied(current(), word));
    showCards(cards, "study", Math.max(0, next));
  });
  ui.Review.addEventListener("click", () => {
    const cards = dueWords(current());
    if (cards.length) showCards(cards, "review");
    else renderDashboard();
  });
  ui.Previous.addEventListener("click", () => {
    activity.index--;
    renderCard();
  });
  ui.ReadWord.addEventListener("click", () => {
    if (activity?.mode !== "study" && activity?.mode !== "review") return;
    window.readEnglishWord(activity.cards[activity.index][0]);
  });
  function flip() {
    if (!activity?.canFlip) return;
    const back = !ui.Card.classList.contains("flipped");
    if (back && activity.mode === "study") {
      const word = activity.cards[activity.index][0];
      if (!model.studied(current(), word)) {
        if (!update((_, profile) => model.learn(profile, word, model.day()))) return;
        renderDashboard();
      }
    }
    setFlip(back);
    if (back && activity.mode === "review") ui.Next.hidden = false;
  }
  ui.Reveal.addEventListener("click", flip);
  ui.Card.addEventListener("click", (event) => {
    if (!event.target.closest("input, button, label, a, select")) flip();
  });

  function beginQuiz(direction) {
    const words = packs[selected].words;
    if (!current().packs[selected]?.drafts[direction] && !update((_, profile) => {
      const data = profile.packs[selected] ??= { drafts: {} };
      data.drafts[direction] = model.start(words, direction);
    })) return;
    activity = { mode: "quiz", pack: selected, direction };
    renderDashboard();
    renderQuiz();
  }
  ui.Forward.addEventListener("click", () => beginQuiz("forward"));
  ui.Reverse.addEventListener("click", () => beginQuiz("reverse"));
  function quizQuestion() {
    const { pack, direction } = activity;
    const draft = current().packs[pack].drafts[direction];
    const { words } = packs[pack];
    const type = direction === "reverse" ? "spelling" : draft.index < words.length ? "meaning" : "usage";
    return { draft, words, index: draft.order[draft.index], type };
  }
  function renderQuiz() {
    const { draft, words, index, type } = quizQuestion();
    const [word, definition, , sentence] = words[index];
    const title = { meaning: "選出英文詞義", usage: "選出最適合例句的單字", spelling: "看英文定義，輸入單字" }[type];
    showActivity(title, draft.index + 1, draft.order.length);
    ui.Quiz.hidden = false;
    ui.Writing.hidden = type !== "spelling";
    ui.Typed.disabled = type !== "spelling";
    ui.Typed.value = "";
    ui.Choices.replaceChildren();
    ui.Prompt.textContent = type === "meaning" ? word : type === "usage" ? sentence : definition;
    if (type === "spelling") {
      ui.TypedLabel.textContent = `英文單字（${word.length} 個字母，英式拼法）`;
      return;
    }
    const column = type === "meaning" ? 1 : 0;
    const seen = new Set([words[index][column]]);
    const options = [index];
    for (const other of model.shuffle(words.map((_, i) => i))) {
      if (seen.has(words[other][column])) continue;
      seen.add(words[other][column]);
      options.push(other);
      if (options.length === 4) break;
    }
    for (const i of model.shuffle(options)) {
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "p6choice";
      input.value = i;
      const label = element("label", "", "en");
      label.append(input, document.createTextNode(words[i][column]));
      ui.Choices.append(label);
    }
  }
  ui.Quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    const { words, index, type } = quizQuestion();
    const card = words[index];
    const choice = ui.Choices.querySelector(":checked");
    const typed = ui.Typed.value.trim().toLowerCase();
    if (type === "spelling" ? !typed : !choice) {
      ui.Feedback.textContent = type === "spelling" ? "請先輸入英文單字。" : "請先選一個答案。";
      (type === "spelling" ? ui.Typed : ui.Choices.querySelector("input")).focus();
      return;
    }
    const correct = type === "spelling" ? typed === card[0] : Number(choice.value) === index;
    const { pack, direction } = activity;
    let result;
    if (!update((_, profile) => {
      model.learn(profile, card[0], model.day());
      result = model.grade(profile, pack, direction, correct, Date.now());
    })) return;
    ui.Quiz.hidden = true;
    ui.Next.hidden = false;
    revealWord(card, true);
    allowFlip(true);
    setFlip(true);
    activity.result = result;
    ui.Next.textContent = result ? "查看測驗結果" : "下一題";
    ui.Feedback.textContent = correct ? "🎉 答對了！" : "答錯了，請看看卡背的正確答案。";
    renderDashboard();
    ui.Next.focus();
  });

  ui.Next.addEventListener("click", () => {
    if (activity.mode === "quiz") {
      if (!activity.result) {
        renderQuiz();
        return;
      }
      const { pack, direction, score, total } = activity.result;
      const cleared = model.passed(current().packs[pack], packs[pack].words.length);
      showSummary("本次測驗結果", total, `${directions[direction]}：${score}/${total}（${percent(score, total)}）。` +
        (cleared ? (pack === packs.length - 1 ? "恭喜，最後一組也已合格！" : "本組已合格，下一組已解鎖！")
          : model.earnedPass(score, total) ? "本項已達 90%，兩項達標才算合格。" : "本次未達 90%，可再練習和重試。"));
      ui.Records.open = true;
      return;
    }
    if (activity.mode === "review") {
      const word = activity.cards[activity.index][0];
      if (!update((_, profile) => model.review(profile, word, model.day()))) return;
      renderDashboard();
      if (activity.index + 1 === activity.cards.length) {
        const total = activity.cards.length;
        showSummary("每日複習完成", total, `🎉 已複習 ${total} 個單字。`);
        return;
      }
    }
    activity.index++;
    renderCard();
  });

  renderDashboard();
})();
