# repo 間類似度・相関レポート（2026-12-22）

> `tools/repo_similarity.py` が `docs/registry/repo-map.json` + `repos-scored.json` + `repo-personas.md` から計算し `db/repo_similarity.db` に保存。

## 計算方法

- 特徴量: repo名・role・note・persona・catch・description のトークン（英数＋日本語2-gram）
- 指標: Jaccard（トークン集合）・cosine TF-IDF・role一致・共有参照・combined（重み付き合成）

## 最も似ているペア（重なり注意）

| ペア | combined | Jaccard | cosine | role一致 | 共有参照 | 解釈 |
|---|---|---|---|---|---|---|
| azemichi ~ takarabune | **0.421** | 0.347 | 0.455 | ✅ | 0 | 出版同士・「民謡を掘る/遊ぶ」で最も近い。ブランドは別だがコンテンツ系統が近い |
| minyo-radar ~ minyo-quest | 0.178 | 0.063 | 0.071 | ✅ | 0.25 | アプリ同士・GPS/歩行/クイズで近い。データ参照を共有 |
| kaidou-minyou ~ minyo-radar | 0.177 | 0.087 | 0.105 | ✅ | 0 | 場所正本と歩行アプリの直結 |
| kaidou-minyou ~ minyo-quest | 0.171 | 0.061 | 0.055 | ✅ | 0.25 | 場所正本とクエストの参照関係 |
| min-yoh-abc ~ takarabune | 0.165 | 0.094 | 0.069 | ✅ | 0 | 出版同士・ZINE系 |
| min-yoh-abc ~ azemichi | 0.145 | 0.062 | 0.052 | ✅ | 0 | 出版同士・ジン系 |
| 1919 ~ openMinyo-collaborators | 0.138 | 0.039 | 0.057 | ✅ | 0 | データ基盤同士・構成を踏襲 |
| minyo-quest ~ minyo-db | 0.131 | 0.086 | 0.092 | ❌ | **0.600** | データ参照が最も強い（暫定スナップショット→minyo-db 切替予定） |

## 最も疎（独立性が高い）

| ペア | combined | 解釈 |
|---|---|---|
| openMinyo ~ openMinyo-collaborators | 0.000 | ハブと協力者データは完全に別 |
| neo-minyo-land ~ takarabune | 0.000 | monorepoと出版は無関係 |
| neo-minyo-land ~ psyche-effect | 0.000 | monorepoと映像作品は無関係 |
| min-yoh-abc ~ openMinyo-collaborators | 0.000 | 出版と協力者は無関係 |
| openMinyo-collaborators ~ minyo-quest | 0.000 | 協力者とクエストは無関係 |
| psyche-effect ~ minyo-quest | 0.000 | 映像とクエストは無関係 |
| openMinyo ~ azemichi | 0.002 | ハブと出版はほぼ無関係 |
| azemichi ~ minyo-quest | 0.003 | 出版とクエストはほぼ無関係 |

## レイヤー別の結合密度

| レイヤー | 平均 combined | 解釈 |
|---|---|---|
| **publish ~ publish** | **0.244** | 出版同士が最も密集（azemichi/takarabune/min-yoh-abc が近い） |
| **app ~ app** | **0.176** | アプリ同士が次に密集（radar/quest/sugoroku） |
| **data ~ data** | **0.117** | データ正本同士は中程度（kaidou/zenkoku/1919/collaborators/minyo-db） |
| app ~ data | 0.027 | アプリ→データの参照は疎（契約で疎結合） |
| publish ~ data | 0.007 | 出版→データはほぼ無関係 |
| hub ~ * | 0.02-0.03 | ハブは全レイヤーと薄く接続（登録簿として） |

## 評価

### 重なり（要注意）
- **azemichi ~ takarabune (0.421)**: 出版系で最も近い。ブランドは別だが「民謡を掘る/遊ぶ」のジン系統が近い。統合ではなく棲み分け維持でOK
- **minyo-radar ~ minyo-quest (0.178)**: アプリ同士で最も近い。GPS歩行とクイズ進行は別体験だが、データ参照（kaidou-minyou/zenkoku-seiha）を共有
- **minyo-quest ~ minyo-db (0.131・refs=0.600)**: データ参照が最も強いペア。#114 で minyo-db への切替が進行中

### 疎結合（良好）
- **app ~ data (0.027)**: アプリはデータを「参照のみ」で疎結合を維持
- **publish ~ data (0.007)**: 出版はデータ基盤とほぼ無関係（コンテンツは独立）
- **hub ~ publish (0.003)**: ハブと出版は最も疎（企画と実装の分離が効いている）

### 独立性が高い repo
- `openMinyo`（ハブ）・`openMinyo-collaborators`（協力者）・`neo-minyo-land`（monorepo）・`psyche-effect`（映像）は他とほぼ無関係

## DB スキーマ

```sql
repos(name, repo, role, layer, score, cls, persona, catch, note)
similarity(repo_a, repo_b, jaccard, cosine_tfidf, role_match, shared_refs, combined)
```

- `layer`: hub / app / data / publish / deploy / other
- `combined`: 0.4*jaccard + 0.4*cosine + 0.1*role_match + 0.1*shared_refs

## 次の活用

- `minyo-quest`/`minyo-sugoroku` の `uses` を `minyo-db` へ切替える際の影響範囲を `shared_refs` で確認
- 新 repo 追加時は `tools/repo_similarity.py` を再実行して類似ペアを更新
- `azemichi`/`takarabune` のブランド棲み分けを `repo-personas.md` で維持
