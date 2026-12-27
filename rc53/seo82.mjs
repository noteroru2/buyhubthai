// node rc53/seo82.mjs evidence.json [--reverse]
// Local only. Never merge, write to GitHub, deploy or execute customer code.
import {patch,sites} from './seo80.mjs';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

export function reverse(input,current){
 const {row,before,after,repo,path,site}=input;
 if(!Object.hasOwn(sites,site)||row.site!==site||sites[site].repo!==repo||sites[site].path!==path||
    typeof before!=='string'||!before||before===after||patch(row,before,sites)!==after||current!==after)
  throw Error('Unrelated edits or stale checkout');
 return before;
}
export function gate(input,now=Date.now()){
 const reasons=[],{head,base,checks,preview:p,site,number}=input;
 try{reverse(input,input.after)}catch{reasons.push('diff')}
 if(input.scope!==true||input.open!==true||input.mergeable!==true||input.draft!==false||
    !Number.isSafeInteger(number)||number<1||head===base||![head,base].every(x=>typeof x==='string'&&/^[0-9a-f]{40}$/.test(x)))reasons.push('pr');
 if(!Array.isArray(checks)||!checks.length||!checks.every(x=>x==='success'))reasons.push('ci');
 const fresh=t=>Number.isFinite(t)&&t<=now&&now-t<=900000;
 if(!fresh(input.checked)||input.currentBase!==base||input.currentHead!==head)reasons.push('stale');
 try{
  const url=new URL(p.url),canonical=new URL(p.canonical);
  if(!fresh(p.checked)||p.sha!==head||p.status!==200||url.protocol!=='https:'||url.username||url.password||
     !url.hostname.endsWith('.vercel.app')||url.port||url.pathname!=='/'||url.search||url.hash||
     p.deploymentVerified!==true||p.noindex!==true||p.errorPage!==false||
     !['https://'+sites[site].host+'/','https://www.'+sites[site].host+'/'].includes(canonical.href)||
     p.title!==input.row.proposed.title||p.description!==input.row.proposed.description||
     p.singleTitle!==true||p.singleDescription!==true||p.h1Present!==true)throw Error();
 }catch{reasons.push('preview')}
 return {site,number,reasons,decision:reasons.length?'hold':'request approval'};
}
// Compare an already rendered Preview with the approved proposal. No HTTP requests.
// Deployment SHA/URL, status, headers and time come from the trusted deployment check.
export function inspect(html,receipt){
 const parser=String.raw`
from html.parser import HTMLParser
import sys,json
class Extract(HTMLParser):
 def __init__(self):
  super().__init__();self.t=[];self.d=[];self.c=[];self.h=[];self.tag='';self.robots=[]
 def handle_starttag(self,k,attrs):
  a=dict(attrs)
  if k in ('title','h1'):
   self.tag=k
   (self.t if k=='title' else self.h).append('')
  if k=='link' and 'canonical' in a.get('rel','').lower().split():self.c.append(a.get('href',''))
  if k=='meta':
   if a.get('name','').lower()=='description':self.d.append(a.get('content',''))
   if a.get('name','').lower()=='robots':self.robots.append(a.get('content',''))
 def handle_endtag(self,k):
  if k==self.tag:self.tag=''
 def handle_data(self,s):
  if self.tag:(self.t if self.tag=='title' else self.h)[-1]+=s
p=Extract();p.feed(sys.stdin.read());p.close()
print(json.dumps(dict(title=p.t[0].strip() if p.t else '',description=p.d[0] if p.d else '',canonical=p.c[0] if len(p.c)==1 else '',singleTitle=len(p.t)==1,singleDescription=len(p.d)==1,h1Present=any(x.strip() for x in p.h),robots=p.robots)))
`;
 if(typeof html!=='string'||html.length>2500000)throw Error('Invalid HTML');
 const fields=JSON.parse(execFileSync('python3',['-c',parser],{input:html,encoding:'utf8'}));
 return {...receipt,...fields,noindex:[...fields.robots,receipt.xRobotsTag||''].some(s=>/(^|[\s,])(noindex|none)($|[\s,])/i.test(s))};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const data=JSON.parse(readFileSync(process.argv[2],'utf8'));
 if(process.argv[3]==='--reverse'){
  // Only emit the original file when the local checkout still matches the approved edit.
  if(!Object.hasOwn(sites,data.site))throw Error('Unknown site');
  process.stdout.write(reverse(data,readFileSync(sites[data.site].path,'utf8')));
 }else{
  data.preview=data.html?inspect(data.html,data.receipt):null;
  const result=gate(data);
  console.log(JSON.stringify(result));
  if(result.reasons.length)process.exitCode=1;
 }
}
