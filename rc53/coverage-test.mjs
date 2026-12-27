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
const q=900000,now=Date.UTC(2026,11,27,4,4),end=Math.floor(now/q);
const row=(n,state='ok',site='ubon')=>({slot:end-n,checked:(end-n)*q,checks:JSON.stringify([{site,state}])});
const report=(...rows)=>timeline65(rows,now);
const counts=(...rows)=>report(...rows).daily[0].coverage.ubon;
assert.deepEqual(counts(),{before:0,unknown:45,pending:0,expected:0,gap:0});
assert.deepEqual(counts(row(0)),{before:44,unknown:0,pending:0,expected:1,gap:0});
assert.deepEqual(counts(row(2),row(1)),{before:42,unknown:0,pending:1,expected:2,gap:0});
assert.equal(counts(row(2),row(0,'route')).gap,1);
assert.equal(counts(row(4),row(3,'unknown'),row(0,'home')).gap,3);
assert.equal(counts(row(650)).gap,44);
assert.equal(counts(row(672)).unknown,45);
const t=report(row(4),row(2,'tag'),row(1,'ok','camera'));
assert.deepEqual(t.daily[0].coverage.camera,{before:43,unknown:0,pending:1,expected:1,gap:0});
for(const day of t.daily)for(const [site,c] of Object.entries(day.coverage)){
 assert.equal(c.before+c.unknown+c.pending+c.expected,day.slots);
 assert.equal(day.sites[site].observed+c.gap,c.expected);
 assert.ok(c.gap>=0);
}
ctx.t=t;run("stage='preview';show65(t,false)");
nodes.site65.value='ubon';nodes.site65.onchange();
const card=nodes.body70.children[0].children[2];
assert.equal(card.className,'fail70');
const label=card.children.map(c=>c.textContent).join(' ');
assert.match(label,/ขาดข้อมูล 2 รอบ/);assert.match(label,/รอผลรอบปัจจุบัน/);
nodes.csv70.onclick();
const lines=await content();
assert.equal(lines.length,8);assert.match(lines[1],/"45","2","1","1","43","40","0","1","4","2"$/);
assert.equal(lines[0].split(',').length,14);
nodes.demo.onclick();nodes.csv70.onclick();
assert.equal((await content())[1].split(',').length,14);
nodes.stop.onclick();assert.equal(nodes.body70.children.length,0);
console.log('PASS RC71 start, pending, unknown, per-site gaps, counts, missing state, demo, filtered CSV, logout');
