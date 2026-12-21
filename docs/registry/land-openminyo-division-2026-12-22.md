# ランド × オープンミンヨュ棲み分け・疎結合提案（2026-12-22）

> **問題**: `bonsai/neo-minyo-land`（ランド）と `bonsai/openMinyo`（オープンミンヨュ）が「monorepo の主体管理」を申し出て競合している。
> **解決**: 境界を明示し、重複を解消し、疎結合を維持する。

## 1. 競合の実態

| 項目 | neo-minyo-land（ランド） | openMinyo（オープンミンヨュ） |
|---|---|---|
| **自己申告** | `RELATED.md`: 「ハブ ― 民謡全体の台帳・アプリ群・研究。4repoの登録簿（repo-map）と共有契約の正本置き場」 | `README.md`: 「ハブ repo。企画管理・登録簿の正本。実装は各 repo」 |
| **実態** | monorepo（7アプリ群＋研究＋データ）。`docs/repo-map.md` は「登録簿は移転しました」と記載するが `RELATED.md`/`related.json` は古いハブ主張のまま | ハブ専用。`docs/registry/repo-map.json` が正本。`demo/` は凍結例外 |
| **登録簿** | `docs/repo-map.json`（旧4repo版・移転ポインタ） | `docs/registry/repo-map.json`（現行14repo版・正本） |
| **契約** | `related.json` は旧スキーマ（v1 未対応） | `related-spec.md` が v1 スキーマの正本 |
| **アプリ** | 7アプリ群（1919/matsuri-match/bondance-test/odorahnya/minyo-go/旅する民謡ゲーム/どじょうすくい） | 実装なし（demo/ は凍結） |
| **研究** | `docs/research/`・`docs/STRATEGY.md`・`SCORECARD.md` | `docs/research/`・`docs/plan/`・`docs/udc2026/` |

## 2. 境界の提案（棲み分け）

### openMinyo（オープンミンヨュ）= 傘・進行層
- **役割**: 企画管理・登録簿・契約・提案・UDC 提出実証
- **正本**: `docs/registry/repo-map.json`・`docs/registry/related-spec.md`・`docs/proposal/`・`docs/udc2026/`
- **持たないもの**: 実装・アプリ・データ正本・研究の器
- **口癖**: 「進行管理に徹する」

### neo-minyo-land（ランド）= アプリ群の孵化＋研究の器（monorepo）
- **役割**: アプリの開発・研究・データの実験場。公開単位に育ったら独立 repo へ卒業
- **正本**: `docs/APPS-WORLDVIEW.md`・`docs/STRATEGY.md`・`docs/research/`・`odorahnya/`（ポーズ抽出）
- **持たないもの**: 登録簿・契約仕様・企画の正本（openMinyo に参照のみ）
- **口癖**: 「育てて、デプロイして、卒業させる」

### 境界の明確化

| ものごと | 正本 | 備考 |
|---|---|---|
| 登録簿（repo-map） | **openMinyo** `docs/registry/repo-map.json` | ランドの `docs/repo-map.*` は移転ポインタ1枚に |
| 契約仕様（related-spec） | **openMinyo** `docs/registry/related-spec.md` | ランドの `related.json` は v1 スキーマに更新 |
| 企画・提案 | **openMinyo** `docs/proposal/`・`docs/plan/` | ランドの `docs/STRATEGY.md` は研究・事業計画として残す |
| UDC 提出実証 | **openMinyo** `docs/udc2026/` | ランドは提出対象外 |
| アプリ開発 | **ランド** `*/`（各アプリ dir） | 公開単位で独立 repo へ卒業 |
| 研究・文献 | **ランド** `docs/research/` | openMinyo は提案書から参照のみ |
| ポーズ抽出 | **ランド** `odorahnya/` | 派生成果は `outputs/<run>/` に。正本は zenkoku-seiha |
| 自治体データ | **1919** | ランドの `1919/` は統合 or 参照に |
| 共通文化データ | **minyo-db**（予定） | ランドの `data/`・`songs/` は minyo-db へ移行 or 参照 |

## 3. 重複・怪しいところチェック

