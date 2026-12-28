import worker from './command99.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const origin='https://ops.amphon.co.th/',token='a'.repeat(64);
let html=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):'<aside id="rail20"><a href="#ask"></a></aside><div data-screen="home" data-label="ภาพรวม"><section id="owner17"></section></div><div data-screen="ask"></div></body>';
const calls=[];
globalThis.fetch=async (r,o)=>{
 if(typeof r==='string'){
  assert.equal(new URL(r).origin,'https://amphon-rc53-production.amphon-ai-ops-sandbox.workers.dev');
  assert.deepEqual(o.headers,{Authorization:'Bearer '+token});
  assert.equal(o.redirect,'error');assert.equal(o.method,undefined);calls.push(r);
  return Response.json({stage:'production'})
 }
 assert(!r.headers.has('Authorization'));
 return new Response(html,{headers:{'content-type':'text/html','content-security-policy':"connect-src 'self'"}})
};
const run=(headers={},url=origin)=>worker.fetch(new Request(url,{headers}));
const r=await run(),out=await r.text();
assert.equal(r.headers.get('content-security-policy'),"connect-src 'self'");
assert.equal(out.match(/data-screen="ai"/g).length,1);
assert.equal(out.match(/id="site99/g).length,12);
assert.equal(out.match(/class="todo99"/g).length,5);
assert(out.includes('AI Command Center · 12'));
new Function(out.split('<script>').at(-1).split('</script>')[0]);
assert.equal((await run({},'https://example.org/')).status,404);
const h={Authorization:'RC99 '+token,'sec-fetch-site':'same-origin',cookie:'private'};
assert.equal((await run({...h,'sec-fetch-site':'cross-site'})).status,403);
assert.equal(calls.length,0);
assert.equal(Object.keys(await (await run(h)).json()).length,8);assert.equal(calls.length,8);
html='<html>login</html>';assert.equal(await (await run()).text(),html);assert.equal((await run(h)).status,403);assert.equal(calls.length,8);
console.log('RC99 OK');
