/*
 * デプロイスモークテスト（ゼロ依存・node demo/tests/smoke.test.mjs [baseUrl]）
 * v2（2026-12-22）: リポジトリ分割後の構造に対応
 *   - 提出URL / = レーダー単体（minyo-radar が配信）
 *   - /sugoroku/ = _redirects で openminyo-sugoroku.pages.dev へ
 *   - クエスト = minyo-quest 移管中（#114）のため本テストでは未検証
 */

const base = (process.argv[2] || process.env.DEMO_URL || "https://openminyo-udc2026.pages.dev").replace(/\/+$/, "");

let pass = 0, fail = 0;
const results = [];
function t(name, cond) {
  if (cond) { pass++; results.push(`  PASS ${name}`); }
  else { fail++; results.push(`  FAIL ${name}`); }
}

async function fetchText(path) {
  const res = await fetch(base + path, { redirect: "follow" });
  return { status: res.status, text: await res.text(), url: res.url };
}

console.log(`# デプロイスモークテスト: ${base}\n`);

/* ── 1. アセット配信（レーダー単体） ── */
const assets = ["/", "/index.html", "/audio/sample.mp3"];
const fetched = {};
console.log("[1] レーダー配信");
for (const a of assets) {
  try {
    fetched[a] = await fetchText(a);
    t(`GET ${a} -> 200`, fetched[a].status === 200);
  } catch (e) {
    fetched[a] = { status: 0, text: "" };
    t(`GET ${a} -> 200（fetch失敗: ${e.message}）`, false);
  }
}

/* ── 2. レーダー内容マーカー ── */
console.log("\n[2] レーダー内容マーカー");
const indexHtml = fetched["/index.html"].text;
t("index: ミンヨウレーダー", indexHtml.includes("ミンヨウレーダー"));
t("index: GPSなしでデモ ボタン", indexHtml.includes("GPSなしでデモ"));
t("index: 仮想位置バッジ", indexHtml.includes("仮想位置でデモ中"));
t("index: 段階追従テストボタン", indexHtml.includes("段階を追って近づく"));
t("index: 段階開示ロジック（HINT2_KM）", indexHtml.includes("HINT2_KM"));
t("index: 4層パネル", indexHtml.includes('id="panel"'));
t("index: スゴロク非同梱（分離済み #110）", !indexHtml.includes("旅双六"));

/* ── 3. スゴロク（_redirects 経由） ── */
console.log("\n[3] スゴロク配信（_redirects 経由）");
try {
  const sug = await fetchText("/sugoroku/");
  t("GET /sugoroku/ -> 200", sug.status === 200);
  t("スゴロク画面（ゲームスゴロク）", sug.text.includes("ゲームスゴロク"));
  t("バーチャル専用の明記", sug.text.includes("バーチャル専用"));
  t("GPS不使用（navigator.geolocation なし）", !sug.text.includes("navigator.geolocation"));
} catch (e) {
  t(`GET /sugoroku/ -> 200（fetch失敗: ${e.message}）`, false);
}

/* ── 結果 ── */
console.log("");
for (const r of results) console.log(r);
console.log(`\n# 結果: ${pass} pass / ${fail} fail`);
console.log("# 注: クエストは minyo-quest 移管中（#114）のため本テスト対象外");
process.exit(fail > 0 ? 1 : 0);
