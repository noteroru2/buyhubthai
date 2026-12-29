import assert from 'node:assert/strict';
import {cards,build} from './build111.mjs';
import {build114} from './build114.mjs';
import {diagnose114,render114} from './diagnostics114.mjs';
const now=Date.parse('2026-12-29T12:00:00Z'),ref='a'.repeat(64);
const data={month:'2026-12',seo79:{feedback:{end:'2026-12-24',rows:[
 {site:'amphon',clicks:[138,98],impressions:[3759,3402],state:'stale'},
 {site:'webuy',clicks:[20,13],impressions:[87,135]}]}},
 leads95:{stage:'production',today:'2026-12-29',rows:[{site:'webuy',route:new URL(cards[7].url).pathname,recent:{days:2,views:10,clicks:0}}]},
 line103:{days:90,configured:['webuy'],rows:[{ref,site:'webuy',sent:now}]},
 revenue106:{at:now,count:12,missing:0,groups:cards.map(({site})=>({site,matched:1,pending:0,cost:200,seo:500,roi:150}))}};
const run=()=>diagnose114(cards,data,now);
const a=run();
assert.equal(a.length,12);
assert(Math.abs(a[5].seo.reach+a[5].seo.rate+40)<1e-8);
assert(Math.abs(a[7].seo.reach+a[7].seo.rate+7)<1e-8);
assert.equal(a[7].messages,1);assert.equal(a[4].messages,null);
assert.equal(a[7].guide.clicks,0);assert.equal(a[7].net,300);
assert(!JSON.stringify(a).includes(ref));
data.line103.rows.push({ref,site:'amphon',sent:now});assert.equal(run()[7].messages,0);
for(const override of [{cost:0},{pending:1},{matched:0},{seo:null},{roi:0}]){
 const g=data.revenue106.groups[7];data.revenue106.groups[7]={...g,...override};
 assert.equal(run()[7].roi,null);data.revenue106.groups[7]=g;
}
assert.equal(diagnose114(cards,data,now+1200000)[7].roi,null);
assert.equal(diagnose114(cards,{})[7].messages,null);
const el=()=>({children:[],append(x){this.children.push(x)},replaceChildren(){this.children=[]}});
globalThis.document={createElement:el};
const root=el();render114(root,a);
assert.equal(root.children.length,16);assert(!JSON.stringify(root).includes(ref));
const src=build114();
assert.equal(src.split('\n').slice(2).join('\n'),build().split('\n').slice(2).join('\n') );
console.log('PASS SEO, LINE, ROI and rendering');
const client=JSON.parse(src.split('\n')[1].slice('const client='.length,-1));
new Function(client.slice(8,-9));
assert(client.includes('render114(audit,diagnose114(cards,data))'));
assert(!src.includes('api.openai.com'));
console.log('PASS Worker client syntax and unchanged server code');
