# Box open-minyo メタデータ目録

- 取得日: 2026-12-06
- 出典: Box `open-minyo` フォルダ（id: 444523365179）。TOY の `C:\Users\dance\Box\open-minyo` に対応。
- 正本: 実物は Box。GitHub には目録のみ置く（大きなメディア実物は入れない）。
- 目録: `box-open-minyo-catalog.jsonl`（24件 = フォルダ5 + ファイル19、合計 51,483,274 bytes）。2026-12-06 21:58 再確認で更新

## 内訳

| 種類 | 件数 | 内容 |
|---|---:|---|
| フォルダ | 5 | `お手紙`、`和歌山海南`、`ゲーム`、`画像`（空）、`音源`（空） |
| 画像 | 16 | `和歌山海南/IMG_20261126_*.jpg` 14件、生成画像 jpg 1件、七福神企画書 png 1件 |
| 音声 | 1 | `ゲーム/kokirikofes.mp3`（ルートから移動） |
| テキスト | 2 | `README.md`（929 bytes、フォルダ構成と整理メモ）、`お手紙/お手紙_2026-12-06.md`（1,131 bytes） |

## 構造化スキーマ（JSONL 1行 = 1件）

`path` / `box_id` / `type` / `name` / `extension` / `kind`（text・image・audio）/ `size_bytes` / `sha1` / `created_at` / `modified_at` / `source` / `canonical` / `gh_policy`

## 注意

- テキスト層は README.md とお手紙の2件。bonsai/openMinyo は public repo のため、私的なお手紙の本文は push せず目録のみに留めた。
- 画像・音声の実物は Box が正本で、GitHub には入れていない。

## 2026-12-06 夜の整理

- Box `open-minyo/` に `README.md` と `ゲーム/`・`画像/`・`音源/` が追加され、`kokirikofes.mp3` は `ゲーム/` へ移動済み。
- 旧表記 `openminyou/`（id: 444509603238）は再確認でも空の `minyoGame/` のみで変化なし。目録は `box-openminyou-catalog.jsonl`、削除はしない。
- 実物は Box が正本、GitHub には目録のみマージする。
