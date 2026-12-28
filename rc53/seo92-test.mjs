import {serve} from './service.mjs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const s=await (await serve(new Request('https://local/search-console'),{STAGE:'preview',DB:{}},'')).text();
class El{children=[];append(e){this.children.push(e)}replaceChildren(){this.children=[]}}
const nodes={},ctx=vm.createContext({URL,document:{getElementById:k=>nodes[k]??=new El,createElement:()=>new El},window:{addEventListener(){}}});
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

const first=nodes.list89.children[0],field=first.children.find(e=>e.type==='date'||e.children.some(c=>c.type==='date')).children[0];
assert.equal(field.min,'2026-12-28');
field.value='2026-12-28';await field.onchange();assert.equal(calls.length,23);
const el=new El();ctx.el=el;ctx.read=async dates=>{calls.push(dates);return {position:4,clicks:1,impressions:50}};
run("compare92(el,'korat','2027-01-25',()=>true,read)");
const input=el.children[1].children[0];input.value='2026-12-28';await input.onchange();
assert.deepEqual(JSON.parse(JSON.stringify(calls.slice(-2))),[{startDate:'2026-11-30',endDate:'2026-12-27'},{startDate:'2026-12-29',endDate:'2027-01-25'}]);
assert.match(el.children[2].textContent,/CTR/);
console.log('PASS RC92 exact dates and waiting period');
