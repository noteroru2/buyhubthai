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
import {timeline65} from './service.mjs';
const q=900000,now=Date.UTC(2026,11,31,17,1),slot=Math.floor(now/q);
const sample=(n,state)=>({slot:slot-n,checked:(slot-n)*q,checks:JSON.stringify([{site:'ubon',state}])});
const t=timeline65([sample(0,'ok'),sample(1,'route'),sample(2,'ok'),sample(96,'ok'),sample(97,'bad'),sample(576,'ok'),sample(577,'ok')],now);
assert.equal(t.daily.length,7);
const [today,yesterday,older]=t.daily;
assert.equal(today.date,'2027-01-01');assert.equal(today.slots,1);
assert.equal(yesterday.date,'2026-12-31');assert.equal(yesterday.slots,96);
assert.deepEqual(yesterday.sites.ubon,{observed:3,passed:2});
assert.equal(older.sites.ubon.observed,0);
assert.equal(today.sites.korat.observed,0);
assert.equal(t.daily.at(-1).sites.ubon.observed,1);
const full=timeline65(Array.from({length:672},(_,i)=>sample(i-95,'ok')),now+95*q);
assert.ok(full.daily.every(d=>d.slots===96&&d.sites.ubon.passed===96));
nodes.demo.onclick();assert.equal(nodes.body70.children.length,7);
assert.equal(nodes.head70.children.length,7);nodes.csv70.onclick();
assert.match(name,/DEMO-daily-all/);assert.equal((await content()).length,36);
ctx.t=t;run("stage='production';show65(t,false)");
nodes.site65.value='ubon';nodes.site65.onchange();assert.equal(nodes.head70.children.length,3);
assert.equal(nodes.body70.children[1].children[2].className,'fail70');
nodes.csv70.onclick();const lines=await content();assert.equal(lines.length,8);
assert.match(lines[2],/"2026-12-31","อุบล","96","3","2","1","93"/);
assert.match(name,/PRODUCTION-daily-ubon/);
nodes.site65.value='korat';nodes.site65.onchange();assert.ok(nodes.csv70.disabled);
nodes.stop.onclick();assert.ok(nodes.daily70.hidden);assert.equal(nodes.body70.children.length,0);
console.log('RC70 PASS Thai midnight, year boundary, partial day, unknown, site filter, export and logout');
