#!/usr/bin/env python3
"""SVG → 300dpi PNG（resvg）→ A4 PDF。実行: .venv-pdf/bin/python make-pdf.py [base名]"""
import subprocess, sys, pathlib
import img2pdf
HERE = pathlib.Path(__file__).parent
base = sys.argv[1] if len(sys.argv) > 1 else "tanzaku-zine-a4-ja"
node = ("const fs=require('fs');"
        "const {Resvg}=require('/home/hatch/workspace/custom-skills/receiptline_printing/scripts/node_modules/@resvg/resvg-js');"
        f"const svg=fs.readFileSync('{base}.svg');"
        "const r=new Resvg(svg,{fitTo:{mode:'width',value:2480}});"
        f"fs.writeFileSync('{base}-300dpi.png', r.render().asPng());")
subprocess.run(["node", "-e", node], cwd=HERE, check=True)
A4 = (img2pdf.mm_to_pt(210), img2pdf.mm_to_pt(297))
layout = img2pdf.get_layout_fun(pagesize=A4, fit=img2pdf.FitMode.shrink)
with open(HERE / (base + ".pdf"), "wb") as f:
    f.write(img2pdf.convert(str(HERE / (base + "-300dpi.png")), layout_fun=layout))
print(base + ".pdf done")
