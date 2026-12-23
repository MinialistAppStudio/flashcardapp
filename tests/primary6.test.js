const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

const context = vm.createContext({});
function load(file) {
  vm.runInContext(readFileSync(join(__dirname, "..", file), "utf8"), context, { filename: file });
}
load("primary6-model.js");
for (let i = 1; i <= 5; i++) load(`primary6-words-${i}.js`);
const model = vm.runInContext("Primary6", context);
const sourcePacks = vm.runInContext(
  "[...PRIMARY6_PACKS_1, ...PRIMARY6_PACKS_2, ...PRIMARY6_PACKS_3, ...PRIMARY6_PACKS_4, ...PRIMARY6_PACKS_5]",
  context
);
const packs = sourcePacks.flatMap((pack) =>
  Array.from({ length: Math.ceil(pack.words.length / 25) }, (_, part) => ({
    title: pack.title,
    words: pack.words.slice(part * 25, (part + 1) * 25)
  }))
);
const learner = () => ({ words: {}, packs: [], attempts: [] });

test("each of the 60 sets contains 25 distinct, fully written cards", () => {
  assert.equal(packs.length, 60);
  const seen = new Set();
  for (const { title, words } of packs) {
    assert.match(title, /[\u3400-\u9fff]/);
    assert.equal(words.length, 25, title);
    for (const card of words) {
      assert.equal(card.length, 4);
      const [word, definition, gloss, sentence] = card;
      assert.match(word, /^[a-z]+$/);
      assert.ok(!seen.has(word), `Duplicate headword: ${word}`);
      seen.add(word);
      assert.ok(definition.trim());
      assert.match(gloss, /[\u3400-\u9fff]/);
      assert.equal(sentence.split("____").length, 2, word);
      assert.match(sentence, /(?:^|[^a-z])____(?:$|[^a-z])/i, word);
    }
  }
  assert.equal(seen.size, 1500);
});

test("calendar reviews fall on days 1, 3 and 10 after first study", () => {
  const profile = learner();
  const other = learner();
  const today = model.day(new Date(2026, 11, 30, 23, 55));
  assert.equal(model.day(new Date(2027, 0, 2, 0, 5)), today + 3);
  model.learn(profile, "route", today);
  const card = model.studied(profile, "route");
  assert.equal(model.studied(other, "route"), null);
  assert.equal(model.isDue(card, today), false);
  assert.equal(model.isDue(card, today + 1), true);
  model.review(profile, "route", today + 1);
  assert.equal(model.isDue(card, today + 1), false);
  assert.equal(model.isDue(card, today + 2), false);
  model.learn(profile, "route", today + 2);
  assert.equal(model.isDue(card, today + 3), true);
  model.review(profile, "route", today + 3);
  assert.equal(model.isDue(card, today + 9), false);
  assert.equal(model.isDue(card, today + 10), true);
  model.review(profile, "route", today + 10);
  assert.equal(model.isDue(card, today + 20), false);
});

test("overdue reviews coalesce without skipping future reviews", () => {
  const profile = learner();
  model.learn(profile, "route", 100);
  model.learn(profile, "construct", 100);
  assert.equal(model.isDue(model.studied(profile, "route"), 106), true);
  model.review(profile, "route", 106);
  assert.equal(model.isDue(model.studied(profile, "route"), 107), false);
  assert.equal(model.isDue(model.studied(profile, "route"), 110), true);
  assert.equal(model.isDue(model.studied(profile, "construct"), 110), true);
  model.review(profile, "construct", 114);
  assert.equal(model.isDue(model.studied(profile, "construct"), 115), false);
});

test("each quiz covers the full pack and both exact 90% thresholds gate progress", () => {
  const profile = learner();
  function finish(direction, correct) {
    const data = profile.packs[0] ??= { drafts: {} };
    const attempt = data.drafts[direction] = model.start(packs[0].words, direction);
    const expected = direction === "forward" ? 50 : 25;
    assert.equal(attempt.order.length, expected);
    for (let start = 0; start < expected; start += 25) {
      assert.equal(new Set(attempt.order.slice(start, start + 25)).size, 25);
    }
    for (let i = 0; i < expected - 1; i++) {
      assert.equal(model.grade(profile, 0, direction, i < correct, 42), null);
    }
    assert.equal(model.grade(profile, 0, direction, expected - 1 < correct, 42).score, correct);
    assert.equal(data.drafts[direction], undefined);
  }
  finish("forward", 44);
  finish("reverse", 22);
  assert.equal(model.unlocked(profile, packs), 0);
  finish("forward", 45);
  assert.equal(model.unlocked(profile, packs), 0);
  finish("reverse", 23);
  assert.equal(model.unlocked(profile, packs), 1);
  assert.equal(profile.attempts[0].score, 23);
});
