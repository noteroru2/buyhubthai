import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./dashboard.html',import.meta.url),'utf8');
class El{
 children=[];style={};value='';
 add(x){this.append(x)}
 append(x){this.children.push(x)}
 replaceChildren(){this.children=[]}
 setAttribute(){}
}
const nodes=Object.fromEntries(Array.from(html.matchAll(/id="(\w+)"/g),m=>[m[1],new El]));
const ctx=vm.createContext({document:{getElementById:k=>nodes[k],createElement:()=>new El},window:{addEventListener(){}},Option:El,URLSearchParams,AbortSignal,setInterval(){}});
const run=s=>vm.runInContext(s,ctx);
run(html.split('<script>')[1].split('</script>')[0]);
let file,name,downloads=0;
Object.assign(ctx,{Blob,URL:{createObjectURL(b){file=b;return 'blob:local'},revokeObjectURL(){}},setTimeout:f=>f()});
El.prototype.click=function(){name=this.download;downloads++};
const content=async()=>{
 const bytes=Buffer.from(await file.arrayBuffer());
 assert.equal(bytes.subarray(0,3).toString('hex'),'efbbbf');
 return bytes.subarray(3).toString('utf8').trimEnd().split('\r\n');
};
import {serve} from './service.mjs';
const ids=['korat','khonkaen','ubon','camera','buyhubthai'];
const env={STAGE:'preview',READ_KEY:'f'.repeat(64),DB:{}};
const runAudit=key=>serve(new Request('https://local/v1/homepages',{headers:{authorization:'Bearer '+key}}),env,'');
const hosts=new Map();let calls=0;
globalThis.fetch=async(url,opts)=>{
 calls++;assert.equal(opts.headers,undefined);
 const {origin,pathname}=new URL(url);
 if(!hosts.has(origin))hosts.set(origin,ids[hosts.size]);
 const site=hosts.get(origin);
 if(pathname==='/')return new Response('',{status:site==='camera'?500:200,headers:{'content-type':'text/html',site,origin,'x-robots-tag':site==='ubon'?'googlebot: noindex, follow':'index'}});
 assert.equal(pathname,'/rc51-line.js');
 return new Response('rc51IsLine /api/line-click line_click',{headers:{'content-type':'application/javascript'}});
};
globalThis.HTMLRewriter=class{
 handlers={};on(k,v){this.handlers[k]=v;return this}
 transform(home){
  const site=home.headers.get('site'),origin=home.headers.get('origin');
  const emit=(k,obj={})=>this.handlers[k]?.element({getAttribute:name=>obj[name]??null});
  emit('script[src]',{src:'/rc51-line.js','data-site':site,'data-page':'/'});
  emit('a[href]',{href:'https://line.me/ti/p/@buyhub'});
  emit('head title');this.handlers['head title'].text({text:'private-raw-page-contents'});
  if(site!=='korat')emit('h1');
  if(site!=='khonkaen')emit('head meta[name]',{name:'Description',content:'private-raw-page-contents'});
  if(site==='korat')emit('head meta[name]',{name:'ROBOTS',content:'none'});
  emit('head link[rel]',{rel:'CANONICAL',href:site==='khonkaen'?'https://wrong.invalid/':origin+'/'});
  emit('img',{alt:''});if(site==='ubon')emit('img');
  return home;
 }
};
assert.equal((await runAudit('invalid')).status,401);assert.equal(calls,0);
const r=await runAudit(env.READ_KEY);assert.equal(r.status,200);const data=await r.json();
assert.equal(calls,9);assert.equal(data.seo.camera,undefined);
assert.equal(data.seo.ubon.noindex,true);assert.equal(data.seo.korat.noindex,true);
assert.equal(data.seo.ubon.noAlt,1);assert.equal(data.seo.khonkaen.self,false);
assert.equal(data.seo.buyhubthai.titleText,true);
assert.ok(!JSON.stringify(data).includes('private-raw'));
ctx.data=data;run("stage='preview';drawAudit(data)");
assert.equal(nodes.rows73.children.length,5);
assert.match(nodes.summary73.textContent,/4\/5/);
nodes.brief73.onclick();const report=JSON.parse(await file.text());
assert.equal(report.source,'PREVIEW');
assert.equal(report.results.find(x=>x.site==='buyhubthai').tasks.length,0);
assert.equal(report.results.find(x=>x.site==='camera').available,false);
assert.ok(!JSON.stringify(report).includes('private-raw'));
nodes.save75.onclick();
const plan=JSON.parse(await file.text());
assert.equal(plan.tasks[0].rank,0);
assert.equal(new Set(plan.tasks.map(x=>x.site)).size,5);
assert.ok(plan.tasks.every((t,i,a)=>t.test&&t.change&&(!i||t.rank>=a[i-1].rank)));
assert.ok(plan.tasks.some(t=>t.site==='buyhubthai'&&t.rank===3));
assert.equal(plan.ai,null);
run("stage='production';drawAudit(data);dayAI='2026-12-27';reportReady=true;$('result74').textContent='ผลจริง'");
nodes.save75.onclick();const prodPlan=JSON.parse(await file.text());
assert.equal(prodPlan.source,'PRODUCTION');assert.equal(prodPlan.ai.report,'ผลจริง');
run('reportReady=false');nodes.save75.onclick();assert.equal(JSON.parse(await file.text()).ai,null);
nodes.demo.onclick();nodes.save75.onclick();assert.equal(JSON.parse(await file.text()).source,'DEMO');nodes.brief73.onclick();assert.equal(JSON.parse(await file.text()).source,'DEMO');
nodes.stop.onclick();assert.ok(nodes.seo73.hidden);assert.equal(nodes.rows73.children.length,0);
assert.equal(run('brief73'),null);assert.equal(run('plan75.length'),0);assert.ok(nodes.opt75.hidden);
console.log('PASS RC73 five origins, access, no extra calls, HTML flags, unavailable, JSON, demo and logout');
