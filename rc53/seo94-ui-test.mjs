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
const rows=JSON.parse(readFileSync(new URL('release92.json',import.meta.url))).map((d,i)=>({site:d.site,name:d.site,article:i<2?'pending':'live',gate:i<2?'browser':'hold',state:'waiting',reason:'ตัวอย่าง',next:'รอตรวจ'}));
let stale=false;
for(const row of rows)row.optimization={action:'measure',route:'/guides/demo',clicks:null,connected:false,draft:'ตัวอย่างข้อความ',cta:'ถามทาง LINE'};
ctx.fetch=async url=>{
 assert.equal(url,'/v1/manager93');
 return Response.json({state:'done',day:'2026-12-28',reserve:500,rows,stale});
};
await run('load93(seq79)');
const root=nodes.manager93,grid=root.children.at(-1),filter=root.children.at(-2);
assert.equal(grid.children.length,12);assert.match(root.children[1].textContent,/10\/12/);
filter.value='browser';filter.onchange();assert.equal(grid.children.filter(x=>!x.hidden).length,2);
const containsDraft=()=>root.children.at(-1).children.some(card=>card.children.some(x=>x.textContent.includes('ตัวอย่างข้อความ')));
assert.ok(containsDraft());
stale=true;await run('load93(seq79)');
assert.ok(!containsDraft());
run('clear79()');assert.equal(root.hidden,true);assert.equal(root.children.length,0);
console.log('PASS RC94 stale drafts, UI counts, filtering and logout');
