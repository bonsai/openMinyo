# 関連repo（RELATED） ― bonsai/neo-minyo-land

自repoの役割：**ハブ ― 民謡全体の台帳・アプリ群・研究。4repoの登録簿（repo-map）と共有契約の正本置き場**

4repoは疎結合。コードはimportし合わず、共有するのは契約とリンクだけ。
登録簿と共有契約の正本はハブの [neo-minyo-land/docs/repo-map.md](https://github.com/bonsai/neo-minyo-land/blob/main/docs/repo-map.md)（機械可読版 repo-map.json）。

## 4repoの役割分担

| repo | 役割 |
|---|---|
| **bonsai/neo-minyo-land（自repo）** | ハブ ― 民謡全体の台帳・アプリ群・研究。4repoの登録簿（repo-map）と共有契約の正本置き場 |
| [bonsai/kaidou-minyou](https://github.com/bonsai/kaidou-minyou) | 場所 ― 民謡スポットと街道ルートのデータ、民謡レーダー（位置ゲーム）アプリ ― 場所のデータとレーダーアプリはあちらが正本 |
| [bonsai/zenkoku-seiha](https://github.com/bonsai/zenkoku-seiha) | 曲と動き ― 県ごとの民謡プレイリスト・音源、紙の振付図から起こすボーンデータ ― 県ごとの曲・音源・ボーンデータはあちらが正本 |
| [bonsai/min-yoh-abc](https://github.com/bonsai/min-yoh-abc) | 出版 ― ZINE MIN'YO ABC 本誌・号外レシート・教材コンテンツの monorepo（正本） ― 出版物（ZINE・教材）の正本はこちらではなくあちら |

## 共有契約の要約

- コードは import し合わない。サブモジュール化もしない。共有するのは契約（キーと形式の取り決め）とリンクだけ。
- 都道府県キー：JISコード（JIS X 0401、2桁ゼロ詰め文字列）＋都道府県名。repo内のファイル名・ID接頭辞は各repoの既存流儀（ローマ字スラッグ）を変えず、対応は repo-map の prefectures 表で引く。
- 相互参照の形式：『<repo名>:<そのrepo内のIDまたはパス>』。例：kaidou-minyou:wakayama-kushimoto、zenkoku-seiha:bone/kainan-kouta、min-yoh-abc:zine/zine-data.json。IDの命名は各repoに委ね、他repoは押し付けない。
- ボーンデータの正本は zenkoku-seiha の bone/<曲スラッグ>/poses.json。形式定義（関節13点・bones・座標系）は poses.json 自身が持ち、他repoは参照のみで複製しない。
- データ形式を変えたrepoは自repo内で版を管理し、ハブの repo-map の該当行を更新する。

## 自repoの公開データ

- docs/repo-map.json（登録簿＋契約の正本）、docs/（企画・研究ドキュメント群）
