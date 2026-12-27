"""Turns card-details.txt into launchpad/details.js."""
import json
from pathlib import Path
H=Path(__file__).resolve().parent;D=H.parents[1]/'launchpad'
tools=json.loads((D/'catalog.js').read_text()[15:-1])['tools']
out={}
for l in (H/'card-details.txt').read_text().splitlines():
 if not l or l[0]=='#':continue
 k,lv,yes,no,start=l.split('|');out[k]=[int(lv),yes,no]+([start] if start else [])
assert set(out)==set(tools),set(out)^set(tools)
# Black and white logos give off no colour, so the card uses the app's purple light for them.
import re
def grey(h):
 h=h if len(h)==6 else ''.join(c*2 for c in h);v=[int(h[i:i+2],16) for i in (0,2,4)];return max(v)-min(v)<40
logos=json.loads((D/'logos.js').read_text()[13:-2])
mono=[k for k,f in logos.items() if f.startswith('logos/') and all(grey(c) for c in re.findall(r'#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b',(D/f).read_text()))]
(D/'details.js').write_text('window.PLAIN_LOGOS='+json.dumps(mono)+';window.CARD_DETAILS='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n');print(len(mono))
