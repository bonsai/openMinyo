# open-minyo POC別クラスタリング（2026-12-07）

対象: bonsai/openMinyo（PUBLIC）の追跡ファイル全46件。実ファイルは移動せず、POC（最小実証）単位で目録化する。機械可読版: `docs/poc-clusters.jsonl`（1ファイル1行、`poc`／`related_pocs`／`canonical_repo`／`status`）。
前段の文書種別クラスタは `docs/structure-clusters-2026-12-07.md`。本書はそれをPOC軸で切り直したもの。正本はものごと単位で1つ、repo間は契約とリンクのみ（`docs/repo-map.json`）。

## POC一覧

| POC | 件数（本repo内） | 実証すること | 正本・実働repo | 状態 |
|---|---:|---|---|---|
| `poc-00-hub` ハブ・全体設計 | 25 | 全体の計画・登録簿・進行。個別POCの上位 | bonsai/openMinyo | 進行中 |
| `poc-01-paper-to-bone` 紙→ボーン（海南小唄・海南音頭） | 1 | 紙の振付図からボーンデータ化する最小実証。海南小唄17手順・海南音頭20手順、3段階動画 | bonsai/zenkoku-seiha `bone/` | 実証済み（アバター段は作り直し中） |
| `poc-02-survey-catalog` 所在アンケート→所在目録（5県） | 7 | 自治体・図書館へ12問、回答＋無回答を目録化。和歌山・奈良・滋賀・大阪・北海道 | bonsai/openMinyo `docs/survey-*`／実装先 bonsai/1919 | 設計済み・送付前 |
| `poc-03-radar-scouter` 民謡レーダー／スカウター（入口アプリ） | 2 | スポットへたどり着く入口。レーダー表示と奈良の音声ナビはrepo分離 | bonsai/minyo-radar／bonsai/kaidou-minyou | 実装あり（各repo） |
| `poc-04-kainan-field` 海南デモ→地元・役場接続 | 4 | 海南デモを見せて地元から役場へつなぐ第1段、名義後援依頼 | bonsai/openMinyo `docs/kainan-demo.*` | 資料完成・接続は次の一手 |
| `poc-05-udc-presentation` UDC発表・応募文書 | 7 | 本応募2026-12-27、最終審査2027-02-20へ向けたスライド・原稿・事務局質問 | bonsai/openMinyo `docs/slides.md` | 作成中 |

## POCごとの中身（本repo内ファイル）

### poc-00-hub ハブ・全体設計
- 実証: 全体の計画・登録簿・進行。個別POCの上位
- 正本・実働: bonsai/openMinyo／状態: 進行中
- `README.md`
- `docs/action-plan.md`（関連: poc-01-paper-to-bone, poc-02-survey-catalog, poc-03-radar-scouter, poc-04-kainan-field, poc-05-udc-presentation）
- `docs/board.html`
- `docs/board.md`
- `docs/box-open-minyo-catalog.jsonl`
- `docs/box-open-minyo-catalog.md`
- `docs/box-openminyou-catalog.jsonl`
- `docs/box-openminyou-catalog.md`
- `docs/calendar.md`
- `docs/dev-diary.md`
- `docs/kikakusho.md`（関連: poc-01-paper-to-bone, poc-02-survey-catalog, poc-03-radar-scouter, poc-04-kainan-field, poc-05-udc-presentation）
- `docs/poc-clusters.jsonl`
- `docs/poc-clusters.md`
- `docs/progress.md`
- `docs/proposal.html`（関連: poc-01-paper-to-bone, poc-02-survey-catalog, poc-03-radar-scouter, poc-04-kainan-field, poc-05-udc-presentation）
- `docs/proposal.md`（関連: poc-01-paper-to-bone, poc-02-survey-catalog, poc-03-radar-scouter, poc-04-kainan-field, poc-05-udc-presentation）
- `docs/proposal.pdf`（関連: poc-01-paper-to-bone, poc-02-survey-catalog, poc-03-radar-scouter, poc-04-kainan-field, poc-05-udc-presentation）
- `docs/repo-map.json`
- `docs/repo-map.md`
- `docs/strategy.md`（関連: poc-01-paper-to-bone, poc-02-survey-catalog, poc-03-radar-scouter, poc-04-kainan-field, poc-05-udc-presentation）
- `docs/structure-clusters-2026-12-07.jsonl`
- `docs/structure-clusters-2026-12-07.md`
- `docs/survey.html`
- `docs/timeline.html`
- `docs/timeline.md`

