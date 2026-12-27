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
import {timeline65} from './service.mjs';
const prints=[];
ctx.window.print=()=>{
 assert.equal(nodes.sheet72.className,'print72');
 const table=id=>nodes[id].children.map(r=>r.children.map(c=>c.textContent));
 prints.push({scope:nodes.scope72.textContent,source:nodes.stamp72.textContent,rows:table('body72'),summary:table('totals72'),period:nodes.period72.textContent});
};
nodes.demo.onclick();nodes.print72.onclick();
assert.match(prints[0].source,/DEMO/);assert.equal(prints[0].summary.length,5);
assert.equal(prints[0].rows.length,7);
assert.equal(nodes.sheet72.className,'');assert.equal(nodes.totals72.children.length,0);
const now=Date.UTC(2026,11,27,4,4),q=900000,end=Math.floor(now/q);
const row=(n,state)=>({slot:end-n,checked:(end-n)*q,checks:JSON.stringify([{site:'korat',state}])});
ctx.d=timeline65([row(4,'ok'),row(2,'route'),row(1,'ok')],now);
run("stage='production';show65(d,false)");
nodes.site65.value='korat';nodes.site65.onchange();nodes.print72.onclick();
assert.match(prints[1].scope,/โคราช/);assert.match(prints[1].period,/11:00/);
assert.equal(prints[1].summary.length,1);
assert.deepEqual(prints[1].summary[0],['โคราช','3','2','1','616','1','1','0','75.0%']);
nodes.site65.value='camera';nodes.site65.onchange();nodes.print72.onclick();
assert.equal(prints[2].summary[0].at(-1),'—');
assert.equal(prints[2].summary[0].at(-2),'621');
ctx.window.print=()=>{throw Error('cancel')};
assert.throws(()=>nodes.print72.onclick(),/cancel/);assert.equal(nodes.body72.children.length,0);
nodes.stop.onclick();nodes.print72.onclick();assert.ok(nodes.print72.disabled);
console.log('PASS RC72 filtered PDF, seven dates, failures, gap, pending, no history, print cleanup');
