# omp との交換日記 ― 2026-12-23（recap・1問1答＋まとめ）

オープンミンヨウ（bonsai/minyou-projects 配下）の開発履歴。omp（AIエージェント）との交換日記。
形式: 各問に **bonsai**（指示）と **omp**（実施）の応答を1問1答で記録し、最後にまとめ（意図）を置く。
正本は GitHub（bonsai/minyou-projects の docs/plan/dev-diary.md と連動）。wiki（second brain）へはPRで取り込む。

---

## Q1. 疑似trailでGPSシミュレーションして、フックアクションとセリフを確認

- **bonsai**: 疑似trailでGPSをシミュレーションしてほしい。海南市。フックアクション確認セリフとUX。カメラをかざしてから「あった、たどりついた」の証明は、GPSで近似して、カメラを正解写真に重ね合わせると発動。
- **omp**: `bonsai/minyo-radar` に `src/pwa/sim-trail.html` を新規作成（SimTrailエージェント）。大窪の地搗唄（34.13, 135.17）へ700m先から1.2m/sで疑似接近、trailme契約形式（`{lat, lon, tst, acc, src:"sim"}`）でtrail点を記録。圏内500mでバイブ＋明滅＋TTS「到着です」、カメラ重ね合わせ（icons/ishizaki-sample.svg）で「到着証明を発動」→「あった。たどりついた。」。実GPS呼び出しゼロ・「シミュレーション中」バッジ常時表示。headless Chromeで全UX走破・consoleエラーゼロ・静的検証33/33 PASS。

## Q2. 海南の石碑、写真は見つからない

- **bonsai**: 海南の石碑、写真は見つからなかったよ。大窪の地搗唄は「下津港の東約6キロの山の上にある大窪地区」で、石碑の実在写真は未確認だね。地図は出したよ。
- **omp**: Web検索＋WAVE（和歌山県文化情報アーカイブ）で確認。石碑の実在写真は未確認。大窪の地盤・地搗きの背景はWAVEの「地搗き」ページが最良（据え石固め・搗手20人・一箇所30分）。`presentation-draft-20261223.md` に「土地の知（推測・要検証）」として、窪地＝埋め立て・造成地帯で地盤が緩いから固める、という推測を明記（事実と推測を分離）。

## Q3. 町史とか無料で公開してる自治体を探して

- **bonsai**: 町史とか無料で公開してる自治体を探してください。
- **omp**: ShishiSurveyエージェントが `minyo-radar docs/04-data/shishi-free-publishing-survey-20261223.md` を作成。『海南市史』全5巻は実在するがオンライン非公開（NDL個人送信・図書館・古本）。度会町・厚真・大網白里・湯河原・港区・玄海が無料全文公開の手本。歴民博「日本民謡データベース」は来館＋申請限定（無料オンラインではない）。全国文化財総覧の民謡緊急調査報告書PDFは多数無料公開（和歌山県分は未確認）。

## Q4. 研究機関の分もフォローして

- **bonsai**: ミンヨウデータは研究機関の分もフォローして下さい。
- **omp**: 調査に研究機関ソースを追加（ShishiSurveyへスコープ指示）。歴民博・全国文化財総覧・文化庁アーカイブ・和歌山県立文書館を整理。1919 の `topics/minyo-archive/` に26レコードJSONL＋6軸実測（和歌山19/30・海南15/30）として報告・push済み（1919 main へ commit/push）。

## Q5. 47の都道府県、ミンヨウ通信簿作成

- **bonsai**: ４７の都道府県ミンヨウ通信簿作成。repoは４７。発信状況サーベイ。
- **omp**: TsuchinboA-D の4エージェントが `minyo-radar docs/04-data/tsuchinbo/` に47県レポート（A:北海道-関東/B:中部-東海/C:関西-中国/D:四国-九州-沖縄）を作成。文化行政列を全レポートに追加。bonsai/47 に6軸基準のイシュー作成（#1）、1919 にトピック＋イシュー（#11）。

## Q6. 文化行政オープンデータも追加して

- **bonsai**: オープンデータで自治体が出してる文化情報も４７のサーベイに追加してください。文化行政。
- **omp**: 4つの通信簿エージェントすべてに「文化行政・オープンデータ（文化情報）」列を追加するよう指示。各レポートに文化財・民俗文化財のOD公開状況を反映。

## Q7. 地点が明確なとこに限定フィルタ

