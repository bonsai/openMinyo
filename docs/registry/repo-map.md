# 民謡 repo 登録簿（repo-map）

各repoは疎結合でつながる。コードはimportし合わず、共有するのはこの契約とリンクだけ。
この文書と `repo-map.json` が登録簿と共有契約の正本。各repoの `RELATED.md` / `related.json` はここを参照する。
レイヤー構造とデータの川の俯瞰は [ecosystem.md](../design/ecosystem.md)、RELATED の形式は [related-spec.md](related-spec.md)。

## 役割分担

| repo | 役割 | 公開データの所在 |
|---|---|---|
| [bonsai/openMinyo](https://github.com/bonsai/openMinyo) | ハブ ― 計画・設計・登録簿（この repo）。登録簿と共有契約の正本置き場 | docs/registry/repo-map.json（登録簿＋契約の正本）、docs/（企画・設計ドキュメント群） |
| [bonsai/neo-minyo-land](https://github.com/bonsai/neo-minyo-land) | デプロイ特化 ― ツールと公開物の実働置き場 | docs/contents.md（モノレポ目録） |
| [bonsai/kaidou-minyou](https://github.com/bonsai/kaidou-minyou) | 場所 ― 民謡スポットと街道ルートのデータ（データの正本）、音声ナビ | data/<県スラッグ>.json（spots: id/lat/lng/coord_accuracy、routes） |
| [bonsai/minyo-radar](https://github.com/bonsai/minyo-radar) | アプリ ― 民謡レーダー本体（公式）。レーダー表示のアプリ | 公式ページ https://bonsai.github.io/minyo-radar/ 、アプリはスポットデータを kaidou-minyou の data/*.json 参照 |
| [bonsai/zenkoku-seiha](https://github.com/bonsai/zenkoku-seiha) | 曲と動き ― 県ごとの民謡プレイリスト・音源、紙の振付図から起こすボーンデータ | prefectures/<県スラッグ>/songs.json（tracks）、bone/<曲スラッグ>/poses.json（ボーンデータ） |
| [bonsai/1919](https://github.com/bonsai/1919) | 自治体データ基盤 ― 自治体・地域通信簿 | 自治体マスター |
| [bonsai/openMinyo-collaborators](https://github.com/bonsai/openMinyo-collaborators) | 協力者データ（private） | 団体・個人の2層 |
| [bonsai/takarabune](https://github.com/bonsai/takarabune) | 出版 ― 宝船（民謡を遊ぶ、private） | proposal.md |
| [bonsai/minyou-de-yoisho](https://github.com/bonsai/minyou-de-yoisho) | 聞く ― ポッドキャスト「民謡でよいしょー」（private） | proposal.md |
| [bonsai/psyche-effect](https://github.com/bonsai/psyche-effect) | 見る ― サイケ民謡・動画エフェクト | works/psyche-minyo/ |
| [bonsai/min-yoh-abc](https://github.com/bonsai/min-yoh-abc) | 出版 ― ZINE MIN'YO ABC 本誌・号外レシート・教材コンテンツの monorepo（正本） | zine/zine-data.json（本誌データ）、receipt/（号外）、content/（教材・原稿） |
| [bonsai/azemichi](https://github.com/bonsai/azemichi) | 出版 ― レシート民謡ジン『畦道 azemichi』（民謡を掘る）の正本（private、旧 bonsai/takarabune から改題・改名） | a00/manuscript.json（T0原稿正本）、a00/paper.svg、a00/azemichi-winter.md。実物は Dropbox /azemichi/a00/ |

## 共有契約（最小限）

1. コードは import し合わない。サブモジュール化もしない。共有するのは契約（キーと形式の取り決め）とリンクだけ。
2. 都道府県キー：JISコード（JIS X 0401、2桁ゼロ詰め文字列）＋都道府県名。repo内のファイル名・ID接頭辞は各repoの既存流儀（ローマ字スラッグ）を変えず、対応は repo-map の prefectures 表で引く。
3. 相互参照の形式：『<repo名>:<そのrepo内のIDまたはパス>』。例：kaidou-minyou:wakayama-kushimoto、zenkoku-seiha:bone/kainan-kouta、min-yoh-abc:zine/zine-data.json。IDの命名は各repoに委ね、他repoは押し付けない。
4. ボーンデータの正本は zenkoku-seiha の bone/<曲スラッグ>/poses.json。形式定義（関節13点・bones・座標系）は poses.json 自身が持ち、他repoは参照のみで複製しない。
5. データ形式を変えたrepoは自repo内で版を管理し、ハブの repo-map の該当行を更新する。

## 都道府県キー対応表（抜粋：データのある県）

| JIS | 県名 | kaidou-minyou | zenkoku-seiha |
|---|---|---|---|
| 01 | 北海道 | ― | prefectures/hokkaido/ |
| 23 | 愛知県 | ― | prefectures/aichi/ |
| 24 | 三重県 | data/mie.json | ― |
| 27 | 大阪府 | data/osaka.json | prefectures/osaka/ |
| 29 | 奈良県 | data/nara.json | prefectures/nara/ |
| 30 | 和歌山県 | data/wakayama.json | prefectures/wakayama/ |
| 36 | 徳島県 | data/tokushima.json | ― |

## 相互参照の例

- スポット→曲： `kaidou-minyou:wakayama-kushimoto`（串本のスポット）に対応する曲は `zenkoku-seiha:prefectures/wakayama/songs.json` の串本節
- 紙→ボーン： `zenkoku-seiha:bone/kainan-kouta`（海南小唄のボーンデータ、poses.json）
- 出版： `min-yoh-abc:zine/zine-data.json`（ZINE本誌のデータ）

## 正本（キャノン）の置き方の基準（2026-12-01 決定）

- **正本は repo 単位ではなく、ものごと単位で1つ。** どの repo が何の正本かは、この repo-map が台帳として持つ。
- **切り分けの物差しはデプロイ。** リリース・デプロイするもの（アプリ・公開物）は独立 repo にし、育てる過程のもの（研究・素材・実験）はモノレポ neo-minyo-land に置く。過程のものを分けると散乱のほうが勝つ。
- **repo をまたいでコードをコピーしない**（二重更新をしない）。共有は契約（データ形式と参照形式）だけ。同じ処理が要る場合は片方が正本を持ち、もう片方はその出力（データ）を使う。
- **窓口は Muse だけ**にし、台帳（repo-map と contents.md）の最新化は Muse が担う。diff は GitHub で常に見える状態にする。

## 登録簿の移転（2026-12-01）
登録簿の正本は bonsai/neo-minyo-land から、この **bonsai/openMinyo** へ移りました。あわせて neo-minyo-land はデプロイ特化（ツールと公開物の実働置き場）に寄せます。
