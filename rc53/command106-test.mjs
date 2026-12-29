import worker from './command106.mjs';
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
  if(r==='https://amphon-line-rc103.amphon-ai-ops-sandbox.workers.dev/report'){
   assert.deepEqual(o.headers,{Authorization:'Bearer '+token});assert.equal(o.redirect,'manual');assert.equal(o.method,undefined);calls.push(r);return Response.json({rows:[],configured:[]})
  }
  assert.equal(new URL(r).origin,'https://amphon-rc53-production.amphon-ai-ops-sandbox.workers.dev');
  const priv=/\/(ledger97|review98)/.test(r);
  assert.deepEqual(o.headers,{Authorization:'Bearer '+token,...(priv?{'x-book-key':book}:{})});
  assert.equal(o.redirect,'manual');assert.equal(o.method,undefined);calls.push(r);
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
assert.equal((out.match(/class="todo99"/g)||[]).length,0);
assert(out.includes('AI Command Center · 12'));
new Function(out.split('<script>').at(-1).split('</script>')[0]);
assert.equal((await run({},'https://example.org/')).status,404);
const h={Authorization:'RC99 '+token,'sec-fetch-site':'same-origin',cookie:'private'};
assert.equal((await run({...h,'sec-fetch-site':'cross-site'})).status,403);
assert.equal(calls.length,0);
assert.equal(Object.keys(await (await run(h)).json()).length,9);assert.equal(calls.length,9);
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
assert.equal(calls.length,64);
html='<html>login</html>';assert.equal(await (await run()).text(),html);assert.equal((await run(h)).status,403);assert.equal(calls.length,64);


