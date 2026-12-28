import {serve} from './service.mjs';
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const DB=database(':memory:'),read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
DB.prepare(read('./rc97.sql')).bind().run();
const key='a'.repeat(64),env={STAGE:'preview',READ_KEY:key,DB};
const sites=JSON.parse(read('release92.json'));
const book='b'.repeat(64);
async function send(d=null,k=book,token=key){
 const body=d?JSON.stringify(d):undefined;
 return serve(new Request('https://test/v1/ledger97',{method:d?'POST':'GET',headers:{authorization:'Bearer '+token,'x-book-key':k,'content-type':'application/json','content-length':String(body?.length||0)},body}),env,'');
}
const readBook=async(k=book)=>(await send(null,k)).json();
assert.equal((await send(null,book,'no')).status,401);
assert.equal((await send(null,key)).status,403);
assert.equal((await send(null,'')).status,403);
const initial=await readBook();assert.equal(initial.sites.length,12);
import vm from 'node:vm';
const html=read('dashboard.html');
class El {
 children=[];style={};value='';hidden=false;
 append(child){this.children.push(child);child.parentElement=this}
 replaceChildren(){this.children=[]}
 add(x){this.append(x)}
 focus(){}select(){}setAttribute(){}
}
const nodes=Object.fromEntries(Array.from(html.matchAll(/id="(\w+)"/g),m=>[m[1],new El]));
const ctx=vm.createContext({document:{getElementById:k=>nodes[k],createElement:()=>new El},window:{addEventListener(){}},Option:El,URLSearchParams,AbortSignal,setInterval(){},crypto,confirm:()=>true});
const run=s=>vm.runInContext(s,ctx);
run(html.split('<script>')[1].split('</script>')[0]);
DB.prepare(read('./rc98.sql')).bind().run();
const month='2025-02';
async function review(d=null,k=book,token=key,m=month){
 const body=d?JSON.stringify(d):undefined;
 return serve(new Request('https://test/v1/review98?month='+m,{method:d?'POST':'GET',headers:{authorization:'Bearer '+token,'x-book-key':k,'content-type':'application/json','content-length':String(body?.length||0)},body}),env,'');
}
assert.equal((await review(null,book,'bad')).status,401);
assert.equal((await review(null,'')).status,403);
assert.equal((await review(null,book,key,'2025-13')).status,400);
const deal={id:'3'.repeat(32),rev:1,site:'amphon',source:'guide',lead:'2025-01-01',bought:'2025-01-02',sold:'2025-02-01',state:'sold',cost:60000,price:120000,extra:10000};
assert.equal((await send(deal)).status,204);
const data=await readBook();
const roi=run('roi98'),packet=run('packet98');
const d={site:deal.site,spend:20000,marks:[[deal.id,1,'seo']],rev:1};
const result=async()=>roi(await readBook(),month,await (await review()).json()).find(x=>x.site==='amphon');
assert.equal((await result()).net,null);
assert.equal((await review({...d,phone:1})).status,400);
assert.equal((await review({...d,spend:-1})).status,400);
assert.equal((await review({...d,marks:[]})).status,409);
assert.equal((await review(d)).status,204);
assert.equal((await review(d)).status,204);
assert.equal((await review({...d,spend:5})).status,409);
assert.equal((await result()).roi,150);
assert.equal((await result()).net,30000);
assert.equal((await (await review(null,'c'.repeat(64))).json()).length,0);
assert.equal((await review({...d,rev:2,spend:0})).status,204);
assert.equal((await result()).roi,null);
assert.equal((await review({...d,rev:3,marks:[[deal.id,1,'unknown']]})).status,204);
assert.equal((await result()).net,null);
assert.equal((await send({...deal,rev:2,price:60000})).status,204);
assert.equal((await result()).stale,true);
assert.equal((await review({...d,rev:4})).status,409);
assert.equal((await review({...d,rev:4,marks:[[deal.id,2,'seo']]})).status,204);
assert.equal((await result()).roi,-150);
assert.equal(roi(data,month,[]).length,12);
const pl={kind:'amphon-month-98',month,gross:12000,net:9000,overhead:3000,sales:5000};
assert.equal(packet(pl,month).sales,5000);
for(const patch of [{customer:'x'},{month:'2025-01'},{gross:0},{sales:'5000'}])assert.equal(packet({...pl,...patch},month),null);
const s={data,month,view:new El(),key:book};ctx.s=s;run("book97=s;secret='a'.repeat(64)");
let calls=0;
ctx.fetch=async (url,o)=>{calls++;assert.equal(url,'/v1/review98?month='+month);return review()};
await run('render98(s,s.view)');
const flat=n=>[n,...n.children.flatMap(flat)];
assert.equal(flat(s.view).filter(x=>x.textContent==='รอยืนยันค่า SEO และดีล').length,11);
const file=flat(s.view).find(x=>x.type==='file');
file.files=[{size:160,text:async()=>JSON.stringify(pl)}];
await file.onchange();assert.equal(s.summary98.net,9000);assert.equal(calls,1);
assert.equal((await serve(new Request('https://test/v1/evidence98'),env,'')).status,401);
for(const n of [95,85,91,74])DB.prepare(read('rc'+n+'.sql')).bind().run();
const resp=await serve(new Request('https://test/v1/evidence98',{headers:{authorization:'Bearer '+key}}),env,'');
assert.equal((await resp.json()).sites,0);
DB.close();console.log('PASS RC98 monthly reviews, 12 sites, auth, stale deals, duplicate saves, loss, ROI, local-only P&L');
