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
    flip.textContent = visible ? "Back to question" : "Flip to answer";
    flip.setAttribute("aria-expanded", String(visible));
  }

  function renderCard() {
    const { question, answer, steps, area } = deck[index];
    $("#mathsProgress").textContent = `Card ${index + 1} of ${deck.length} · ${area}`;
    $("#mathsQuestionNumber").textContent = `${index + 1}.`;
    renderMathsText($("#mathsQuestion"), question);
    renderMathsText($("#mathsAnswer"), answer);
    $("#mathsSteps").replaceChildren(...steps.map((step) => renderMathsText(document.createElement("li"), step)));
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
  topic.add(new Option(`Mixed practice (${total} cards)`, "mixed"));
  for (const area of MATHS_AREAS) {
    topic.add(new Option(`${area.title} (${area.cards.length})`, area.id));
    const lesson = document.createElement("details");
    const example = renderMathsText(document.createElement("p"), area.example);
    example.prepend(textElement("strong", "Worked example: "));
    const practise = textElement("button", `Practise this area (${area.cards.length})`);
    practise.type = "button";
    practise.className = "secondary";
    practise.addEventListener("click", () => {
      topic.value = area.id;
      start();
      $("#mathsPracticeTitle").focus();
    });
    lesson.append(textElement("summary", area.title), renderMathsText(document.createElement("p"), area.lesson), example, practise);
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
