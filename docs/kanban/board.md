# 進行ボード ― オープンミンヨウ

> 本書（board.md）が正本です。board.html は同じ内容の書き出しです。
> 各リストは最大7件まで。デプロイは将来 Cloudflare を予定し、今は GitHub に正本を置き、Space と Dropbox で見られるようにしています。
> 作戦の全体像は docs/plan/strategy.md（正本）、週次計画は docs/kanban/action-plan.md。
> 成果物の時系列索引は docs/kanban/timeline.md（検索できる書き出しは docs/kanban/timeline.html）。
> 更新：2026-12-01

## できたこと（7件）

1. **ボーン化2曲＋3段階動画** ― 海南小唄17手順・海南音頭20手順を紙の振付図からボーンデータ化。「紙→ボーン→アバター→キャラクター」の3段階動画も完成（bonsai/zenkoku-seiha の `bone/`）
2. **5県の曲リストと音源収集** ― 和歌山・愛知・大阪・北海道・奈良、各県10曲以上のリストと音源を収集中（bonsai/zenkoku-seiha の `prefectures/`）
3. **repo 再編** ― ハブ bonsai/openMinyo、民謡レーダー分離 bonsai/minyo-radar、協力者 bonsai/openMinyo-collaborators を新設し、自治体基盤 bonsai/1919 を登録簿に接続
4. **提案資料とプレゼン資料** ― md を正本に PDF まで作成（bonsai/openMinyo の `docs/proposal`、`docs/slides`）。※プレゼン内容は作業仮説として置き、進行にあわせて更新する
5. **協力者説明資料と共有フォルダ** ― A4・4枚の説明資料を作成し、Dropbox /SUB/オープンミンヨウ/ に共有資料を集約
6. **自治体アンケートの設計** ― 質問12問の設計（docs/survey/survey-design.md）と、AIチャット形式の UI/UX 提案＋触れるモック（docs/survey/survey-uiux.md、docs/survey/survey-prototype.html）
7. **交換日記と進行ログの運用開始** ― 開発履歴を交換日記の形で残し（docs/dev-diary.md）、進行は docs/plan/progress.md に記録

## 進行中（2件）

1. **Blender＋three-vrm でアバターの段を作り直し中** ― ボーンデータからアバターが踊る段を、本格的な3Dで作り直している
2. **ご当地ソングの毎朝プレイリスト** ― 名曲じゃんけん（ご当地ソング dig）の蓄積として、1日1県ずつ作成中

## やるべきこと（7件）― 作戦（docs/plan/strategy.md）の次の一手

1. **地元の人に海南デモを見せて、役場へつないでもらう** ― 作戦の第1段。紹介シート（docs/external/kainan-demo）はそのまま渡せる形で完成済み
2. **海南市に当たる** ― 作戦の第2段。海南文化協会（事務局 073-483-0822）と市 生涯学習課 文化振興班（073-492-0143）。アンケート＋データ提供の相談に、海南小唄の譜面の読み方と海南音頭の「要確認」箇所の確認も含める。窓口情報は bonsai/1919 へ追記
3. **名義後援の依頼を送る** ― 候補：民謡協会・個人協力者・民謡クルセイダーズ。アンケートは名義が揃ってから送る
4. **UDC事務局への質問を送る** ― 下書き完成（docs/udc-secretariat-question.md）、本人の確認待ち
5. **奈良担当を協力者に依頼する** ― 協力者 repo に登録済み、依頼はこれから
6. **アンケートの実装** ― 置き場は bonsai/1919（2026-12-01 決定）。将来 Cloudflare へデプロイする
7. **民謡フリーペーパーの企画を具体化する** ― 新企画。形を決めていく

## 時間

- **1日のプロジェクト時間：5時間**（みかん援農と両立）
- **締切カウントダウン**（2026-12-01 基準）
  - 12/13（日）名古屋イベント ― **あと12日**
  - 12/27（日）UDC本応募 ― **あと26日**
  - 2027/2/20（土）最終審査 ― **あと81日**
- **3週間の週次計画**（正本は docs/kanban/action-plan.md）
  - 第1週（12/1–7）デザイン確定と後援依頼
  - 第2週（12/8–14）アンケート送付と名古屋の現地調査
  - 第3週（12/15–22）目録整形と応募文書の完成
- **毎日の定期便**
  - 07:25ごろ ― 協力者との交換日記の更新
  - 08:06ごろ ― 協力者へのお手紙
  - 08:41ごろ ― ご当地ソングのプレイリスト作り

## 実装まとめ（repo ごと）

| repo | 実装済みの内容 |
|---|---|
| bonsai/openMinyo | 計画・資料・登録簿（進行管理のハブ） |
| bonsai/zenkoku-seiha | 曲リスト・音源・ボーンデータ・動画（曲と動き） |
| bonsai/minyo-radar | 民謡レーダーアプリ本体 |
| bonsai/kaidou-minyou | 街道・スポットのデータ |
| bonsai/1919 | 自治体データ基盤（自治体・地域通信簿） |
| bonsai/openMinyo-collaborators | 協力者データの枠組み（団体・個人の2層） |
| bonsai/min-yoh-abc | 出版（ZINE MIN'YO ABC の monorepo） |
| bonsai/neo-minyo-land | デプロイ特化（ツールと公開物の実働置き場） |
