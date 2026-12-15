#!/usr/bin/env python3
"""Build index.html from src/. Edit src/content.js (content) and src/home_template.html (layout), then:  python3 build.py
Shared pieces: src/style.css (same look as the Explain trainer), src/progress_io.js (download/load saved progress)."""
import os
here=os.path.dirname(os.path.abspath(__file__))
r=lambda p:open(os.path.join(here,'src',p),encoding='utf-8').read()
h=r('home_template.html').replace('/*__STYLE__*/',r('style.css')).replace('/*__CONTENT__*/',r('content.js'))
open(os.path.join(here,'index.html'),'w',encoding='utf-8').write(h)
print('built index.html (%d KB)'%(len(h)//1024))
