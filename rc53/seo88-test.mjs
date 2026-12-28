import {discover88,serve} from './service.mjs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {sites} from './seo80.mjs';
const env={STAGE:'preview',READ_KEY:'a'.repeat(64),DB:{}};
const get=(key=env.READ_KEY,method='GET')=>serve(new Request('https://local/v1/drafts88',{method,headers:{authorization:'Bearer '+key}}),env,'');
assert.equal((await get('bad')).status,401);
assert.equal((await get(env.READ_KEY,'POST')).status,405);
const results=[];
for(const [site,{host}] of Object.entries(sites)){
 const url='https://'+host+'/';
 const row=(name,n=10,u=url)=>({keys:[name,u],impressions:n});
 const past=[row('ABC'),row('เก่า')];
 const now=[row(' abc '),row('เก่า',20),row('ใหม่'),row('น้อย',9),row('โทร 0891234567'),row('ผิด',90,'https://other.invalid/')];
 assert.equal(discover88(host,[],now),null);
 assert.deepEqual(discover88(host,past,now).map(x=>[x.term,x.old]),[['เก่า',10],['ใหม่',null]]);
 const d={site,slug:'test',keyword:'test',title:'test',gap:'gap',description:'desc',body:'[a]('+url+'a) [b]('+url+'b)',private:'hidden'};
 const item={day:'2026-12-28',site,slug:d.slug,payload:JSON.stringify(d)};
 results.push(item);
 if(site==='korat')results.push({...item,payload:item.payload.replace(host,'other.invalid')});
}
env.DB.prepare=()=>({all:async()=>({results})});
const r=await get();assert.equal(r.headers.get('cache-control'),'no-store');
const data=await r.json();assert.equal(data.rows.length,12);assert.ok(!JSON.stringify(data).includes('hidden'));
const html=await (await serve(new Request('https://local/search-console'),env,'')).text();
class El{append(){} replaceChildren(){}}
const ctx=vm.createContext({URL,document:{getElementById:()=>new El(),createElement:()=>new El()},window:{addEventListener(){}}});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
const periods=[];
ctx.get=async(url,p)=>{if(p.dimensions.includes('query'))periods.push(p.startDate);return {rows:[]}};
await vm.runInContext("collect86(Object.values(hosts82).map(host=>({host,domain:true,prop:'sc-domain:'+host})),get,()=>true,windows82('2026-12-24','').after)",ctx);
assert.equal(periods.length,24);
assert.equal(periods.filter(x=>x==='2026-10-30').length,12);
console.log('PASS RC88 12 hosts, comparison, privacy, draft access');
