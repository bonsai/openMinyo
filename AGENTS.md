# AGENTS.md — openMinyo 作業規約

## 表記（2026-12-22 確定・今後も不使用）

- **「オープン民謡」は使用しない**。正表記は **「オープンミンヨウ」**
- 対象は人間向けテキスト全般（README・docs・HTML・issue 本文・commit message）。コード識別子（`openMinyo` repo名・変数名）とファイル名は変更しない
- 迷ったら「オープンミンヨウコトハジメ」（副題）の系列に合わせる

## 役割

- この repo は **企画管理ハブ**。実装は各 repo（minyo-radar / minyo-quest / minyo-sugoroku / minyo-db）で行う
- `demo/` は UDC2026 提出用の凍結スナップショット。提出後に削除＋URLリダイレクト予定

## 構造

- `docs/registry/repo-map.json` — 登録簿の正本（機械可読）
- `docs/registry/related-spec.md` — RELATED.md / related.json の仕様
- `docs/kanban/` — 進行管理ビュー（board / dashboard / timeline）
- `index.html` — コンテンツハブ（ローカル file:/// リンク含む）
