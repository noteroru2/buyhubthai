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
let calls=[];
ctx.fetch=async(url,opts)=>{
 assert.equal(url,'/v1/ai');calls.push(opts.method);
 if(opts.method==='POST')assert.equal(opts.headers['x-rc76-mode'],'seo');
 if(opts.method==='POST')assert.equal(opts.headers['x-rc74-day'],'2026-12-27');
 return Response.json({day:'2026-12-27',evidence:[{site:'camera',todayPartial:1,recent:0,prior:0,daysWithClicks:0}],ready:true,allowed:opts.method==='GET',state:opts.method==='GET'?'idle':'done',reserved:100,cap:50000,report:'<script>example'});
};
await run("stage='preview';active=true;demo=false;stale=false;secret='sample';load74()");
assert.equal(nodes.run74.disabled,false);
nodes.mode76.value='seo';nodes.mode76.onchange();assert.match(nodes.run74.textContent,/3 บาท/);
run('remaining76=200;sync76()');assert.equal(nodes.run74.disabled,true);
run('remaining76=300;sync76()');assert.equal(nodes.run74.disabled,false);
await run('load74(true)');
assert.equal(nodes.run74.disabled,true);
assert.equal(nodes.result74.textContent,'<script>example');
assert.deepEqual(calls,['GET','POST']);
await run("stage='production';load74()");
assert.match(nodes.scope74.textContent,/ข้อมูลจริง/);
assert.equal(nodes.facts76.children[0].children[1].textContent,'1');
nodes.stop.onclick();assert.equal(nodes.facts76.children.length,0);assert.equal(nodes.result74.textContent,'');assert.equal(nodes.ai74.hidden,true);
nodes.key.value='invalid';nodes.load.onclick();assert.match(nodes.live.textContent,/READ_KEY/);
nodes.key.value='c'.repeat(64);nodes.from.value='2026-12-27';nodes.to.value='2026-12-26';nodes.load.onclick();
assert.match(nodes.live.textContent,/366/);assert.deepEqual(calls,['GET','POST','GET']);
console.log('PASS UI and login validation');
ctx.fetch=async(url,opts)=>{
 assert.equal(url,'/v1/gsc');
 return Response.json({period:{startDate:'2026-11-01',endDate:'2026-11-28'},rows:[{site:'camera',state:'ok',clicks:1,impressions:100,ctr:1,position:8,keywords:[{label:'<script>',ctr:1,impressions:100,position:8}],pages:[]},{site:'ubon',state:'permission'}]});
};
run("stage='preview';active=true;demo=false;stale=false;secret='sample'");
await nodes.read77.onclick();
assert.equal(nodes.rows77.children.length,2);
assert.equal(nodes.include77.disabled,false);
nodes.stop.onclick();assert.equal(nodes.rows77.children.length,0);assert.equal(nodes.include77.checked,false);assert.ok(nodes.gsc77.hidden);
console.log('PASS RC77 Google UI and logout');
ctx.fetch=async url=>{assert.equal(url,'/v1/seo79');return Response.json({reserve:300,report:{day:'2026-12-27',rows:[{name:'example',state:'draft',proposed:{title:'A & B',description:'"test"',reason:'review'}}]}})};
await run("stage='preview';active=true;demo=false;stale=false;secret='sample';load79()");
assert.equal(nodes.drafts79.children.length,2);assert.equal(nodes.save79.disabled,false);
assert.match(run('weeklyData79.rows[0].html'),/A &amp; B/);nodes.stop.onclick();assert.equal(run('weeklyData79'),null);
console.log('PASS RC79 escaped HTML and logout');
ctx.fetch=async()=>Response.json({state:'idle',queue:{day:'2026-12-27',checked:'2026-12-27 09:00',rows:[{name:'example',repo:'buyhubthai',number:38,status:'failed'}]}});
await run("stage='preview';active=true;demo=false;stale=false;secret='sample';load79()");
assert.equal(nodes.drafts79.children[0].className,'board81');
assert.equal(nodes.drafts79.children[0].children[2].children[0].children[2].href,'https://github.com/noteroru2/buyhubthai/pull/38');
nodes.stop.onclick();assert.equal(nodes.drafts79.children.length,0);
console.log('PASS RC81 queue links and logout');
const verified83={korat:{url:'https://example.vercel.app/',pr:14,sha:'a'.repeat(40),mode:'browser',source:'Vercel'}};
ctx.fetch=async path=>Response.json(path.endsWith('83')?{rows:[{site:'korat',state:'protected'}]}:{state:'idle',recovery83:verified83,queue:{day:'2026-12-27',checked:'2026-12-27 09:00',rows:[{site:'korat',name:'test',repo:'buyitkkorat',number:14,status:'failed'}]}});
await run("stage='preview';active=true;demo=false;stale=false;secret='sample';load79()");
const board83=nodes.drafts79.children[0];
assert.equal(board83.children[4].children[0].children[3].href,verified83.korat.url);
await board83.children[2].onclick();
assert.equal(board83.children[4].children[0].children[4].textContent,'ต้องเข้าสู่ระบบ');
nodes.stop.onclick();assert.equal(nodes.drafts79.children.length,0);
console.log('PASS RC83 recheck and reset');
await run("stage='preview';active=true;demo=false;stale=false;secret='sample';load79()");
const {releases84}=await import('./service.mjs');
ctx.fetch=async path=>Response.json({checked:new Date(),rows:releases84.map(x=>({...x,state:x.site==='buyhubthai'?'previous':'live',http:200}))});
await nodes.run84.onclick();
assert.equal(nodes.grid84.children.length,12);
assert.match(nodes.summary84.textContent,/11\/12/);
nodes.stop.onclick();assert.equal(nodes.grid84.children.length,0);assert.ok(nodes.release84.hidden);
console.log('PASS RC84 verification and logout');
ctx.fetch=async()=>Response.json({feedback:{end:'2026-12-24',rows:releases84.map(x=>({name:x.name,state:'waiting',clicks:[2,1],impressions:[90,95],ctrDelta:-1.17,position:[3,4]}))}});
await run("stage='preview';active=true;demo=false;stale=false;secret='sample';load79()");
assert.equal(nodes.rows85.children.length,12);
assert.match(nodes.status85.textContent,/12\/12/);
nodes.stop.onclick();assert.equal(nodes.rows85.children.length,0);assert.ok(nodes.gsc85.hidden);
console.log('PASS RC85 metrics UI and logout');
ctx.fetch=async()=>Response.json({rows:releases84.map(x=>({name:x.name,body:'## title\n\n[test](https://example.com/)',day:'2026-12-28'}))});
await run("secret='sample';load88(seq79)");
assert.equal(nodes.articles88.children.length,14);
nodes.stop.onclick();assert.ok(nodes.articles88.hidden);assert.equal(nodes.articles88.children.length,0);
await run("load88(seq79-1);clear79()");
await new Promise(resolve=>setImmediate(resolve));
assert.equal(nodes.articles88.children.length,0);
console.log('PASS RC88 rendering and session reset');
