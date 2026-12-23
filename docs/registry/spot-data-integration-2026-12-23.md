# 民謡スポット統合カタログ（2026-12-23）

> 状態: 棚卸し・統合設計。12/27 UDC提出前は既存データの移管・大規模変換を行わず、正本候補・重複・不足・利用条件を明確にする。

## 1. 結論

「和歌山50 + 奈良・大阪36 + 全国10」をそのまま足して96件の独立スポットとして扱ってはいけない。現行リポジトリの実体は次のとおり。

| セット | 現物・場所 | 件数 | 判定 |
|---|---|---:|---|
| 和歌山50 | `bonsai/neo-minyo-land/data/sources/wakayama-pref-archive/minyo-index.jsonl` | 50 | 和歌山県文化情報アーカイブ由来の索引。出典URL・旧/現市町村・権利状態を保持 |
| レーダー3府県 | `bonsai/minyo-radar/src/pwa/data/minyo-3pref.geojson` | 65 | 和歌山50相当 + 奈良8 + 大阪7。和歌山50との重複を含む |
| 街道民謡 | `bonsai/kaidou-minyou/data/nara.json` + `data/osaka.json` + `data/wakayama.json` | 21 | 奈良8 + 大阪7 + 和歌山6。36件セットとは同一ではない |
| scouter/navi埋込セット | `bonsai/minyo-radar/src/pwa/scouter.html` | 36 | 奈良8 + 和歌山7 + 大阪7 + 徳島7 + 三重7。Nara/Osakaだけの36件ではない。IDなしの埋込レコードを含む |
| 全国ピンポイント体験 | `bonsai/minyo-radar/src/pwa/data/pinpoint-bon-odori.geojson` / `pinpoint-bon-odori.json` | 6 | 河内音頭・おてもやん・江差節・安来節・江州音頭・北海盆唄。全国10件の現物は未特定 |
| minyo-go候補 | `bonsai/minyo-go/spots-candidates.json` | 30 | 和歌山・奈良・大阪各10。座標未確定の候補であり、全国10スポットではない |
| minyo-go確認候補 | `bonsai/minyo-go/spots-verified.json` | 16 | 和歌山4・奈良3・大阪9。歌碑・文化施設等の候補。全件 safe check-in point 未確定 |

### 注意すべき重複・混同

- `minyo-3pref.geojson` の65件は和歌山50件と別の65件ではない。
- scouterの36件は5府県にまたがる。現行36件を「奈良・大阪36件」として扱わない。
- `kaidou-minyou` のJSONファイル3県合計21件は、scouterの36件とは別スナップショット。
- 全国ピンポイント体験は現物6件。10件セットの出典・ファイル・版は未特定なので、6件を10件に水増ししない。
- `minyo-go` の候補30件・確認候補16件は、民謡スポットセットとは別の歌碑/施設候補レイヤーとして扱う。

## 2. データ正本と役割

- 企画・進捗・データレジストリ: `bonsai/minyou-projects`
- 和歌山50件の出典索引: `bonsai/neo-minyo-land` の `minyo-index.jsonl`
- 現行レーダー表示データ: `bonsai/minyo-radar` のGeoJSON
- 街道・経路と民謡の関係: `bonsai/kaidou-minyou`
- 歌碑・安全なチェックイン候補: `bonsai/minyo-go`
- 民謡通信簿の自治体連絡先230レコード: `bonsai/minyo-report-card-db`。スポットDBとは別エンティティで、自治体コードを介して後から関連づける。

ADR-005 / ADR-007 は、詳細DBを分離し構造化JSONとGeoJSONを併用する提案。12/27までは既存データの大規模移管・変換を行わない方針を維持する。なおADR記載の `minyou-db` と、既存repo `minyo-db` は名前が異なる。後者のREADMEは現在repo類似度分析DBを説明しており、民謡スポットDBとして使える状態ではない。移行先repo名を先に確定する。

## 3. 統合方式

これは単純な自然結合ではなく、**全件保持の外部和集合（full outer union）＋照合表（crosswalk）** とする。

1. 各入力レコードを `source_dataset`・`source_record_id`・`source_file` とともに保持する。
2. 既存IDが同じ場合だけ自動一致候補とする。IDがないscouter埋込データは、曲名・地域・自治体・座標を用いて照合候補を作る。
3. 曲名が同じでも異なる伝承地・異唱・異なる芸能であれば別スポットを維持する。
4. 一致が確定しないレコードは統合せず、`match_status: unresolved` として両方残す。
5. 元レコードは削除せず、正規化レコードから元データへ戻れるようにする。

## 4. 共通レコード案

