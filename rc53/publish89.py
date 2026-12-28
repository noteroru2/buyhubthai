"""Prepare isolated article and inbound link candidates from a reviewed private batch."""
import json,sys,re,html,pathlib,hashlib,urllib.parse
P=pathlib.Path
if not __debug__:raise RuntimeError("Validation must be enabled")
def digest(s):return hashlib.sha256(s.encode()).hexdigest()
def build(d,host,slash,home):
 slug=d['slug']
 assert re.fullmatch('[a-z0-9-]{3,96}',slug)
 route='/guides/'+slug+('/' if slash else '')
 assert route not in home
 name=host.encode().decode('idna')
 title,desc=map(html.escape,[d['title'],d['description']])
 assert not any(c in d['title']+d['description']+d['body'] for c in '{}<>')
 links=[]
 def link(m):
  url=html.unescape(m[2]);u=urllib.parse.urlsplit(url)
  assert u.scheme=='https' and u.netloc==host and u.path.startswith('/') and not u.path.startswith('//') and not any([u.query,u.fragment,'\\' in url,'..' in url])
  links.append(u.path)
  return f'<a href="{html.escape(u.path)}">{m[1]}</a>'
 body=''
 for block in d['body'].split('\n\n'):
  p=re.sub(r'\[([^\]]+)\]\((https://[^()\s]+)\)',link,html.escape(block))
  body+=('<h2>'+p[3:]+'</h2>' if p.startswith('## ') else '<p>'+p+'</p>')+'\n'
 assert body.count('<h2>')>=3 and len(set(links))==len(links)==2 and '](' not in body
 canonical='https://'+host+route
 extra=slug=="office-pc-lot-reconciliation"
 page=f'''---
export const prerender = true;
---
<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>{title}</title>
<meta name="description" content="{desc}" />
<link rel="canonical" href="{canonical}" />
<meta name="twitter:card" content="summary" />
<script type="application/ld+json" is:inline set:html={{JSON.stringify({{"@context":"https://schema.org","@type":"WebSite","name":"BuyHub","url":"https://buyhubthai.com/"}})}}></script>
<script type="application/ld+json" is:inline set:html={{JSON.stringify({{"@context":"https://schema.org","@type":"Article","headline":{json.dumps(d["title"],ensure_ascii=False)},"description":{json.dumps(d["description"],ensure_ascii=False)},"url":"{canonical}","inLanguage":"th"}})}}></script>
<meta property="og:type" content="article" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:url" content="{canonical}" />
<style is:global>
*{{box-sizing:border-box}}body{{margin:0;color:#182d37;background:#f7f8f6;font:18px/1.88 system-ui,sans-serif;overflow-wrap:anywhere}}
nav,article,footer{{max-width:780px;margin:auto;padding:24px clamp(18px,5vw,48px)}}nav,footer{{font-size:16px}}
a{{color:#00635d;text-underline-offset:4px}}nav a{{font-weight:700}}article{{background:white;border-top:5px solid #08736c;border-radius:8px}}
h1,h2{{line-height:1.45;text-wrap:balance}}h1{{font-size:clamp(28px,5vw,40px);margin:12px 0 24px}}h2{{font-size:1.25em;margin:1.7em 0 .35em;color:#105751}}
p{{margin:.6em 0 1em}}small{{color:#536370}}article p:first-of-type{{padding-bottom:20px;border-bottom:1px solid #dae6e3}}
</style>
</head>
<body>
<nav><a href="/">{name}</a>　/　คู่มือ</nav>
<main><article itemscope itemtype="https://schema.org/Article">
<small>คู่มือเตรียมข้อมูลสินค้า</small>
<h1 itemprop="headline">{title}</h1>
<div itemprop="articleBody">
{body}</div>
</article></main>
<footer><a href="/">← กลับหน้าแรก {name}</a></footer>
</body>
</html>
'''
 if not extra:page=page[:page.index('<meta name="twitter:card"')]+page[page.index('<meta property="og:type"'):]
 if d['site']=='amphon':
  page=f"""---
import BaseLayout from '../../layouts/BaseLayout.astro';
export const prerender = true;
---
<BaseLayout title="{title}" description="{desc}" canonical="{canonical}" ogType="article" ogImage="https://amphon.co.th/images/og/og-home.webp">
<article class="seller-guide">
<h1>{title}</h1>
{body}</article>
</BaseLayout>
<style>
.seller-guide{{max-width:780px;margin:auto;padding:clamp(18px,4vw,44px);font-size:18px;line-height:1.9;overflow-wrap:anywhere}}
h1,h2{{line-height:1.45}}h1{{font-size:clamp(28px,4vw,40px)}}h2{{font-size:1.25em;margin:1.7em 0 .4em}}p{{margin:.75em 0}}a{{text-decoration:underline;text-underline-offset:4px}}
</style>
"""
 tag=next(t for t in ['</main>','</BaseLayout>','</Layout>'] if t in home)
 assert home.count(tag)==1
 anchor=f'<aside style="max-width:72rem;margin:1rem auto;padding:1rem;text-align:center"><a style="text-decoration:underline;text-underline-offset:4px" href="{route}">อ่านคู่มือเพิ่มเติม • {title}</a></aside>\n'
 new=home.replace(tag,anchor+tag)
 return route,links,{'src/pages/index.astro':new,'src/pages/guides/'+slug+'.astro':page}
if __name__=='__main__':
 batch,sites,work=sys.argv[1:]
 rows=json.load(open(batch));registry=json.load(open(sites));work=P(work)
 assert len(rows)==len({d['title'] for d in rows})==len(registry)==12 and {x['site'] for x in rows}==set(registry)
 for d in rows:
  k=d['site'];s=registry[k];old=json.load(open(work/(k+'.json')))
  route,links,files=build(d,s['host'],k not in ['korat','buyhubthai','amphon'],old['home'])
  data=dict(site=k,host=s['host'],repo=s['repo'],base=old['ref'],route=route,links=links,title=d['title'],description=d['description'],files=files,original=digest(old['home']),hashes={p:digest(v) for p,v in files.items()})
  (work/(k+'.out')).write_text(json.dumps(data,ensure_ascii=False))
