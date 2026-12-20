# open-minyo 内部構造・クラスタリング（2026-12-07）

対象: bonsai/openMinyo（PUBLIC）全58件（追跡44／未追跡14）。実ファイルは移動せず、目録で構造化する（リンク切れ回避）。機械可読版: `docs/structure-clusters-2026-12-07.jsonl`（1ファイル1行）。

## クラスタ

| クラスタ | 件数 | 中身 |
|---|---:|---|
| ハブ・進行 (`hub-progress`) | 8 | README、board/calendar/progress/timeline/dev-diary |
| 企画・戦略・コンセプト (`concept-strategy`) | 9 | concept/strategy/kikakusho/proposal/connections/essay/action-plan |
| アンケート・サーベイ (`survey`) | 9 | survey-*群、collaborator-recruit、event-organizers-survey（未追跡） |
| 発表・UDC・後援 (`presentation-udc`) | 13 | slides/presentation/endorsement/udc-*、未追跡原稿・mp3 |
| 海南デモ・海南小唄 (`kainan-demo`) | 3 | kainan-demo、海南小唄現代語訳（未追跡） |
| repo地図・構造 (`repo-map`) | 4 | repo-map.json/md、本構造化2件 |
| Box目録 (`box-catalog`) | 4 | Box open-minyo/openminyou目録（実物はBox、GHは目録のみ） |
| 書簡・未送信下書き（非公開候補） (`letters-drafts-private`) | 8 | お手紙6件、未送信依頼文下書き2件 |

## 正本／派生

- 正本: `docs/board.md`、`docs/slides.md`、`docs/proposal.md`、`docs/timeline.md`、`docs/repo-map.json`、`docs/concept.md`（食い違う場合は優先）、`docs/strategy.md`。html/pdfは書き出し。
- `docs/endorsement-brief.*` と `docs/kainan-demo.*` はmd正本が無くhtml/pdfのみ（編集元は要確認）。
- Box目録は実物でなくメタデータのみGHに置く形で整合。旧表記openminyouは空フォルダとして記録済み。

## 未追跡の扱い（今回pushしない）

- `letters/お手紙_*.md` 6件: 私的書簡。PUBLICへ出さない。
- `docs/takemura-nara-request-draft.md` / `docs/survey-request-letter-draft.md`: 未送信下書き。
- `docs/presentation-*.mp3` 2件: 音声生成物は生成物置き場へ。
- 発表原稿txt 2件・`docs/event-organizers-survey.md`・`docs/kainan-kouta-gendaigo.md`: 採用/公開可否が要判断。

## repo-map整合（2026-12-07修正）

- azemichi行をa00正本・Dropbox実物に現行化（Box azemichiは削除済み）。
- bonsai/takarabune（民謡を遊ぶ、private）、bonsai/minyou-de-yoisho（ポッドキャスト、private）、bonsai/psyche-effect（サイケ民謡）をreposへ追加。
- neo-minyo-landのpublic_dataから旧登録簿記述を除去。repo-map.md/READMEの表へ1919・collaborators等を追加。