- **bonsai**: 地点が明確（銅像か石碑か、マップがあるところ）に限定フィルタ。dbに明記して、デモ時のspotとしての採否に大きく加点。
- **omp**: `spot-competition.md` に加点ルール節を追加（`marker: {type: stone|statue|board|marker, lat, lng, source, note}`）。`ui.yaml` に「地点マーカー（石碑・銅像）」コンポーネント追加。minyou-projects #129 にイシュー化。

## Q8. コアコンピタンス分析

- **bonsai**: コアコンピタンス分析。
- **omp**: `minyo-radar docs/01-strategy/core-competency-20261223.md` を作成（VRIO）。中核: ①地点×歌×出典の三位一体データ ②現地検証の証拠運用 ③GPS×音声×収集の体験設計。基盤: 疎結合オープンエコシステム。補助: 文化行政×自治体リレーション。

## Q9. データは弱いな。UDCにミンヨウが食い込むためには

- **bonsai**: データは弱いな。udcアナリシスにミンヨウが食い込むためには。アーバンデータとは都市の情報化限定なのか、交通系とか自治体以外の情報提供、スキーマとAPIがあるもの、文化庁デジタル庁も国土交通省も、自治体レベルだと予算がないのか、デジタルデータ公開予算も調べて戦略たてて。
- **omp**: OpenDataStrategyエージェントが `minyo-radar docs/01-strategy/udc-opendata-strategy-20261223.md` を作成。UDCは都市限定でなく、交通（GTFS賞）と「生活・文化・地域アーカイブ」を重点分野に。文化遺産オンラインAPI・NDLサーチAPI・e-Gov APIカタログ38件・地理院タイル・国土交通DPFを整理。自治体は「専任職員不在＋ランニングコスト説明不能」が構造的課題（デジタル庁R6アンケート実証）。和歌山県・海南市は実測済み（海南市 BODIK 44セット）。

## Q10. udc-analysisからさわるべきでないデータを検討

- **bonsai**: udc-analysisからさわるべきでないデータを検討。掛け合わせることは有意義。いちじるしく該当しないデータを近似度で測定しよう。データセット評価。kaggleもまわせるぞ。
- **omp**: udc-analysis（298件）をminyo-radarコンセプト語彙でスコアリング → `data/udc_awards_similarity.jsonl`（298行）＋ `analysis/similarity-minyo-radar-20261223.md`。平均4.2点・0点帯64%＝競合不在の空白地帯と診断。BODIK賞（10.6）とアクティビティ部門（9.1）が最も相性良。Kaggle dataset化可能とメモ。

## Q11. 3年区切りで傾向と対策、AI時代において

- **bonsai**: 3年区切りで傾向と対策。AI時代においてどうすべきか。受賞傾向。2025からくだって3年おきに。
- **omp**: 2014-2016/2017-2019/2020-2022/2023-2025 の4バケットで分析。近似度は3年ごとほぼ横ばい（3-5点）＝空白地帯維持。金賞級減少（20%→6%）は応募数増加による希薄化。文化アーカイブ×観光の2クラスタが受賞の柱。AI時代: データはAIに読まれる形で持つ／差別化は実地検証の証拠／0点帯の行政インフラと戦わない／来年度UDC2027も挑戦（企画温存）。

## Q12. 部門ごとの特徴検出

- **bonsai**: 部門ごとの特徴検出。
- **omp**: 部門別スコアリング。一般部門116件（文化アーカイブ25件が最多）、BODIK賞11件（近似10.6で最高）、アクティビティ部門11件（9.1）。GTFS賞・土木・JACIC等のインフラ系は0点帯＝戦わない。

## Q13. 折れ線グラフでsvg作成 python から

- **bonsai**: 折れ線グラフでsvg作成 python から。
- **omp**: `udc-analysis/analysis/charts-minyo-similarity.svg` をPython生成。受賞件数（青）・minyo-radar近似点平均（赤）・金賞級件数（緑破線）の3系列、2015-2025年別。

## Q14. 提出資料mock作成、repoはudc-analysisでいい

- **bonsai**: 提出資料mock作成。repoで。udc-analysisでいいわ。
- **omp**: （未実施・保留）

## Q15. イシュー整理、mcpでやりたい、subagent

- **bonsai**: ミンヨウrepoのイシュー整理。mcpでやりたいぞ。subagent。delegateしてくれmcpで。
- **omp**: IssueTriageエージェントが `minyou-projects docs/kanban/issue-triage-20261223.md` を作成（111件→バケット分類・重複マップ・ラベル提案・stale候補15件・ラベル操作6件）。GitHub MCPは未設定（o2ctl mcp list = No MCP servers）のためgh CLIで実施。minyou-repos-mcp（bonsai/mcp）のcloneはネットワーク不安定で未完了。

