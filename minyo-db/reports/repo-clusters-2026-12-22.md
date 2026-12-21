# repo 多重クラスタリング（2026-12-22）

> `tools/repo_clusters.py` が5つの軸で repo をグループ化し `db/repo_similarity.db` の `clusters` テーブルに保存。

## クラスタリング軸

| 軸 | 方法 | 結果 |
|---|---|---|
| **layer** | repo-map の role 先頭語 | hub / app / data / publish / content / deploy に分類 |
| **similarity** | repo_similarity.db の combined 類似度（閾値0.10で凝集） | テキスト類似でグループ化 |
| **refs** | 参照グラフ（正本→利用の双方向結合） | データ・アプリの依存コミュニティ |
| **score_band** | 関連度スコア帯 | core / peripheral / other / unscored |
| **entrance** | 8入口（読む/貼る/聞く/集める/探す/見る/話す/選ぶ） | 企画の絞り込み単位 |

## 結果一覧

### layer（役割層）

| 層 | repo |
|---|---|
| **hub** | openMinyo |
| **app** | minyo-radar, minyo-quest |
| **data** | 1919, kaidou-minyou, minyo-db, openMinyo-collaborators, zenkoku-seiha |
| **publish** | azemichi, min-yoh-abc, takarabune |
| **content** | minyou-de-yoisho, psyche-effect |
| **deploy** | neo-minyo-land |

### similarity（テキスト類似・閾値0.10）

| クラスタ | repo | 解釈 |
|---|---|---|
| sim-00 | openMinyo | ハブは孤立（実装を持たない） |
| sim-01 | neo-minyo-land | monorepoも孤立（役割が特殊） |
| **sim-02** | **1919, kaidou-minyou, minyo-db, minyo-quest, minyo-radar, openMinyo-collaborators, zenkoku-seiha** | **データ・アプリの中核クラスタ（7 repo）** |
| **sim-03** | **azemichi, min-yoh-abc, takarabune** | **出版クラスタ（3 repo）** |
| sim-04 | minyou-de-yoisho, psyche-effect | コンテンツクラスタ（聞く・見る） |

### refs（参照グラフ・コミュニティ）

| クラスタ | repo | 解釈 |
|---|---|---|
| **ref-00** | **kaidou-minyou, minyo-db, minyo-quest, minyo-radar, neo-minyo-land, openMinyo, zenkoku-seiha** | **中核コミュニティ（7 repo）— データ正本とアプリが相互参照** |
| ref-01 | min-yoh-abc | ZINE本誌は独立（出版は疎結合） |
| ref-02 | azemichi, takarabune | 畦道・宝船は相互参照（出版ペア） |
| ref-03 | 1919, openMinyo-collaborators | 自治体・協力者はデータ基盤ペア |
| ref-04 | minyou-de-yoisho | ポッドキャストは独立 |
| ref-05 | psyche-effect | サイケ民謡は独立（zenkoku-seiha を参照するが逆参照なし） |

### score_band（関連度スコア帯）

| 帯 | repo |
|---|---|
| **core** | 1919, azemichi, kaidou-minyou, min-yoh-abc, minyo-radar, minyou-de-yoisho, neo-minyo-land, openMinyo, takarabune, zenkoku-seiha |
| **other** | psyche-effect |
| **unscored** | minyo-db, minyo-quest, openMinyo-collaborators |

### entrance（8入口）

| 入口 | repo |
|---|---|
| ハブ | openMinyo |
| 入口1（読む・ジン） | azemichi, min-yoh-abc, takarabune |
| 入口3（聞く・ポッドキャスト） | minyou-de-yoisho |
| 入口4（集める・クエスト/通信簿） | 1919, minyo-quest |
| 入口5（探す・レーダー） | kaidou-minyou, minyo-radar |
| 入口6（見る・踊りの棋譜） | psyche-effect, zenkoku-seiha |
| 入口7（話す・和田の井戸） | openMinyo-collaborators |
| 入口8（選ぶ・名曲じゃんけん/データ） | minyo-db, neo-minyo-land |

