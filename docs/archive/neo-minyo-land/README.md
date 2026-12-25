# Neo民謡ランド

民謡・民舞・祭り・地域文化に出会うための、複数のアプリを育てるプロジェクトです。

祭りを探す。地域を歩く。唄や踊りを記録する。映像を分析する。自治体の文化施策を調べる。学び、遊び、誰かとつながる。

それぞれのアプリは、独立した目的と体験を持ちます。ひとつの巨大なサービスにまとめるのではなく、必要なところでデータを連携させながら、それぞれを育てていきます。

> **2026-12-23 方針転換**: このリポジトリは**ゲームに特化**します。プロジェクト企画・進行管理・kanban は [bonsai/minyou-projects](https://github.com/bonsai/minyou-projects) が保持します。

## アプリ群

| アプリ | 何をするアプリか | 技術・方針 |
|---|---|---|
| **1919** | 自治体・行政組織・文化施策・自治体の取り組みを調べる | 自治体領域に限定 |
| **matsuri-match** | 祭り・イベントを探し、人・団体・主催者をつなぐ | Python / Django |
| **bondance-test** | VLMで踊りの映像比較・採点を検証する | TypeScript / Mastra |
| **odorahnya** | 民踊・盆踊りの映像・図録から身体運動を復元し、アバター・ロボットへつなぐ研究 | 2D/3D Pose / Motion Reconstruction |
| **minyo-go** | GPS・QRで地域を巡り、スタンプやメダルを集める | Go / SQLite |
| **旅する民謡ゲーム** | 旅を通じて民謡や地域文化に出会う | 既存資産を継続開発 |
| **どじょうすくい** | 安来節を入口に、民謡民舞を遊んで体験する | ブラウザーゲーム |

アプリの一覧・責務・設計原則は [APPS-WORLDVIEW.md](docs/APPS-WORLDVIEW.md) を参照してください。

## odorahnya — UDC 2026 作業仮説

- [UDC作業仮説](docs/odorahnya/UDC-WORKING-HYPOTHESIS.md) — 課題、未解決理由、解決仮説、難所、評価、新しい研究課題
- [研究ロードマップ](docs/odorahnya/RESEARCH-ROADMAP.md) — 先行研究サーベイ、図録復元、権利・プライバシー、精度評価
- [オドラーニア・プロジェクト台帳](docs/odorahnya/PROJECT-INDEX.md) — 関連プロジェクトの役割、入出力、責務境界、研究タスク
- [HTML/SVGプレゼン](docs/odorahnya/udc-working-hypothesis.html) — 12枚の作業仮説スライド。矢印キーで移動、印刷/PDF対応
- [先行研究サーベイ Issue #45](https://github.com/bonsai/neo-minyo-land/issues/45)
- [3D復元精度PoC Issue #46](https://github.com/bonsai/neo-minyo-land/issues/46)
- [図録・振付書復元 Issue #47](https://github.com/bonsai/neo-minyo-land/issues/47)
- [映像オープン度カタログ Issue #44](https://github.com/bonsai/neo-minyo-land/issues/44)

## 開発の考え方

- **アプリが主役。** アプリごとに目的、利用者、体験、運用を定義する。
- **独立して育てる。** 開発・テスト・デプロイをアプリ単位で行える構造を目指す。
- **必要なデータだけ連携する。** 共通IDやデータ契約は、重複を減らし相互利用するために使う。
- **技術は適材適所。** 全アプリを同じ言語・フレームワーク・DBに統一しない。
- **文化の主体は人々。** 行政や特定団体だけでなく、地域住民、伝承者、保存会、学習者、研究者などが参加できる。
- **権利と出典を大切にする。** 著作権・著作隣接権・利用許諾・公開範囲を区別して記録する。

共通文化データの正本はmonorepo内部で管理します。Neon PostgreSQLを共通データの初期方針としつつ、各アプリに同じ保存方式を強制しません。minyo-goのSQLiteはローカル・オフライン用途、JSONLはデータ交換用途です。

## 企画・設計ドキュメント

- [歴史的民謡記録のデータモデル参考](docs/data-model/HISTORICAL-MINYO-DATA-REFERENCE.md) — 国立歴史民俗博物館「日本民謡データベース」の項目・設計思想を参考にした記録モデル
- [アプリ群の世界観](docs/APPS-WORLDVIEW.md) — アプリ中心のプロダクト方針
- [Apps MRD](docs/PLATFORM-MRD.md) — アプリ群全体の市場要求と価値
- [民謡民舞研究企画書](docs/RESEARCH-PLAN.md) — 研究企画の親文書
- [旅する民謡ゲーム MRD](docs/MRD.md) — 個別アプリの要件

教材・出版物は [min-yoh-abc](https://github.com/bonsai/min-yoh-abc) 側で管理し、ランド側には教材そのものを複製せず、必要に応じて参照リンクや教材IDでつなぎます。

## ローカルで試す

既存の静的コンテンツは、各ディレクトリの案内に従ってブラウザーで試せます。
