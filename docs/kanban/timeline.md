# 成果物タイムライン ― オープンミンヨウ

> プロジェクトの全成果物を、関係図（トポロジー）ではなく **1本の時間軸** に並べた索引です。
> 置き場は必ず「repo名＋フルパス」で書きます。検索できる書き出しは docs/kanban/timeline.html。
> 日時は日本時間（JST）。細かい修正コミットは成果物単位に束ねてあります。
> 全 81 件、カバー期間：2026-10-13 〜 2026-12-01

## 2026-10-13

- [データ] bonsai/min-yoh-abc 創設 ― 民謡シリーズの正本データ（曲別フォルダ、安来節から開始） ― `bonsai/min-yoh-abc`（当時の構成。現行は monorepo の `zine/`・`content/`）
- [実装] 民謡ABCの投票サイト原型と PWA（100曲→26曲の投票、マガジンリーダーの原型） ― `bonsai/min-yoh-abc`
- [実装] bonsai/neo-minyo-land 創設 ― どじょうすくいゲームと静的ゲーム基盤 ― `bonsai/neo-minyo-land` の `game/`
## 2026-11-01

- [実装] 裏拍リズムゲーム「安来節は裏」の HTML ― `bonsai/neo-minyo-land` の `ura-rhythm-game.html`
## 2026-11-05

- [文書] ZINE MIN'YO ABC のジン企画書と原稿メモ ― 現 `bonsai/min-yoh-abc` の `content/`
## 2026-11-08

- [文書] ZINE MIN'YO ABC 第1巻・第2巻の制作物一式（JSON駆動組版・FORMAT・原稿） ― 現 `bonsai/min-yoh-abc` の `zine/`（正本は `zine/zine-data.json`）
- [データ] 民謡クイズ30問（安来節・おてもやん・江州音頭）とレシート型クイズPWA ― 現 `bonsai/min-yoh-abc` の `content/`
- [その他] 部門再編 ― min-yoh-abc の内容を neo-minyo-land へ統合（当時の正本は land 側） ― `bonsai/neo-minyo-land` の `editorial/`
## 2026-11-09

- [文書] neo-minyo-land を6局＋WEB／DBの3層に再編（エージェンシー設計） ― `bonsai/neo-minyo-land` の `AGENCY.md`
## 2026-11-13

- [文書] 旅する民謡ゲームの MRD（UDC2026 の開発意図） ― `bonsai/neo-minyo-land` の `docs/MRD.md`
## 2026-11-16

- [文書] UDC2026 応募企画書セット ― 企画書 v1.0 と売り込み企画書 PLAN-1〜4 ― `bonsai/neo-minyo-land` の `docs/RESEARCH-PLAN.md`
- [文書] 共通戦略「糖衣」と共通理念「データで人が動く」、自治体の成績表 SCORECARD ― `bonsai/neo-minyo-land` の `docs/plan/strategy.md`、`docs/SCORECARD.md`
- [実装] MINYO-GO 歌地図（スポット地図＋メダル取得の原型） ― `bonsai/neo-minyo-land` の `minyo-go/map.html`
- [データ] bonsai/1919 創設 ― 全国自治体のマスター基盤（1,741自治体）と公式サイト候補の収集 ― `bonsai/1919` の `data/`、`schemas/`
## 2026-11-19

- [データ] bonsai/1919 に文化行政評価の枠組みと、おてもやん（熊本市）のパイロット調査 ― `bonsai/1919` の `frameworks/`、`records/cultural-resources/cr-jp-kumamoto-otemoyan/`
- [実装] odorahnya ― 権利ゲート付き MediaPipe ポーズ抽出ツールと民謡映像カタログ ― `bonsai/neo-minyo-land` の `odorahnya/`
- [データ] 和歌山の民謡スポット候補データと距離リング（後の32km＝8里の原型） ― `bonsai/neo-minyo-land` の `minyo-go/data/`
## 2026-11-24

- [データ] 和歌山民謡サーベイと Spotify プレイリスト「和歌山民謡 総覧」（全11曲） ― https://open.spotify.com/playlist/3f91N1HpmVikgCal18mxBG （調査文書は `bonsai/neo-minyo-land`）
- [文書] Minyo Crusaders 調査ワークスペース（インタビュー資料の目録・文献サーベイ） ― `bonsai/neo-minyo-land` の調査文書（目録は `docs/contents.md`）
- [文書] odorahnya の進め方を確定（まず小さく1つ、12/27まで） ― `bonsai/neo-minyo-land` の `docs/odorahnya-plan.md`
## 2026-11-25

