---
name: neo-minyo-land
description: 民謡を遊び・歩き・発見する静的バーチャル世界「Neo民謡ランド」。どじょうすくい等のブラウザゲームと楽曲の旅マップを HTML/CSS/JS のみ（ビルド/API 不要）で提供し GitHub Pages で公開する。「neo-minyo-land」「ネオ民謡ランド」「民謡」「どじょうすくい」「歌の地図」「travel map for songs」「min-yoh-abc」などで発動。
---

# Neo民謡ランド

民謡を **遊ぶ・歩く・発見する** ための静的なバーチャル世界。教材(`min-yoh-abc`)と疎結合に保つ。

- 実体: `/home/bons/neo-minyo-land` / GitHub Pages で公開
- 構成: `index.html` + `src/main.js` + `src/style.css`（**ビルド・npm・API・ログイン不要**）

## 現在のコンテンツ

- **どじょうすくい** — 安来節をテーマにしたスマホ対応ブラウザゲーム
- 楽曲の **旅マップ**（travel map for songs）
- クイズ・地図・イベント等を独立コンテンツとして段階追加

## 開発方針

- HTML/CSS/JS の静的ファイルのみで動作
- 教材本体は複製せず、参照リンクや教材 ID で `min-yoh-abc` とつなぐ（疎結合）
- ローカルは `index.html` をブラウザで開くだけ

## 関連

- 教材: `min-yoh-abc`（`bonsai/min-yoh-abc`）
