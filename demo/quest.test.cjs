/**
 * QuestGame の純ロジックテスト
 * 実行: node --test demo/quest.test.cjs
 *
 * quest.js はブラウザ向けのクラシックスクリプトなので、
 * vm 内で評価した後にテスト対象クラスだけを取り出す。
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "quest.js"), "utf8");
const context = vm.createContext({});
vm.runInContext(
  source + "\n;globalThis.__QuestTest = { QuestGame, QUIZ };",
  context,
  { filename: "quest.js" }
);

const { QuestGame, QUIZ } = context.__QuestTest;

test("start は8里・第1問・誤答0・未到達で始まる", () => {
  assert.deepEqual({ ...QuestGame.start() }, {
    ri: 8, index: 0, wrongCount: 0, done: false
  });
});

test("current は現在の問題を返す", () => {
  const state = QuestGame.start();
  assert.equal(QuestGame.current(state).q, QUIZ[0].q);
});

test("正答で1里進み、問題番号が進む", () => {
  const before = QuestGame.start();
  const result = QuestGame.answer(before, QUIZ[0].answer);
  assert.equal(result.result, "correct");
  assert.deepEqual({ ...result.state }, {
    ri: 7, index: 1, wrongCount: 0, done: false
  });
});

test("誤答では距離と問題番号を変えず、誤答回数だけ増える", () => {
  const before = QuestGame.start();
  const result = QuestGame.answer(before, 1);
  assert.equal(result.result, "wrong");
  assert.deepEqual({ ...result.state }, {
    ri: 8, index: 0, wrongCount: 1, done: false
  });
});

test("誤答1回目と2回目以降でヒントが段階的に変わる", () => {
  const start = QuestGame.start();
  assert.equal(QuestGame.hintFor(start), null);
  const once = QuestGame.answer(start, 1).state;
  assert.equal(QuestGame.hintFor(once), QUIZ[0].hint1);
  const twice = QuestGame.answer(once, 1).state;
  assert.equal(QuestGame.hintFor(twice), QUIZ[0].hint2);
  const many = QuestGame.answer(twice, 1).state;
  assert.equal(QuestGame.hintFor(many), QUIZ[0].hint2);
});

test("正答すると誤答回数がリセットされる", () => {
  const wrong = QuestGame.answer(QuestGame.start(), 1).state;
  const correct = QuestGame.answer(wrong, QUIZ[0].answer).state;
  assert.equal(correct.wrongCount, 0);
  assert.equal(correct.index, 1);
  assert.equal(QuestGame.hintFor(correct), null);
});

test("難易度はやさしい→ふつう→深いの順に変化する", () => {
  const tiers = QUIZ.map((_, i) =>
    QuestGame.current({ ri: 8 - i, index: i, wrongCount: 0, done: false }).tier
  );
  assert.deepEqual(tiers, [
    "やさしい", "やさしい", "やさしい",
    "ふつう", "ふつう", "ふつう", "深い", "深い"
  ]);
});

test("approach は開始時0、半分で0.5、到達時1になる", () => {
  assert.equal(QuestGame.approach(QuestGame.start()), 0);
  assert.equal(QuestGame.approach({
    ri: 4, index: 4, wrongCount: 0, done: false
  }), 0.5);
  assert.equal(QuestGame.approach({
    ri: 0, index: 8, wrongCount: 0, done: true
  }), 1);
});

test("8問正答すると圏内に到達する", () => {
  let state = QuestGame.start();
  for (let i = 0; i < QUIZ.length; i++) {
    const result = QuestGame.answer(state, QuestGame.current(state).answer);
    assert.equal(result.result, "correct");
    state = result.state;
  }
  assert.equal(state.ri, 0);
  assert.equal(state.index, 8);
  assert.equal(state.done, true);
});

test("到達後の解答は状態を変えない", () => {
  let state = QuestGame.start();
  for (let i = 0; i < QUIZ.length; i++) {
    state = QuestGame.answer(state, QuestGame.current(state).answer).state;
  }
  const result = QuestGame.answer(state, 1);
  assert.equal(result.result, "correct");
  assert.strictEqual(result.state, state);
});
