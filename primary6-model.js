const Primary6 = (() => {
  "use strict";
  const intervals = [1, 3, 10];
  const day = (date = new Date()) =>
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  const isDue = (record, today) =>
    Boolean(record && intervals.some((offset) => {
      const due = record.first + offset;
      return due <= today && (record.reviewed === null || due > record.reviewed);
    }));
  const studied = (profile, word) => Object.hasOwn(profile.words, word) ? profile.words[word] : null;
  function learn(profile, word, today) {
    if (!studied(profile, word)) profile.words[word] = { first: today, reviewed: null };
  }
  function review(profile, word, today) {
    const record = studied(profile, word);
    if (isDue(record, today)) record.reviewed = today;
  }

  const earnedPass = (score, total) => Number.isInteger(score) && score * 10 >= total * 9;
  const passed = (pack, size) =>
    earnedPass(pack?.forward, size * 2) && earnedPass(pack?.reverse, size);
  function unlocked(profile, packs) {
    const next = packs.findIndex(({ words }, i) => !passed(profile.packs[i], words.length));
    return next === -1 ? packs.length - 1 : next;
  }
  function shuffle(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function start(words, direction) {
    const indices = words.map((_, i) => i);
    const order = shuffle(indices);
    if (direction === "forward") order.push(...shuffle(indices));
    return { order, index: 0, correct: 0 };
  }
  function grade(profile, pack, direction, correct, time) {
    const state = profile.packs[pack];
    const attempt = state.drafts[direction];
    attempt.index++;
    attempt.correct += Number(correct);
    if (attempt.index < attempt.order.length) return null;

    const result = { pack, direction, date: time, score: attempt.correct, total: attempt.order.length };
    state[direction] = Math.max(state[direction] ?? 0, result.score);
    delete state.drafts[direction];
    profile.attempts.unshift(result);
    profile.attempts.length = Math.min(profile.attempts.length, 30);
    return result;
  }

  return { day, isDue, studied, learn, review, earnedPass, passed, unlocked, shuffle, start, grade };
})();
