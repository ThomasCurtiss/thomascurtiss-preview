
#!/usr/bin/env python3
"""Check the v2 site. Usage: python3 checks/check_v2.py [--browser] [v2 directory]"""
import sys, re, json, html, threading, functools, http.server, shutil
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import quote, urlsplit, unquote

args=[a for a in sys.argv[1:] if not a.startswith('--')]
browser='--browser' in sys.argv
ROOT=Path(args[0]).resolve() if args else Path(__file__).resolve().parents[1]/'v2'
errors=[]
def fail(f,msg): errors.append(f'{f}: {msg}')

class Page(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=False)
  self.canonical=[]; self.ld=[]; self.cur=None; self.visible=[]; self.skip=0
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='link' and 'canonical' in (a.get('rel') or '').lower().split():
   self.canonical.append(html.unescape(a.get('href') or ''))
  if tag=='script':
   self.cur=[] if (a.get('type') or '').lower()=='application/ld+json' else None
  if tag in ('script','style'): self.skip+=1
  for k in ('alt','title','content'):
   if a.get(k) and tag in ('img','meta','input'): self.visible.append(html.unescape(a[k]))
 def handle_endtag(self,tag):
  if tag=='script' and self.cur is not None:
   self.ld.append(''.join(self.cur)); self.cur=None
  if tag in ('script','style') and self.skip: self.skip-=1
 def handle_data(self,data):
  if self.cur is not None: self.cur.append(data)
  if not self.skip: self.visible.append(data)
 def handle_entityref(self,name):
  if self.cur is not None:self.cur.append('&'+name+';')
  if not self.skip:self.visible.append(html.unescape('&'+name+';'))
 def handle_charref(self,name):
  if self.cur is not None:self.cur.append('&#'+name+';')
  if not self.skip:self.visible.append(html.unescape('&#'+name+';'))

def absolute(u):
 return isinstance(u,str) and re.fullmatch(r'https://thomascurtiss\.com/(?:[^\s]*)',u) is not None

pages=sorted(ROOT.rglob('*.html'))
blocks=canons=0
for p in pages:
 f=str(p.relative_to(ROOT))
 s=p.read_text(encoding='utf-8')
 d=Page(); d.feed(s); d.close()
 if d.cur is not None: fail(f,'unclosed JSON-LD script')
 if s.count('application/ld+json')!=len(d.ld):
  fail(f,f'found {s.count("application/ld+json")} JSON-LD declarations but {len(d.ld)} closed blocks')
 if len(d.canonical)!=1: fail(f,f'expected one canonical, found {len(d.canonical)}')
 for c in d.canonical:
  canons+=1
  if not absolute(c):fail(f,'canonical is not an absolute https://thomascurtiss.com/ URL: '+c)
 for b in d.ld:
  blocks+=1
  try: json.loads(b)
  except Exception as e: fail(f,'invalid JSON-LD: '+str(e))
  if re.search(r'\[Sample',html.unescape(b),re.I):fail(f,'[Sample] in JSON-LD')
 vis=''.join(d.visible)
 if re.search('[\u2013\u2014]',vis):fail(f,'en or em dash in visible text')

import xml.etree.ElementTree as ET
locs=[e.text or '' for e in ET.parse(ROOT/'sitemap.xml').getroot().iter() if e.tag.split('}')[-1]=='loc']
for u in locs:
 if not absolute(u):fail('sitemap.xml','loc is not an absolute https://thomascurtiss.com/ URL: '+u)
 else:
  path=unquote(urlsplit(u).path).lstrip('/')
  target=ROOT/path
  if path=='' or path.endswith('/'):target=target/'index.html'
  if not target.exists():fail('sitemap.xml','loc has no matching file: '+u)

llms=(ROOT/'llms.txt').read_text(encoding='utf-8')
if re.search(r'\[Sample',llms,re.I):fail('llms.txt','[Sample] found')

for p in ROOT.rglob('*'):
 if not p.is_file() or 'vendor' in p.relative_to(ROOT).parts:continue
 if p.suffix not in {'.html','.css','.js','.txt','.xml','.md','.csv','.svg','.json'} and p.name not in {'f.rss','_redirects'}:continue
 s=p.read_text(encoding='utf-8')
 decoded=html.unescape(s)
 f=str(p.relative_to(ROOT))
 if re.search('[\u2013\u2014]',decoded) or re.search(r'\\u201[34]',s,re.I):
  fail(f,'en or em dash found')
 if re.search(r'seminar',decoded,re.I):fail(f,'seminar mention')

for img in ['og-office-1200x630.jpg','hero-poster.jpg','tcret-logo.png']:
 if not (ROOT/'assets/img'/img).is_file():fail('assets/img/'+img,'required image missing')

rendered=0
if browser:
 from playwright.sync_api import sync_playwright
 class Quiet(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
 server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
 threading.Thread(target=server.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{server.server_port}/'
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=shutil.which('google-chrome') or '/usr/bin/google-chrome',args=['--no-sandbox'])
  ctx=b.new_context(viewport={'width':1280,'height':900},reduced_motion='reduce')
  # Check redirect stubs without following them so every file is inspected itself.
  for p in pages:
   f=p.relative_to(ROOT).as_posix()
   s=p.read_text(encoding='utf-8')
   stub='http-equiv="refresh"' in s
   pg=ctx.new_page()
   if stub:
    pg.set_content(re.sub(r'<meta http-equiv="refresh"[^>]*>','',s),wait_until='load')
   else:
    pg.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    pg.route('https://fonts.gstatic.com/**',lambda r:r.abort())
    pg.goto(base+quote(f),wait_until='load')
   info=pg.evaluate("""() => {
     const h=document.querySelector('h1');
     const text=document.body ? document.body.innerText.trim() : '';
     return {text:text, visibleH1: !!(h && h.getClientRects().length && getComputedStyle(h).visibility!=='hidden'),
             ld:[...document.querySelectorAll('script[type="application/ld+json"]')].map(e=>e.textContent)};
   }""")
   minimum=10 if stub else 200
   if len(info['text'])<minimum or (not stub and not info['visibleH1']):
    fail(f,f"Chrome rendered insufficient text ({len(info['text'])} chars), visible H1: {info['visibleH1']}")
   if re.search('[\u2013\u2014]',info['text']):fail(f,'Chrome visible text has en or em dash')
   if re.search('seminar',info['text'],re.I):fail(f,'Chrome visible text mentions seminar')
   for block in info['ld']:
    try:json.loads(block)
    except Exception as e:fail(f,'JSON-LD as parsed by Chrome is invalid: '+str(e))
   rendered+=1
   pg.close()
  b.close()
 server.shutdown()

print(f'Pages: {len(pages)}; rendered in Chrome: {rendered}; JSON-LD blocks: {blocks}; canonicals: {canons}; sitemap locs: {len(locs)}')
if errors:
 print(f'FAILED: {len(errors)} issue(s)')
 for e in errors:print(' - '+e)
 sys.exit(1)
print('PASS')