### poc-01-paper-to-bone 紙→ボーン（海南小唄・海南音頭）
- 実証: 紙の振付図からボーンデータ化する最小実証。海南小唄17手順・海南音頭20手順、3段階動画
- 正本・実働: bonsai/zenkoku-seiha `bone/`／状態: 実証済み（アバター段は作り直し中）
- `docs/essay-genpatsu-minyo.md`

### poc-02-survey-catalog 所在アンケート→所在目録（5県）
- 実証: 自治体・図書館へ12問、回答＋無回答を目録化。和歌山・奈良・滋賀・大阪・北海道
- 正本・実働: bonsai/openMinyo `docs/survey-*`／実装先 bonsai/1919／状態: 設計済み・送付前
- `docs/collaborator-recruit.md`
- `docs/survey-design.md`
- `docs/survey-plan.md`
- `docs/survey-prototype.html`
- `docs/survey-questions.md`
- `docs/survey-targets.md`
- `docs/survey-uiux.md`

### poc-03-radar-scouter 民謡レーダー／スカウター（入口アプリ）
- 実証: スポットへたどり着く入口。レーダー表示と奈良の音声ナビはrepo分離
- 正本・実働: bonsai/minyo-radar／bonsai/kaidou-minyou／状態: 実装あり（各repo）
- `docs/concept.md`（関連: poc-01-paper-to-bone）
- `docs/connections.md`

### poc-04-kainan-field 海南デモ→地元・役場接続
- 実証: 海南デモを見せて地元から役場へつなぐ第1段、名義後援依頼
- 正本・実働: bonsai/openMinyo `docs/kainan-demo.*`／状態: 資料完成・接続は次の一手
- `docs/endorsement-brief.html`
- `docs/endorsement-brief.pdf`
- `docs/kainan-demo.html`
- `docs/kainan-demo.pdf`

### poc-05-udc-presentation UDC発表・応募文書
- 実証: 本応募2026-12-27、最終審査2027-02-20へ向けたスライド・原稿・事務局質問
- 正本・実働: bonsai/openMinyo `docs/slides.md`／状態: 作成中
- `docs/presentation-5min-script.txt`
- `docs/presentation-5min.md`
- `docs/slides.html`
- `docs/slides.md`
- `docs/slides.pdf`
- `docs/udc-consultation-draft.md`
- `docs/udc-secretariat-question.md`

## 読み方・境界

- POC-01の実データ（poses.json・動画）は本repoに無く、bonsai/zenkoku-seiha `bone/` が正本。本repo側は企画・発表・デモ資料で参照するだけ（複製しない）。
- POC-02の設計正本は `docs/survey-design.md`、実装先は bonsai/1919。未送信下書き・私的書簡・音声生成物は未追跡のまま本目録にも入れず、PUBLICへ出さない。
- POC-03の実働は bonsai/minyo-radar と bonsai/kaidou-minyou。本repo側はコンセプトと接続設計のみ。
- 全体を跨ぐ文書（proposal／kikakusho／strategy／action-plan）は poc-00-hub に置き、`related_pocs` で全POCへ接続する。
- 次にPOCを増やすときは、ここへ1行足し、jsonlの該当ファイルへ `poc` を付け替える。ファイル移動はリンク切れ回避のためしない。
