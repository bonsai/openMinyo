#!/usr/bin/env python3
"""repo 間の類似度・相関を計算して SQLite に保存する。

データ源:
- minyou-projects/docs/registry/repo-map.json  (役割・正本)
- minyou-projects/docs/team/scoring/repos-scored.json (関連度スコア)
- minyou-projects/docs/registry/repo-personas.md (性格・口癖)

出力: db/repo_similarity.db
  repos(name, role, canon_owner, layer, score, cls)
  similarity(repo_a, repo_b, jaccard, cosine_tfidf, role_match, shared_refs, combined)
"""
import json, re, sqlite3, math, os, sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]  # WORKSPACE/projects
OPENMINYO = ROOT / "minyou-projects"
DB_PATH = Path(__file__).resolve().parents[1] / "db" / "repo_similarity.db"

LAYER_MAP = {
    "ハブ": "hub", "アプリ": "app", "データ": "data", "出版": "publish", "デプロイ": "deploy",
}
def layer_of(role: str) -> str:
    # role の先頭語で分類（「場所 ―」はデータ正本、「アプリ ―」はアプリ等）
    head = role.split('―')[0].split('—')[0].strip()
    if 'ハブ' in head: return 'hub'
    if 'アプリ' in head: return 'app'
    if 'データ' in head or '場所' in head or '曲と動き' in head or '自治体' in head or '協力者' in head: return 'data'
    if '出版' in head: return 'publish'
    if 'デプロイ' in head: return 'deploy'
    if '聞く' in head or '見る' in head: return 'content'
    return 'other' 

def canon_of(role: str) -> str:
    """role 文字列から正本/参照の手がかりを抽出"""
    return role

def tokens(text: str) -> set:
    # 日本語はそのまま、英数は分割。bigramも使う
    t = set(re.findall(r"[a-z0-9\-]+", text.lower()))
    # 日本語の2-gram
    jp = re.findall(r"[ぁ-んァ-ヶ一-龥]{2,}", text)
    for w in jp:
        t.add(w)
        for i in range(len(w)-1):
            t.add(w[i:i+2])
    return t

def jaccard(a: set, b: set) -> float:
    if not a or not b: return 0.0
    return len(a & b) / len(a | b)

def cosine(v1: Counter, v2: Counter) -> float:
    if not v1 or not v2: return 0.0
    dot = sum(v1[k]*v2.get(k,0) for k in v1)
    n1 = math.sqrt(sum(x*x for x in v1.values()))
    n2 = math.sqrt(sum(x*x for x in v2.values()))
    return dot/(n1*n2) if n1 and n2 else 0.0

def tfidf_vecs(docs: dict[str, set]) -> dict[str, Counter]:
    N = len(docs)
    df = Counter()
    for d in docs.values():
        for t in d: df[t] += 1
    vecs = {}
    for name, terms in docs.items():
        v = Counter()
        for t in terms:
            v[t] = (1 + math.log(len(terms))) * math.log((N+1)/(df[t]+1))
        vecs[name] = v
    return vecs

def main():
    repo_map = json.load(open(OPENMINYO/"docs/registry/repo-map.json", encoding="utf-8"))
    scored = {r["name"]: r for r in json.load(open(OPENMINYO/"docs/team/scoring/repos-scored.json", encoding="utf-8"))}
    personas = {}
    pfile = OPENMINYO/"docs/registry/repo-personas.md"
    if pfile.exists():
        for line in pfile.read_text(encoding="utf-8").splitlines():
            m = re.match(r"\|\s*\*\*(bonsai/[^*]+)\*\*\s*\|([^|]+)\|([^|]+)\|", line)
            if m:
                personas[m.group(1).split("/")[-1]] = {"persona": m.group(2).strip(), "catch": m.group(3).strip()}

    repos = {}
    for r in repo_map["repos"]:
        name = r["repo"].split("/")[-1]
        role = r.get("role","") or r.get("note","")
        note = r.get("note","")
        sc = scored.get(name, {})
        p = personas.get(name, {})
        text = f"{name} {role} {note} {p.get('persona','')} {p.get('catch','')} {sc.get('description','')}"
        repos[name] = {
            "repo": r["repo"], "role": role, "note": note,
            "layer": layer_of(role), "score": sc.get("score"), "cls": sc.get("new_cls"),
            "persona": p.get("persona",""), "catch": p.get("catch",""),
            "text": text, "tokens": tokens(text),
        }

    names = list(repos)
    vecs = tfidf_vecs({n: repos[n]["tokens"] for n in names})

    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    con = sqlite3.connect(DB_PATH)
    cur = con.cursor()
    cur.execute("DROP TABLE IF EXISTS repos")
    cur.execute("DROP TABLE IF EXISTS similarity")
    cur.execute("""CREATE TABLE repos(
        name TEXT PRIMARY KEY, repo TEXT, role TEXT, layer TEXT,
        score INTEGER, cls TEXT, persona TEXT, catch TEXT, note TEXT)""")
    cur.execute("""CREATE TABLE similarity(
        repo_a TEXT, repo_b TEXT,
        jaccard REAL, cosine_tfidf REAL, role_match REAL,
        shared_refs REAL, combined REAL,
        PRIMARY KEY(repo_a, repo_b))""")

    for n in names:
        r = repos[n]
        cur.execute("INSERT INTO repos VALUES(?,?,?,?,?,?,?,?,?)",
            (n, r["repo"], r["role"], r["layer"], r["score"], r["cls"], r["persona"], r["catch"], r["note"]))

    # 参照関係（正本・uses）をテキストから抽出
    ref_pat = re.compile(r"(kaidou-minyou|zenkoku-seiha|minyo-db|1919|openMinyo-collaborators|minyo-radar|minyo-quest|minyo-sugoroku|neo-minyo-land|min-yoh-abc|azemichi|takarabune|minyou-de-yoisho|psyche-effect|openMinyo)")
    refs = {n: set(ref_pat.findall(r["text"])) - {n} for n, r in repos.items()}

    for i, a in enumerate(names):
        for b in names[i+1:]:
            ra, rb = repos[a], repos[b]
            jac = jaccard(ra["tokens"], rb["tokens"])
            cos = cosine(vecs[a], vecs[b])
            role_match = 1.0 if ra["layer"] == rb["layer"] else 0.0
            shared = len(refs[a] & refs[b]) / max(1, len(refs[a] | refs[b])) if (refs[a] | refs[b]) else 0.0
            # combined: jaccard 0.4 + cosine 0.4 + role 0.1 + shared_refs 0.1
            combined = 0.4*jac + 0.4*cos + 0.1*role_match + 0.1*shared
            cur.execute("INSERT INTO similarity VALUES(?,?,?,?,?,?,?)",
                (a, b, round(jac,4), round(cos,4), role_match, round(shared,4), round(combined,4)))

    con.commit()
    # サマリ表示
    cur.execute("SELECT repo_a,repo_b,combined,jaccard,cosine_tfidf,role_match,shared_refs FROM similarity ORDER BY combined DESC LIMIT 20")
    print("=== top-20 similar pairs ===")
    for row in cur.fetchall():
        print(f"{row[0]:25s} ~ {row[1]:25s}  combined={row[2]:.3f} jac={row[3]:.3f} cos={row[4]:.3f} role={row[5]:.0f} refs={row[6]:.3f}")
    con.close()
    print(f"\nwrote {DB_PATH}")

if __name__ == "__main__":
    main()
