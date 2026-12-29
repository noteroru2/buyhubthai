import {serve} from './service.mjs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const s=await (await serve(new Request('https://local/search-console'),{STAGE:'preview',DB:{}},'')).text();
class El{children=[];append(e){this.children.push(e)}replaceChildren(){this.children=[]}}
const nodes={},ctx=vm.createContext({URL,location:{hash:''},document:{getElementById:k=>nodes[k]??=new El,createElement:()=>new El},window:{addEventListener(){}}});
const run=s=>vm.runInContext(s,ctx);
run(s.split('<script>')[1].split('</script>')[0]);
const pages=run('pages89'),hosts=run('hosts82');
const calls=[];
ctx.get=async(url,p)=>{
 const host=decodeURIComponent(url.split('/sites/')[1].split('/')[0]).slice(10);
 const k=Object.keys(hosts).find(k=>hosts[k]===host);
 const f=p.dimensionFilterGroups[0].filters[0];
 assert.equal(f.expression,'https://'+host+pages[k]);assert.equal(f.operator,'equals');
 calls.push([k,p.startDate,p.endDate]);
 if(k==='webuy')return {};
 return {rows:[{keys:[f.expression],position:5,impressions:50,clicks:3}]};
};
await run("track89(Object.values(hosts82).map(host=>({host,domain:true,prop:'sc-domain:'+host})),get,()=>true,'2026-12-24')");
assert.equal(calls.length,23);
assert.equal(calls.filter(x=>x[1]==='2026-11-27').length,12);
assert.match(nodes.state89.textContent,/12\/12 .*11 เว็บ/);
assert.equal(nodes.list89.children.length,12);
assert.equal(nodes.list89.children.filter(e=>e.children.some(n=>n.textContent.includes('3 คลิก'))).length,11);
console.log('PASS RC89 exact URL and missing data for 12 properties');
