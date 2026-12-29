import assert from 'node:assert/strict';
import {build119 as build} from './build119.mjs';
import oldWorker from './command106.mjs';
const moduleUrl='data:text/javascript;base64,'+Buffer.from(build()).toString('base64');
const {default:worker}=await import(moduleUrl);
const origin='https://ops.amphon.co.th/';
const read='a'.repeat(64),book='b'.repeat(64),report='c'.repeat(64);
const today=new Date(Date.now()+25200000).toISOString().slice(0,10),month=today.slice(0,7);
const sites=['korat','khonkaen','ubon','camera','buyhubthai','amphon','trading','webuy','winner','notebook','iphone','werab'];
const csp="connect-src 'self'";
const shell='<html><body><aside id="rail20"><a href="#ask"></a></aside><div data-screen="home" data-label="ภาพรวม"><section id="owner17"></section></div><div data-screen="ask"></div></body></html>';
let html=shell,calls=[],stage='production',stale=false;
const deal={site:'korat',id:'synthetic-private-id',rev:1,state:'sold',bought:today,sold:today,cost:10000,price:16000,extra:1000};
const reviews=[{site:'korat',spend:2000,marks:[[deal.id,1,'seo']]}];
const reportData=()=>({month,at:Date.now()-(stale?1200001:0),count:12,missing:0,shop119:{buy:40100,sale:70000,refund:300,private:'omit-marker'},groups:sites.map(site=>({site,matched:1,buy:100,sale:600,gain:500,seo:500,sales:1,pending:0,private:'omit-marker'}))});
globalThis.fetch=async (input,options)=>{
 if(input instanceof Request){
  assert(!input.headers.has('Authorization'));
  return new Response(html,{headers:{'content-type':'text/html','content-security-policy':csp,'etag':'old','cache-control':'public'}});
 }
 assert.equal(options.method??'GET','GET');
 calls.push(input);
 const u=new URL(input);
 if(u.hostname==='api.amphontd.com'){
  assert.equal(u.pathname,'/api/ops/revenue106');
  assert.equal(options.redirect,'error');
  assert.deepEqual(options.headers,{Authorization:'Bearer '+report});
  return Response.json(reportData());
 }
 assert.equal(options.redirect,'manual');
 if(u.hostname==='amphon-line-rc103.amphon-ai-ops-sandbox.workers.dev'){
  assert.deepEqual(options.headers,{Authorization:'Bearer '+read});
  return Response.json({rows:[],configured:[]});
 }
 assert.equal(u.hostname,'amphon-rc53-production.amphon-ai-ops-sandbox.workers.dev');
 const priv=/\/(ledger97|review98)$/.test(u.pathname);
 assert.deepEqual(options.headers,{Authorization:'Bearer '+read,...(priv?{'x-book-key':book}:{})});
 if(u.pathname.endsWith('/ledger97'))return Response.json({stage,rows:[deal]});
 if(u.pathname.endsWith('/review98'))return Response.json(reviews);
 return Response.json({stage,today});
};
const run=(headers={},url=origin,env={})=>worker.fetch(new Request(url,{headers}),env);
const response=await run(),output=await response.text();
assert.equal(response.headers.get('content-security-policy'),csp);
assert.equal(response.headers.get('cache-control'),'private, no-store');
assert.equal(response.headers.get('etag'),null);
for(const id of ['owner111','home111','owner17','metrics111','accessBox111','rows106','clear99','book100'])assert(output.includes('id="'+id+'"'),id);
assert.equal(output.match(/id="cmd99"/g).length,1);
const oldOutput=await (await oldWorker.fetch(new Request(origin))).text();
for(const [,id] of oldOutput.matchAll(/id="([^"]+)"/g))assert(output.includes('id="'+id+'"'),'legacy id: '+id);
new Function(output.split('<script>').at(-1).split('</script>')[0]);
assert.equal(calls.length,0);
assert.equal((await run({},'https://example.org/')).status,404);
const h={Authorization:'RC99 '+read,'sec-fetch-site':'same-origin'};
assert.equal((await run({...h,'sec-fetch-site':'cross-site'})).status,403);
assert.equal((await run({...h,Authorization:'RC99 invalid'})).status,403);
assert.equal(calls.length,0);
let data=await (await run(h)).json();
assert.equal(data.evidence98.stage,'production');
assert.equal(data.revenue106,undefined);
const privateHeader={...h,Authorization:h.Authorization+' '+book+' '+month};
data=await (await run(privateHeader,origin,{RC106_REPORT_KEY:report})).json();
assert.equal(data.revenue106.groups.length,12);
assert.deepEqual(data.revenue106.shop119,{buy:40100,sale:70000,refund:300});
assert.equal(data.revenue106.groups[0].roi,-75);
assert.equal(data.revenue106.groups[1].roi,null);
for(const secret of [read,book,report,deal.id,'omit-marker'])assert(!JSON.stringify(data).includes(secret));
stale=true;data=await (await run(privateHeader,origin,{RC106_REPORT_KEY:report})).json();assert.equal(data.revenue106,null);
stale=false;data=await (await run(privateHeader)).json();assert.equal(data.revenue106,undefined);
stage='preview';assert.equal((await run(h)).status,403);
stage='production';html='<html>login</html>';
assert.equal(await (await run()).text(),html);
assert.equal((await run(h)).status,403);
html=shell;
assert.equal((await run(h,'https://ops.amphon.co.th/other')).status,403);
console.log('PASS RC111 root render, legacy IDs, script syntax, authorization, private read-only aggregation, stale-data guard, fallback');
import {cards} from './build111.mjs';
import {diagnose114} from './diagnostics114.mjs';
import {growth119,terms116,shop119} from './growth119.mjs';
assert.equal(shop119({buy:-1,sale:1,refund:0}),null);
assert.equal(shop119(undefined),null);
assert.deepEqual(terms116('a\t5\t200\t10\nb\t0\t29\t11\nc\t5\t80\t11.5\nd\t3\t40\t21').map(x=>x.q),['c']);
const element=()=>({style:{},children:[],setAttribute(){},append(x){this.children.push(x)},replaceChildren(){this.children=[]}});
globalThis.document={createElement:element};
const root=element();
const preview=new Function('diagnose114','terms116','shop119','return '+growth119.toString())(diagnose114,terms116,shop119);
preview(root,cards,{});
const selector=root.children.find(e=>e.onchange);
assert.equal(selector.children.length,12);
const tips=new Set();
for(const c of cards){
 selector.value=c.site;selector.onchange();
 const article=root.children.at(-1).children.find(x=>x.className==='sample111');
 assert.equal(article.children[1].textContent,c.title);
 const tip=article.children[2].textContent;assert(tip.length>30);tips.add(tip);
 assert.equal(article.children.at(-1).textContent,c.cta);
}
assert.equal(tips.size,12);
console.log('PASS 12 previews, keyword selection, private shop totals');
