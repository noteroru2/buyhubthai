import {serve} from './service.mjs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const s=await (await serve(new Request('https://local/search-console'),{STAGE:'preview',DB:{}},'')).text();
class El{children=[];append(e){this.children.push(e)}replaceChildren(){this.children=[]}}
const nodes={},ctx=vm.createContext({URL,document:{getElementById:k=>nodes[k]??=new El,createElement:()=>new El},window:{addEventListener(){}}});
const run=s=>vm.runInContext(s,ctx);
run(s.split('<script>')[1].split('</script>')[0]);
const pages=run('pages89'),hosts=run('hosts82');
import {optimize90} from './service.mjs';
const host='example.org',row=(q,p,n=100,c=1,position=4)=>({keys:[q,'https://'+host+p],clicks:c,impressions:n,position});
const totals=[row('a','/guide'),row('b','/two',100,2)].map(x=>({...x,keys:x.keys.slice(1)}));
const a=optimize90(host,[row('ไอที','/guide'),row('ไอที','/guide/'),row('ไอที','/two',20),row('PC','/a',30,2,20),row('pc','/b',9),row('phone 0897777777','/x'),row('ok','/a?key=123'),row('aa','/b',100,0,21),row('test','/private')],totals);
assert.equal(a.ranked.length,2);assert.equal(a.low.length,1);assert.equal(a.overlaps.length,1);assert.equal(a.overlaps[0].rows.length,2);assert.ok(a.ranked[0].conflict);
assert.equal(optimize90('else.org',[row('ไอที','/a')],totals).ranked.length,0);
let n=0;
ctx.get=async(url,p)=>{
 const h=decodeURIComponent(url.split('/sites/')[1].split('/')[0]).slice(10);n++;
 const keys=['https://'+h+'/guide'];
 if(p.dimensions.length===2)keys.unshift('บทความ');
 return {rows:[{keys,clicks:1,impressions:100,position:7}]};
};
await run("collect86(Object.values(hosts82).map(host=>({host,domain:true,prop:'sc-domain:'+host})),get,()=>true,windows82('2026-12-24','').after)");
assert.equal(n,36);assert.equal(nodes.list90.children.length,12);
assert.ok(nodes.list90.children.every(x=>x.children.filter(y=>y.textContent.includes('หน้า CTR ต่ำ 1')).length===1));
assert.equal(Object.keys(run('editorial90')).length,12);
console.log('PASS RC90');
