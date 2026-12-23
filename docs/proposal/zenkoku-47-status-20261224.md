# 47県整備の現状と公開設定サマリ（2026-12-24）

- 作成: 2026-12-24（omp・3時間自律稼働のまとめ）
- 次の一手: 12/27 UDC2026提出 → 1月にこのサマリの未着手項目から着手

## 1. データ現状

| repo | 内容 | 件数 | 公開 |
|---|---|---|---|
| `zenkoku-seiha/prefectures/` | songs.json（47県） | 61曲（5県・実データ）＋42県骨子（`verified:false`・tracks空） | public（d570a43） |
| `zenkoku-seiha/bone/` | poses.json（3曲） | 3曲・BONE-SPEC v1.0・CC0 | public |
| `kaidou-minyou/data/` | 5県スポット | 36スポット（area 32 / geocoded 4）＋spot-songs join 36（exact 18 / partial 1 / none 17） | public（1c3b794） |
| `bonsai/47 scores/` | 6軸通信簿 | **47/47県**・機械再計算済み | private |
| `minyou-projects/docs/minyo-db/data/` | 通信簿正本 | 同上・CSV/JSON・**CC BY 4.0** | public（90b7bff） |
| `minyo-radar/src/pwa/data/` | network.json | 36 nodes | public |

## 2. 公開設定のルール（確定済み）

- **メタデータ（曲名・出典・座標・join・通信簿）**: CC BY 4.0。出典必須。
- **ボーン（poses.json）**: CC0。音源を含まない（BONE-SPEC §6）。
- **音源（ytdl-*/mp3）**: 権利未確認のまま**公開しない**（`rights.audio` フィールドで管理・ADR: `adr-song-rights-policy.md`）。
- **歌詞**: 全文公開しない（初句＋出典のみ・権利者許諾を別途）。
- **疑似GPS**: `src:"sim"` タグ必須。実GPSとの区別をUI常時表示。

## 3. 12/24に完成した提出物

- 民謡通信簿47県: 採点完了・機械可読化・public公開（元テーブルの加算誤り24県を機械再計算で修正）
- プレゼン雛形7枚: `docs/presentations/udc2026-pitch-skeleton.md`（G4/G5差し込み箇所明示）
- 応募文: 772字（800以内）・47県実測完了に更新
- sim-trail録画: 6.75秒webm（到着証明バッジON確認済み）・PR #66
- 安来節骨格抽出: 190/200フレーム・判定✗部分的を正直に記録（bon-bone 0c5f2da）
- スポット検証スクリプト: kaidou-minyou scripts/verify-spots.js（PASS 31/0）

## 4. 提出後の着手順（1月）

1. 42県骨子へのSURVEY拡張（曲名・出典の実データ化・`verified`をtrueに更新）
2. 36スポットの area→geocoded 化（石碑・歌碑など現地目印のあるものから）
3. `rights` フィールドの61曲への付与と公開可否一覧（`zenkoku-seiha/docs/rights-2026Q1.md`）
4. GPSスポット統合（ADR: `adr-spot-gps-integration.md` の受け入れ基準）
5. 地図メインUX・置き手紙SNS・棋譜保存（BONE-SPEC v1.1）の設計ADR