## Q16. azemichi・ZINE・プレイリスト・かけごえスタンプ・団体の取り組み例

- **bonsai**: azemichi ZINE おしゃれneo民謡mapプレイリスト かけごえスタンプ オPENミニョウ団体の取り組み例。
- **omp**: minyou-projects #133 を作成（団体の取り組み例）。azemichi（private・内容確認待ち）、ZINE（min-yoh-abc）、neo-minyo-mapプレイリスト、かけごえスタンプを整理。

## Q17. ポッドキャストも企画中

- **bonsai**: ポッドキャストも企画中。
- **omp**: minyou-projects #134 を作成（民謡の音声配信・かけごえ・土地の記憶・旅の記録）。

## Q18. イベントUTAGEも企画中

- **bonsai**: イベントUTAGEも企画中。地域のうたとひととたべものが集まる。
- **omp**: minyou-projects #135 を作成（地域のうた・ひと・たべものが集まるイベント。民謡レーダーの到達証明と連動）。

## Q19. APKはradioooo風のネオ民謡mapのみ

- **bonsai**: apkはradioooo風のネオ民謡mapのみにするか。もうひとつ作るならXR以外。凍結廃止。
- **omp**: TODO.md・ROADMAP.md・dashboard.md に決定を記録。minyou-projects #130 にイシュー化。

## Q20. udc-analysisをprivateにして

- **bonsai**: udcアナリシス privateにしてくださいすぐに。
- **omp**: `gh repo edit bonsai/udc-analysis --visibility private --accept-visibility-change-consequences` で private 化（確認済み）。GitHub Pagesは無効化。

## Q21. 全体の計画と進捗確認、ghとシンク、ダッシュボード

- **bonsai**: 全体の計画と進捗確認、プロマネ的に。ghとシンク。ダッシュボード。
- **omp**: `minyo-radar docs/06-ops/dashboard.md` を作成（Phase 0-4進捗・GATE状態・GitHub同期・APK方針・残タスク）。GATE実測: G1-G3 ✅（URL生存200確認）、G4 ⚠️現地検証待ち、G5 ❌未達（大窪検証が唯一のブロッカー）。

## Q22. minyou-projectsにロードマップ・イシュー作成

- **bonsai**: minyou-projectsのほうにロードマップ イシュー作成。dbもあるし。radarは。
- **omp**: minyou-projects #127-#131 を作成（ロードマップ一本化/通信簿/marker/APK/sim-trail）。

## Q23. bonからbonesはvlmでダンス合成はアーバンデータとちょっとそぐわない

- **bonsai**: bonからbonesはvlmでダンス合成はアーバンデータとちょっとそぐわないよねなんか。
- **omp**: （保留・要確認）

## Q24. 評価分析してみて、評点つけて

- **bonsai**: 評価分析してみて。評点つけて。
- **omp**: （近似度スコアリングは Q10/Q11 で実施済み。個別評点は保留）

## Q25. wikiにだけ書いて、ompとの交換日記journal更新

- **bonsai**: wikiにだけ書いて。ompとの交換日記journal更新しよう。recapが1問一問で、さらにそのまとめをつくる意図。
- **omp**: 本ファイルを作成（1問1答＋まとめ）。bonsai/wiki は private・フォーク不可（同人所有）のため、PRは未作成。pushは Bonsai さん判断。

---

## まとめ（意図）

2026-12-23 は「調査・シミュレーション・通信簿」の大量並行日。1日の間に:

1. **体験の証明**（sim-trail.html: GPS疑似trail＋カメラ重ね合わせの到着証明）を作り、実地検証（12/24 大窪）に備えた。
2. **データの裏付け**（47県通信簿・町史公開調査・研究機関ソース・1919報告）で「民謡データは弱い」弱点をサーベイで可視化し、空白地帯を特定した。
3. **戦略の更新**（コアコンピタンス・UDCオープンデータ戦略・近似度分析・部門特徴）で「地点が特定できる民謡×現地検証の証拠×GPS到达証明」の三層を核に据え、UDC2026/2027への挑戦方針を固定した。
4. **運用の整理**（dashboard・イシュー整理・ロードマップ一本化・APK方針・private化）で、提出（12/27）と凍結・温存の線引きを明文化した。

意図: 「行ってきた証」（GPS実データ・写真・確度ラベル）と「地点が特定できる民謡」を、オープンデータと体験でつなぐ。AI時代に食われないのは、この三層の積。

---

※ この日記はプロジェクトの節目ごとに追記していく。事実だけを書く。分からないことは「未確認」と書く。
