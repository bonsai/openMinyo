# 47県 GPS座標付きスポット統合方針（設計ADR・提出後フェーズ）

- 作成: 2026-12-24（omp）
- 状態: 提案（Acceptedi-mökki: 12/27提出完了後）
- 幹: 現地性 × 出会い × 遡及（ここも崩さない）

## 現状（2026-12-24棚卸し）

| データ源 | 件数 | 座標精度 |
|---|---|---|
| `minyo-radar/src/pwa/data/network.json` | 36 nodes | 混在（kaidou由来） |
| `minyo-radar/src/worker/spots.json` | 7 spots | lat/lng付き（大窪は geocoded） |
| `kaidou-minyou/data/*.json`（5県） | 36 spots | **area 32 / geocoded 4** |
| `zenkoku-seiha/prefectures/`（5県） | 61曲 | 曲データ（座標なし） |

問題: 36スポットのうち32が「市町村レベルの概略（area）」で、到着証明（500m圏判定）に使えない。

## 方針

### 1. 座標の段階を3つに明示（捏造しない原則の拡張）

```
coord: "geocoded"  → lat/lng精度10m級・現地到達判定OK
coord: "area"      → 市町村中心点・「このあたり」表示のみ・到達判定不可
coord: "none"      → 座標未確定・地図に出さない（リストのみ）
```

- `area` は中心点に**丸めて表示しない**。市区町村の形（ポリゴン or ラベル）で表示し、「座標は調査中」と明示。
- 座標の推測補完は禁止。「歌は県内のこの町で歌われていたが、地点は未特定」を正直に出す。

### 2. 正本の参照構造を維持（媒体は疎結合）

```mermaid
flowchart LR
  kaidou[kaidou-minyou<br/>data/*.json<br/>場所の正本] --> radar[minyo-radar<br/>network.json は複製しない<br/>fetchで参照]
  zenkoku[zenkoku-seiha<br/>prefectures/*/songs.json<br/>曲の正本] --> join[spot-songs.json<br/>spot_id × tracks join]
  join --> radar
  gps[実GPSログ<br/>src:"gps"] --> proof[到着proof<br/>srcタグで区別]
  sim[疑似座標<br/>src:"sim"] -.-> proof
```

- `kaidou-minyou` に座標を追加 → `minyo-radar` は fetch。複製を作らない。
- `spot-songs.json` は joinテーブルの正本（spot_id × 曲キー・match: exact/partial/none）。

### 3. 拡張手順（提出後・1月）

1. **既存36スポットのarea→geocoded化**: 石碑・歌碑・会場など「現地目印のある地点」だけ手動確認（地図・文化財DB・現地写真）。目印のないものは area のまま。
2. **47県への骨子生成**: `zenkoku-seiha/prefectures/<県>/songs.json` を残42県分だけ骨子で作成（曲名・出典は公開資料から・`src:"sim"` は付けない＝simは座標のみに適用。曲データは出典付きなら実データ）。
   - **srcタグの適用範囲を明確化**: `src:"sim"` は**疑似GPS座標のみ**。曲名・出典は実在資料から、未確認は `verified: false` を付ける。
3. **GPS座標付きスポットの統合**: spots.json 7件（実GPS済み大窪含む）→ kaidou-minyou の spots と id 命名規則を統一して merge。実GPS proof のある大窪を「参照実装」として精度要件を示す。
4. **スキーマ検証スクリプト**: `kaidou-minyou/scripts/verify-spots.js`（全県×spots×coord_accuracy×tracks参照整合）を追加。

### 4. 受け入れ基準

- [ ] 36→47県で、全スポットに `coord` フィールド（geocoded/area/none）が付く
- [ ] `area` スポットは地図で「このあたり」と分かる表現になり、到達判定対象外になる
- [ ] `spot-songs.json` の match 率が現状18/36から上がる（noneの理由を出典付きで記録）
- [ ] 検証スクリプトで全県データの参照整合が確認できる
- [ ] 実GPS proof（大窪）を含む spots.json が kaidou-minyou 正本に合流している

## 関係文書

- `minyo-radar/docs/01-strategy/udc-opendata-strategy-20261223.md`
- `minyou-projects/docs/registry/repo-map.json`（媒体の正本）
- `bonsai/47 scores/tsuchinbo-47.json`（47県の採点基準・公開度の裏付け）
