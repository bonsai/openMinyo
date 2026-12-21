# オープンミンヨウ (open-minyo)

副題：**オープンミンヨウコトハジメ**

オープンミンヨウは、いくつかのプロジェクトを通して、民謡・民踊・祭りのデータを公開し、流通させる任意団体です。メタデータはCC0、個人名は公開DBに入れません。

民謡の「歌と踊り」のオープンデータ基盤を作るプロジェクトの **ハブ repo** です。
対象は民謡・民踊・民舞に、盆踊りと祭りを含みます。

> **盆からボーン、ボーンから盆。**
> 盆踊りからボーン（骨の動き）データを取り出し、そのボーンから新しい盆踊りを生む。この往復がプロジェクトの芯です。

## 地域の課題
**後継者不足。** 踊りや唄の担い手が高齢化し、型や歌が失われつつあります。記録のデータが無いことが、継承の壁になっています。

## やること
- 自治体・図書館への所在アンケートで「データがあるか、ないか」を明らかにし、所在目録を公開する
- 紙の振付図と盆踊りの映像から、踊りのボーン（骨の動き）データを作る
- 成果はオープンデータとして公開し、自治体の取り組み評価（成績表）につなぐ
- アーバンデータチャレンジ2026 に個人で応募する（本応募 2026-12-27、最終審査 2027-02-20）

## UI/UX の方針
**ポップ。** 堅い文化資料ではなく、楽しく触れる見た目と操作感にする。

## この repo の役割（ハブ）
計画・設計・登録簿の正本はここに置きます。**この repo は進行管理のハブ専用で、実装はしません。** 実装は各プロジェクトの repo で進め、後からここを中心につなぎます（マップ：repo-map）。

- 提案書：docs/proposal/proposal.md（正本。html / pdf は書き出し）
- プレゼン資料：docs/presentations/（正本 openminyo-presentation.md。radar-presentation.md はミンヨウレーダー発表用）
- 登録簿：docs/registry/repo-map.json（人間用は docs/registry/repo-map.md）
- エコシステム設計図：docs/design/ecosystem.md（傘と5層、データの川4本。SVG図：docs/design/ecosystem.svg）
- 技術スタック・Geo-XRページ：docs/architecture/stack.html（SVG / YAML / PlantUML / Mermaid / TypeScript の設計一式。XRは後続実験案）
- Geo-XR仕様：docs/architecture/geo-xr.md（古層・古道・文化レイヤー、段階計画、安全・権利・プライバシー）
- repo 間接続仕様：docs/registry/related-spec.md（各repoの RELATED.md / related.json の形）
- 内部構造：docs/registry/structure-clusters-2026-12-07.md（クラスタリング目録、機械可読は同名 .jsonl）
- POC別構造：docs/registry/poc-clusters.md（POCごとに整理した目録、機械可読は docs/registry/poc-clusters.jsonl）
- 作戦：docs/plan/strategy.md（目的・段取り・時間割・並行トラック・弱みの正本）
- 成果物タイムライン：docs/kanban/timeline.md（全成果物を1本の時間軸に並べた索引。検索できる書き出しは docs/kanban/timeline.html）
- アクションプラン：docs/kanban/action-plan.md
- 進行ログ：docs/plan/progress.md
- アンケート設計：docs/survey/survey-design.md
- アンケート UI/UX 提案：docs/survey/survey-uiux.md（触れるモック：docs/survey/survey-prototype.html）
- 名義後援の説明資料：docs/external/endorsement-brief.pdf
- UDC事務局への質問（下書き）：docs/external/udc-secretariat-question.md

## つながる repo（正本はものごと単位で1つ）
| repo | 役割 |
|---|---|
| bonsai/openMinyo | ハブ ― 計画・設計・登録簿（この repo） |
| bonsai/neo-minyo-land | デプロイ特化 ― ツールと公開物の実働置き場 |
| bonsai/minyo-radar | アプリ ― 民謡レーダー（公式ページ：https://bonsai.github.io/minyo-radar/ ） |
| bonsai/kaidou-minyou | 場所 ― 街道・スポットデータ |
| bonsai/zenkoku-seiha | 曲と動き ― プレイリスト・音源・ボーンデータ |
| bonsai/min-yoh-abc | 出版 ― ZINE MIN'YO ABC |
| bonsai/azemichi | 出版 ― レシート民謡ジン『畦道 azemichi』（民謡を掘る、private。T0正本 a00/、実物 Dropbox /azemichi/a00/） |

| bonsai/takarabune | 出版 ― 宝船（民謡を遊ぶ、private） |
| bonsai/minyou-de-yoisho | 聞く ― ポッドキャスト「民謡でよいしょー」（private） |
| bonsai/1919 | 自治体データ基盤 |

自治体の評価基盤は bonsai/neo-minyo-land の docs/SCORECARD.md（自治体の成績表）と連結します。

## UDC2026 デモ
- 公開URL: https://openminyo-udc2026.pages.dev/
- 2モード: **レーダー**（GPS・石碑の圏内で「粒」出現→タップ1再生→深度4層）／**旅双六**（GPS不要・審査員がその場で完走。サイコロで古道を進み、一里塚→石碑→宿場→石碑→祭りの輪踊りまで。8里32km=昔の1日）
- `demo/` は削除済み。提出URLは minyo-radar が配信（openminyo-udc2026.pages.dev）。本 repo は企画管理に徹し、実装は各 repo で進める

### 実装の正本（demo/ から分離済み・分離中）
| 機能 | 正本 repo | 状態 |
|---|---|---|
| レーダー（GPS歩行・音声スカウター） | bonsai/minyo-radar | 移管中（#26） |
| クエスト（リアル旅） | bonsai/minyo-quest | repo 作成済み（#114） |
| ゲームスゴロク（バーチャル専用） | bonsai/minyo-sugoroku | repo 作成済み（#113） |
| 共通文化データ | bonsai/minyo-db（正本予定）／現行: kaidou-minyou・zenkoku-seiha・odorahnya | 受け皿登録済み |

### プレースホルダの差し替え箇所（demo/ 凍結中は触らない）
| 項目 | 現在の値 | 差し替え方法 |
|---|---|---|
| 音源 | `demo/audio/sample.mp3` | 実装 repo 側で実音源に置き換え（minyo-radar が配信） |
| 石碑座標 | `demo/index.html` 内の `SPOTS` 配列 | 正本は kaidou-minyou `data/*.json`。demo/ は凍結 |
| 深度4層の内容 | `layerKnow` / `layerUnderstand` / `layerVisit` / `layerJoin` | 各スポットの4フィールドを実データに更新（正本 repo 側で） |
| 双六マスの内容 | `demo/index.html` 内の `PATH` 配列 | 実装 repo 側で実データに更新 |

## 対外の触れ込み（広報用の言い方）
**「ITに詳しくない人のために、オープンミンヨウデータベースを作る」**
一般向け・協力者向けの文章ではこの触れ込みを使う。審査員向けの文章では、ボーン（骨格データ）やデータ基盤などの IT 用語をそのまま使ってよい、という使い分けにする（2026-12-01 本人方針）。
