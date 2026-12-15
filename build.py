#!/usr/bin/env python3
"""Build index.html from src/. Edit src/content.js (content), src/tools.js (table/graph/lab tools), src/app.js (pages), then:  python3 build.py
Shared pieces: src/style.css (same look as the Explain trainer), src/app.css (extra styles), src/progress_io.js (download/load saved progress)."""
import os
here=os.path.dirname(os.path.abspath(__file__))
r=lambda p:open(os.path.join(here,'src',p),encoding='utf-8').read()
h=r('home_template.html')
for k,f in [('STYLE','style.css'),('APPCSS','app.css'),('PIO','progress_io.js'),('CONTENT','content.js'),('TOOLS','tools.js'),('BANKS','banks.js'),('DIAGS','diagrams.js'),('HDATA',['content_h1.js','content_h2.js','banks_h.js','content_s3.js']),('LEVELS','levels.js'),('HLEVELS',['levels_h.js','looks.js','glossary.js']),('APP','app.js')]:
    marker=('/*__%s__*/'%k)
    assert marker in h,k
    h=h.replace(marker,''.join(r(x)+'\n' for x in (f if isinstance(f,list) else [f])))
open(os.path.join(here,'index.html'),'w',encoding='utf-8').write(h)
print('built index.html (%d KB)'%(len(h)//1024))
