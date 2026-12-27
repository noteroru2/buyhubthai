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
assert.match(nodes.range65.textContent,/ข้อมูลจำลอง/);
assert.equal(nodes.stats65.children.length,5);
assert.equal(nodes.events65.children.length,2);
nodes.site65.value='camera';nodes.site65.onchange();
assert.equal(nodes.stats65.children.length,1);
assert.equal(nodes.events65.children[0].className,'restored');
nodes.site65.value='ubon';nodes.site65.onchange();
assert.match(nodes.events65.children[0].textContent,/ยังไม่พบ/);
nodes.site65.value='';nodes.site65.onchange();
run('show65({...demo65(),incidents:Array(10).fill(demo65().incidents[0])},true)');
assert.equal(nodes.events65.children.length,8);assert.equal(nodes.more65.hidden,false);
nodes.more65.onclick();assert.equal(nodes.events65.children.length,10);assert.equal(nodes.more65.hidden,true);
const data=run('({count:12,checked:Date.now(),sites:demo65().totals.map(r=>({...r,status:"ok"})),timeline:demo65()})');
ctx.fetch=async()=>({ok:true,json:async()=>data});
await run('load64(epoch)');assert.equal(nodes.timeline65.hidden,false);
ctx.fetch=async()=>({ok:false});
await run('load64(epoch)');assert.equal(nodes.timeline65.hidden,true);assert.equal(nodes.events65.children.length,0);
let respond;
ctx.fetch=()=>new Promise(resolve=>{respond=resolve});
const old=run('load64(epoch)');
nodes.stop.onclick();
respond({ok:true,json:async()=>data});await old;
assert.equal(nodes.timeline65.hidden,true);assert.equal(nodes.stats65.children.length,0);
console.log('RC65 UI PASS: demo, site filter, empty state, paging, failed request and logout during refresh');
