
#!/usr/bin/env python3
"""Build a production-root upload folder from v2. Does not publish anything.
Usage: python3 checks/build_cutover.py /path/to/new-empty-folder"""
import sys, shutil, subprocess
from pathlib import Path

repo=Path(__file__).resolve().parents[1]
src=repo/'v2'
if len(sys.argv)!=2:
 sys.exit(__doc__)
dest=Path(sys.argv[1]).resolve()
if dest.exists() and any(dest.iterdir()):
 sys.exit('Destination must be empty.')
if dest==src or src in dest.parents:
 sys.exit('Destination cannot be inside v2.')
subprocess.run([sys.executable,str(repo/'checks/check_v2.py'),str(src)],check=True)
internal={'GO-LIVE.md','CONFIRM-TC.md','REDIRECTS.md','redirects.csv'}
shutil.copytree(src,dest,dirs_exist_ok=True,ignore=lambda d,names:[n for n in names if Path(d)==src and n in internal])
for page in dest.rglob('*.html'):
 text=page.read_text(encoding='utf-8')
 old='name="redirect" value="https://thomascurtiss.github.io/thomascurtiss-preview/v2/thank-you/"'
 new='name="redirect" value="https://thomascurtiss.com/thank-you/"'
 if old in text: page.write_text(text.replace(old,new),encoding='utf-8')

for name in ['og-office-1200x630.jpg','hero-poster.jpg','tcret-logo.png']:
 p=dest/'assets/img'/name
 if not p.is_file():sys.exit(f'Missing {p}')
 print(f'{p} -> https://thomascurtiss.com/assets/img/{name}')
print('Upload the contents of this folder to the production root at cutover.')
print('Indexing settings are unchanged; follow GO-LIVE.md to open indexing at launch.')
