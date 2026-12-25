# MINYO ECOSYSTEM — 民謡エコシステム図

- 図: `minyo-ecosystem.svg`（A4横比率 1680×1188、印刷可）
- 作成: 2026-12-25、文責：任意団体オープンミンヨウ
- repo実在は `gh repo list bonsai` で確認済み（2026-12-25）

## 読み方
- 4列: DATA FOUNDATION（データ基盤）→ CORE（現在の3本＋ハブ）→ EXPERIENCE（体験・入口）→ MEDIA / COMMUNITY（媒体・担い手）、下段 SUPPORT（支える基盤）
- 関連度 5〜2: 線の太さと各ノード右上の数字。5=核・直接依存、4=強い導線、3=参照・派生、2=構想・弱い。破線=間接参照
- ★現在の企画3本: `bonsai/minyo-map` / `bonsai/bon-bone` / `bonsai/47`（通信簿）

## 核の関係
- ハブ `bonsai/minyou-projects` が登録簿・企画管理の正本、各repoへ疎結合
- `bonsai/minyo-db`（曲）と `bonsai/kaidou-minyou`（スポット座標）が全体験のデータ源
- `bonsai/47` 通信簿は `bonsai/minyo-report-card-db` と BODIK 実測を材料に「ないことを可視化」し、公開インセンティブを作る
- 体験側 `bonsai/minyo-radar` / `bonsai/minyo-quest` / `bonsai/minyo-sugoroku` は同じスポット・曲データを別導線で使う
- 媒体側 `bonsai/utage` / `bonsai/zenkoku-seiha` / `bonsai/minyou-de-yoisho` は担い手と観客を増やす入口