| フィールド | 用途 |
|---|---|
| `spot_id` | 正規化後の安定ID |
| `source_dataset` / `source_record_id` | 入力セットと元ID |
| `song.title` / `song.aliases` | 曲名・異称 |
| `topic` | 大分類: minyo / minyo-dance / folk-performance / local-song / song-monument |
| `category` | 労働歌・子守唄・舟歌・盆踊り・神事歌など |
| `tags[]` | 複数の検索タグ。制御語彙と自由タグを区別 |
| `location.prefecture` / `municipality` / `historical_municipality` | 現行・旧自治体 |
| `location.coordinates` / `accuracy` / `radius_m` | 座標と精度 |
| `route_ids[]` | 街道・巡回ルートとの関係 |
| `marker` | 石碑・銅像・案内板・場所の目印 |
| `sources[]` | 出典URL・資料名・確認日 |
| `rights_status` | 音源・歌詞等の権利状態 |
| `evidence_status` | official / secondary / archive-index / unverified |
| `field_status` | desk-reviewed / gps-tested / field-verified |
| `match_status` / `related_spot_ids[]` | 重複照合の状態・関連スポット |

## 5. topic・タブ・タグの使い分け

- **topic** はデータの意味分類。例: 民謡、民踊、民俗芸能、ご当地歌謡、歌碑・歌碑群。
- **category** は唄の性格・演目分類。例: 労働歌、子守唄、舟歌、盆踊り、神事歌。
- **tags** は横断検索用。例: `region:kinki`、`pref:wakayama`、`route:kumano-kodo`、`theme:agriculture`、`evidence:official`、`coord:area`、`rights:pending`、`marker:stone`。
- **tabs** はUIの表示ビューとして別管理する。レコードに画面都合のタブ名を埋め込まない。topic・都道府県・街道・category・検証状態からタブ/フィルタを生成する。
- 画面ビューの初期案: 「すべて」「民謡」「民踊・芸能」「歌碑・場所」「都道府県」「街道」「要確認」。

## 6. 利用可能状態の定義

- 座標が `area` / `region` のレコードは検索・一覧・地図の概略表示には使えるが、到着判定や実地ナビの目的地には使わない。
- `point` 相当の位置、marker種別、出典、公開利用条件が確認できてから現地ナビ候補に昇格する。
- 音源の権利未解決は再配布・自動再生しない。外部リンクのみ。
- 欠損値は空欄/nullのまま残し、推測で埋めない。
- シミュレーション、実GPS、現地確認の証拠を混ぜない。

## 7. 未解決ブロッカー

1. ユーザーが指定した「全国10地点」セットの正本ファイル/リポジトリが未特定。現行radarの全国ピンポイントセットは6件。
2. 「奈良・大阪36地点」という説明と、scouter実データ（5府県36件）が一致しない。どちらを指すかをデータ元で確定する。
3. 36件セットは埋込データでIDがない。正本ファイルからの抽出とID付与が必要。
4. `minyo-3pref.geojson` 65件と和歌山50件の対応関係をレコード単位で照合する。
5. 移行先DB repo名を `minyo-db` / `minyou-db` のどちらにするか決める。既存 `minyo-db` は現時点でスポットDBではない。

## 8. 受入条件

- [ ] 入力セットごとの件数・版・SHA・出典を記録
- [ ] 50 / 36 / 全国セットの全レコードを原文保持で取り込む
- [ ] 重複候補・一致確定・未照合を区別し、件数が説明できる
- [ ] 全レコードにtopic、category、tags、evidence_status、rights_status、coord accuracyを付与（不明はunknown）
- [ ] topic/region/category/status別のタブ・検索ビューを生成できる
- [ ] JSON Schema検証と重複・欠損レポートを実行できる
- [ ] radar用GeoJSONを生成できるが、元データを上書きしない
- [ ] 現地ナビ利用可否を `field_status` と座標精度で制御できる

## Sources

- [和歌山50索引](https://github.com/bonsai/neo-minyo-land/blob/main/data/sources/wakayama-pref-archive/minyo-index.jsonl)
- [3府県65件](https://github.com/bonsai/minyo-radar/blob/main/src/pwa/data/minyo-3pref.geojson)
- [街道民謡・奈良](https://github.com/bonsai/kaidou-minyou/blob/main/data/nara.json)
- [街道民謡・大阪](https://github.com/bonsai/kaidou-minyou/blob/main/data/osaka.json)
- [街道民謡・和歌山](https://github.com/bonsai/kaidou-minyou/blob/main/data/wakayama.json)
- [scouter 36件](https://github.com/bonsai/minyo-radar/blob/main/src/pwa/scouter.html)
- [全国ピンポイント6件](https://github.com/bonsai/minyo-radar/blob/main/src/pwa/data/pinpoint-bon-odori.geojson)
- [minyo-go 候補30件](https://github.com/bonsai/minyo-go/blob/main/spots-candidates.json)
- [minyo-go 確認候補16件](https://github.com/bonsai/minyo-go/blob/main/spots-verified.json)
- [minyo-radar ADR-005](https://github.com/bonsai/minyo-radar/blob/main/docs/00-adr/ADR-005-minyou-db-repository.md)
- [minyo-radar ADR-007](https://github.com/bonsai/minyo-radar/blob/main/docs/00-adr/ADR-007-data-json-schema.md)
