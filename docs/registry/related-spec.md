# RELATED.md / related.json 仕様 ― repo 間接続の標準形

> エコシステムの各 repo が置く「つながりの宣言ファイル」の仕様。正本の登録簿は bonsai/openMinyo の docs/registry/repo-map.json。本書は各repoがそれを参照するための形を定める。
> 更新：2026-12-08

## 原則

- 各repoは `RELATED.md`（人間用）と `related.json`（機械可読）をルートに置く
- 内容は**宣言だけ**。実体（コード・データ）は動かさない。import もサブモジュールもしない
- 参照はすべて『<repo名>:<そのrepo内のIDまたはパス>』形式（例：`zenkoku-seiha:bone/kainan-kouta`）
- ハブ（bonsai/openMinyo）の repo-map は、各repoの RELATED を集約して見る台帳。値の二重管理はしない

## related.json の形式

```json
{
  "version": 1,
  "repo": "bonsai/<repo名>",
  "hub": "bonsai/openMinyo",
  "hub_map": "https://github.com/bonsai/openMinyo/blob/main/docs/registry/repo-map.json",
  "role": "repo-map の role 行と同じ1行",
  "canon": [
    "このrepoが正本を持つものごと（例: bone/<曲スラッグ>/poses.json）"
  ],
  "uses": [
    { "ref": "kaidou-minyou:data/wakayama.json", "for": "スポット表示" }
  ],
  "used_by": [
    { "ref": "minyo-radar:app.html", "for": "レーダー表示" }
  ]
}
```

| キー | 必須 | 意味 |
|---|---|---|
| version | ○ | この形式の版。現在 1 |
| repo | ○ | 自repo名 |
| hub | ○ | 常に `bonsai/openMinyo` |
| hub_map | ○ | ハブ登録簿への URL |
| role | ○ | repo-map の該当行と同じ役割の1行 |
| canon | ○ | 自repoが正本を持つものごとのリスト（空も可） |
| uses | ― | 自repoが参照する他repoの正本（ref＋for） |
| used_by | ― | 自repoの正本を参照してくる他repo（ref＋for）。分かる範囲でよい |

## RELATED.md の形式

```markdown
# RELATED ― <repo名>

ハブ: bonsai/openMinyo（登録簿: docs/registry/repo-map.json）
役割: <role の1行>

## このrepoの正本
- <ものごと: パス>

## 参照する正本（uses）
- `kaidou-minyou:data/wakayama.json` ― スポット表示に使う

## 参照される（used_by）
- `minyo-radar:app.html` ― レーダー表示

## 機械可読
- related.json
```

## 記入例（bonsai/zenkoku-seiha の場合）

```json
{
  "version": 1,
  "repo": "bonsai/zenkoku-seiha",
  "hub": "bonsai/openMinyo",
  "hub_map": "https://github.com/bonsai/openMinyo/blob/main/docs/registry/repo-map.json",
  "role": "曲と動き ― 県ごとの民謡プレイリスト・音源、紙の振付図から起こすボーンデータ",
  "canon": [
    "prefectures/<県スラッグ>/songs.json",
    "bone/<曲スラッグ>/poses.json"
  ],
  "uses": [],
  "used_by": [
    { "ref": "minyo-radar:app.html", "for": "レーダーの曲再生" },
    { "ref": "psyche-effect:works/psyche-minyo/", "for": "サイケ民謡の元データ" },
    { "ref": "kaidou-minyou:data/spot-songs.json", "for": "スポット×曲の接続" }
  ]
}
```

## 展開の手順

1. 各repoのルートに `RELATED.md` と `related.json` を追加（テンプレを埋めるだけ）
2. `canon` は repo-map.json の `public_data` / `note` から写す
3. `uses` / `used_by` は repo-map の相互参照の例と connections.md の川から拾う
4. ハブの repo-map は更新不要（RELATED は repo-map を参照する側のファイル）
