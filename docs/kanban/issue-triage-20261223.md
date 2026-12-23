# イシュートリアージレポート — bonsai/minyou-projects

作成: 2026-12-23 ／ 対象: open issues（実測 111件 → 作業後に #133 追加で 112件）
手法: gh CLI（GitHub MCP 未設定のため gh で代替）

## 0. 前提・実測値

- 開 issue 数: **111**（#1〜#133、欠番: #7 #19 #24 #50 #57 #65 #66 #70 #90 #92〜#99）
- ラベル操作 6 件適用（#80→design、#107→udc-submit、#122→demo、#132→data+documentation、#88→documentation）。適用前後 count:
  - 前: bug:1 data:22 demo:16 design:39 documentation:8 enhancement:2 feb-final:17 ops:19 udc-submit:14
  - 後: bug:1 data:23 demo:17 design:40 documentation:9 enhancement:2 feb-final:17 ops:19 udc-submit:15
- 注意: 旧 repo（bonsai/openMinyo）の #103/#104 参照が本文に混在。#104 本文は「bonsai/openMinyo/issues/103」と参照しており、repo 統合（#119）の度に残る課題。

## 1. バケット一覧

### [A] 12/27提出直結（udc-submit）

| # | タイトル | ラベル | 備考 |
|---|---|---|---|
| 17 | [12/21] 企画書最終稿 | udc-submit | 期限済 |
| 18 | [12/22] 応募フォーム入力 | udc-submit | 期限済 |
| 20 | [12/24] リハーサル | udc-submit | 期限済 |
| 21 | [12/25] 利用者の声の収集・反映 | udc-submit | コメント4・期限済 |
| 22 | [12/26] 予備日 | udc-submit | 期限済 |
| 23 | [12/27] 提出（昼） | udc-submit | 期限済 |
| 51 | 通信簿DB・レーダー公開URL作成 | udc-submit | 12/22が目標 |
| 52 | 利用者アンケート作成 | udc-submit | #21と連動 |
| 100 | 現地実証: 加茂郷石碑1か所 | udc-submit,demo | 実データ通し検証 |
| 101 | ゲームルール: 歩行距離とクイズ進捗の分離 | udc-submit,demo,design | |
| 102 | データ透明性: 出典・ライセンス・確度 | udc-submit,design,data | |
| 107 | GPSなしで歩く感覚を再現する操作UI | demo,design,**+udc-submit** | 12/24実地検証に直結（付与済） |
| 122 | 10分の体験デザイン（ビートシート） | udc-submit,design,**+demo** | 付与済 |
| 125 | 現地調査できない場合の代替証拠方針 | udc-submit,design | |
| 126 | アイデア部門勝負（demo動画＋スゴロク＋ボイスナビ） | udc-submit,design | #104・#110と接続 |

計15件（udc-submit ラベル）。#17〜#23 の期限系は提出後 freeze/close 判断。

### [B] データ基盤（data）

| # | タイトル | ラベル | 備考 |
|---|---|---|---|
| 44 | 投稿内容の把握結果 | data | 2026-12-20スナップショット |
| 45 | minyo-paper-survey を研究正本として接続 | data | repo接続 |
| 46 | udc-analysis を外部環境分析repoとして接続 | data | repo接続 |
| 49 | 6地域サーベイ協力者・監修者募集方針更新 | data | |
| 53 | 一里塚・宿場を全国で拾う | data | |
| 62 | 企画書を3本に整理・作成完了 | data | 完了済み・クローズ候補 |
| 63 | ADR: レーダー情報源=自治体データ | data | 決定済み・ADR化 |
| 68 | 伝播エビデンス調査: ハイヤ系資料台帳 | data | #72/#71の土台 |
| 71 | 伝播関係の共通データ仕様 | data | relation/evidence/confidence |
| 72 | ハイヤ伝播ルート実証パイロット | data | #68/#71の子 |
| 73 | PoC: 47都道府県・1,919自治体公開状況 | data | **#128の旧版**（115自治体→全国版） |
| 74 | 自治体・研究・団体・祭の接続レイヤー設計 | data | #82の上位 |
| 82 | DATABASE 最小データモデル | design | #75系・#74と重複度大 |
| 87 | ステークホルダー思惑の可視化・アンケート検証 | data | |
| 102 | データ透明性（A重複） | udc-submit,design,data | |
| 116 | 民謡カード企画 | design,data | 旧minyo-db#1移管 |
| 117 | 民謡カード詳細設計・原稿データ | design,data | 旧minyo-db#2移管 |
| 118 | 声から民謡カードを生成するフロー | design,data | 旧minyo-db#3移管 |
| 123 | 歌データ: クロール→スキーマ提供・権利 | documentation,data | 権利未解決・重要 |
| 128 | 47都道府県民謡通信簿サーベイ | design,data | #73の更新版 |
| 129 | spot地点明確化（銅像・石碑・マップ） | demo,data | |
| 132 | 用語統一（通信簿表記） | documentation,**+data** | 付与済 |

