# repo 別アクションプラン（2026-12-22）

> `repo_similarity.db` の類似度・`repo-personas.md` の性格・`repos-scored.json` の関連度スコアを統合し、各 repo の「次にやること」を時系列で整理。
> 前提: UDC2026 締切 12/27。新機能は作らず、契約と正本の整理に集中。

## ハブ層

### bonsai/openMinyo（ハブ・関連度 190）
- **性格**: 傘・進行層。登録簿・契約・提案・実証を持つ。実装は持たない
- **類似度**: minyo-radar(0.049) / minyo-quest(0.046) / minyo-db(0.021) — 全体と薄く接続
- **今週（12/27まで）**: UDC2026 提出・現地実証（#100）・demo/ 凍結維持
- **今月**: #114（minyo-quest）完了 → demo/ 削除 → #57 解決。repo-map に未登録11件を追加（repo-overlap-check 参照）
- **以降**: related.json v1 を全 repo へ展開（#5）、研究ドキュメントを neo-minyo-land に集約（#108 P1）

## アプリ層（体験の正本）

### bonsai/minyo-radar（歩行体験・関連度 180）
- **性格**: 歌を掘る入口。GPS で石碑へ案内・音声スカウター
- **類似度**: minyo-quest(0.178) / kaidou-minyou(0.177) — アプリとデータ正本が直結
- **今週**: 提出URL配信維持（openminyo-udc2026.pages.dev）。`/sugoroku/` リダイレクト稼働中
- **今月**: scouter.html を kaidou-minyou:voice-navi.html へ入口リンク化（#108 P1）。音声UI重複の解消
- **以降**: ボンダンススキャンスカウター接続レイヤー（#104・12/27後 PoC）

### bonsai/minyo-quest（リアル旅クイズ・関連度 未集計）
- **性格**: 歩いて歌に出会う。クイズで「里」を集める
- **類似度**: minyo-radar(0.178) / kaidou-minyou(0.171) / minyo-db(0.131・refs=0.600) — データ参照が最も強い
- **今週**: #114 残タスク（openMinyo demo/ の quest 系削除）→ #57 解決
- **今月**: `uses` を暫定スナップショットから `minyo-db` へ切替（データ正本の集約）
- **以降**: #112 epsilon 修正（12/27後）。問題データを minyo-db の正本へ移行

### bonsai/minyo-sugoroku（バーチャル盤面・関連度 未集計）※repo-map 未登録だが実在
- **性格**: 歩かなくても土地の歌に出会う。バーチャル専用
- **類似度**: minyo-quest と同系（アプリ同士）。`uses` は暫定スナップショット
- **今週**: なし（#113 CLOSED・Pages デプロイ済み）
- **今月**: repo-map 登録（#113 で登録済みか確認）。`uses` を minyo-db へ切替
- **以降**: 盤面データを共通文化データの正本へ移行

## データ層（正本）

### bonsai/kaidou-minyou（場所の正本・関連度 105）
- **性格**: 土地が歌を覚えている。石碑・古道・スポット・街道ルート
- **類似度**: minyo-radar(0.177) / minyo-quest(0.171) — アプリからの参照が中心
- **今週**: 現地実証の対象データ（加茂郷の石碑）を確定
- **今月**: スポット・ルート JSON の整備。音声ナビ（voice-navi.html）を正本として維持
- **以降**: spot-songs 17件の曲あて（#6 川3）。実データでの検証

### bonsai/zenkoku-seiha（曲と動きの正本・関連度 120）
- **性格**: 紙を骨にする。曲・音源・踊り・ボーン（poses.json）
- **類似度**: minyo-db(0.128) / psyche-effect(0.118) — データと映像の橋渡し
- **今週**: ボーンデータ（海南小唄17手順・海南音頭20手順）の正本維持
- **今月**: bon-bones repo 新設の判断（#109）。poses.json を独立 repo に切り出すか、zenkoku-seiha に残すか
- **以降**: 2曲目のボーン化実例追加（#6）。スキャンスカウター（#104）の出力を参照で受ける