- 07:09 [文書] 民謡レーダーの企画 ― 音声案内ナビとの2アプリ構想、徒歩ロジー ― `bonsai/kaidou-minyou` の `doc/CONCEPT.md`
- 07:13 [データ] 奈良スポット8件・ルート3本と濃い道グラフ ― `bonsai/kaidou-minyou` の `data/nara.json`、`data/nara-graph.json`
- 20:22 [文書] レーダーの UX/UI 設計（言葉のみで設計、年齢で4モードに分岐） ― 現 `bonsai/minyo-radar` の `spec/ux.yaml`、`spec/ui.yaml`
- 20:46 [データ] 和歌山スポット7件を確定（コンペ W-A 案を採用） ― `bonsai/kaidou-minyou` の `data/wakayama.json`
- 20:47 [実装] レーダーアプリ本体と Capacitor APK 基盤、GitHub Actions ビルド ― 現 `bonsai/minyo-radar` の `src/www/index.html`、`src/`
- 20:53 [動画] 投資家向け30秒CM ― 脚本とナレーション原稿 v3、音声は TTS 合成 ― 現 `bonsai/minyo-radar` の `doc/cm-30s.md`、`cm/narration.mp3`
- 21:22 [動画] CMラフ版を GitHub Pages に公開 ― https://bonsai.github.io/kaidou-minyou/cm.html
- 21:23 [データ] 隣県データ（大阪・徳島・三重 各7件）で全図が5県36スポットに ― `bonsai/kaidou-minyou` の `data/`、全図 https://bonsai.github.io/kaidou-minyou/region-map.html
- 22:23 [実装] Web版レーダー（app.html）を GitHub Pages に公開 ― https://bonsai.github.io/kaidou-minyou/app.html
- [その他] 民謡レーダー APK（デバッグモード版）を手元に配置 ― `~/workspace/your_files/minyo-radar/app-debug.apk`
## 2026-11-26

- 06:01 [データ] 民謡ネットワーク ― 36ノード45エッジ（県境13本）、確信度つき schema 2 ― `bonsai/kaidou-minyou` の `data/network.json`、可視化 `network.html`
## 2026-11-30

- [その他] 定期便「協力者との交換日記」を DB 方式に移行（全112日分を DB 化、毎日更新） ― 正本 `~/workspace/projects/sub-diary/diary-db.jsonl`、成果物は Dropbox `/SUB/交換日記/`
- [文書] Space「協力者企画集」― 全国制覇の企画マップ＋やりたいこと回転寿司（全27企画） ― Space、写しは Dropbox `/SUB/spaces/`
- [文書] bonsai/min-yoh-abc を monorepo 化 ― 本誌・レシート・コンテンツを集約し出版の正本に ― `bonsai/min-yoh-abc` の `zine/`、`receipt/`、`content/`
- [データ] Dropbox /ABC の素材を照合し、新規6件を monorepo へ追加（D6_校正版のみ容量上限で除外） ― `bonsai/min-yoh-abc` の `content/assets/`
- [文書] 協力者用レシートを PDF 化 ― `bonsai/min-yoh-abc` の `content/yukakichi/receipt.pdf`
## 2026-12-01

