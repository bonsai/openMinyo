# エコシステム構成 ― オープンミンヨウ

> エコシステム全体の設計図。正本は docs/registry/repo-map.json（登録簿＋契約）、本書はレイヤーとデータの流れを俯瞰する図面。
> 図示：[ecosystem.svg](ecosystem.svg)（本書の1枚絵）
> 更新：2026-12-08

## 1. 全体像 ― 傘と5層

すべての repo は **オープンミンヨウ（bonsai/openMinyo）の傘**の下にある。層は5つ。層をまたぐのは契約（キーと参照）だけ。

```
                        ┌─────────────────────────────┐
                        │  傘・進行層                  │
                        │  bonsai/openMinyo（ハブ）   │
                        │  計画・設計・登録簿の正本     │
                        └──────────┬──────────────────┘
                                   │ repo-map（登録簿）で全層を登録
      ┌────────────┬───────────────┼───────────────┬────────────┐
      │            │               │               │            │
┌─────┴─────┐ ┌────┴─────┐  ┌──────┴──────┐  ┌─────┴─────┐ ┌────┴─────┐
│ データ層  │ │ アプリ層 │  │ 表現・出版層│  │ 調査・人層│ │ 外部層   │
└───────────┘ └──────────┘  └─────────────┘  └───────────┘ └──────────┘
```

| 層 | repo | 正本（この repo が持つもの） |
|---|---|---|
| 傘・進行 | openMinyo | 登録簿 repo-map.json、計画・作戦・ボード |
| データ（場所） | kaidou-minyou | data/<県>.json（スポット・ルート）、音声ナビ voice-navi.html |
| データ（曲と動き） | zenkoku-seiha | prefectures/<県>/songs.json、bone/<曲>/poses.json（ボーンの正本） |
| データ（自治体） | 1919 | 自治体マスター・窓口DB |
| データ（協力者） | openMinyo-collaborators | 協力者マスター（private、団体・個人2層） |
| アプリ | minyo-radar | レーダーアプリ本体（公式ページ https://bonsai.github.io/minyo-radar/ ） |
| アプリ（デプロイ） | neo-minyo-land | ツールと公開物の実働置き場、docs/contents.md |
| 表現（見る） | psyche-effect | works/psyche-minyo/（サイケ民謡） |
| 出版 | min-yoh-abc | zine/zine-data.json（ZINE MIN'YO ABC） |
| 出版 | azemichi | a00/manuscript.json（畦道、private） |
| 出版 | takarabune | 宝船（民謡を遊ぶ、private） |
| 聞く | minyou-de-yoisho | proposal.md（ポッドキャスト、private） |

## 2. データの川 ― 4本の流れ

エコシステムは4本の「川」で動く。各川は**コピーを作らず、キーで参照**する。

### 川1：調査の川（調べる → 評価する）
```
アンケート（docs/survey/survey-design.md）
  → 1919: stakeholders / cultural_resources（回答の蓄積）
  → 所在目録（アンケート結果の公開物）
  → neo-minyo-land: docs/SCORECARD.md（自治体の成績表）
```

### 川2：踊りの川（紙 → ボーン → 紙）
```
紙の振付図（海南文化協会ほか）
  → zenkoku-seiha: bone/<曲>/poses.json（ボーン化）
  → 3段階動画（紙→ボーン→アバター→キャラクター）
  → psyche-effect: works/psyche-minyo/（サイケ民謡）
  → ZINE・フリーペーパーの紙面（QR で動画へ）＝「盆からボーン、ボーンから盆」の往復
```

### 川3：場所の川（歩く → 流れる）
```
kaidou-minyou: data/<県>.json（スポット36件・5県）
  → minyo-radar: app.html（レーダー表示、データは参照のみ）
  → zenkoku-seiha: prefectures/<県>/songs.json（ご当地ソング）
  → data/spot-songs.json（スポット×曲の接続。36件中19件接続済み）
```

### 川4：出版の川（dig → 紙）
```
毎朝1県のプレイリスト（gotouchi-song-daily、名曲じゃんけんの dig）
  → zenkoku-seiha: songs.json の蓄積
  → min-yoh-abc / azemichi / takarabune（紙面・号外）
  → 民謡フリーペーパー（新企画、発行時に置き場決定）
```

## 3. 契約 ― 層をまたぐルール（repo-map.json より）

1. コードは import し合わない。共有は契約とリンクだけ
2. 都道府県キーは JISコード（2桁ゼロ詰め）＋県名。対応表は repo-map の prefectures
3. 相互参照は『<repo名>:<ID>』形式（例：`zenkoku-seiha:bone/kainan-kouta`）
4. ボーンデータの正本は zenkoku-seiha の poses.json。他repoは参照のみ
5. 正本はものごと単位で1つ。切り分けの物差しはデプロイ（公開物は独立repo、過程は neo-minyo-land）

## 4. repo 間の接続仕様（RELATED.md）

各 repo は `RELATED.md`（人間用）と `related.json`（機械可読）を置き、このハブの repo-map を参照する。仕様は **docs/registry/related-spec.md**。全12repoへの展開が構築の次の一手。

## 5. 構築状況と次の一手

| # | 項目 | 状況 |
|---|---|---|
| 1 | 登録簿（repo-map.json/md）12repo 登録 | 済（2026-12-07 現行化） |
| 2 | 共有契約5か条 | 済 |
| 3 | エコシステム設計図（本書） | 済（2026-12-08） |
| 4 | RELATED.md 仕様（docs/registry/related-spec.md） | 済（2026-12-08） |
| 5 | RELATED.md を全12repoへ展開 | 未着手 ― 各repoで1ファイル追加のみ |
| 6 | 川3の残り接続（spot-songs 17件の曲あて） | 進行中 ― 徳島・三重の曲リスト作成から |
| 7 | 川1の実働（アンケート送付 → 1919 蓄積） | 進行中 ― 名義後援が揃ってから送付 |

### 展開の手順（#5 のやり方）
1. docs/registry/related-spec.md のテンプレを各repoの `RELATED.md` / `related.json` として保存
2. 各repoの `canon` と `depends_on` を埋める（参照はすべて『<repo>:<ID>』形式）
3. このハブの repo-map は触らない（各repoからの参照が集約されるだけ）
