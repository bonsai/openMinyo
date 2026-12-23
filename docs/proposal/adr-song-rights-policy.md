# 歌の公開設定一覧と CC0/CC BY 適用ルール（設計ADR・提出後フェーズ）

- 作成: 2026-12-24（omp）
- 状態: 提案（12/27提出完了後に確定）

## 現状（2026-12-24棚卸し）

| repo | データ | 件数 | 権利フィールド |
|---|---|---|---|
| `zenkoku-seiha/prefectures/` | songs.json（5県） | 61曲 | **なし**（title/artist/note/file/source/spotify_playlist のみ） |
| `zenkoku-seiha/bone/` | poses.json（3曲） | 3曲 | BONE-SPEC準拠・`license:"open"`・CC0 |
| `kaidou-minyou/data/` | spot-songs.json | 36スポット×曲join | match: exact 18 / partial 1 / none 17 |

音源の実体（ytdl-*/mp3）は**権利未確認のままローカル保持**。公開はしていない。

## ルール（提案）

### レイヤーごとに権利を分ける（BONE-SPEC §6の原則の一般化）

| レイヤー | 中身 | 適用ライセンス | 根拠 |
|---|---|---|---|
| **メタデータ**（曲名・歌手・出典・座標・join） | 我々が作成した目録 | **CC BY 4.0** | 事実の収録と編集著作権。出典必須 |
| **ボーン**（骨格動作データ） | 自前抽出・紙振付図から変換 | **CC0** | 我々の創作物。出典管理不要で流通最優先 |
| **音源**（mp3/CD収録物） | レコード会社・保存会の録音 | **配布しない**（権利者許諾が取れるまで） | 権利分離。ローカル参照のみ |
| **歌詞** | 作詞家の著作物（死後50年以内は保護） | **全文を公開しない**（初句＋出典のみ・または権利者許諾） | 日本の著作権法。民謡でも採譜・訳詞に別権利があり得る |
| **写真**（石碑・振付図） | 撮影者 | **CC BY 4.0**（自分撮影）／典拠リンク（他者撮影） | 権利者明示 |

### 曲ごとの公開設定ステータス（新フィールド）

`songs.json` の各trackに追加:

```json
{
  "no": 1,
  "title": "串本節",
  "artist": "民謡クルセイダーズ",
  "file": "ytdl-wakayama/02_串本節／民謡クルセイダーズ.mp3",
  "rights": {
    "audio": "unconfirmed",   // confirmed-cc0 | confirmed-licensed | unconfirmed | restricted
    "lyrics": "public-domain", // public-domain | copyrighted | unknown
    "checked_at": null,
    "checked_by": null
  }
}
```

- `audio: "unconfirmed"` の音源は**公開ビルドに含めない**（ビルドスクリプトで除外）。
- 確認が取れたものだけ `confirmed-*` に更新し、`checked_at/checked_by` を記録。

### 適用判断のフロー

```mermaid
flowchart TD
  q1[音源は自前録音か?] -->|yes| c0[confirmed-cc0]
  q1 -->|no| q2[権利者から書面許諾?]
  q2 -->|yes| lic[confirmed-licensed<br/>許諾条項をメモ]
  q2 -->|no| q3[著作権保護期間内か<br/>録音は著隣70年]
  q3 -->|保護切れ| pd[confirmed-cc0 相当<br/>典拠を記録]
  q3 -->|保護内| res[restricted<br/>公開ビルドから除外]
```

### 一覧化の実施手順（提出後・1月）

1. 61曲全てに `rights` フィールドを付与（初期値: audio=unconfirmed / lyrics=unknown）。
2. 公開可否の一覧表 `zenkoku-seiha/docs/rights-2026Q1.md` を作成（曲×権利者推定×典拠×判定）。
3. `restricted` の音源はローカル `ytdl-*` からも削除候補にする（保管リスク回避）。削除はユーザー承認を取ってから。
4. 検証スクリプトで「公開ビルドに unconfirmed 音源が混入しない」ことを自動確認。

## 受け入れ基準

- [ ] 61曲すべてに `rights` フィールドがある
- [ ] 公開ビルドに `unconfirmed`/`restricted` 音源が含まれない（自動検証）
- [ ] ボーン（poses.json）は全て CC0 表記を維持（BONE-SPEC §6の通り音源を含まない）
- [ ] 通信簿（tsuchinbo-47）と同様、メタデータは CC BY 4.0 で公開可能な形に整う

## 関係文書

- `bon-bone/BONE-SPEC.md` §6（音源を含めない・権利分離）
- `docs/proposal/proposal-report-card.md`（通信簿の出所の正直な記載方針）