- 03:26 [データ] bonsai/zenkoku-seiha 創設 ― 5県サーベイ・愛知プレイリスト・ご当地ソング音源 ― `bonsai/zenkoku-seiha` の `SURVEY.md`、`aichi-playlist.json`、`ytdl-aichi/`
- 04:24 [データ] 海南小唄のボーン化 PoC ― 紙の振付図17手順からボーンデータ化 ― `bonsai/zenkoku-seiha` の `bone/kainan-kouta/poses.json`
- 04:24 [動画] 海南小唄の棒人形動画（ボーンの再生確認用） ― `bonsai/zenkoku-seiha` の `bone/kainan-kouta/kainan-kouta-bone.mp4`
- 04:31 [文書] 盆踊りボーン計画（協力者向け企画まとめ） ― `bonsai/zenkoku-seiha` の `docs/bone-project-summary.html`
- 04:41 [動画] 海南小唄3段階動画（紙→ボーン→アバター→海ニャン、55秒） ― `bonsai/zenkoku-seiha` の `bone/kainan-kouta/kainan-kouta-3stages.mp4`
- 04:44 [データ] 5県の曲リスト（各県10曲以上）と音源の初回取得、和歌山資料写真14枚 ― `bonsai/zenkoku-seiha` の `prefectures/`、`wakayama-shiryo/`
- 04:48 [文書] 自治体アンケート設計（質問12問、無回答も評価に含める、差出人の見せ方） ― `bonsai/openMinyo` の `docs/survey-design.md`
- 04:51 [文書] 名義後援の説明資料（A4・1枚） ― `bonsai/openMinyo` の `docs/endorsement-brief.pdf`
- 04:54 [文書] アクションプラン7分割（個人応募、プレゼンは協力者に依頼） ― `bonsai/openMinyo` の `docs/kanban/action-plan.md`
- 05:04 [文書] 協力者向け説明資料（A4・4ページ） ― `bonsai/zenkoku-seiha` の `docs/partner-brief.pdf`（写しは Dropbox `/SUB/オープンミンヨウ/協力者説明.pdf`）
- 05:04 [文書] UDC事務局への質問の下書き ― `bonsai/openMinyo` の `docs/udc-secretariat-question.md`
- 05:09 [その他] ハブ repo bonsai/openMinyo を新設 ― 計画文書と登録簿を集約 ― `bonsai/openMinyo` の `docs/registry/repo-map.json`
- 05:09 [文書] bonsai/neo-minyo-land をデプロイ特化に変更し、モノレポ目録を作成 ― `bonsai/neo-minyo-land` の `docs/contents.md`
- 05:12 [データ] ご当地ソング取り直し ― 北海道12曲・奈良8曲を取得 ― `bonsai/zenkoku-seiha` の `ytdl-hokkaido/`、`ytdl-nara/`
- 05:13 [文書] アクションプランを3週間設計に更新し、進行ログを開始 ― `bonsai/openMinyo` の `docs/kanban/action-plan.md`、`docs/plan/progress.md`
- 05:15 [文書] キャッチコピー「盆からボーン、ボーンから盆」と副題「オープンミンヨウコトハジメ」を採用 ― `bonsai/openMinyo` の `README.md`
- 05:18 [データ] 海南音頭のボーン化（実例2曲目、振付20手順） ― `bonsai/zenkoku-seiha` の `bone/kainan-ondo/poses.json`
- 05:18 [動画] 海南音頭の棒人形動画と海ニャン簡易版 ― `bonsai/zenkoku-seiha` の `bone/kainan-ondo/kainan-ondo-bone.mp4`
- 05:20 [文書] 提案資料とプレゼン資料（正本は md、PDF は書き出し） ― `bonsai/openMinyo` の `docs/proposal/proposal.md`、`docs/slides.md`
- 05:25 [データ] bonsai/openMinyo-collaborators 新設 ― 協力者データ基盤（団体・個人の2層） ― `bonsai/openMinyo-collaborators` の `data/organizations.jsonl`、`data/people.jsonl`、`schemas/`
- 05:26 [文書] アンケート UI/UX 提案と、触れるプロトタイプ ― `bonsai/openMinyo` の `docs/survey-uiux.md`、`docs/survey-prototype.html`
- 05:29 [データ] 奈良担当の協力者を登録（依頼予定） ― `bonsai/openMinyo-collaborators` の `data/people.jsonl`
- 05:31 [その他] Dropbox 共有フォルダ /SUB/オープンミンヨウ/ を新設 ― 共有コピーの置き場（16ファイル） ― Dropbox `/SUB/オープンミンヨウ/`（はじめに（リンク集）.txt ほか）
- 05:33 [文書] 交換日記（開発履歴）― プロジェクトの歩みを日記形式で記録 ― `bonsai/openMinyo` の `docs/dev-diary.md`
- 05:38 [文書] つなぎ方の提案（データ同士の接続アイデア7件） ― `bonsai/openMinyo` の `docs/connections.md`
- 05:40 [データ] ご当地ソング×レーダー接続（spot-songs join、36スポット中19件に曲を接続） ― `bonsai/kaidou-minyou` の `data/spot-songs.json`
- 05:40 [データ] 協力者レコードマップ（協力者の索引） ― `bonsai/openMinyo-collaborators` の `records/record-map.md`
- 05:40 [その他] 定期便 cron「協力者へのお手紙」を新設（毎日 08:06 ごろ、初回は同日朝） ― Dropbox `/SUB/オープンミンヨウ/お手紙/` に毎日配置
- 05:41 [文書] 進行ボードを新設（board.md／board.html と Space「Open Minyo Board」） ― `bonsai/openMinyo` の `docs/kanban/board.md`、Space https://muse.ai/s/open-minyo-board-ij6xuzxnxjtxqxpxk/5OkOSrJz2aPnbck4zxP_LNLTvbHj91EywPrKJ2lT4To
- 05:41 [実装] Blender＋three-vrm PoC ― 海ニャンの生成スクリプトと VRM ビューア（2曲分） ― `bonsai/zenkoku-seiha` の `bone/kainan-kouta/blender/`、`bone/kainan-kouta/vrm-viewer.html`、`bone/kainan-ondo/vrm-viewer.html`
- 05:45 [文書] 進行ボードに時間セクションを追加（締切カウントダウン・週次計画・定期便・1日5時間） ― `bonsai/openMinyo` の `docs/kanban/board.md`、`docs/board.html`
- 05:46 [文書] カレンダー（締切・旅程の一覧テキスト） ― `bonsai/openMinyo` の `docs/kanban/calendar.md`（写しは Dropbox `/SUB/オープンミンヨウ/カレンダー.txt`）
- 05:47 [その他] 定期便 cron「朝のリマインダー」を新設（毎朝、進行ボードとカレンダーから配信） ― メインチャットへ配信
- 05:48 [文書] 対外の触れ込み「ITに詳しくない人のために、オープンミンヨウデータベースを作る」を決定 ― `bonsai/openMinyo` の `README.md`、`docs/plan/progress.md`
- 05:49 [文書] 応募の顔をプロジェクト名「オープンミンヨウ」に決定 ― `bonsai/openMinyo` の `docs/kanban/action-plan.md`、`docs/plan/progress.md`
- 05:52 [文書] 攻略順を決定 ― まず海南市、次に和歌山県 ― `bonsai/openMinyo` の `docs/plan/progress.md`
- 05:52 [その他] 音楽生成ツール ACE-Step を導入（clone＋venv、import 確認済み。生成の実用速度は未検証） ― `~/workspace/tools/ACE-Step`、`~/workspace/venvs/ace-step`
- 05:53 [データ] 海南小唄「踊りの楽譜」― 音楽と踊りの同期マスター（機械可読 JSON が正本） ― `bonsai/zenkoku-seiha` の `bone/kainan-kouta/score/dance-score.json`（人間用は `score/cue-sheet.csv`、`score/score.html`）
- 05:56 [文書] 海南デモ ― 地元の人から市役所へつなぐ紹介シート PDF とデモ HTML ― `bonsai/openMinyo` の `docs/kainan-demo.pdf`、`docs/kainan-demo.html`（写しは Dropbox `/SUB/オープンミンヨウ/`）
- 06:00 [データ] 海南文化協会のサーベイ ― 団体情報と窓口を記録 ― `bonsai/1919` の `data/stakeholders.jsonl`、`records/organizations/org-jp-wakayama-kainan-bunka-kyokai/`
- 06:02 [データ] 海南小唄の譜面読み取り記録（工尺譜ふう文字譜。音高は未同定・要確認） ― `bonsai/zenkoku-seiha` の `bone/kainan-kouta/music/notes.json`
- 06:06 [文書] 作戦文書 ― 目的・段取り・時間割・並行トラック・弱みを1本にまとめた ― `bonsai/openMinyo` の `docs/plan/strategy.md`
- [その他] 定期便 cron「ご当地ソング毎朝プレイリスト」を新設（1日1県、初回は同日 09:31 ごろ愛知県から） ― Spotify プレイリスト（選曲記録は `bonsai/zenkoku-seiha` の `gotouchi-*.json`）
- [文書] 成果物タイムライン（この索引） ― `bonsai/openMinyo` の `docs/kanban/timeline.md`（検索用は `docs/kanban/timeline.html`）
