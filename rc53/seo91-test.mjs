import {serve} from './service.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync(new URL('release89.json',import.meta.url))).map(({site,route})=>({site,path:route,source:'https://example.org/test',topic:'topic',action:'action',evidence:'sample'}));
const READ_KEY='a'.repeat(64),DB={prepare:()=>({first:async()=>({day:'2026-12-28',payload:JSON.stringify(rows)})})};
const get=(key=READ_KEY,method='GET')=>serve(new Request('https://local/v1/competitors91',{method,headers:{authorization:'Bearer '+key}}),{READ_KEY,DB,STAGE:'preview'},'');
assert.equal((await get('wrong')).status,401);
assert.equal((await get(READ_KEY,'POST')).status,405);
const res=await get();assert.equal(res.headers.get('cache-control'),'no-store');
assert.equal((await res.json()).rows.length,12);
for(const source of ['javascript:alert(1)','https://buyhubthai.com/','https://www.amphon.co.th/','https://a:b@example.org/']){
 rows[0].source=source;assert.equal((await get()).status,503);
}
console.log('PASS RC91');
