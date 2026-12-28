import {serve,manager93} from './service.mjs';
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const DB=database(':memory:'),read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
for(const n of [74,85,91])DB.prepare(read('./rc'+n+'.sql')).bind().run();
const day=new Date(Date.now()+25200000).toISOString().slice(0,10),key='a'.repeat(64);
const env={STAGE:'production',OPENAI_API_KEY:'sk-'+'t'.repeat(30),READ_KEY:key,DB};
const rows=JSON.parse(read('release92.json'));
const get=(k=key,method='GET')=>serve(new Request('https://test/v1/manager93',{method,headers:{authorization:'Bearer '+k}}),env,'');
assert.equal((await get('wrong')).status,401);assert.equal((await get(key,'POST')).status,405);
assert.equal((await (await get()).json()).state,'idle');
const date=n=>new Date(Date.now()+25200000-n*86400000).toISOString().slice(0,10);
let id=0;
function seed(n,path,num){
 for(let i=0;i<num;i++)DB.prepare("INSERT INTO rc53_click VALUES ('khonkaen',?,?,'phone','content',?,'mobile')").bind(String(++id),date(n),path).run();
}
const route=rows.find(x=>x.site==='khonkaen').route;
seed(14,route,10);seed(7,route.slice(0,-1),7);seed(1,'/',10);seed(0,route,8);seed(15,route,4);
let count=0,bad=false;
globalThis.HTMLRewriter=class{
 h={};on(k,v){this.h[k]=v;return this}
 transform(r){const d=rows.find(x=>x.host===new URL(r.headers.get('site')).host);
 const link={getAttribute:()=>d.site==='ubon'?'https://line.me.example.org/ti/p/@buyhub':d.site==='amphon'?'https://line.me/ti/p/~@webuy':d.site==='camera'?'https://lin.ee/jItlaqF':['korat','khonkaen','buyhubthai'].includes(d.site)?'https://line.me/ti/p/@buyhub':'https://line.me/R/ti/p/@webuy'};
 this.h['a[href]'].element(link);
 if(d.site!=='amphon')this.h['article a[href]'].element(link);
 this.h.h1.element();this.h['link[rel="canonical"]'].element({getAttribute:()=>r.headers.get('site')});
 if(d.site!=='korat')this.h['article h2'].text({text:d.topic});
 this.h['article table'].element();this.h['article details summary'].element();return r}
};
globalThis.fetch=async(url,opts)=>{
 if(url!=='https://api.openai.com/v1/responses')return new Response('page',{headers:{site:url,'content-type':'text/html'}});
 count++;const body=JSON.parse(opts.body);assert.equal(body.store,false);assert.equal(body.tools,undefined);
 const items=JSON.parse(body.input).map(({site})=>({site,reason:'รอข้อมูลหน้าแรก',next:'ตรวจอันดับอีกครั้ง'}));assert.equal(items.length,12);
 if(bad)items[0].site=items[1].site;
 return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({items})}]}]});
};
await Promise.all([manager93(env),manager93(env)]);await manager93(env);
const data=await (await get()).json();assert.equal(count,1);assert.equal(data.state,'done');assert.equal(data.rows.length,12);
assert.equal(data.rows.find(x=>x.site==='korat').gate,'browser');assert.equal(data.rows.filter(x=>x.gate==='hold').length,11);

const plan=s=>data.rows.find(x=>x.site===s).optimization;
assert.equal(plan('korat').draft,null);
assert.equal(plan('ubon').cta,null);
assert.equal(plan('ubon').action,'contact');
assert.equal(plan('amphon').action,'place');
assert.equal(plan('khonkaen').action,'review');
assert.deepEqual(plan('khonkaen').clicks,[10,7]);
assert.equal(plan('webuy').clicks,null);
assert.equal(plan('webuy').connected,false);
assert.equal(data.rows.filter(x=>x.optimization.clicks).length,5);
assert.equal(new Set(data.rows.map(x=>x.optimization.draft)).size,12);
DB.close();console.log('PASS RC94 exact pages, 7-day windows, LINE placement and coverage');