## 多重クラスタリングの統合ビュー

| repo | layer | similarity | refs | score | entrance | 総合的な位置づけ |
|---|---|---|---|---|---|---|
| openMinyo | hub | sim-00 | ref-00 | core | ハブ | 傘・進行層。全ての上位 |
| minyo-radar | app | sim-02 | ref-00 | core | 入口5 | 歩行体験の正本。データ参照の中心 |
| minyo-quest | app | sim-02 | ref-00 | unscored | 入口4 | クエスト。minyo-db への参照が最強 |
| kaidou-minyou | data | sim-02 | ref-00 | core | 入口5 | 場所の正本。アプリからの参照が中心 |
| zenkoku-seiha | data | sim-02 | ref-00 | core | 入口6 | 曲と動きの正本。ボーンの正本 |
| minyo-db | data | sim-02 | ref-00 | unscored | 入口8 | 共通DB。参照切替の中心 |
| 1919 | data | sim-02 | ref-03 | core | 入口4 | 自治体基盤。通信簿の正本 |
| openMinyo-collaborators | data | sim-02 | ref-03 | unscored | 入口7 | 協力者データ。1919 とペア |
| neo-minyo-land | deploy | sim-01 | ref-00 | core | 入口8 | monorepo。解体対象（#115） |
| azemichi | publish | sim-03 | ref-02 | core | 入口1 | 畦道ジン。takarabune とペア |
| min-yoh-abc | publish | sim-03 | ref-01 | core | 入口1 | ZINE本誌。独立 |
| takarabune | publish | sim-03 | ref-02 | core | 入口1 | 宝船。azemichi とペア |
| minyou-de-yoisho | content | sim-04 | ref-04 | core | 入口3 | ポッドキャスト。独立 |
| psyche-effect | content | sim-04 | ref-05 | other | 入口6 | サイケ民謡。zenkoku-seiha を参照 |

## 発見

### 中核クラスタ（sim-02 / ref-00）
7 repo が「データ正本＋アプリ」の中核を形成：
- **データ正本**: kaidou-minyou（場所）・zenkoku-seiha（曲と動き）・minyo-db（共通DB）・1919（自治体）・openMinyo-collaborators（協力者）
- **アプリ**: minyo-radar（歩行）・minyo-quest（クエスト）
- **ハブ**: openMinyo（傘）・neo-minyo-land（monorepo・解体対象）

### 出版クラスタ（sim-03 / ref-02）
azemichi・takarabune・min-yoh-abc が「民謡を紙にする」出版系統を形成。azemichi と takarabune は相互参照で最も近い（combined 0.421）。

### 独立 repo
- **openMinyo**（ハブ）: 実装を持たないため類似度は低いが、refs では中核コミュニティに属する
- **neo-minyo-land**（monorepo）: 類似度では孤立するが、refs では中核コミュニティに属する（データを参照するため）
- **minyou-de-yoisho**（ポッドキャスト）: 完全に独立
- **1919 / openMinyo-collaborators**: refs ではペアだが、similarity では中核クラスタに属する

### 入口との対応
- **入口5（探す・レーダー）**: kaidou-minyou + minyo-radar がペア（場所正本と歩行アプリ）
- **入口4（集める・クエスト/通信簿）**: minyo-quest + 1919 がペア（クエストと自治体データ）
- **入口8（選ぶ・データ）**: minyo-db + neo-minyo-land がペア（共通DBとmonorepo）

## DB スキーマ

```sql
clusters(repo, axis, cluster_id, cluster_name, members)
-- axis: layer / similarity / refs / score_band / entrance
-- members: カンマ区切りの repo 名リスト
```

## 次の活用

- `refs` コミュニティ（ref-00）を「中核」として、minyo-db への参照切替の影響範囲を確認
- `similarity` クラスタ（sim-02）を「データ・アプリ統合候補」として、repo 統合の検討材料に
- `entrance` クラスタで 8入口の実装状況を可視化（入口2=スタンプは repo 未定）
- neo-minyo-land 解体（#115）時に、refs コミュニティ（ref-00）から切り離す対象を特定
