import json, re, datetime
d=json.load(open('/home/hatch/workspace/projects/minyo-dashboard/data.json'))
local={x.lower() for x in d['local']}
today=datetime.date(2026,12,20)

# キーワード群: (正規表現, 点, 根拠ラベル)
NAME_STRONG=[(r'minyo|min-yoh|min_yo|民謡',40,'名前に民謡'),(r'ondo|音頭|bon-odori|bonodori|盆踊',35,'名前に音頭/盆踊り'),
 (r'openminyo|neo-minyo|azemichi|畦道|takarabune|宝船',40,'民謡プロジェクト固有名')]
NAME_MID=[(r'zine|stamp|スタンプ|podcast|quest|radar|janken|dance|bone|bon-bone|report-card|通信簿',20,'入口/担い手の道具名'),
 (r'wakayama|nara|osaka|kainan|arida|kishu|和歌山|奈良|海南|有田|紀州',15,'対象地域名'),
 (r'folk|traditional|heritage|festival|matsuri|祭',15,'民俗・祭り系')]
NAME_CULTURE=[(r'music|song|suno|jazz|radio|kagura|hyottoco|wamono|showa|heisei|yose|歌|音楽|昭和|神楽|ひょっとこ',15,'音楽・民俗文化系の名前')]
DESC=[(r'民謡|民踊|盆踊|音頭|minyo|ondo',30,'説明に民謡語彙'),
 (r'ジン|zine|スタンプ|ポッドキャスト|クエスト|レーダー|棋譜|担い手|継承',15,'説明に入口/担い手語彙'),
 (r'自治体|通信簿|オープンデータ|文化遺産|地域文化',15,'説明にデータ基盤語彙')]
COUPLING=[('入口',r'zine|stamp|podcast|quest|radar|janken|ジン|スタンプ|聞く|読む|貼る'),
 ('データ基盤',r'report-card|通信簿|database|db|map|マップ|1919|^47$|自治体'),
 ('担い手',r'quest|bone|棋譜|募集|継承|dance|踊')]


# 正本文書（memory/groups/open-minyo.md、three-loose-couplings.md、MEMORY.md）に
# 民謡プロジェクトの構成要素として明記されたrepo。名前・説明だけでは判定できないため。
REGISTRY={'47','1919','dororo-project','udc-analysis','openminyo','minyo-radar','zenkoku-seiha',
 'kaidou-minyou','min-yoh-abc','minyo-report-card-db','wakayama-minyo-report-card',
 'nara-minyo-report-card','osaka-minyo-report-card','minyo-paper-survey','neo-minyo-survey',
 'neo-minyo-land','azemichi','takarabune','voice-genre-clusters'}

def score(r):
    name=r['name'].lower(); desc=(r.get('description') or '').lower()
    s=0; why=[]
    for pat,pts,label in NAME_STRONG+NAME_MID+NAME_CULTURE:
        if re.search(pat,name): s+=pts; why.append(f'+{pts} {label}')
    for pat,pts,label in DESC:
        if re.search(pat,desc): s+=pts; why.append(f'+{pts} {label}')
    # 疎結合対応: 対応する層ごとに+10（最大+20、橋渡しを評価）
    layers=[ln for ln,pat in COUPLING if re.search(pat,name+' '+desc)]
    if layers:
        pts=min(20,10*len(layers)); s+=pts; why.append(f'+{pts} 疎結合対応({"・".join(layers)})')
    # 最近の更新
    try:
        upd=datetime.datetime.fromisoformat(r['updatedAt'].replace('Z','+00:00')).date()
        days=(today-upd).days
        if days<=30: s+=15; why.append('+15 直近30日更新')
        elif days<=90: s+=8; why.append('+8 直近90日更新')
        elif days>365: s-=10; why.append('-10 1年以上未更新')
    except Exception: pass
    if name in REGISTRY: s+=40; why.append('+40 正本文書に構成要素として明記')
    # ローカルproject対応
    if name in local: s+=10; why.append('+10 ローカルproject対応あり')
    return s, why, layers

out=[]
for r in d['repos']:
    s,why,layers=score(r)
    cls='core' if s>=60 else 'peripheral' if s>=30 else 'other'
    out.append({**r,'score':s,'why':why,'layers':layers,'new_cls':cls})
import collections
print(collections.Counter(x['new_cls'] for x in out))
print('--- 差分 ---')
for x in sorted(out,key=lambda x:-x['score']):
    if x['cls']!=x['new_cls']:
        print(x['cls'],'->',x['new_cls'],x['score'],x['name'],'|','; '.join(x['why']))
json.dump(out,open('/home/hatch/workspace/projects/minyo-dashboard/repos-scored.json','w'),ensure_ascii=False,indent=1)
print('--- 上位40 ---')
for x in sorted(out,key=lambda x:-x['score'])[:40]:
    print(x['score'],x['new_cls'],x['name'])
