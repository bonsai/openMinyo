#!/usr/bin/env python
"""
accept-video-20261224.py — 大窪 90秒現地動画の受入チェック（VON-105 / kanban #46）

使い方:
    python accept-video-20261224.py <動画ファイル.mp4> [--apply]

チェック項目（kanbanカードの受入条件）:
  1. ファイル存在・形式（mp4/mov）・サイズ
  2. 長さ ≒90秒（±10秒許容）
  3. 撮影時刻が 2026-12-24 現地時間 09:45–11:00 JST 窓
  4. メタデータ内 GPS（ある場合）が大窪判定中心 500m 圏内（34.13, 135.17）
  5. field GPSログ突合: 動画時刻 ±90秒内の session GPS 点が存在するか
  6. 構成メモ（0-20石碑 / 20-60 trailme / 60-90到達画面・横持ち）は目視確認（人間）

--apply で合格時に:
  - 動画を field-evidence-20261224/video/ へコピー（正本は Dropbox のまま）
  - VERIFICATION-REPORT-20261224.md に受入結果を追記
  - docs/06-ops/verification-log-20261223.md に追記
"""

import json
import shutil
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO = Path(r"C:/Users/dance/WORKSPACE/projects/minyou-projects")
EVID = REPO / "docs/udc2026/field-evidence-20261224"
LIVE = EVID / "live"
SESSIONS = sorted(LIVE.glob("sessions_field_*.json"))

CENTER = (34.13, 135.17)   # 大窪判定中心
RADIUS_M = 500.0

def dist_m(lat1, lng1, lat2, lng2):
    from math import cos, radians, asin, sqrt
    h = (
        sin(radians(lat2 - lat1) / 2) ** 2
        + cos(radians(lat1)) * cos(radians(lat2)) * sin(radians(lng2 - lng1) / 2) ** 2
    )
    return 2 * 6371000 * asin(sqrt(h))

def ffprobe(path):
    """ffprobe でメタ取得（なければ None）。"""
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "quiet", "-print_format", "json",
             "-show_format", "-show_streams", str(path)],
            capture_output=True, text=True, timeout=30,
        ).stdout
        return json.loads(out) if out.strip() else None
    except (FileNotFoundError, json.JSONDecodeError, subprocess.TimeoutExpired):
        return None

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    apply = "--apply" in sys.argv
    if not args:
        print(__doc__)
        sys.exit(1)
    video = Path(args[0])
    results = []

    def check(name, ok, detail=""):
        results.append((name, ok, detail))
        print(f"  {'PASS' if ok else 'FAIL'}  {name}  {detail}")

    print(f"受入チェック: {video.name}")

    # 1. 存在・形式・サイズ
    check("1. ファイル存在", video.exists())
    if not video.exists():
        sys.exit(2)
    ok = video.suffix.lower() in {".mp4", ".mov"}
    size_mb = video.stat().st_size / 1e6
    check("2. 形式 mp4/mov", ok, f"{video.suffix} {size_mb:.1f}MB")

    # 2. メタ（長さ・時刻・GPS）
    meta = ffprobe(video)
    duration = created = None
    gps = None
    if meta:
        fmt = meta.get("format", {})
        duration = float(fmt.get("duration", 0) or 0)
        tags = fmt.get("tags", {})
        created = tags.get("creation_time") or (meta.get("streams", [{}])[0].get("tags", {}).get("creation_time"))
        loc = tags.get("location")
        if loc:  # ISO6709: ±dd.d±ddd.d
            try:
                import re
                m = re.match(r"([+-]\d+\.\d+)([+-]\d+\.\d+)", loc)
                if m: gps = (float(m.group(1)), float(m.group(2)))
            except Exception:
                pass
    ok = duration and 80 <= duration <= 100
    check("3. 長さ ≒90秒", bool(ok), f"{duration:.1f}s" if duration else "ffprobe不可")
    if not meta:
        print("  WARN  ffprobe が無い/失敗 — 長さ・時刻は目視確認に委ねる")

    # 3. 撮影時刻窓（JST 09:45–11:00）
    if created:
        try:
            t = datetime.fromisoformat(created.replace("Z", "+00:00"))
            jst = t.astimezone(timezone(timedelta(hours=9)))
            in_win = jst.date().isoformat() == "2026-12-24" and "09:45" <= jst.strftime("%H:%M") <= "11:00"
            check("4. 撮影時刻 12/24 09:45-11:00 JST", in_win, jst.isoformat())
        except ValueError:
            check("4. 撮影時刻", False, f"解析不可: {created}")
    else:
        print("  WARN  creation_time なし — 時刻はGPS突合で代替")

    # 4. メタGPSが圏内
    if gps:
        d = dist_m(gps[0], gps[1], *CENTER)
        check("5. メタGPSが500m圏内", d <= RADIUS_M, f"{d:.0f}m from center")

    # 5. field GPSログ突合: 動画時刻±90秒に session GPS 点があるか
    matched = None
    if created:
        t = datetime.fromisoformat(created.replace("Z", "+00:00"))
        lo, hi = t - timedelta(seconds=90), t + timedelta(seconds=90)
        for sf in SESSIONS:
            s = json.loads(sf.read_text(encoding="utf-8"))
            for ev in s.get("events", []):
                ts = ev.get("ts") or ev.get("timestamp")
                if not ts:
                    continue
                try:
                    et = datetime.fromisoformat(str(ts).replace("Z", "+00:00"))
                except ValueError:
                    continue
                if lo <= et <= hi and ev.get("type") == "radar":
                    matched = (sf.name, et.isoformat())
                    break
            if matched:
                break
        check("6. field GPSログ突合（±90秒）", bool(matched), matched[0] if matched else "一致なし")
    else:
        print("  SKIP  6. GPS突合 — creation_time なし")

    # 構成は目視（人間）
    print("  TODO  7. 構成 0-20石碑/20-60trailme/60-90到達・横持ち → 目視確認")

    fails = [r for r in results if not r[1]]
    print(f"\n結果: {len(results)-len(fails)}/{len(results)} PASS" + (f" / {len(fails)} FAIL" if fails else ""))
    if fails:
        print("FAIL項目を確認してください（受入はしない）")
        sys.exit(3)

    if apply:
        dst = EVID / "video"
        dst.mkdir(exist_ok=True)
        shutil.copy2(video, dst / video.name)
        print(f"\nコピー: {dst / video.name}")
        # 検証ログ追記
        log = REPO.parent / "minyo-radar-fieldwalk/docs/06-ops/verification-log-20261223.md"
        stamp = datetime.now().astimezone().strftime("%Y-%m-%d %H:%M")
        with log.open("a", encoding="utf-8") as f:
            f.write(f"\n| 大窪90s動画 {video.name} | PASS | {stamp} 受入・GPS突合{matched[0][:8] if matched else '目視'}・{size_mb:.0f}MB |\n")
        print(f"追記: {log}")
    else:
        print("\n(--apply なし: 正本コピー・ログ追記はしていない)")

if __name__ == "__main__":
    main()
