#!/usr/bin/env python3
"""repo の多重クラスタリング — 複数の軸でグループ化し SQLite に保存。

クラスタリング軸:
1. layer        : repo-map の role 先頭語（hub/app/data/publish/content/deploy）
2. similarity   : repo_similarity.db の combined 類似度（階層的クラスタリング）
3. refs         : 参照グラフ（正本→利用の有向グラフ）でのコミュニティ
4. score_band   : 関連度スコア帯（core/peripheral/other/未集計）
5. entrance     : 8入口（読む/貼る/聞く/集める/探す/見る/話す/選ぶ）への対応

出力: db/repo_similarity.db に clusters テーブル追加
"""
import json, re, sqlite3, math
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OPENMINYO = ROOT / "minyou-projects"
DB_PATH = Path(__file__).resolve().parents[1] / "db" / "repo_similarity.db"

# 8入口マッピング（repo → 入口番号）
ENTRANCE = {
    "min-yoh-abc": 1, "azemichi": 1, "takarabune": 1, "minyo-magazine": 1,
    "minyo-abc-receipt": 2,
    "minyou-de-yoisho": 3,
    "minyo-quest": 4, "minyo-sugoroku": 4, "minyo-report-card-db": 4, "1919": 4,
    "minyo-radar": 5, "kaidou-minyou": 5,
    "zenkoku-seiha": 6, "psyche-effect": 6,
    "openMinyo-collaborators": 7,
    "neo-minyo-land": 8, "minyo-db": 8,
    "openMinyo": 0,
}

def load_repos():
    repo_map = json.load(open(OPENMINYO/"docs/registry/repo-map.json", encoding="utf-8"))
    scored = {r["name"]: r for r in json.load(open(OPENMINYO/"docs/team/scoring/repos-scored.json", encoding="utf-8"))}
    repos = {}
    for r in repo_map["repos"]:
        name = r["repo"].split("/")[-1]
        role = r.get("role","") or r.get("note","")
        sc = scored.get(name, {})
        repos[name] = {
            "repo": r["repo"], "role": role, "note": r.get("note",""),
            "layer": layer_of(role), "score": sc.get("score"), "cls": sc.get("new_cls"),
        }
    return repos

def layer_of(role: str) -> str:
    head = role.split('―')[0].split('—')[0].strip()
    if 'ハブ' in head: return 'hub'
    if 'アプリ' in head: return 'app'
    if 'データ' in head or '場所' in head or '曲と動き' in head or '自治体' in head or '協力者' in head: return 'data'
    if '出版' in head: return 'publish'
    if 'デプロイ' in head: return 'deploy'
    if '聞く' in head or '見る' in head: return 'content'
    return 'other'

def hierarchical_cluster(names, sim, threshold=0.10):
    """単純な凝集型クラスタリング（combined >= threshold で結合）"""
    parent = {n: n for n in names}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    def union(a,b):
        ra,rb = find(a),find(b)
        if ra!=rb: parent[ra]=rb
    for (a,b),v in sim.items():
        if v >= threshold: union(a,b)
    clusters = defaultdict(list)
    for n in names: clusters[find(n)].append(n)
    return clusters

def ref_communities(names, refs):
    """参照グラフでのコミュニティ（正本→利用の双方向で結合）"""
    parent = {n: n for n in names}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    def union(a,b):
        ra,rb = find(a),find(b)
        if ra!=rb: parent[ra]=rb
    # refs: {repo: set(refs)} — 双方向で結合（正本と利用者は近い）
    for a, rs in refs.items():
        for b in rs:
            if a in parent and b in parent:
                union(a,b)
    clusters = defaultdict(list)
    for n in names: clusters[find(n)].append(n)
    return clusters