計22件。#73 vs #128、#82 vs #74 の重複は要判断。

### [C] 設計・構想（design/documentation）

| # | タイトル | ラベル | 備考 |
|---|---|---|---|
| 1〜3 | Intent/Idea/Insight（原発レイヤーマップ等） | ops | 旧構想3件。freeze候補 |
| 25 | 古代と外部に開くツール | design | feb-finalの元 |
| 26 | 小説風謎解きとクイズと選択 | design | feb-finalの元 |
| 27〜43 | feb-final 17件（教育体験・利用者像…） | feb-final | 2月発表計画一式 |
| 47 | ミンヨウクエストに改題 | design | 命名決定 |
| 48 | 観光でなく生活として祭 | design | |
| 67 | レーダー×クエスト連携構想と共通データ契約 | design | Bの親 |
| 75 | DATABASE×COLLECTION×UI/UX 全体設計 | design | 親Issue |
| 76 | COLLECTION（蓄積設計） | design | **#83と重複** |
| 77 | CGM 投稿基盤 | design | **#84と重複** |
| 78 | 地理データ（場所と結びつける） | design | |
| 79 | GUIDE MODE | design | **#85と重複** |
| 80 | GAME MODE | design | #85に統合（design付与済） |
| 81 | XR 古層重ね体験 | design | |
| 83 | COLLECTION（体験履歴設計） | design | #76の後継版 |
| 84 | CGM 投稿基盤設計 | design | #77の後継版 |
| 85 | UI/UX（GUIDE/GAME/XR統合設計） | design | #79/#80/#81を統合 |
| 86 | #75系の第三者レビュー依頼 | design | |
| 89 | 地域展開戦略（導線設計） | design | **#91と重複** |
| 91 | 地域展開戦略（10分20枚プレゼン） | design | #89の後継版 |
| 103 | ミンヨウレーダー=民謡と民踊の接続IF | documentation,design | #105で本文正本化 |
| 104 | ボンダンススキャンスカウター企画 | documentation,design | #105で本文正本化・#126と接続 |
| 110 | ゲームスゴロクの置き場決定 | design | 未決 |
| 116〜118 | 民謡カード3件 | design,data | B重複 |
| 120 | neo-minyo-land をゲーム+SNS特化 | design,ops | 方針決定済 |
| 121 | SNS基盤選定 ADR | design | Fedify第一候補 |
| 124 | 体験デザイン原理 | design | #122の上位原理 |
| 130 | APKはネオ民謡mapのみ | design,ops | 決定・#64見直し含む |
| 131 | 疑似trail GPSシミュレーション | demo,design | 12/24検証に直結 |
| 133 | 団体取り組み例1ページ | design | 新規（本日） |

### [D] 運用・整備（ops/documentation）

