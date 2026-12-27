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
let printed=[];
ctx.window.print=()=>{assert.equal(nodes.sheet69.className,'print69');printed.push([nodes.sites69.children.length,nodes.events69.children.length,nodes.context69.textContent,nodes.detail69.hidden])};
nodes.demo.onclick();nodes.print69.onclick();
assert.deepEqual(printed[0].slice(0,2),[5,2]);assert.match(printed[0][2],/DEMO/);
nodes.site65.value='camera';nodes.site65.onchange();nodes.print69.onclick();
assert.deepEqual(printed[1].slice(0,2),[1,1]);
nodes.site65.value='ubon';nodes.site65.onchange();nodes.print69.onclick();
assert.equal(printed[2][3],true);
nodes.site65.value='';run('show65({...demo65(),incidents:Array(48).fill(demo65().incidents[0])},true)');
nodes.print69.onclick();assert.equal(printed[3][1],48);
assert.equal(nodes.events69.children.length,0);assert.equal(nodes.sheet69.className,'');
nodes.stop.onclick();nodes.print69.onclick();assert.equal(printed.length,4);
assert.ok(nodes.print69.disabled);
console.log('PASS RC69 print all, filtered, no incidents, 48 incidents and logout');
