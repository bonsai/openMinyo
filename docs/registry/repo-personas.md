# repo ごとの性格整理（2026-12-22）

> `docs/registry/repo-map.json` の `role` を「性格」として整理。各 repo が「何者か」「何を正本とし・何を参照するか」「口癖」を1行で。

## ハブ・統治

| repo | 性格 | 口癖 | 正本・参照 |
|---|---|---|---|
| **bonsai/openMinyo** | 傘・進行層。計画・設計・登録簿・UDC 提出実証を持つ。実装は持たない | 「進行管理に徹する」 | repo-map.json・related-spec・提案書・field-evidence。実装は各 repo へ |

## アプリ（体験の正本）

| repo | 性格 | 口癖 | 正本・参照 |
|---|---|---|---|
| **bonsai/minyo-radar** | 歩行体験の正本。GPS で石碑へ案内・音声スカウター・PWA/APK | 「歌を掘る。祭で踊る。」の入口 | `kaidou-minyou:data/*.json`（場所）・`zenkoku-seiha`（曲と骨）を参照のみ |
| **bonsai/minyo-quest** | リアル旅クイズ。歌を当てて「里」を集める | 「歩いて、歌に出会う」 | 問題データは共通文化データの暫定スナップショット（正本: kaidou-minyou/zenkoku-seiha） |
| **bonsai/minyo-sugoroku** | バーチャル盤面ゲーム。ご当地ソングを dig | 「歩かなくても、土地の歌に出会う」 | 同上・盤面データは暫定スナップショット |
| **bonsai/neo-minyo-land** | アプリ群の孵化＋研究の器（monorepo）。公開単位に育ったら独立 repo へ卒業 | 「育てて、デプロイして、卒業させる」 | odorahnya（ポーズ抽出）・7アプリ群・研究。`zenkoku-seiha:bone/*` を参照 |

## データ（正本）

| repo | 性格 | 口癖 | 正本・参照 |
|---|---|---|---|
| **bonsai/kaidou-minyou** | 場所の正本。石碑・古道・スポット・街道ルート・音声ナビ | 「土地が歌を覚えている」 | スポット・ルート JSON。minyo-radar/quest/sugoroku が参照 |
| **bonsai/zenkoku-seiha** | 曲と動きの正本。県別プレイリスト・音源・踊り・ボーン（poses.json） | 「紙を、骨にする」 | `bone/<曲>/poses.json`。psyche-effect・bon-bones が参照 |
| **bonsai/minyo-db** | 共通文化データの受け皿（予定）。スコア・メタデータ・ゲームデータ集約 | 「散らばった文化データを、1つの DB に」 | 現状 README のみ。データ投入後に各 repo の uses を切替 |
| **bonsai/1919** | 自治体データ基盤。1,919自治体の民謡・盆踊り公開状況・通信簿 | 「自治体の文化政策を、データで見る」 | 自治体マスター・ステークホルダー・評価。minyo-report-card-* が派生 |
| **bonsai/openMinyo-collaborators** | 協力者データ。団体・個人の2層マスター | 「担い手を、データで支える」 | 団体・個人。1919 の構成を踏襲 |

## 出版（コンテンツ）

| repo | 性格 | 口癖 | 正本・参照 |
|---|---|---|---|
| **bonsai/min-yoh-abc** | ZINE MIN'YO ABC 本誌・号外レシート・教材の monorepo | 「民謡を、紙に刷る」 | 本誌・号外・教材コンテンツ |
| **bonsai/azemichi** | レシート民謡ジン『畦道』。四季に一枚・全5号・絵巻形式 | 「民謡を掘る」 | T0は `a00/` が唯一の正本。実物は Dropbox `/azemichi/a00/` |
| **bonsai/takarabune** | 宝船 zine（民謡を遊ぶ）。azemichi とは別ブランド | 「民謡で、遊ぶ」 | 新規 zine の正本 |
| **bonsai/minyou-de-yoisho** | ポッドキャスト「民謡でよいしょー」案件 | 「聞く、民謡」 | proposal.md が企画書正本（private） |
| **bonsai/psyche-effect** | サイケ民謡。民謡データからのグラフィック映像・動画エフェクト | 「データが、そのまま絵になる」 | `works/psyche-minyo/`。`zenkoku-seiha:bone/*` を参照 |

## 未定・分離予定

| 対象 | 予定 | 状態 |
|---|---|---|
| **bon-bones** | `zenkoku-seiha:bone/<曲>/poses.json` を独立 repo 化 | 企画（#109/#104）。正本は当面 zenkoku-seiha のみ |
| **スタンプ（貼る）** | LINEスタンプ・掛け声アンケート | repo 未定（`line-stamp-giphy` 系 or 専用 repo） |
| **demo/** | openMinyo `demo/`（quest/レーダー旧ファイル） | #114 完了後に削除 → #57 解決 |

## 性格の系統図

```
openMinyo（傘・進行）
├── アプリ層（体験の正本）
│   ├── minyo-radar（歩く・歌を掘る）
│   ├── minyo-quest（歩く・クイズで集める）
│   ├── minyo-sugoroku（バーチャルで選ぶ）
│   └── neo-minyo-land（孵化・研究・卒業前）
├── データ層（正本）
│   ├── kaidou-minyou（場所）
│   ├── zenkoku-seiha（曲と動き・ボーン）
│   ├── minyo-db（共通DB・予定）
│   ├── 1919（自治体）
│   └── openMinyo-collaborators（協力者）
└── 出版層（コンテンツ）
    ├── min-yoh-abc（ZINE本誌）
    ├── azemichi（レシートジン・民謡を掘る）
    ├── takarabune（宝船・民謡を遊ぶ）
    ├── minyou-de-yoisho（ポッドキャスト）
    └── psyche-effect（サイケ民謡・映像）
```

## 接続のルール

- **正本はものごとに1つ**: 場所=kaidou-minyou、曲と動き=zenkoku-seiha、自治体=1919、協力者=openMinyo-collaborators
- **repo 間はコード import しない**: `related.json` v1 / `repo-map.json` の契約のみ
- **デプロイ単位は独立 repo**: neo-minyo-land のアプリは育ったら卒業（minyo-radar が前例）
- **bon-bone は正本を増やさない**: zenkoku-seiha が唯一の正本、スキャン側は参照のみ
