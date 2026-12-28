import {serve,manager93} from './service.mjs';
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const DB=database(':memory:'),read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
for(const n of [74,85,91])DB.prepare(read('./rc'+n+'.sql')).bind().run();
const day=new Date(Date.now()+25200000).toISOString().slice(0,10),key='a'.repeat(64);
const env={STAGE:'preview',OPENAI_API_KEY:'sk-'+'t'.repeat(30),READ_KEY:key,DB};
const rows=JSON.parse(read('release92.json'));
const get=(k=key,method='GET')=>serve(new Request('https://test/v1/manager93',{method,headers:{authorization:'Bearer '+k}}),env,'');
assert.equal((await get('wrong')).status,401);assert.equal((await get(key,'POST')).status,405);
assert.equal((await (await get()).json()).state,'idle');
let count=0,bad=false;
globalThis.HTMLRewriter=class{
 h={};on(k,v){this.h[k]=v;return this}
 transform(r){const d=rows.find(x=>x.host===new URL(r.headers.get('site')).host);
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
const clear=()=>DB.prepare('DELETE FROM rc74_usage').bind().run();
clear();bad=true;await manager93(env);assert.equal((await (await get()).json()).state,'failed');
for(const [stage,cap] of [['preview',5000],['production',45000]]){
 clear();env.STAGE=stage;DB.prepare("INSERT INTO rc74_usage VALUES (?,?,'failed',NULL,NULL,NULL)").bind(day,cap-499).run();
 await manager93(env);assert.equal(count,2);
}
DB.close();console.log('PASS RC93 fleet, browser queue, privacy, duplicate runs and budget caps');
