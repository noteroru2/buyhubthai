import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {serve} from './service.mjs';
const READ_KEY=randomBytes(32).toString('hex');
const run=(stage,key)=>serve(new Request('https://example.org/v1/diagnostics',{headers:{authorization:'Bearer '+key}}),{STAGE:stage,READ_KEY,DB:{}},'');
let calls=0, retries=0;
globalThis.fetch=async(url,opts)=>{
 calls++;
 assert.equal(opts.headers,undefined);
 assert.equal(opts.redirect,'manual');
 const u=new URL(url);
 assert.equal(u.search,'?health=1');
 if(u.hostname==='buyhubthai.com')return new Response('ok');
 if(u.hostname.includes('cman8')){assert.equal(u.pathname,'/api/line-click/');return new Response('wrong')}
 if(u.hostname.includes('42cmb'))return ++retries===1?new Response('',{status:503}):new Response('ok');
 if(u.hostname.includes('c3c3'))throw Error();
 return new Response('',{status:503});
};
assert.equal((await run('production','wrong')).status,401);
assert.equal((await run('preview',READ_KEY)).status,403);
assert.equal(calls,0);
let r=await run('production',READ_KEY);
assert.equal(r.status,200);
assert.deepEqual(Object.fromEntries((await r.json()).checks.map(x=>[x.site,x.state])),{korat:'retry_ok',khonkaen:'unavailable',ubon:'network',camera:'unexpected',buyhubthai:'ok'});
assert.equal(calls,8);
console.log('RC58 diagnostics PASS');
