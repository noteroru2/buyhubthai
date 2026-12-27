import {sites} from './seo80.mjs';
import {growth86} from './service.mjs';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

function route(path){
 if(typeof path!=='string'||!/^\/[\p{L}\p{M}\d/_-]+$/u.test(path)||path.includes('//')||/\d{7}|^\/(admin|api|user|search|private|account|cart|checkout|login)(\/|$)/i.test(path))throw Error('Unsafe route');
 return path;
}
export function patch86(e,now=Date.now()){
 const {site,path,base,head,source,target,query,day,before,marker,intro,anchor,scope}=e;
 if(!Object.hasOwn(sites,site)||sites[site].repo!==e.repo||!/^([a-f0-9]{40})$/.test(base)||head!==base||e.conflict!==false)throw Error('Review source');
 const host=sites[site].host,root='https://'+host;
 const pt=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 if(day!==new Date(Date.parse(pt)-3*86400000).toISOString().slice(0,10))throw Error('Stale period');
 for(const x of [source,target]){
  if(x.status!==200||x.blocked!==false||x.h1!==1||new URL(x.canonical).href!==new URL(root+route(x.path)).href||!Number.isFinite(x.checked)||Math.abs(now-x.checked)>3600000)throw Error('Live check');
 }
 const norm=v=>decodeURIComponent(new URL(v,root).pathname).replace(/\/$/,'');
 if(!Array.isArray(source.links)||!growth86(host,[query]).some(x=>norm(x.page)===norm(source.path))||[source.path,...source.links].some(p=>norm(p)===norm(target.path)))throw Error('Ineligible or linked');
 if(!/^src\/(pages|content|components|layouts)\/[\p{L}\p{M}\d_./[\]-]+\.(md|astro|tsx)$/u.test(path)||path.includes('..')||path.includes('//')||!marker.trim()||before.split(marker).length!==2||before.includes(target.path))throw Error('Review file');
 const text=t=>typeof t==='string'&&/^[\p{L}\p{M}\d .,()“”ๆ–—-]+$/u.test(t)&&!/(?:\d[ -]*){7}|www\.|https?|รับประกัน|ดีที่สุด|สูงสุด|ฟรี|บาท/i.test(t);
 if(!text(intro)||intro.length<45||intro.length>440||!text(anchor)||anchor.length<5||anchor.length>95)throw Error('Editorial review');
 const md=path.endsWith('.md');
 let block=md?intro+' ['+anchor+']('+target.path+')':'<p>'+intro+' <a href="'+target.path+'">'+anchor+'</a></p>';
 if(scope){
  const allowed={
   'khonkaen:src/pages/[slug].astro':['cat.slug','smartphone','/รับซื้อมือถือ-ขอนแก่น/'],
   'camera:src/layouts/ContentLayout.astro':['page.path',source.path,source.path],
   'trading:src/pages/[slug].astro':['post.slug',source.path.slice(1,-1),source.path],
   'webuy:src/components/pages/LocationView.tsx':['loc.slug','bangkok','/locations/bangkok/']
  }[site+':'+path];
  if(!allowed||allowed[2]!==source.path||(site==='trading'&&!/^\/[a-z0-9-]+\/$/.test(source.path)))throw Error('Review template');
  block='{'+allowed[0]+' === '+JSON.stringify(allowed[1])+' && ('+block+')}';
 }else if(md){
  const slug=source.path.split('/').filter(Boolean).pop();
  if(!path.startsWith('src/content/')||!before.startsWith('---')||before.indexOf(marker)<before.indexOf('---',3)||!before.split('---')[1]?.split('\n').some(l=>l.replace(/['"]/g,'').trim()==='slug: '+slug)||!marker.startsWith('## '))throw Error('Review slug');
 }else if(path!=='src/pages'+source.path.replace(/\/$/,'')+'.astro')throw Error('Review route');
 const pos=before.indexOf(marker)+marker.length;
 return before.slice(0,pos)+'\n\n'+block+'\n'+before.slice(pos);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 process.stdout.write(patch86(JSON.parse(readFileSync(process.argv[2],'utf8'))));