| 重複候補 | 実態 | 判定 | 解消提案 |
|---|---|---|---|
| **登録簿** | ランド `docs/repo-map.json`（旧4repo）vs openMinyo `docs/registry/repo-map.json`（現行14repo） | ❌ 二重管理 | ランドの `docs/repo-map.*` を「移転ポインタ1枚」に置き換え。openMinyo を唯一の正本に |
| **ハブ主張** | ランド `RELATED.md`/`related.json` が「ハブ・登録簿の正本」と宣言 vs openMinyo `README.md` が「ハブ repo」 | ❌ 矛盾 | ランドの `RELATED.md` を「アプリ群の孵化＋研究の器（monorepo）」に修正。`related.json` を v1 スキーマに更新（#65 で対応中） |
| **研究ドキュメント** | ランド `docs/research/` vs openMinyo `docs/research/` | ⚠️ 分裂 | canon_policy「過程は monorepo」に従い、ランドに集約。openMinyo は提案書から参照のみ |
| **自治体データ** | ランド `1919/` vs `bonsai/1919` | ⚠️ 重複の可能性 | ランドの `1919/` を `bonsai/1919` へ統合 or 参照に。正本は `bonsai/1919` |
| **共通文化データ** | ランド `data/`・`songs/` vs `minyo-db`（予定） | ⚠️ 移行先未定 | ランドのデータを `minyo-db` へ移行 or 参照に。minyo-db が正本になるまでランドが保持 |
| **アプリ** | ランド `minyo-go`・`旅する民謡ゲーム` vs `minyo-radar`/`minyo-quest`/`minyo-sugoroku` | ⚠️ 機能重複 | ランドのアプリは「孵化中」として扱い、公開単位で独立 repo へ卒業。既存 repo との統合は #115 で判断 |
| **音声ナビ** | ランド `radio/` vs `kaidou-minyou:voice-navi.html` vs `minyo-radar:scouter.html` | ⚠️ 三重複 | `kaidou-minyou` を正本に。ランドの `radio/` は参照 or 統合。minyo-radar は入口リンクのみ |
| **ボーンデータ** | ランド `odorahnya/`（抽出）vs `zenkoku-seiha:bone/*`（正本） | ✅ 分離済み | odorahnya は派生成果を `outputs/<run>/` に置き、正本は zenkoku-seiha のみ。複製しない |
| **出版** | ランド `zine/` vs `min-yoh-abc`/`azemichi`/`takarabune` | ⚠️ 重複の可能性 | ランドの `zine/` は教材 ID で参照のみ。出版物の正本は各出版 repo |

## 4. 解消提案（実行順）

### P0（今週・12/27まで）— 提出前の契約修正のみ
- [ ] ランド `RELATED.md` の役割を「ハブ」→「アプリ群の孵化＋研究の器（monorepo）」に修正（#65）
- [ ] ランド `related.json` を v1 スキーマに更新（#65）
- [ ] ランド `docs/repo-map.md` を「移転ポインタ1枚」に置き換え（openMinyo `docs/registry/repo-map.json` へのリンクのみ）
- [ ] openMinyo `repo-map.json` の `neo-minyo-land` の role を「デプロイ特化」→「アプリ群の孵化＋研究の器（monorepo）」に修正

### P1（12/28〜）— ファイル移動・統合
- [ ] ランド `docs/research/` を openMinyo `docs/research/` へ集約 or ランドに残して openMinyo は参照に
- [ ] ランド `1919/` を `bonsai/1919` へ統合 or 参照に
- [ ] ランド `data/`・`songs/` を `minyo-db` へ移行計画（minyo-db が正本になるまでランドが保持）
- [ ] ランド `zine/` を教材 ID で参照のみに（出版物は複製しない）
- [ ] ランド `radio/` を `kaidou-minyou:voice-navi.html` へ統合 or 参照に

### P2（1月〜）— アプリの卒業
- [ ] ランドの7アプリを「独立 repo 化」「既存 repo 統合」「廃止/アーカイブ」に分類（#115）
- [ ] 公開単位で独立 repo へ卒業（minyo-radar が前例）
- [ ] `odorahnya` の権利ゲートを維持しつつ、ポーズ抽出の正本を zenkoku-seiha に一本化

## 5. 疎結合の原則（再確認）

- **正本はものごとに1つ**: 場所=kaidou-minyou、曲と動き=zenkoku-seiha、自治体=1919、協力者=openMinyo-collaborators、登録簿=openMinyo、契約仕様=openMinyo
- **repo 間はコード import しない**: `related.json` v1 / `repo-map.json` の契約のみ
- **デプロイ単位は独立 repo**: ランドのアプリは育ったら卒業
- **monorepo は「過程の器」**: 公開物は独立 repo、過程（研究・実験）はランドに残す

## 6. 結論

- **ランド** = アプリ群の孵化＋研究の器（monorepo）。登録簿・契約・企画は持たない
- **オープンミンヨュ** = 傘・進行層。登録簿・契約・企画・UDC 提出実証を持つ。実装は持たない
- **競合の解消**: ランドの `RELATED.md`/`related.json` を v1 スキーマに更新し、役割を「monorepo」に修正。登録簿の正本は openMinyo に一本化
- **重複の解消**: 研究ドキュメント・自治体データ・共通文化データ・音声ナビ・出版物の正本を明確化し、ランドは参照または移行先へ

## 関連

- #65（ランドの契約修正・P0）
- #108（3repo 再配置計画・P1）
- #109（疎結合再配置 R1-R7）
- #115（ランド解体計画）
- `docs/registry/repo-overlap-check-2026-12-22.md`
- `docs/registry/repo-personas.md`
- `docs/registry/repo-clusters-2026-12-22.md`（minyo-db）
