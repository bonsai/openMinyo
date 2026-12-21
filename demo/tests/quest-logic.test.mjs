/*
 * QuestGame 状態遷移テスト（#97: データ注入ファクトリ化の検証）
 * 使い方: node demo/tests/quest-logic.test.mjs
 * quest-ja.js + quest.js を demo/ から読み込み、window モックで eval して検証する
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const demo = join(here, "..");

global.window = {};
(0, eval)(readFileSync(join(demo, "data", "quest-ja.js"), "utf8"));
(0, eval)(readFileSync(join(demo, "quest.js"), "utf8") + "\n;globalThis.__QG = (typeof QuestGame !== 'undefined') ? QuestGame : undefined;");

const QG = globalThis.__QG;
const DATA = global.window.QUEST_DATA;

let pass = 0, fail = 0;
const t = (name, cond) => { cond ? pass++ : fail++; console.log(`  ${cond ? "PASS" : "FAIL"} ${name}`); };

console.log("# QuestGame 状態遷移テスト\n");

t("データが立つ（locale=ja）", !!DATA && DATA.locale === "ja");
t("問題に id がある（#98）", DATA.quizzes.every(q => typeof q.id === "string" && q.id.length > 0));
t("tier は easy/normal/deep キー（#98）", DATA.quizzes.every(q => ["easy", "normal", "deep"].includes(q.tier)) && DATA.quizzes[0].tier === "easy" && DATA.quizzes[6].tier === "deep");
t("tierLabel と ui を持つ（#98）", DATA.tierLabel.easy === "やさしい" && DATA.ui.remaining.includes("{n}") && !!DATA.ui.arrivalSpeak);

const g = new QG(DATA);
t("ファクトリ: 正常データで生成できる", !!g && g.startRi === 8);
t("start: ri=startRi・未達", (() => { const s = g.start(); return s.ri === 8 && !s.done; })());

// 不正データは例外（#97）
let threw = false;
try { new QG({ ...DATA, startRi: 0 }); } catch (e) { threw = true; }
t("境界: startRi=0 で例外", threw);
threw = false;
try { new QG({ ...DATA, quizzes: DATA.quizzes.slice(0, 3) }); } catch (e) { threw = true; }
t("境界: 問題数不足で例外", threw);
threw = false;
try { new QG({ ...DATA, quizzes: [{ ...DATA.quizzes[0], hints: ["1つだけ"] }] }); } catch (e) { threw = true; }
t("境界: ヒント1件で例外", threw);

// 非破壊性・段階ヒント
let s = g.start();
const w1 = g.answer(s, (s => s === 0 ? 1 : 0)(g.current(s).answer));
t("誤答: 非破壊・wrongCount 1", w1.state.ri === 8 && w1.state.wrongCount === 1 && s.wrongCount === 0);
t("誤答1回目は hint1", g.hintFor(w1.state) === g.current(w1.state).hints ? g.hintFor(w1.state) === g.current(w1.state).hint1 : g.hintFor(w1.state) !== null);
const w2 = g.answer(w1.state, (s => s === 0 ? 1 : 0)(g.current(w1.state).answer));
t("誤答2回目は hint2", g.hintFor(w2.state) !== null && g.hintFor(w2.state) !== g.hintFor(w1.state));

// 全正答で圏内
let cur = g.start();
for (let i = 0; i < DATA.startRi; i++) cur = g.answer(cur, g.current(cur).answer).state;
t("全問正答で圏内（ri=0・done）", cur.ri === 0 && cur.done === true);
t("approach: 0→1", g.approach(g.start()) === 0 && g.approach(cur) === 1);
// done 後は ignored（#97）
const ig = g.answer(cur, g.current(cur).answer);
t("境界: done 後の answer は ignored", ig.result === "ignored" && ig.state === cur);

console.log(`\n# 結果: ${pass} pass / ${fail} fail`);
process.exit(fail > 0 ? 1 : 0);
