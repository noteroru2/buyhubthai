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
let calls=0;
ctx.window.print=()=>{calls++;assert.equal(nodes.sheet68.className,'print68');assert.equal(nodes.sheet68.hidden,false)};
nodes.demo.onclick();nodes.toggle68.onclick();
assert.match(nodes.source68.textContent,/DEMO/);
assert.equal(nodes.rows68.children.length,5);
assert.match(nodes.note68.textContent,/24 ชั่วโมง 5 เว็บ/);
assert.equal(ctx.metric68(96,96,96),'ผ่าน 96/96 รอบ · ครอบคลุม 100.0%');
assert.equal(ctx.metric68(0,1,288),'ผ่าน 0/1 รอบ · ครอบคลุม 0.3%');
assert.equal(ctx.metric68(0,0,96),'ไม่มีผลตรวจ');
assert.equal(ctx.metric68(6,5,96),'ไม่มีผลตรวจ');
nodes.print68.onclick();assert.equal(calls,1);assert.equal(nodes.sheet68.className,'');
nodes.toggle68.onclick();assert.equal(nodes.sheet68.hidden,true);
const keys=['korat','ubon','khonkaen','camera','buyhubthai'];
ctx.latest={latest:{checked:Date.now(),checks:keys.map(site=>({site,state:'ok'}))},observed:Object.fromEntries(keys.map(k=>[k,{total:288,good:286}]))};
ctx.home={checked:Date.now(),count:96,sites:keys.map(site=>({site,status:'ok',passed:96}))};
run("stage='production';show66(latest,home)");nodes.toggle68.onclick();
assert.match(nodes.source68.textContent,/PRODUCTION/);
assert.match(nodes.note68.textContent,/ปกติ 5\/5.*24 ชั่วโมง 0 เว็บ/);
ctx.latest.latest.checked=0;nodes.print68.onclick();
assert.match(nodes.rows68.children[0].children[2].textContent,/ไม่มีผลล่าสุด/);
run("stage='preview';show66(null,home)");nodes.print68.onclick();
assert.match(nodes.source68.textContent,/PREVIEW/);
assert.match(nodes.rows68.children[0].children[2].textContent,/ไม่มีผลตรวจ/);
nodes.stop.onclick();assert.equal(nodes.rows68.children.length,0);assert.equal(nodes.sheet68.hidden,true);
nodes.print68.onclick();assert.equal(calls,3);
ctx.window.print=()=>assert.equal(nodes.sheet68.className,'');
nodes.execPrint.onclick();
console.log('PASS RC68 coverage, missing and stale, stage, print mode, existing print and logout');
