/*
 * デプロイスモークテスト（ゼロ依存・node demo/tests/smoke.test.mjs [baseUrl]）
 * - baseUrl の実配信物を fetch して検証する（ローカルファイルを見ない）
 * - quest-ja.js + quest.js を window モックで eval し、デプロイ済みコードに対して状態遷移を検証
 * 使い方:
 *   node demo/tests/smoke.test.mjs https://6b242d3a.openminyo-udc2026.pages.dev/
 *   DEMO_URL=https://openminyo-udc2026.pages.dev node demo/tests/smoke.test.mjs
 */

const base = (process.argv[2] || process.env.DEMO_URL || "https://openminyo-udc2026.pages.dev").replace(/\/+$/, "");

let pass = 0, fail = 0;
const results = [];
function t(name, cond) {
  if (cond) { pass++; results.push(`  PASS ${name}`); }
  else { fail++; results.push(`  FAIL ${name}`); }
}

async function fetchText(path) {
  const res = await fetch(base + path);
  return { status: res.status, text: await res.text() };
}

console.log(`# デプロイスモークテスト: ${base}\n`);

/* ── 1. アセット配信 ── */
const assets = ["/", "/index.html", "/quest.html", "/quest.js", "/data/quest-ja.js", "/audio/sample.mp3"];
const fetched = {};
console.log("[1] アセット配信");
for (const a of assets) {
  try {
    fetched[a] = await fetchText(a);
    t(`GET ${a} -> 200`, fetched[a].status === 200);
  } catch (e) {
    fetched[a] = { status: 0, text: "" };
    t(`GET ${a} -> 200（fetch失敗: ${e.message}）`, false);
  }
}

/* ── 2. 内容マーカー ── */
console.log("\n[2] 内容マーカー");
const idx = (fetched["/index.html"].text || fetched["/"].text || "") + (fetched["/index.html"] ? "" : "");
const indexHtml = fetched["/index.html"].text;
const questHtml = fetched["/quest.html"].text;
const questJs = fetched["/quest.js"].text;
const questJa = fetched["/data/quest-ja.js"].text;

t("index: ミンヨウレーダー", indexHtml.includes("ミンヨウレーダー"));
t("index: GPSなしでデモ ボタン", indexHtml.includes("GPSなしでデモ"));
t("index: 仮想位置バッジ", indexHtml.includes("仮想位置でデモ中"));
t("index: 段階追従テストボタン", indexHtml.includes("段階を追って近づく"));
t("index: クエストへの導線", indexHtml.includes("quest.html"));
t("index: 旅双六モード", indexHtml.includes("旅双六"));
t("quest: タイトル", questHtml.includes("ミンヨウクエスト"));
t("quest: 2D/2.5D/3D 切替", questHtml.includes('data-v="v2d"') && questHtml.includes('data-v="v25d"') && questHtml.includes('data-v="v3d"'));
t("quest: データファイルを先に読む", questHtml.indexOf("data/quest-ja.js") !== -1 && questHtml.indexOf("data/quest-ja.js") < questHtml.indexOf("quest.js"));
t("quest.js: QuestGame 存在", questJs.includes("QuestGame"));
t("quest.js: window.QUEST_DATA 参照", questJs.includes("QUEST_DATA"));

/* ── 3. デプロイ済みコードに対する状態遷移テスト ── */
console.log("\n[3] 状態遷移（デプロイ済み quest.js + quest-ja.js を実行）");
try {
  global.window = {};
  (0, eval)(questJa);
  /* class 宣言は eval スコープに留まるため、同じ eval 内で globalThis へ引き出す */
  (0, eval)(questJs + "\n;globalThis.__QG = (typeof QuestGame !== 'undefined') ? QuestGame : undefined;");
  const QG = globalThis.__QG;
  const DATA = window.QUEST_DATA;
  t("QUEST_DATA が立つ", !!DATA);

  if (QG && DATA) {
    const qs = DATA.quizzes;
    t(`問題数 ${qs.length}（startRi=${DATA.startRi} と一致）`, qs.length === DATA.startRi);
    t("ri が降順（8..1）", qs.map(q => q.ri).join(",") === Array.from({ length: DATA.startRi }, (_, i) => String(DATA.startRi - i)).join(","));
    t("全問 2 択・正答 0/1・ヒント 2 件", qs.every(q => q.choices.length === 2 && (q.answer === 0 || q.answer === 1) && q.hints.length === 2));
    t("難易度カーブ（easy→deep）", qs[0].tier !== qs[qs.length - 1].tier);

    const g = new QG(DATA); /* #97: データ注入 */
    let s = g.start();
    t("start: ri=startRi・未達", s.ri === DATA.startRi && !s.done);
    const before = { ...s };
    const w1 = g.answer(s, (s => s === 0 ? 1 : 0)(g.current(s).answer));
    t("誤答: ri 不変・wrongCount 1・非破壊", w1.state.ri === before.ri && w1.state.wrongCount === 1 && s.wrongCount === 0 && w1.result === "wrong");
    t("誤答 1 回目は hint1", g.hintFor(w1.state) === g.current(w1.state).hint1);
    const w2 = g.answer(w1.state, (s => s === 0 ? 1 : 0)(g.current(w1.state).answer));
    t("誤答 2 回目は hint2（じょじょに）", g.hintFor(w2.state) === g.current(w2.state).hint2);

    let cur = g.start();
    for (let i = 0; i < DATA.startRi; i++) cur = g.answer(cur, g.current(cur).answer).state;
    t("全問正答で圏内（ri=0・done）", cur.ri === 0 && cur.done === true);
    t("approach: 0→1", g.approach(g.start()) === 0 && g.approach(cur) === 1);

    // 境界（#97: done 後は ignored・不正データは例外）
    t("境界: done 後の answer は ignored", g.answer(cur, g.current(cur).answer).result === "ignored");
    let threw = false; try { new QG({ ...DATA, startRi: 0 }); } catch (e) { threw = true; }
    t("境界: startRi=0 で例外", threw);
  } else {
    t("QuestGame / QUEST_DATA が取れない", false);
  }
} catch (e) {
  t(`状態遷移テストが例外で停止: ${e.message}`, false);
}

/* ── 結果 ── */
console.log("");
for (const r of results) console.log(r);
console.log(`\n# 結果: ${pass} pass / ${fail} fail`);
process.exit(fail > 0 ? 1 : 0);
