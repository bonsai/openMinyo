# RELATED — minyo-db

ハブ: bonsai/openMinyo（登録簿: docs/registry/repo-map.json）
役割: データ ― 共通文化データ（民謡DB）の正本予定。スコア・メタデータ・ゲームデータを集約

## このrepoの正本

- （未投入。現状 README のみの空 repo）

## 現行の正本（移行予定）

- 場所: `kaidou-minyou:data/<県スラッグ>.json`
- 曲と骨: `zenkoku-seiha:prefectures/<県>/songs.json`・`bone/<曲>/poses.json`
- 踊り抽出: `neo-minyo-land:odorahnya/`

データが本 repo に載った時点で、上記の正本をここへ集約し、各 repo の `uses` 参照を `minyo-db:<パス>` へ切り替える。

## 参照する正本（uses）

- なし（現時点では参照のみの受け皿）

## 参照される（used_by）

- なし（データ投入後に minyo-quest / minyo-sugoroku / minyo-radar 等が参照予定）

## 機械可読

- related.json
