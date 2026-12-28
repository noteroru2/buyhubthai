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
const rows=JSON.parse(readFileSync(new URL('release92.json',import.meta.url))).map((d,i)=>({name:d.site,action:i?'waiting':'sample',recent:{views:2,clicks:1,rate:50,small:1},previous:{views:0,clicks:0},live:{views:2,clicks:0,rate:0}}));
ctx.fetch=async url=>{assert.equal(url,'/v1/leads95');return Response.json({rows,start:'2026-12-21',end:'2026-12-27',stage:'preview'})};
await run('load95(seq79)');
const root=nodes.leads95;
assert.equal(root.children.at(-1).children.length,12);
assert.match(root.children.at(-1).children[0].children[2].textContent,/50%/);
run('clear79()');assert.equal(root.hidden,true);assert.equal(root.children.length,0);
console.log('PASS RC95 UI cards, rates and logout');