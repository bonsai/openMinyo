# neo-minyo-land の中身（モノレポ目録）

この repo は民謡のメディア・エージェンシー「neo-minyo-land」のモノレポで、多くのプロジェクトを抱えています。ここはその目録です（2026-12-01 時点）。構造の正本は AGENCY.md と SUMMARY.md。

## コンテンツレイヤー ― 局

| 置き場 | 中身 |
|---|---|
| quiz/ | クイズ局 ― クイズPWA、地図巡りクイズ、民謡カード |
| game/ | ゲーム局 ― 旅する民謡ゲームほか |
| zine/ | ZINE局 ― ZINE MIN'YO ABC の原稿・運用（本誌の正本は min-yoh-abc へ移行済み） |
| radio/ | ラジオ局 ― 準備中 |
| event/ | イベント局 |
| dance/ | ダンススクール局 |
| angya/ | 行脚局 ― 全国制覇 ― 行脚行商まわり（正本データは zenkoku-seiha） |
| map/ | 地図局 |

## WEB・DBレイヤー

| 置き場 | 中身 |
|---|---|
| web/ | ウェブ局 ― サイト実体 |
| songs/ | 曲DB ― スキーマ（00-schema）と曲別フォルダ（001 安来節、002 こきりこ節、003 あんたがたどこさ、vote） |
| data/ | DB層の素材・出典（data/sources） |
| maps/ | 地図データ |

## プロジェクト・実験

| 置き場 | 中身 |
|---|---|
| odorahnya/ | 踊りのポーズ・モーション系の実験（データとツール） |
| minyo-go/ | MINYO-GO スポットの実験 |
| areas/ | 地域別の取り組み（hamamatsu／nara／suzu） |
| ura-rhythm-game.html | リズムゲームの単体ページ |

## 資料・計画

| 置き場 | 中身 |
|---|---|
| docs/ | 計画と調査 ― data-model／research／udc-2026／odorahnya、STRATEGY.md（糖衣と「データで人が動く」）、RESEARCH-PLAN.md、repo-map.json（4repo登録簿） |
| domains.json | ドメイン・区分の定義 |
| TARGET-GROUP.html | ターゲットと課題の一覧 |
| index.html / join.html | 入口ページ |

## 旧・移行済み

| 置き場 | 状態 |
|---|---|
| school/ | 旧スクール局。クイズ局へ改称済みで、クイズPWAの実体が移行まで残置（school/quiz/） |
| editorial/ | ZINE編集物。2026-11-30 に bonsai/min-yoh-abc（monorepo）へ集約済みで、こちらは移行元 |
| src/ | 初期の実装置き場 |