### bonsai/minyo-db（共通文化データ・関連度 未集計・空 repo）
- **性格**: 散らばった文化データを1つの DB に。スコア・メタデータ・ゲームデータ集約
- **類似度**: minyo-quest(0.131・refs=0.600) / zenkoku-seiha(0.128) / 1919(0.126) — 参照切替の中心
- **今週**: repo_similarity.db の初期データ投入（完了）
- **今月**: スキーマ設計（曲・場所・ゲームデータの統一モデル）。kaidou-minyou/zenkoku-seiha からの参照切替計画
- **以降**: 全 repo の `uses` を minyo-db へ集約。repo-map の `canon` を更新

### bonsai/1919（自治体データ基盤・関連度 75）
- **性格**: 自治体の文化政策をデータで見る。1,919自治体の公開状況・通信簿
- **類似度**: openMinyo-collaborators(0.138) — 協力者データと構成を踏襲
- **今週**: アンケート配布の準備（データ所在アンケート和歌山・奈良版）
- **今月**: 自治体マスターの整備。report-card-* 派生 repo との役割分担を明確化
- **以降**: #73（1,919自治体レポート）の完成。#87（ステークホルダー・アンケート検証）

### bonsai/openMinyo-collaborators（協力者データ・関連度 未集計）
- **性格**: 担い手をデータで支える。団体・個人の2層マスター
- **類似度**: 1919(0.138) — 構成を踏襲したデータ基盤
- **今週**: 和田の井戸・監修者枠のデータ整備
- **今月**: 協力者マスターの拡充。団体・個人の2層構造の運用開始
- **以降**: #87（ステークホルダー・アンケート検証）のデータ源として活用

## 出版層（コンテンツ）

### bonsai/min-yoh-abc（ZINE本誌・関連度 98）
- **性格**: 民謡を紙に刷る。MIN'YO ABC 本誌・号外レシート・教材
- **類似度**: takarabune(0.165) / azemichi(0.145) — 出版同士で近い
- **今週**: なし（出版は UDC2026 の直接対象外）
- **今月**: 号外レシートの発行計画。教材コンテンツの整備
- **以降**: azemichi・takarabune との棲み分け維持（ブランドは別）

### bonsai/azemichi（レシートジン畦道・関連度 105）
- **性格**: 民謡を掘る。四季に一枚・全5号・絵巻形式
- **類似度**: takarabune(0.421) — 出版で最も近いペア
- **今週**: なし
- **今月**: T0冬号（2026-12-12発行予定）の実物確認。全5号のスケジュール管理
- **以降**: takarabune とのブランド棲み分けを維持（「掘る」vs「遊ぶ」）

### bonsai/takarabune（宝船・関連度 105）
- **性格**: 民謡で遊ぶ。azemichi とは別ブランド
- **類似度**: azemichi(0.421) / min-yoh-abc(0.165) — 出版で最も近い
- **今週**: なし
- **今月**: 新規 zine の企画開始。azemichi との棲み分けを明確化
- **以降**: 「民謡を遊ぶ」ブランドとして独立運営

## コンテンツ層（聞く・見る）

### bonsai/minyou-de-yoisho（ポッドキャスト・関連度 65）
- **性格**: 聞く民謡。「民謡でよいしょー」案件の企画正本
- **類似度**: takarabune(0.063) / psyche-effect(0.105) — コンテンツ系で中程度
- **今週**: なし（private・企画段階）
- **今月**: proposal.md の企画書を公開可能な形に整理
- **以降**: 音声コンテンツの制作開始

### bonsai/psyche-effect（サイケ民謡・関連度 25）
- **性格**: データがそのまま絵になる。民謡データからのグラフィック映像
- **類似度**: minyo-db(0.124) / zenkoku-seiha(0.118) — データと映像の橋渡し
- **今週**: なし
- **今月**: `works/psyche-minyo/` の映像作品の公開準備
- **以降**: bon-bones の新規データを参照で受ける（#109 平行トラック）

## 孵化層

### bonsai/neo-minyo-land（monorepo・関連度 138）
- **性格**: 育てて、デプロイして、卒業させる。アプリ群の孵化＋研究の器
- **類似度**: minyo-db(0.053) — データ参照はあるが疎
- **今週**: なし（提出対象外）
- **今月**: #108 P1 の整理（役割の二重性解消）。odorahnya の派生成果の置き場を `outputs/<run>/` に統一
- **以降**: 卒業ルールの運用開始（デプロイ単位で独立 repo へ）。研究ドキュメントを集約

## 横断アクション（優先順位順）

