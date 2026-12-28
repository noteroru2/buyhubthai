import worker from './command100.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const origin='https://ops.amphon.co.th/',token='a'.repeat(64);
let html=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):'<aside id="rail20"><a href="#ask"></a></aside><div data-screen="home" data-label="ภาพรวม"><section id="owner17"></section></div><div data-screen="ask"></div></body>';
const calls=[],book='b'.repeat(64);
const deal={site:'korat',id:'private-deal',rev:1,state:'sold',bought:'2026-11-07',sold:'2026-12-02',cost:10000,price:16000,extra:1000};
const review={site:'korat',rev:1,spend:2000,marks:[[deal.id,1,'seo']]};
let rows=[deal];
globalThis.fetch=async (r,o)=>{
 if(typeof r==='string'){
  assert.equal(new URL(r).origin,'https://amphon-rc53-production.amphon-ai-ops-sandbox.workers.dev');
  const priv=/\/(ledger97|review98)/.test(r);
  assert.deepEqual(o.headers,{Authorization:'Bearer '+token,...(priv?{'x-book-key':book}:{})});
  assert.equal(o.redirect,'error');assert.equal(o.method,undefined);calls.push(r);
  if(r.endsWith('ledger97'))return Response.json({stage:'production',rows});
  if(r.endsWith('review98?month=2026-12'))return Response.json([review]);
  return Response.json({stage:'production',today:'2026-12-28'})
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
const read=async()=>{
 const data=await (await run({...h,Authorization:h.Authorization+' '+book+' 2026-12'})).json();
 assert(!JSON.stringify(data).includes(deal.id));assert(!JSON.stringify(data).includes(book));
 return data.business
};
const all=await read();assert.equal(all.length,12);assert.equal(all[0].roi,150);assert.equal(all[0].net,3000);assert.equal(all[0].purchases,0);assert.equal(all[0].sales,16000);
deal.rev++;assert.equal((await read())[0].roi,null);deal.rev--;
review.marks[0][2]='unknown';assert.equal((await read())[0].roi,null);
review.marks[0][2]='seo';review.spend=0;assert.equal((await read())[0].roi,null);
rows=[];assert.equal(await read(),null);
assert.equal((await run({...h,Authorization:h.Authorization+' '+token+' 2026-12'})).status,403);
assert.equal(calls.length,58);
html='<html>login</html>';assert.equal(await (await run()).text(),html);assert.equal((await run(h)).status,403);assert.equal(calls.length,58);
console.log('RC100 OK');