const src=out.split('<script>').at(-1);
const {parse101,match101,totals101,ref102,match104}=new Function(src.slice(src.indexOf('async function match104'),src.indexOf('(()=>{\nconst fmt=n=>'))+';return {parse101,match101,totals101,ref102,match104}')();
const ts='2026-11-30T17:00:00.000Z',month='2026-12';
const raw=['\uFEFFวันที่เวลา,ประเภท,หมวด,รายละเอียด,จำนวนเงิน,กำไร,สัญญา,สินค้า',
ts+',เงินออก,INVENTORY_BUY_IN,รับซื้อเข้า A (ABC),100.00,0.00,,',
ts+',เงินเข้า,INVENTORY_SALE,"ขายสินค้า A, B (ABC) จำนวน 2 ชิ้น",300.00,100.00,,',
ts+',เงินออก,INVENTORY_REFUND,รับคืนสินค้า A (ABC) จำนวน 1 ชิ้น,150.00,-50.00,,'].join('\r\n');
const sites=["korat","khonkaen","ubon","camera","buyhubthai","amphon","trading","webuy","winner","notebook","iphone","werab"];
const tx=parse101(raw,month);
const map=['row,utc,code,amount,site,channel',...tx.map(x=>[x.line,x.ts,x.code,x.value/100,'korat','seo'].join(','))].join('\n');
const paired=match101(tx,map,sites),costs=new Map([['korat',2000]]);
const totals=totals101(paired,sites,costs);
assert.equal(totals.length,12);assert.equal(totals[0].roi,150);assert.equal(totals[0].buy,10000);assert.equal(totals[0].sale,15000);
assert.equal(totals101(tx,sites,costs)[0].roi,null);
assert.equal(totals101(paired,sites,new Map())[0].roi,null);
assert.throws(()=>match101(tx,map.replace('ABC','XYZ'),sites));
assert.throws(()=>match101(tx,map.replace('300','400'),sites));
assert.throws(()=>match101(tx,map+'\n'+map.split('\n')[1],sites));
assert.throws(()=>parse101(raw,'2026-11'));
assert.throws(()=>parse101(raw.replace('100.00','NaN'),month));
assert(!src.slice(src.indexOf('function csv101'),src.indexOf('let timer,expire')).includes('localStorage'));
for(const [i,site] of sites.entries()){
 const ref='AM'+String(i+1).padStart(2,'0')+'-01AB23CD456789EF';
 assert.equal(ref102(ref),site);
 const confirmed=match101(tx,map.replaceAll('korat',ref),sites);
 const r=totals101(confirmed,sites,new Map([[site,2000]]))[i];
 assert.deepEqual(r.line,{refs:1,sold:1,revenue:15000,profit:5000,buy:10000});
 assert.equal(r.roi,150);
 const key=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('rc103/'+ref));
 const hit={site,ref:Buffer.from(key).toString('hex'),sent:Date.parse(ts)};
 const verify=async (events=[hit],items=confirmed,cost=2000)=>(await match104({rows:events},items,sites,new Map([[site,cost]]))).stats[i];
 const g=await verify();
 assert.deepEqual([g.site,g.count,g.refs.size,g.buy,g.sale,g.gain,g.seo,g.roi],[site,1,1,10000,15000,5000,5000,150]);
 for(const events of [[],[hit,hit],[{...hit,sent:hit.sent+1}],[{...hit,site:'wrong'}]]){
 const z=await verify(events);assert.equal(z.refs.size,0);assert.equal(z.roi,null)
 }
 assert.equal((await verify([hit],confirmed,0)).roi,null);
 assert.equal((await verify([hit],[...confirmed,confirmed[1]])).roi,null);
 assert.equal((await verify([hit],confirmed.map(x=>({...x,channel:''})))).gain,5000);
 assert.equal((await verify([hit],confirmed.map(x=>({...x,channel:''})))).roi,null);
 assert.equal((await verify([hit],confirmed.map((x,j)=>j===1?{...x,channel:'other'}:x))).refs.size,0);
 assert.equal((await verify([hit],confirmed.map((x,j)=>j===2?{...x,ref:'',site:''}:x))).roi,null);
 const tentative=parse101(raw.replace('ขายสินค้า',ref+' ขายสินค้า'),month);
 assert.equal(tentative[1].site,site);
 assert.equal(totals101(tentative,sites,costs)[i].roi,null);
 assert.throws(()=>match101(tx,map.replaceAll('korat',ref).replace(',seo',',other'),sites))
}
assert.equal(ref102('AM13-0000000000000000'),'');
assert.equal(ref102('AM00-0000000000000000'),'');
assert.throws(()=>match101(tx,map.replace('korat','AM01-fake'),sites));
console.log('RC105 OK');
const bridge=src.slice(src.indexOf("const origin105="),src.indexOf("set103=d=>"));
assert(bridge.includes('summary105'));
let listener,post;
const elements={},el=()=>({style:{},setAttribute(){},children:[],replaceChildren(){this.children=[]}});
const get=id=>elements[id]??=el(),put=(p,k,textContent)=>{const x={...el(),textContent};p.children.push(x);return x};
const opener={postMessage:(value,origin)=>{assert.equal(origin,'https://app.amphontd.com');post=value}};
const win={opener,addEventListener:(event,f)=>{assert.equal(event,'message');listener=f}};
const sync=new Function('window','document','location','month','sites','labels100','$','put','fmt','cents101','setTimeout','clearTimeout',bridge+';return sync105')(win,{hidden:false},{hash:'#ai'},{value:month},sites,sites,get,put,n=>n/100,x=>Number(x)*100,()=>1,()=>{});
sync({rows:[]});
const tr=()=>get('liveRows105').children[0].children;
assert.equal(get('liveRows105').children.length,12);
const packet={source:opener,origin:'https://app.amphontd.com',data:{id:post.id,type:'summary105',month,totals:{missing:0,count:12,groups:sites.map(site=>({site,buy:0,sale:20000,gain:8000,seo:8000,sales:1,matched:1,pending:0}))}}};
listener({...packet,origin:'https://example.com'});listener({...packet,source:{}});assert.equal(tr()[2].textContent,'—');
listener(packet);assert.equal(tr()[2].textContent,1);
const cost=tr()[7].children[0];cost.value='20';cost.onchange();assert.equal(tr()[9].textContent,'300.00%');
sync({rows:[]});listener(packet);assert.equal(tr()[2].textContent,'—');
listener({...packet,data:{...packet.data,id:post.id,error:'read',totals:null}});
assert.equal(tr()[9].textContent,'—');
console.log('RC105 origin, source, stale replies, cost and read failure passed');
import {filter106} from './command106.mjs';
const now106=Date.parse('2026-12-01T01:00Z');
const report106={month,at:now106,count:12,missing:0,groups:sites.map(site=>({site,buy:100,sale:600,gain:500,seo:500,matched:1,pending:0,sales:1,private:'omit'}))};
const run106=()=>filter106(report106,month,sites.map(site=>({site,spend:200})),now106);
assert.equal(run106().groups[0].roi,150);
assert(!JSON.stringify(run106()).includes('omit'));
report106.groups[0].pending=1;
assert.equal(run106().groups[0].roi,null);
report106.at-=1200001;
assert.equal(run106(),null);
console.log('RC106 dashboard OK');
