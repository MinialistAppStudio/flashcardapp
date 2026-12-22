(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const topic = $("#mathsTopic");
  const flip = $("#mathsFlip");
  const back = $("#mathsBack");
  const explanation = $("#mathsExplanation");
  const previous = $("#mathsPrevious");
  const next = $("#mathsNext");
  let deck = [], index = 0;

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function mixedDeck() {
    const pools = MATHS_AREAS.map((area) => shuffle(area.cards));
    const cards = [];
    while (pools.some((pool) => pool.length)) {
      for (const pool of shuffle(pools.filter((p) => p.length))) cards.push(pool.pop());
    }
    return cards;
  }

  function showAnswer(visible) {
    back.hidden = !visible;
    explanation.open = false;
    flip.textContent = visible ? "返回題目" : "翻開答案";
    flip.setAttribute("aria-expanded", String(visible));
  }

  function renderBilingual(target, english, chinese) {
    const englishNode = document.createElement("span");
    englishNode.className = "maths-bilingual";
    englishNode.lang = "en";
    renderMathsText(englishNode, english);
    const nodes = [englishNode];
    if (chinese) {
      const chineseNode = document.createElement("span");
      chineseNode.className = "maths-bilingual";
      chineseNode.lang = "zh-Hant";
      renderMathsText(chineseNode, chinese);
      nodes.push(chineseNode);
    }
    target.replaceChildren(...nodes);
  }

  function renderCard() {
    const { question, answer, steps, area } = deck[index];
    const areaName = MATHS_AREAS.find((item) => item.title === area);
    $("#mathsProgress").textContent = `第 ${index + 1} 張／共 ${deck.length} 張 · ${areaName?.titleZh ? `${areaName.titleZh}｜${area}` : area}`;
    $("#mathsQuestionNumber").textContent = `${index + 1}.`;
    const card = deck[index];
    renderBilingual($("#mathsQuestion"), question, card.questionZh);
    renderBilingual($("#mathsAnswer"), answer, card.answerZh);
    $("#mathsSteps").replaceChildren(...steps.map((step, i) => {
      const item = document.createElement("li");
      renderBilingual(item, step, card.stepsZh?.[i]);
      return item;
    }));
    previous.disabled = index === 0;
    next.disabled = index === deck.length - 1;
    showAnswer(false);
  }

  function start(randomise = false) {
    const area = MATHS_AREAS.find((a) => a.id === topic.value);
    deck = area ? (randomise ? shuffle(area.cards) : area.cards) : mixedDeck();
    index = 0;
    renderCard();
  }

  function textElement(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  const total = MATHS_AREAS.reduce((sum, area) => sum + area.cards.length, 0);
  topic.add(new Option(`混合練習（${total} 張）`, "mixed"));
  for (const area of MATHS_AREAS) {
    topic.add(new Option(`${area.titleZh ? `${area.titleZh}｜${area.title}` : area.title}（${area.cards.length} 張）`, area.id));
    const lesson = document.createElement("details");
    const summary = textElement("summary", area.titleZh ? `${area.titleZh}｜${area.title}` : area.title);
    const lessonText = document.createElement("p");
    renderBilingual(lessonText, area.lesson, area.lessonZh);
    const example = document.createElement("p");
    renderBilingual(example, area.example, area.exampleZh);
    example.prepend(textElement("strong", "例題："));
    const practise = textElement("button", `練習此範疇（${area.cards.length} 張）`);
    practise.type = "button";
    practise.className = "secondary";
    practise.addEventListener("click", () => {
      topic.value = area.id;
      start();
      $("#mathsPracticeTitle").focus();
    });
    lesson.append(summary, lessonText, example, practise);
    $("#mathsLessons").append(lesson);
  }
  topic.addEventListener("change", () => start());
  $("#mathsShuffle").addEventListener("click", () => start(true));
  flip.addEventListener("click", () => showAnswer(back.hidden));
  function move(amount, button) {
    index += amount;
    renderCard();
    if (button.disabled) flip.focus();
  }
  previous.addEventListener("click", () => move(-1, previous));
  next.addEventListener("click", () => move(1, next));
  start();
})();
