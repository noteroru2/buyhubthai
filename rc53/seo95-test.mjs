import {serve} from './service.mjs';
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const DB=database(':memory:'),read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
DB.prepare(read('./rc95.sql')).bind().run();
const key='a'.repeat(64),env={STAGE:'preview',READ_KEY:key,DB};
const sites=JSON.parse(read('release92.json'));
const send=(x,b='view:small',headers={})=>serve(new Request('https://example.org/v1/guide95/'+x.site,{method:'POST',headers:{origin:'https://'+x.host,'content-type':'text/plain;charset=UTF-8','content-length':String(b.length),...headers},body:b}),env,'');
const get=(token=key)=>serve(new Request('https://example.org/v1/leads95',{headers:{authorization:'Bearer '+token}}),env,'');
assert.equal((await get('wrong')).status,401);
assert.equal((await (await get()).json()).rows.filter(x=>x.action==='waiting').length,12);
const x=sites[0];
assert.equal((await send(x,'view:small',{origin:'https://'+sites[1].host})).status,403);
assert.equal((await send(x,'view:small',{'sec-gpc':'1'})).status,403);
assert.equal((await send(x,'view:small',{cookie:'id=123'})).status,403);
assert.equal((await send(x,'line:other')).status,400);
assert.equal((await send(x,'view:small?token')).status,400);
for(const s of sites){
 for(const event of ['view:small','line:small','view:large'])assert.equal((await send(s,event)).status,204);
}
const date=n=>new Date(Date.now()+25200000-n*86400000).toISOString().slice(0,10);
for(let i=1;i<=14;i++)DB.prepare('INSERT INTO rc95_daily VALUES(?,?,?,?,?)').bind(date(i),x.site,'small',20,i>7?4:2).run();
const {rows}=await (await get()).json();
assert.equal(rows.length,12);assert.ok(rows.every(x=>x.live.views===2&&x.live.clicks===1));
assert.equal(rows[0].action,'review');assert.equal(rows[0].recent.rate,10);assert.equal(rows[0].previous.rate,20);
assert.equal(rows[0].recent.small,14);assert.equal(rows[1].action,'sample');
assert.equal(DB.prepare('SELECT count(*) AS n FROM rc53_click').bind().all().results[0].n,0);
DB.close();console.log('PASS RC95 12 hosts, privacy, validation, 7-day comparison and isolation');
