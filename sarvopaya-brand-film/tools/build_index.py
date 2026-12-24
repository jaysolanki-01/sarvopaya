#!/usr/bin/env python3
"""Generates the root compositions (16:9, 9:16, 4:5). Edit SCENES to change timings."""
import os, shutil
def sync(d):
    """HyperFrames rejects symlinks, so each format folder gets a generated copy (git-ignored) of the shared sources."""
    for l in ("assets","compositions"):
        t=d+"/"+l
        if os.path.islink(t): os.unlink(t)
        if os.path.isdir(t): shutil.rmtree(t)
        shutil.copytree(l,t,ignore=shutil.ignore_patterns("sfx") if l=="assets" else None)
# (composition id, file, start, duration)
SCENES=[("scene-01-awakening",0,7),("scene-02-problem",7,8),("scene-03-convergence",15,8),("scene-04-digital-engine",23,9),
        ("scene-05-capabilities",32,10),("scene-06-momentum",42,7),("scene-07-brand-reveal",49,7),("scene-08-final-card",56,4)]
FORMATS={".":(1920,1080,"landscape"),"formats/9x16":(1080,1920,"portrait"),"formats/4x5":(1080,1350,"portrait")}
TOTAL=max(s+d for _,s,d in SCENES)
def build(d,W,H,res):
    has_audio=os.path.exists("assets/audio/final-mix.wav")
    os.makedirs(d,exist_ok=True)
    if d!=".": sync(d)
    clips="\n".join(f'  <div class="clip" id="clip-{c}" data-composition-id="{c}" data-composition-src="compositions/{c}.html" data-start="{s}" data-duration="{d}" data-track-index="{i}" data-width="{W}" data-height="{H}"></div>' for i,(c,s,d) in enumerate(SCENES))
    audio=f'\n  <audio id="mix" src="assets/audio/final-mix.wav" data-start="0" data-duration="{TOTAL}" data-track-index="20" data-volume="1"></audio>' if has_audio else ""
    html=f'''<!doctype html>
<html lang="en" data-resolution="{res}" data-fps="30">
<head><meta charset="UTF-8"/><meta name="viewport" content="width={W}, height={H}"/>
<script>window.__FILM={{W:{W},H:{H}}};</script>
<script src="assets/gsap.min.js"></script>
<script src="assets/fx.js"></script>
<style>
@font-face{{font-family:'Space Grotesk';font-weight:500;src:url(assets/fonts/space-grotesk-latin-500-normal.woff2)}}
@font-face{{font-family:'Space Grotesk';font-weight:700;src:url(assets/fonts/space-grotesk-latin-700-normal.woff2)}}
:root{{--ground:#08090D;--red:#ED2830;--blue:#00D9FF;--purple:#8B5CF6;--emerald:#00E5A8;--orange:#FF8A30;--gold:#F2C94C;--font-display:'Space Grotesk',sans-serif}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:{W}px;height:{H}px;overflow:hidden;background:var(--ground)}}
#root{{position:relative;width:{W}px;height:{H}px;font-family:var(--font-display)}}
</style></head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="{W}" data-height="{H}">
{clips}{audio}
</div>
<script>
window.__timelines=window.__timelines||{{}};
const tl=gsap.timeline({{paused:true}});
window.__timelines["main"]=tl;tl.seek(0);
</script>
</body></html>
'''
    open(d+"/index.html","w").write(html)
for n,(W,H,r) in FORMATS.items(): build(n,W,H,r)
# Render: npx hyperframes render -o output/x.mp4            (16:9)
#         npx hyperframes render formats/9x16 -o output/y.mp4
print("built",list(FORMATS),"total",TOTAL,"s")

# ---- website hero loop: its own 16 s root, no text/logo/audio, seamless (all motion periodic in 16 s)
def build_loop():
    d="formats/loop";os.makedirs(d,exist_ok=True)
    sync(d)
    html=open("index.html").read()
    import re
    head=html[:html.index("<body>")]
    body='''<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="16" data-width="1920" data-height="1080">
  <div class="clip" id="clip-website-loop" data-composition-id="website-loop" data-composition-src="compositions/website-loop.html" data-start="0" data-duration="16" data-track-index="0" data-width="1920" data-height="1080"></div>
</div>
<script>
window.__timelines=window.__timelines||{};
const tl=gsap.timeline({paused:true});window.__timelines["main"]=tl;tl.seek(0);
</script>
</body></html>
'''
    head=re.sub(r"<audio[^>]*></audio>","",head)
    open(d+"/index.html","w").write(head+body)
build_loop()