def main():
    repos = load_repos()
    names = list(repos)

    con = sqlite3.connect(DB_PATH)
    cur = con.cursor()
    cur.execute("DROP TABLE IF EXISTS clusters")
    cur.execute("""CREATE TABLE clusters(
        repo TEXT, axis TEXT, cluster_id TEXT, cluster_name TEXT, members TEXT,
        PRIMARY KEY(repo, axis))""")

    # similarity を読む
    sim = {}
    for row in cur.execute("SELECT repo_a,repo_b,combined FROM similarity"):
        sim[(row[0],row[1])] = row[2]
    # 対称に
    sim_full = {}
    for (a,b),v in sim.items():
        sim_full[(a,b)] = v; sim_full[(b,a)] = v

    # 参照グラフを構築（repo-map note/role から）
    ref_pat = re.compile(r"(kaidou-minyou|zenkoku-seiha|minyo-db|1919|openMinyo-collaborators|minyo-radar|minyo-quest|minyo-sugoroku|neo-minyo-land|min-yoh-abc|azemichi|takarabune|minyou-de-yoisho|psyche-effect|openMinyo)")
    refs = {n: set(ref_pat.findall(repos[n]["role"] + " " + repos[n]["note"])) - {n} for n in names}

    # 1. layer クラスタ
    layer_clusters = defaultdict(list)
    for n in names: layer_clusters[repos[n]["layer"]].append(n)
    for layer, members in layer_clusters.items():
        for m in members:
            cur.execute("INSERT INTO clusters VALUES(?,?,?,?,?)", (m, "layer", layer, f"layer:{layer}", ",".join(sorted(layer_clusters[layer]))))

    # 2. similarity クラスタ（threshold 0.10）
    sim_clusters = hierarchical_cluster(names, sim_full, threshold=0.10)
    for i,(root,members) in enumerate(sim_clusters.items()):
        cid = f"sim-{i:02d}"
        for m in members:
            cur.execute("INSERT INTO clusters VALUES(?,?,?,?,?)", (m, "similarity", cid, f"sim:{cid}", ",".join(sorted(members))))

    # 3. refs コミュニティ
    ref_clusters = ref_communities(names, refs)
    for i,(root,members) in enumerate(ref_clusters.items()):
        cid = f"ref-{i:02d}"
        for m in members:
            cur.execute("INSERT INTO clusters VALUES(?,?,?,?,?)", (m, "refs", cid, f"ref:{cid}", ",".join(sorted(members))))

    # 4. score_band
    for n in names:
        cls = repos[n]["cls"] or "unscored"
        cur.execute("INSERT INTO clusters VALUES(?,?,?,?,?)", (n, "score_band", cls, f"score:{cls}", cls))

    # 5. entrance
    for n in names:
        e = ENTRANCE.get(n, 0)
        cur.execute("INSERT INTO clusters VALUES(?,?,?,?,?)", (n, "entrance", f"e{e}", f"entrance:{e}", f"入口{e}" if e else "ハブ"))

    con.commit()

    # サマリ表示
    print("=== layer clusters ===")
    for layer, members in sorted(layer_clusters.items()):
        print(f"  {layer}: {', '.join(sorted(members))}")
    print("\n=== similarity clusters (threshold 0.10) ===")
    for i,(root,members) in enumerate(sim_clusters.items()):
        print(f"  sim-{i:02d}: {', '.join(sorted(members))}")
    print("\n=== refs communities ===")
    for i,(root,members) in enumerate(ref_clusters.items()):
        print(f"  ref-{i:02d}: {', '.join(sorted(members))}")
    print("\n=== score bands ===")
    bands = defaultdict(list)
    for n in names: bands[repos[n]["cls"] or "unscored"].append(n)
    for cls, members in sorted(bands.items()):
        print(f"  {cls}: {', '.join(sorted(members))}")
    print("\n=== entrances ===")
    ents = defaultdict(list)
    for n in names: ents[ENTRANCE.get(n,0)].append(n)
    for e, members in sorted(ents.items()):
        label = "ハブ" if e==0 else f"入口{e}"
        print(f"  {label}: {', '.join(sorted(members))}")

    con.close()
    print(f"\nwrote clusters to {DB_PATH}")

if __name__ == "__main__":
    main()
