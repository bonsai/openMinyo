# 民謡通信簿 47県 機械可読データ（tsuchinbo-47.json / .csv）

- 作成: 2026-12-24（omp）
- 出典: `region-a.md`〜`region-d.md`（subagent実測）＋`STANDARD.md` §10実測3県（和歌山・奈良・大阪）
- 基準: STANDARD.md §10（◎=5 ○=4 △=2 ×=0、6軸合計30点）
- **注意**: 元マークダウンテーブルの「合計」欄に加算誤りが24県分あった（例: 愛知 ○×6=24 なのに 26 表記）。本データは**軸点の和で機械再計算**した値を `total_30` とする。元表記は `region-*.md` 参照。
- ライセンス: **CC BY 4.0**（出典: オープンミンヨウ「民謡通信簿」）
- フィールド:
  - `pref` 都道府県 / `region` パート（A-D）
  - `axis1_publication` 公開度 / `axis2_richness` 充実 / `axis3_update` 更新 / `axis4_accessibility` 見やすさ / `axis5_multilingual` 多言語 / `axis6_ai_structured` AI・構造化
  - `total_30` 6軸合計（機械再計算）
  - `basis` 根拠1行 / `source_url` 主出典
- 未実測: なし（47/47県）。未確認軸は保守的に△=2で採点済み（各レポートの注記参照）。
