# repo 重なり・疎結合チェック（2026-12-22）

> `repo-map.json` の 14 repo について、**役割の重なり**と**疎結合度**を点検。スコアは `docs/team/scoring/repos-scored.json`（関連度スコア・300件調査）を参照。

## 疎結合チェック（契約違反の有無）

| repo | 正本として持つもの | 他 repo を参照するもの | 判定 |
|---|---|---|---|
| openMinyo | repo-map・関連仕様・提案・実証 | — | ✅ ハブ（実装を持たない・demo/ は凍結例外） |
| neo-minyo-land | odorahnya 抽出・7アプリ群・研究 | `zenkoku-seiha:bone/*`・1919 | ⚠️ monorepo とハブの境界が曖昧（#108 で指摘済み・P1 で整理予定） |
| kaidou-minyou | 場所（スポット・ルート・音声ナビ） | — | ✅ 場所の正本 |
| zenkoku-seiha | 曲と動き（音源・ボーン poses.json） | — | ✅ 曲と動きの正本 |
| min-yoh-abc | ZINE 本誌・号外・教材 | — | ✅ 出版の正本 |
| azemichi | レシートジン『畦道』T0〜T4 | — | ✅ 出版の正本（private） |
| minyo-radar | レーダー UI・PWA/APK・ADR | `kaidou-minyou`・`zenkoku-seiha` | ✅ アプリの正本・データは参照のみ |
| 1919 | 自治体マスター・通信簿 | — | ✅ 自治体の正本 |
| openMinyo-collaborators | 協力者（団体・個人） | — | ✅ 協力者の正本 |
| takarabune | 宝船 zine | — | ✅ 出版の正本（azemichi と別ブランド） |
| minyou-de-yoisho | ポッドキャスト企画 | — | ✅ 聞くの正本（private） |
| psyche-effect | サイケ民謡映像 | `zenkoku-seiha:bone/*` | ✅ 見るの正本・ボーンは参照 |
| minyo-quest | クエスト UI | 暫定スナップショット（要 minyo-db 切替） | ⚠️ データ参照が暫定（#114 で整理中） |
| minyo-db | 共通文化データ（予定） | — | ⏳ 空 repo・正本切替待ち |

**判定まとめ**: 12/14 が疎結合を維持。要注意は `neo-minyo-land`（役割の二重性・#108）と `minyo-quest`/`minyo-sugoroku`（データ参照が暫定スナップショット）。

## 重なりチェック（同じものを2箇所で持っていないか）

| 重なり候補 | 実態 | 判定 |
|---|---|---|
| **レーダー系**: `minyo-radar` / `wakayama-radar` / `wakayama-subcul-radar` / `neo-minyo-land`（旅する民謡ゲーム） | minyo-radar が公式・GPS歩行の正本。wakayama-radar/subcul-radar は地域特化の派生。neo-minyo-land は孵化器 | ✅ minyo-radar に集約済み。派生は参照で接続 |
| **通信簿系**: `1919` / `minyo-report-card-db` / `wakayama-minyo-report-card` / `nara-minyo-report-card` / `osaka-minyo-report-card` | 1919 がマスター・通信簿の正本。report-card-* は自治体別のビュー/派生 | ✅ 1919 を正本、report-card-* は派生（重複ではない） |
| **ジン/出版系**: `min-yoh-abc` / `azemichi` / `takarabune` / `minyo-magazine` / `minyo-abc-receipt` | min-yoh-abc=本誌・azemichi=畦道・takarabune=宝船。minyo-magazine/abc-receipt はローカル project で repo-map 未登録 | ⚠️ minyo-magazine・minyo-abc-receipt の repo 帰属が未確定 |
| **データ収集系**: `neo-minyo-survey` / `minyo-paper-survey` / `openMinyo-collaborators` / `1919` | neo-minyo-survey/minyo-paper-survey は調査・収集。1919 は自治体マスター。collaborators は協力者 | ✅ 役割が違う（調査→1919 へ蓄積、協力者→collaborators） |
| **ボーン/踊り系**: `zenkoku-seiha:bone/*` / `neo-minyo-land:odorahnya` / `psyche-effect` / `bon-bones`（予定） | zenkoku-seiha が正本。odorahnya は抽出・psyche-effect は映像化・bon-bones は分離予定 | ✅ 正本は zenkoku-seiha のみ。bon-bones は分離時に参照で接続 |
| **ポッドキャスト/聞く系**: `minyou-de-yoisho` / `neo-minyo-land`（音声系アプリ） | minyou-de-yoisho が企画正本。neo-minyo-land はアプリ群 | ✅ 聞くの正本は minyou-de-yoisho |

## スコア一覧（repo-map 14件）

| repo | 関連度スコア | 分類 | 備考 |
|---|---|---|---|
| openMinyo | **190** | core | ハブ・登録簿・実証 |
| minyo-radar | **180** | core | アプリ公式・GPS歩行 |
| neo-minyo-land | **138** | core | monorepo・要整理 |
| zenkoku-seiha | **120** | core | 曲と動き・ボーン |
| kaidou-minyou | **105** | core | 場所の正本 |
| azemichi | **105** | core | 畦道ジン |
| takarabune | **105** | core | 宝船ジン |
| minyou-de-yoisho | **65** | core | ポッドキャスト |
| 1919 | **75** | core | 自治体基盤 |
| min-yoh-abc | **98** | core | ZINE本誌 |
| openMinyo-collaborators | **-** | - | repo-map 登録済み・スコア未集計 |
| psyche-effect | **25** | other | サイケ民謡・映像 |
| minyo-quest | **-** | - | 新設（#114）・スコア未集計 |
| minyo-db | **-** | - | 空 repo・スコア未集計 |

**repo-map 外で高スコア（要登録検討）**:

| repo | スコア | 分類 | 備考 |
|---|---|---|---|
| minyo-report-card-db | 135 | core | 通信簿 DB・repo-map 未登録 |
| neo-minyo-survey | 145 | core | 調査 repo・repo-map 未登録 |
| wakayama/osaka/nara-minyo-report-card | 各150 | core | 自治体別通信簿・repo-map 未登録 |
| minyo-paper-survey | 105 | core | 紙調査・repo-map 未登録 |
| wakayama-radar | 115 | core | 和歌山レーダー派生・repo-map 未登録 |
| wakayama-subcul-radar | 85 | core | サブカルレーダー・repo-map 未登録 |
| minyou | 95 | core | 民謡目録・repo-map 未登録 |
| minyo-brand | 65 | core | ブランド・repo-map 未登録 |
| minyo-abc-receipt | 65 | core | 号外レシート・repo-map 未登録 |
| udc-analysis | 65 | core | UDC 分析・repo-map 未登録 |
| voice-genre-clusters | 65 | core | 声楽クラスタ・repo-map 未登録 |

## 結論

- **疎結合**: 12/14 repo が契約のみで接続。違反は `neo-minyo-land` の役割曖昧さと `minyo-quest`/`minyo-sugoroku` の暫定データ参照の2件
- **重なり**: 致命的な重複はなし。`report-card-*` 系は 1919 の派生、`wakayama-radar` 系は minyo-radar の派生として整理可能
- **未登録**: repo-map に無い高スコア repo が 11件。特に `minyo-report-card-db`・`neo-minyo-survey`・`minyo-paper-survey`・自治体別 report-card 3件は通信簿プロジェクトの実体なので登録を推奨
- **次アクション**: ①repo-map に未登録 11件を追加 ②`neo-minyo-land` の役割を #108 の P1 計画で整理 ③`minyo-quest`/`minyo-sugoroku` のデータ参照を minyo-db へ切替（#114 完了後）
