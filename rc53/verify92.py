"""Check the published guide, homepage and internal links from the release registry."""
import json, pathlib, concurrent.futures, urllib.parse as url, subprocess, bs4, re, sys
registry=json.loads(pathlib.Path(__file__).with_name('release92.json').read_text())
def read(host,path):
 target='https://'+host+url.quote(path)
 req=subprocess.run(['curl','--max-time','25','--proto','=https','-sS','--max-filesize','6000000','-D','-','-w','\n%{http_code}',target],capture_output=True,check=True)
 buf,status=req.stdout.rsplit(b'\n',1)
 if status!=b'200':raise ValueError(path+' HTTP '+status.decode())
 headers,body=buf.split(b'\r\n\r\n',1)
 soup=bs4.BeautifulSoup(body.decode('utf8','replace'),'html.parser')
 tags=[n.get('content','') for n in soup.select('meta[name=robots],meta[name=googlebot]')]
 if re.search(r'(?i)\b(noindex|none)\b',' '.join(tags+re.findall('(?im)^x-robots-tag:.*',headers.decode('utf8','replace')))):raise ValueError('Indexing disabled')
 if any(len(soup.select(q))!=1 for q in ['title','h1','meta[name=description]','link[rel=canonical]']):raise ValueError(path+' missing or duplicate SEO fields')
 u=url.urlsplit(soup.select_one('link[rel=canonical]')['href'])
 if u.scheme!='https' or u.netloc.encode('idna').decode()!=host or url.unquote(u.path or '/')!=path or u.query or u.fragment:raise ValueError(path+' canonical')
 return soup
def check(d):
 try:
  path=d['route'];host=d['host']
  home=read(host,'/')
  if [a.get('href') for a in home.select('a')].count(path)!=1:raise ValueError('Homepage link')
  page=read(host,path);article=page.select_one('article.seller-guide,article[itemtype="https://schema.org/Article"]')
  if not article or len(article.select('h2'))!=4 or page.h1.get_text(strip=True)!=d['title']:raise ValueError('Guide content')
  if page.select_one('meta[name=description]').get('content')!=d['description']:raise ValueError('Description')
  if [url.unquote(a['href']) for a in article.select('a[href]')]!=d['links']:raise ValueError('Link drift')
  if article.select('h2')[-1].get_text(strip=True)!=d['topic'] or d['question'] not in article.select_one('details summary').get_text(strip=True):raise ValueError('FAQ / heading')
  if len(article.select('tbody tr'))<3 or not article.select('ul li') or article.select('a[href]')[-1].get_text(strip=True)!=d['anchor']:raise ValueError('Table / checklist / link')
  for link in d['links']:read(host,link)
  return d['site'],'PASS'
 except Exception as exc:return d['site'],str(exc)
with concurrent.futures.ThreadPoolExecutor(5) as pool:
 result=dict(pool.map(check,registry))
print(json.dumps(result,ensure_ascii=False))
sys.exit(0 if len(result)==12 and set(result.values())=={'PASS'} else 1)