| # | タイトル | ラベル | 備考 |
|---|---|---|---|
| 4,5,9,10,11 | 旧repo参照統一・公開切替・キャッシュ消去・参照更新 | ops | 完了済み候補 |
| 12 | topic/*ラベル整備 | ops | 本レポートの提案と接続 |
| 13 | 外部レビュー依頼: UDC企画書 | ops | 完了・コメント3 |
| 88 | 公開面の個人名・連絡先点検残判断 | ops,**+documentation** | 付与済 |
| 105 | 資料の置き場ルール | documentation,ops | 方針決定済 |
| 106 | docs/ 構造化（ルート46件削除） | documentation,ops | 実タスク |
| 108 | 3repo特徴比較と疎結合再配置計画 | documentation,design,ops | **#109と重複** |
| 109 | 3リポジトリ疎結合再配置計画 | enhancement | #108の後継版 |
| 115 | neo-minyo-land 解体計画 | ops | #108/#109/#120と接続 |
| 119 | open-minyo-private を minyou-projects へマージ | documentation,ops | 12/23作成・正本一元化 |
| 127 | ロードマップ一本化（dashboard/roadmap/kanban） | design,ops | |

### [E] bug

| # | タイトル | ラベル | 備考 |
|---|---|---|---|
| 112 | 段階境界閾値に浮動小数点epsilonなし | bug | クエスト/レーダー。udc-submit影響あり |

### デモ品質（demo ラベル・旧件）

#14〜#16（デモ戦略）、#54〜#61（デモ指摘8件: 音声停止/GPS/PC圧迫/音源プレースホルダー/多言語/ARIA/PATH magic number）、#64（段階ヒントUX）。12/27前に #54・#55 はfreeze判断。

## 2. 重複マップ

| 残す（推奨） | 重複/旧版 | 関係 |
|---|---|---|
| #84 | #77 | 両方CGM。#84は「設計する」版で後継。本文ほぼ同一・コメント0 |
| #83 | #76 | 両方COLLECTION。#83は体験履歴版で後継 |
| #85 | #79, #80 | #85がGUIDE+GAME+XRを統合。#80にdesign付与済（統合判断待ち） |
| #91 | #89 | 地域展開戦略。#91は10分20枚版で後継 |
| #109 | #108 | 3repo再配置。#109が実装版・後継（コメント各5は同一スレッド） |
| #128 | #73 | 47都道府県通信簿。#128が更新版（#73は115自治体起点の旧PoC） |
| #72 | #68 | 完全重複ではない: #68=資料台帳、#72=実証パイロット。統合判断 |
| #82 | #74 | DATABASE最小モデル vs 接続レイヤー設計。境界曖昧・要整理 |
| #126 | #104 | 部分重複: #126はアイデア部門勝負、#104は企画書。スゴロクで接続 |
| #122 | #124 | 上位/下位: #124原理→#122ビートシート。重複ではない |
| #127 | #105/#106 | ロードマップ一本化は置き場ルールの拡張。関連 |
| #115 | #120/#121 | 解体→特化→SNS選定の連鎖。重複ではないが一体で判断 |

**stale/duplicative 候補（クローズ判断リスト）**: #77, #76, #79, #80, #89, #108, #73（または#128に吸収）, #62, #63（決定済み）, #4, #5, #9, #10, #11（旧repo整備・完了済み）, #17〜#23（期限到来後）, #1, #2, #3（旧構想 freeze）

## 3. ラベル方式提案

**既存維持**: udc-submit, demo, design, data, ops, documentation, bug, feb-final, enhancement（repoに実在: accessibility/duplicate/good first issue/help wanted/invalid/question/wontfix も）

**新規追加提案**:
- `freeze`（凍結）: 12/27〜2月発表まで着手しないもの。対象: #1〜#3, #27〜#43, #54〜#61, #73旧版, #82/74境界保留分
- `duplicate`（既存label利用可）: 上表の旧版（#77, #76, #79, #89, #108, #73）に付与→クローズ
- `needs-decision`: 未決の判断事項（#110 スゴロク置き場、#128受け皿決定、#82/#74境界、#51未決4点、#88残判断）

## 4. 次にやること（トップ5）

1. **#107・#131 を12/24実地検証の直結タスクとして確認**（GPSなし操作UI・sim-trail 到着証明）。udc-submit を付与済み。
2. **重複クローズ判断**: #77→#84、#76→#83、#79/#80→#85、#89→#91、#108→#109、#73→#128 に duplicate ラベル＋クローズ（本文に「後継: #NN」コメントを1行添えてから）。
3. **期限済 udc-submit 7件（#17〜#23）を提出後に freeze/close** し、ボードを #100〜#126 に集約。
4. **#119（private repo マージ）と #106（docs 構造化）を実行**し、正本一元化を完了。#127 のロードマップ一本化はこの次に。
5. **freeze/needs-decision ラベルを作成**し、feb-final 17件と旧構想（#1〜#3）を freeze。未決（#110, #51, #88）に needs-decision を付与。

## 5. 補足

- GitHub MCP 未設定のため gh CLI で実施。ラベル付与は上記6件のみ（曖昧なものはスキップ）。
- #133 は本日（12/23）作成の新材料（azemichi/ZINE/プレイリスト/かけごえスタンプ）。D（運用・広報）寄り。
- #130 は minyo-radar 側の #64（XR体験のみAPK）の凍結見直しを含む → radar repo 側の issue との同期が必要。