import {serve} from './service.mjs';
import {database} from './local.mjs';
import {randomBytes} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const sites='korat khonkaen ubon camera buyhubthai'.split(' ');
const key=()=>randomBytes(32).toString('hex');
const DB=database(':memory:'),env={DB,STAGE:'preview',READ_KEY:key()};
const check=(site,k,e=env)=>serve(new Request('https://example.org/v1/probe?site='+site,{headers:{authorization:'Bearer '+k}}),e,'');
for(const site of sites){
 const k=env['WRITE_'+site.toUpperCase()]=key();
 assert.equal((await check(site,k)).headers.get('x-rc57-stage'),'preview');
 assert.equal((await check(site,env.READ_KEY)).status,401);
 assert.equal((await check(site,key())).status,401);
 assert.equal((await check(site,k,{...env,DB:{}})).status,503);
}
assert.equal((await check('ubon',env.WRITE_KORAT)).status,401);
assert.equal(DB.prepare('SELECT count(*) AS n FROM rc53_click').bind().all().results[0].n,0);
DB.close();
const s=readFileSync(new URL('./dashboard.html',import.meta.url),'utf8');
const summarize=runInNewContext(s.slice(s.indexOf('function healthSummary'),s.indexOf('function drawHealth'))+';healthSummary',{sites:Object.fromEntries(sites.map(x=>[x,x]))});
const out=summarize([{day:'2026-12-02',site:'ubon',clicks:2},{day:'2026-12-05',site:'ubon',clicks:9}],'2026-12-01','2026-12-04');
assert.equal(out.length,5);assert.match(out[2],/ไม่มีคลิก 2 วันเต็ม · 2 คลิก/);assert.match(out[0],/ไม่มีคลิกในช่วงนี้/);
console.log('RC57 health PASS');
