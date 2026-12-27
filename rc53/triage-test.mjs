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
nodes.demo.onclick();
assert.match(nodes.summary66.textContent,/ข้อมูลจำลอง • เร่งตรวจ 2/);
const now=Date.now(),keys=['korat','camera','buyhubthai','ubon','khonkaen'];
const api={latest:{checked:now,checks:keys.map(site=>({site,state:'ok'}))},incidents:[],changes:[],observed:Object.fromEntries(keys.map(k=>[k,{good:1,total:1}])),rounds:1,missing:0};
const home={checked:now,count:1,sites:keys.map(site=>({site,status:'ok',passed:1}))};
const check=()=>ctx.triage66(api,home,now);
assert.ok(check().every(x=>x.level===4));
home.sites[2].status='alert';home.sites[2].reason='route';
api.latest.checks[2].state='network';
assert.equal(check()[0].site,'buyhubthai');assert.equal(check()[0].actions.length,2);
api.latest.checked=now-600001;home.checked=now-1800001;
assert.ok(check().every(x=>x.level===2));
api.latest.checked=home.checked=now;
home.sites[2].status='watch';assert.equal(check()[0].level,1);
api.incidents=[{site:'buyhubthai',reason:'network',started:now-300000,recovered:null}];
assert.equal(check()[0].level,0);
api.latest.checks[2].state='ok';home.sites[2].status='ok';
assert.equal(check()[0].level,1);
api.incidents=[];api.latest.checks[2].state='retry_ok';assert.equal(check()[0].level,3);
assert.ok(ctx.triage66(null,null).every(x=>x.level===2));
ctx.fetch=async p=>({ok:true,json:async()=>p==='/v1/history'?api:home});
await run('load66(epoch)');
assert.match(nodes.summary66.textContent,/เฝ้าดู 1 · ปกติ 4/);
ctx.fetch=async p=>({ok:p==='/v1/history',json:async()=>api});
await run('load66(epoch)');assert.match(nodes.summary66.textContent,/ข้อมูลไม่ครบ 5/);
let release;
ctx.fetch=p=>p==='/v1/history'?new Promise(r=>release=r):Promise.resolve({ok:true,json:async()=>home});
const pending=run('load66(epoch)');
nodes.stop.onclick();
release({ok:true,json:async()=>api});await pending;
assert.equal(nodes.triage66.hidden,true);assert.equal(nodes.list66.children.length,0);
console.log('PASS RC66 ordering, partial results, stale data, recovery, two simultaneous issues, logout');