| # | アクション | 対象 repo | 期限 | 理由 |
|---|---|---|---|---|
| 1 | UDC2026 提出・現地実証 | openMinyo / minyo-radar | 12/27 | 締切・審査員全員一致の最優先 |
| 2 | minyo-quest demo/ 削除 → #57 | openMinyo / minyo-quest | 12/27後 | #114 完了の最終ステップ |
| 3 | repo-map に未登録11件を追加 | openMinyo | 今月 | repo-overlap-check で特定済み |
| 4 | minyo-quest/sugoroku の uses を minyo-db へ | minyo-quest / minyo-sugoroku / minyo-db | 今月 | 暫定スナップショットの解消 |
| 5 | neo-minyo-land の役割整理 | neo-minyo-land | 今月 | #108 P1・二重性解消 |
| 6 | bon-bones repo 新設の判断 | zenkoku-seiha / bon-bones | 今月 | #109・正本を増やさない原則 |
| 7 | related.json v1 を全 repo へ展開 | 全 repo | 1月〜 | ecosystem #5・機械可読契約の完成 |
| 8 | アンケート配布・データ所在調査 | 1919 / openMinyo-collaborators | 今月 | #73/#87・ステークホルダー検証 |

## repo 別「通信簿」（性格・類似度・スコア・次の一手）

| repo | 性格 | 類似度トップ3 | 関連度 | 次の一手 |
|---|---|---|---|---|
| openMinyo | 傘・進行 | minyo-radar / minyo-quest / minyo-db | 190 | UDC2026・demo/削除・repo-map追加 |
| minyo-radar | 歩行体験 | minyo-quest / kaidou-minyou / minyo-db | 180 | scouter入口化・#104接続 |
| neo-minyo-land | 孵化monorepo | minyo-db / zenkoku-seiha / 1919 | 138 | 役割整理・卒業ルール運用 |
| zenkoku-seiha | 曲と動き | minyo-db / psyche-effect / 1919 | 120 | bon-bones判断・2曲目ボーン化 |
| kaidou-minyou | 場所 | minyo-radar / minyo-quest / minyo-db | 105 | 現地実証データ・spot-songs曲あて |
| azemichi | 畦道ジン | takarabune / min-yoh-abc / minyou-de-yoisho | 105 | T0冬号実物確認・5号スケジュール |
| takarabune | 宝船ジン | azemichi / min-yoh-abc / minyou-de-yoisho | 105 | 新規zine企画・棲み分け明確化 |
| min-yoh-abc | ZINE本誌 | takarabune / azemichi / minyou-de-yoisho | 98 | 号外レシート・教材整備 |
| 1919 | 自治体基盤 | openMinyo-collaborators / minyo-db / zenkoku-seiha | 75 | アンケート配布・report-card派生整理 |
| minyou-de-yoisho | ポッドキャスト | takarabune / psyche-effect / minyo-db | 65 | proposal.md公開準備 |
| psyche-effect | サイケ民謡 | minyo-db / zenkoku-seiha / 1919 | 25 | works公開準備・bon-bones参照 |
| minyo-quest | クエスト | minyo-radar / kaidou-minyou / minyo-db | 未集計 | demo/削除・uses切替 |
| minyo-sugoroku | スゴロク | minyo-quest / minyo-radar / minyo-db | 未集計 | uses切替・repo-map確認 |
| minyo-db | 共通DB | minyo-quest / zenkoku-seiha / 1919 | 未集計 | スキーマ設計・参照切替計画 |
| openMinyo-collaborators | 協力者 | 1919 / minyo-db / kaidou-minyou | 未集計 | 協力者マスター拡充 |

## 使い方

```bash
# DB を直接クエリ
sqlite3 db/repo_similarity.db "SELECT * FROM repos"
sqlite3 db/repo_similarity.db "SELECT * FROM similarity ORDER BY combined DESC LIMIT 10"

# 類似度を再計算（repo-map 更新後）
python tools/repo_similarity.py
```

## 追加: neo-minyo-land 解体（#115）

- **状態**: Issue 作成済み（bonsai/openMinyo#115）
- **方針**: monorepo を解体し、7アプリ＋研究を独立 repo / 既存 repo へ移行
- **優先度**: 今月（12月中）— UDC2026 後に実行
- **制約**: odorahnya の権利ゲート維持・poses.json 正本は zenkoku-seiha のみ・契約のみで疎結合
- **次**: NeoMinyoLandScout の棚卸し結果を待って移行先を確定
