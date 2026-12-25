# docs/ 目次（2026-12-22 構造化完了）

ルートはこの目記のみ。資料はすべてサブフォルダ。
旧ルート版の重複 46 件を削除し、4 件を正しいサブフォルダへ移動した（#106）。
設計・企画の記録は Issue 本文が正本（#103 / #104、方針は #105）。

> **理念と方針の正本（企画骨子）**: `research/re-vernacularization-practice-report-20261225.md`（2026-12-25、4本立て799字）。骨子→作戦（plan/strategy.md）→企画書（proposal/kikakusho.md §0引用）の順に、矛盾時は骨子が優先。

## architecture/ — 技術設計・スタック

- `stack.html`（技術スタック・Geo-XRの閲覧ページ）
- `stack.svg` / `stack.yml` / `stack.puml` / `stack.mmd` / `stack.ts`（図・機械可読仕様・UML・Mermaid・型契約）
- `geo-xr.md`（XR段階計画・安全・受入条件）
- `openminyo-issue-graph.mmd/.puml` / `openminyo-issue-mindmap.*`

## plan/ — 企画・進行の正本

- `concept.md`（コンセプト一式）/ `strategy.md`（作戦）/ `progress.md`（進行ログ）/ `connections.md` / `dev-diary.md`

## kanban/ — 進行ビュー（派生）

- `board.md` + `board.html`（かんばん）/ `calendar.md` / `timeline.md` + `timeline.html`（成果物タイムライン）/ `action-plan.md` / `minyo-project-dashboard.html`（ダッシュボード）
- 注意: かんばんは派生ビュー。正は issues と plan/

## design/ — 設計図

- `ecosystem.md` + `ecosystem.svg`（エコシステム設計図。傘と5層、データの川4本）
- `lp.html`（任意団体オープンミンヨウの入口一覧モック）

## proposal/ — 提案書

- `proposal.md` + `proposal.pdf` / `proposal.html`（UDC2026 提案書・正本）/ `kikakusho.md`（企画書・公開URL反映済み）

## registry/ — 登録簿・目録（他repoが参照する契約パス）

- `repo-map.json`（登録簿正本・機械可読）/ `repo-map.md`（人間用）
- `spot-data-integration-2026-12-23.md`（民謡スポット統合カタログ・重複/未特定データ/タグ設計）
- `related-spec.md`（repo 間接続仕様。各repoの RELATED.md / related.json の形）
- `box-open-minyo-catalog.*` / `box-openminyou-catalog.*`（Box 目録）
- `structure-clusters-2026-12-07.*` / `poc-clusters.*`（構造目録・日付入りスナップショット）
- `projects-merged.md`（プロジェクト一覧・マージ版）

## team/ — チーム・募集

- `collaborator-recruit.md`（担い手募集）/ `release-schedule-2026-12-20.md` / `scrum-swarm-2026-12-20.md` / `relevance-formula.md` / `three-loose-couplings.md`
- `scoring/` — repo スコアリング（`score.py`・`repos-scored.json`・`scoring_prompt.md`＝6AI審査ルーブリック）

## presentations/ — プレゼン資料・ナレーション

- `openminyo-presentation.md`（正本）+ `.html` / `.pdf` 書き出し
- `slides.md`（書き出し元。固有セクションあり）
- `radar-presentation.md`（ミンヨウレーダー発表用正本）
- `openminyo-narration.txt` / `radar-narration.txt`
- `presentation-5min.md` + `presentation-5min-script.txt` / `presentation-minyou-memo.md`
- `regional-expansion-10min-20slides.md` / `regional-rollout-strategy.md` / `region-rollout-strategy-10min.md`

## survey/ — 所在アンケート

- `survey-design.md`（設計）/ `survey-questions.md`（12問）/ `survey-plan.md` / `survey-targets.md` / `survey-uiux.md` + `survey-prototype.html` + `survey.html`（モック）
- `survey-prefecture-forms-2026-12-08.md` / `survey-wakayama-plan-2026-12-08.md`

## external/ — 外部向け資料

- `endorsement-brief.html` + `.pdf`（名義後援）/ `kainan-demo.html` + `.pdf`（海南デモ紹介）/ `essay-genpatsu-minyo.md`
- `udc-consultation-draft.md` / `udc-secretariat-question.md`（UDC事務局）

## research/ — 調査・文献

- **`re-vernacularization-practice-report-20261225.md`（企画骨子・理念と方針の正本）**
- `minyo-governance-cgm-argument.md`（骨子の論証全文）／`sources-minyo-governance-cgm.md`（出典一覧）／`intangible-culture-connection-and-recruit-targets.md`（無形文化・文化協会への接続と担い手打診の一覧）
- `bon-odori-re-vernacularization-literature-survey.md`（文献サーベイ）
- `results_民謡.*` / `results_民踊.*`（文献検索結果）
- `field-notes/`（現地調査ノート HTML）

## udc2026/ — UDC2026 提案・レビュー

- `proposal-*.md`（日付版 + bone-data / radar-demo / report-card）
- `field-evidence-2026-12-27.md`（現地実証テンプレート・応募資料の実証ページ）
- `field-evidence-simulated-2026-12-27.md`（AI シミュレーション。実地記録で置き換えるまで提出しない）
- `review/`（各AIレビュー）/ `three-loose-couplings.png`

## 運用

- 設計・企画・意思決定 → Issue に書く（md を増やさない）。詳しくは #105
- 提出物・登録簿・データ・図版 → ファイルとして残す（上の一覧）
- ファイルと Issue の両方に置く場合は、ファイル側に「正本は Issue #N」と書く
