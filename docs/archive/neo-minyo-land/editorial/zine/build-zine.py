#!/usr/bin/env python3
"""ZINE MIN'YO ABC ― zine-data.json から HTML版とイラレ用SVG版を生成する。
以後は zine-data.json だけ編集して、このスクリプトを回せば両版が更新される。"""
import json, math, re, base64, pathlib

HERE = pathlib.Path(__file__).parent
import sys
_dfile = sys.argv[1] if len(sys.argv) > 1 else "zine-data.json"
data = json.loads((HERE / _dfile).read_text(encoding="utf-8"))
PAGE_W, STRIP_H = data["page"]["w"], data["page"]["strip_h"]
FONT = "Hiragino Mincho ProN, Yu Mincho, serif"
def esc(t): return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

# ---------- 容量チェック ----------
def check(zone, strip_no):
    if zone["kind"] != "vtext": return
    fs0, lh = zone["fs"], zone["lh"]; used = 0.0
    for b in zone["blocks"]:
        fs = {2: 5.4, 3: 4.0}.get(b.get("h"), fs0)
        l = 1.8 if b.get("h") else lh
        used += math.ceil(len(b["text"]) / int((STRIP_H - 2 * fs0 - 2.5) // fs)) * fs * l
    cap = zone["w"] - 2 * fs0
    print(f"  strip{strip_no} vtext x={zone['x']} w={zone['w']}: {used:.0f}/{cap:.0f}mm {'OK' if used <= cap else '★NG あふれます'}")

# ---------- SVG ----------
def vtext_svg(E, x0, y0, w, h, zone):
    fs0, lh = zone["fs"], zone["lh"]; pad = fs0
    inner_h = h - 2 * pad - 2.5; x_right = x0 + w - pad; col = 0
    for b in zone["blocks"]:
        fs = {2: 5.4, 3: 4.0}.get(b.get("h"), fs0)
        l = 1.8 if b.get("h") else lh
        cpl = max(1, int(inner_h // fs)); pitch = fs * l
        weight = ' font-weight="bold"' if (b.get("h") or b.get("q")) else ""
        for i in range(0, len(b["text"]), cpl):
            chunk = b["text"][i:i + cpl]; cx = x_right - fs / 2 - col * pitch
            tsp = "".join(f'<tspan x="{cx:.1f}" dy="{0 if j == 0 else fs:.1f}">{esc(c)}</tspan>' for j, c in enumerate(chunk))
            fill = "#999" if b.get("ph") else "#222"
            E.append(f'<text y="{y0 + pad + fs:.1f}" font-family="{FONT}" font-size="{fs}"{weight} fill="{fill}">{tsp}</text>')
            col += 1

def build_svg():
    E = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{PAGE_W}mm" height="{data["page"]["h"]}mm" viewBox="0 0 {PAGE_W} {data["page"]["h"]}">',
         f'<rect width="{PAGE_W}" height="{data["page"]["h"]}" fill="#ffffff"/>']
    for i in range(1, 5):
        E.append(f'<line x1="0" y1="{STRIP_H * i}" x2="{PAGE_W}" y2="{STRIP_H * i}" stroke="#888888" stroke-width="0.3" stroke-dasharray="4 2"/>')
        fold = "山折り" if i % 2 == 1 else "谷折り"
        tri = f'{44},{STRIP_H * i - 4.6} {47},{STRIP_H * i - 1.6} {41},{STRIP_H * i - 1.6}' if i % 2 == 1 else f'{44},{STRIP_H * i - 1.6} {47},{STRIP_H * i - 4.6} {41},{STRIP_H * i - 4.6}'
        E.append(f'<polygon points="{tri}" fill="#888888"/>')
        E.append(f'<text x="49" y="{STRIP_H * i - 1.8:.1f}" font-family="{FONT}" font-size="2.2" fill="#888888">{fold} ― 折り線</text>')
    t = data["title"]
    inner = re.search(r"<svg[^>]*>(.*)</svg>", (HERE / t["svg"]).read_text(encoding="utf-8"), re.S).group(1)
    E.append(f'<g transform="translate({t["x"]},{t["y"]}) scale({t["w"] / 220},{t["h"] / 1160})">{inner}</g>')
    E.append(f'<line x1="{t["x"]}" y1="0" x2="{t["x"]}" y2="{t["h"]}" stroke="#111" stroke-width="0.5"/>')
    for si, strip in enumerate(data["strips"]):
        y0 = si * STRIP_H
        for z in strip["zones"]:
            if z.get("bg"):
                E.append(f'<rect x="{z["x"]}" y="{y0}" width="{z["w"]}" height="{STRIP_H}" fill="{z["bg"]}"/>')
            if z["kind"] == "vtext":
                vtext_svg(E, z["x"], y0, z["w"], STRIP_H, z)
                if z["x"] > 0: E.append(f'<line x1="{z["x"]}" y1="{y0}" x2="{z["x"]}" y2="{y0 + STRIP_H}" stroke="#999" stroke-width="0.3"/>')
            elif z["kind"] == "htext":
                pad = 3; cpl = max(1, int((z["w"] - 2 * pad) // z["fs"])); yy = y0 + pad + 3.4
                E.append(f'<text x="{z["x"] + pad}" y="{yy:.1f}" font-family="{FONT}" font-size="3.4" font-weight="bold" fill="#222">{esc(z["head"])}</text>')
                E.append(f'<line x1="{z["x"] + pad}" y1="{yy + 1.6:.1f}" x2="{z["x"] + z["w"] - pad}" y2="{yy + 1.6:.1f}" stroke="#111" stroke-width="0.3"/>')
                for i in range(0, len(z["body"]), cpl):
                    yy += z["fs"] * 1.8
                    E.append(f'<text x="{z["x"] + pad}" y="{yy:.1f}" font-family="{FONT}" font-size="{z["fs"]}" fill="#222">{esc(z["body"][i:i + cpl])}</text>')
                if z["x"] > 0: E.append(f'<line x1="{z["x"]}" y1="{y0}" x2="{z["x"]}" y2="{y0 + STRIP_H}" stroke="#999" stroke-width="0.3"/>')
            elif z["kind"] == "image":
                b64 = base64.b64encode((HERE / z["src"]).read_bytes()).decode()
                ih = z["w"] * 520 / 1470
                E.append(f'<image x="{z["x"]}" y="{y0 + 12}" width="{z["w"]}" height="{ih:.1f}" href="data:image/png;base64,{b64}"/>')
                E.append(f'<text x="{z["x"] + z["w"] / 2}" y="{y0 + 12 + ih + 6:.1f}" font-family="{FONT}" font-size="2.3" fill="#555" text-anchor="middle">{esc(z["caption"])}</text>')
                E.append(f'<line x1="{z["x"] - 3}" y1="{y0}" x2="{z["x"] - 3}" y2="{y0 + STRIP_H}" stroke="#bbb" stroke-width="0.25" stroke-dasharray="1.5 1.5"/>')
        E.append(f'<text x="2" y="{STRIP_H * (si + 1) - 1.5:.1f}" font-family="{FONT}" font-size="2.1" letter-spacing="0.4" fill="#b84935">{esc(strip["tag"])}</text>')
    E.append(f'<rect x="0" y="{STRIP_H * 5}" width="{PAGE_W}" height="{data["page"]["waste_h"]}" fill="#eeeeee"/></svg>')
    (HERE / (data.get("out", "tanzaku-zine-a4-ja") + ".svg")).write_text("\n".join(E), encoding="utf-8")

# ---------- HTML ----------
def build_html():
    H = ['<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>ZINE MIN\'YO ABC ― A4（JSON生成）</title><style>',
         'body{margin:0;background:#333;font-family:"Hiragino Mincho ProN","Yu Mincho",serif;}',
         '.sheet{width:210mm;height:297mm;background:#fff;margin:10px auto;position:relative;overflow:hidden;}',
         '.strip{height:58mm;border-bottom:1px dashed #999;box-sizing:border-box;position:relative;}',
         '.zone{position:absolute;top:0;height:58mm;box-sizing:border-box;overflow:hidden;}',
         '.v{writing-mode:vertical-rl;height:100%;text-align:justify;color:#222;box-sizing:border-box;}',
         '.v h2{font-size:5.4mm;margin:0 0 0 .6em;letter-spacing:.1em;} .v h3{font-size:4mm;margin:0 0 0 .5em;letter-spacing:.08em;} .v .q{font-weight:bold;}',
         '.hz{padding:3mm;} .hz h4{margin:0 0 2mm;font-size:3.4mm;letter-spacing:.1em;border-bottom:1px solid #111;padding-bottom:1mm;}',
         '.tag{position:absolute;left:2mm;bottom:1.2mm;font-size:2.1mm;color:#b84935;letter-spacing:.18em;z-index:3;}',
         '.waste{height:7mm;background:repeating-linear-gradient(45deg,#eee 0 4px,#fff 4px 8px);}',
         '@page{size:A4 portrait;margin:0;} @media print{body{background:#fff}.sheet{margin:0}}</style></head><body><div class="sheet">']
    t = data["title"]
    H.append(f'<div style="position:absolute;left:{t["x"]}mm;top:{t["y"]}mm;width:{t["w"]}mm;height:{t["h"]}mm;border-left:2px solid #111;z-index:2;background:#fff"><img src="{t["png"]}" style="width:{t["w"]}mm;height:{t["h"]}mm;display:block"></div>')
    for si, strip in enumerate(data["strips"]):
        H.append('<div class="strip">')
        if si < 4:
            fold = "山折り" if (si + 1) % 2 == 1 else "谷折り"
            H.append(f'<div style="position:absolute;left:42mm;bottom:1.2mm;font-size:2.2mm;color:#999;z-index:3">▲ {fold} ― 折り線</div>' if fold == "山折り" else f'<div style="position:absolute;left:42mm;bottom:1.2mm;font-size:2.2mm;color:#999;z-index:3">▼ {fold} ― 折り線</div>')
        for z in strip["zones"]:
            bg = f'background:{z["bg"]};' if z.get("bg") else ""
            if z["kind"] == "vtext":
                bl = "".join((f'<h{b["h"]}>{esc(b["text"])}</h{b["h"]}>' if b.get("h") else f'<span class="q">{esc(b["text"])}</span>' if b.get("q") else f'<span class="ph">{esc(b["text"])}</span>' if b.get("ph") else f'<span>{esc(b["text"])}</span>') for b in z["blocks"])
                H.append(f'<div class="zone" style="left:{z["x"]}mm;width:{z["w"]}mm;{bg}"><div class="v" style="font-size:{z["fs"]}mm;line-height:{z["lh"]};padding:{z["fs"]}mm {z["fs"]}mm {z["fs"] + 2.5}mm">{bl}</div></div>')
            elif z["kind"] == "htext":
                H.append(f'<div class="zone hz" style="left:{z["x"]}mm;width:{z["w"]}mm;{bg}font-size:{z["fs"]}mm;line-height:1.8"><h4>{esc(z["head"])}</h4>{esc(z["body"])}</div>')
            elif z["kind"] == "image":
                b64 = base64.b64encode((HERE / z["src"]).read_bytes()).decode()
                H.append(f'<div class="zone" style="left:{z["x"] - 3}mm;width:{z["w"] + 6}mm;text-align:center;padding-top:12mm"><img src="data:image/png;base64,{b64}" style="width:{z["w"]}mm"><div style="font-size:2.3mm;color:#555;margin-top:2mm">{esc(z["caption"])}</div></div>')
        H.append(f'<div class="tag">{esc(strip["tag"])}</div></div>')
    H.append('<div class="waste"></div></div></body></html>')
    (HERE / (data.get("out", "tanzaku-zine-a4-ja") + ".html")).write_text("\n".join(H), encoding="utf-8")

print("容量チェック:")
for i, s in enumerate(data["strips"]):
    for z in s["zones"]: check(z, i + 1)
build_svg(); build_html()
print("生成完了:", data.get("out", "tanzaku-zine-a4-ja") + ".svg / .html")
