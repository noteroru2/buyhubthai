// node seo80.mjs report.json [--draft]   Requires gh auth. Never merges.
// Input is the authenticated dashboard export. Keep reports outside Git.
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
export const sites={
  "korat": {
    "host": "xn--42cmb2cn7ce1fa0bs7aw2n0a2f.com",
    "repo": "buyitkkorat",
    "path": "src/pages/index.astro"
  },
  "khonkaen": {
    "host": "xn--12cb0a0clbb5eueac5b7cya1nrb2eh.com",
    "repo": "buyitkhonkan",
    "path": "src/data/k1SeoOverrides.js"
  },
  "ubon": {
    "host": "xn--c3c3ab7an0ca2a0dm8p.com",
    "repo": "rubsueubon",
    "path": "src/pages/index.astro"
  },
  "camera": {
    "host": "xn--12cman8e0bjt1czaccb9b1fg31ad.com",
    "repo": "rubsuekongmuesong",
    "path": "src/pages/index.astro"
  },
  "buyhubthai": {
    "host": "buyhubthai.com",
    "repo": "buyhubthai",
    "path": "src/pages/index.astro"
  },
  "amphon": {
    "host": "amphon.co.th",
    "repo": "amphon.co.th",
    "path": "src/pages/index.astro"
  },
  "trading": {
    "host": "amphontd.com",
    "repo": "amphontd",
    "path": "src/pages/index.astro"
  },
  "webuy": {
    "host": "webuy.in.th",
    "repo": "webuy",
    "path": "src/pages/index.astro"
  },
  "winner": {
    "host": "winnerit.in.th",
    "repo": "new-winnerit",
    "path": "src/pages/index.astro"
  },
  "notebook": {
    "host": "xn--42cn4aobed0eb6hubj4es0m5dhvd.com",
    "repo": "shopbuynotebook-thai",
    "path": "src/pages/index.astro"
  },
  "iphone": {
    "host": "xn--c3c1abc0aub6fa0bi9d0h0a0eh.com",
    "repo": "shopbuyiphone-thai",
    "path": "src/pages/index.astro"
  },
  "werab": {
    "host": "xn--c3c3a0aa6cvaf8b9dze.com",
    "repo": "werab-v2",
    "path": "src/pages/index.astro"
  }
};
export function patch(row,source,sites){
 const {site,host,state,old,proposed:p}=row, target=sites[site];
 if(!target?.repo||host!==target.host||state!=='draft')throw Error('hold');
 if(!old?.title||!old.description||!p||![p.title,p.description].every((s,i)=>typeof s==='string'&&s.trim()===s&&s.length>=(i?35:14)&&s.length<=(i?170:85)&&!/[<>{}\x00-\x1f"'\\$&\x60]|https?:|www\.|[\u202a-\u202e\u2066-\u2069]|\d{8}/i.test(s)&&[...s.matchAll(/@[\w.-]+/g)].every(m=>(old.title+' '+old.description).split(/\s+/).includes(m[0]))))throw Error('unsafe');
 let title=site==='amphon'?old.title.replace(/ \| Amphon\.co\.th$/,''):site==='werab'?old.title+' | เรารับซื้อ.com':old.title;
 function unique(s){if(!s||source.split(s).length!==2)throw Error('source drift '+site);return source.indexOf(s)}
 const q=source[unique(title)-1];
 if(!["'",'"'].includes(q)||!source.includes(q+title+q))throw Error('title mismatch');
 if(site==='khonkaen'&&!source.includes("'/': {\n    title: '"+title+"',\n    description: '"+old.description+"'"))throw Error('override');
 let next=source;
 if(site==='iphone'&&source.includes('const description = SITE.description;')){
  unique('const description = SITE.description;');
  if(!old.description.startsWith('ร้านรับซื้อไอโฟน.com'))throw Error('config');
  next=source.replace('const description = SITE.description;', "const description = '"+p.description+"';");
 }else{
  const idx=unique(old.description),quote=source[idx-1],actual=source.slice(idx).split(quote)[0];
  if(!["'",'"'].includes(quote)||actual.slice(0,170)!==old.description||actual.length>250||/[\n\\]/.test(actual))throw Error('description mismatch');
  next=source.replace(quote+actual+quote,quote+p.description+quote);
 }
 if(p.title!==old.title)next=next.replace(q+title+q,q+p.title+q);
 if(next===source)throw Error('unchanged');
 return next;
}
function api(method,path,data){
 return JSON.parse(execFileSync('gh',['api','--hostname','github.com','--method',method,path,...(data?['--input','-']:[])],
 {input:data?JSON.stringify(data):undefined,encoding:'utf8',stdio:['pipe','pipe','pipe']}));
}
export function run(report,write=false,call=api){
 const {day,rows}=report;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||rows.length!==Object.keys(sites).length||new Set(rows.map(x=>x.site)).size!==Object.keys(sites).length||rows.some(x=>!Object.hasOwn(sites,x.site)||x.host!==sites[x.site].host))throw Error('Invalid fleet');
 if(write&&day!==new Date(Date.now()+7*3600000).toISOString().slice(0,10))throw Error('Stale report');
 return rows.map(row=>{
  const {site}=row,{repo,path}=sites[site];
  if(!repo||row.state!=='draft')return {site,status:'manual'};
  const root='repos/noteroru2/'+repo+'/',branch='codex/rc81-home-seo-'+day.replaceAll('-','');
  const get=p=>call('GET',root+p), post=(p,data)=>call('POST',root+p,data);
  const read=ref=>get('contents/'+path+'?ref='+ref);
  const decode=f=>Buffer.from(f.content,'base64').toString('utf8');
  try{
   const base=get('git/ref/heads/main').object.sha,file=read(base);
   if(site==='iphone'&&decode(file).includes('const description = SITE.description;')&&!decode(get('contents/src/config/site.ts?ref='+base)).includes(row.old.description))throw Error();
   const content=patch(row,decode(file),sites);
   if(!write)return {site,status:'ready',path};
   const history=get('pulls?state=all&base=main&sort=updated&direction=desc&per_page=100');
   const seo=history.filter(p=>/^codex\/rc(?:80|81)-home-seo-/.test(p.head.ref));
   if(seo.some(p=>p.state==='open'))return {site,status:'existing'};
   if(seo.some(p=>p.merged_at&&Date.now()-Date.parse(p.merged_at)<28*86400000))return {site,status:'cooldown'};
   if(history.length>=100||seo.some(p=>!p.merged_at&&p.state==='closed'&&Date.now()-Date.parse(p.closed_at)<28*86400000))return {site,status:'review'};
   for(const p of history.filter(p=>p.state==='open')){
    const changes=get('pulls/'+p.number+'/files?per_page=100');
    if(changes.length>=100||changes.some(f=>f.filename===path||f.previous_filename===path))return {site,status:'conflict'};
   }
   post('git/refs',{ref:'refs/heads/'+branch,sha:base});
   const commit=call('PUT',root+'contents/'+path,{branch,sha:file.sha,message:'RC81 homepage SEO',content:Buffer.from(content).toString('base64')}).commit.sha;
   if(decode(read(commit))!==content||get('git/ref/heads/main').object.sha!==base||get('git/ref/heads/'+branch).object.sha!==commit)throw Error();
   const pr=post('pulls',{base:'main',head:branch,draft:true,title:'RC81 homepage SEO '+day,body:'Review rendered metadata and business details before publishing. Compare 28 days in Search Console.'});
   return {site,status:'draft',url:pr.html_url};
  }catch{return {site,status:'check source or GitHub access'};}
 });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const result=run(JSON.parse(readFileSync(process.argv[2],'utf8')),process.argv[3]==='--draft');
 console.table(result);
 if(result.some(r=>r.status.startsWith('check')))process.exitCode=1;
}

