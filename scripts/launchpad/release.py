"""Run before every release: gives all launcher files a new version number so phones never mix old and new."""
import re
from pathlib import Path
R=Path(__file__).resolve().parents[2];sw=R/'sw.js';s=sw.read_text()
n=int(re.search(r'launchpad-v(\d+)',s).group(1))+1;sw.write_text(re.sub(r'launchpad-v\d+',f'launchpad-v{n}',s))
for f in ('index.html','launchpad/index.html'):
 p=R/f;p.write_text(re.sub(r'\?v=\d+"',f'?v={n}"',p.read_text()))
print('version',n)
