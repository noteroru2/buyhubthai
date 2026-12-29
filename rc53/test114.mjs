import {analyse,mount,shopOrder114} from './owner114.mjs';
import assert from 'node:assert/strict';
import {cards,build} from './build111.mjs';
import {build114} from './build114.mjs';
import {diagnose114,render114} from './diagnostics114.mjs';
const now=Date.parse('2026-12-29T12:00:00Z'),ref='a'.repeat(64);
const data={month:'2026-12',seo79:{feedback:{end:'2026-12-24',rows:[
 {site:'amphon',clicks:[138,98],impressions:[3759,3402],position:[4.7,5.16],state:'stale'},
 {site:'webuy',clicks:[20,13],impressions:[87,135],position:[4.06,3.53]}]}},
 leads95:{stage:'production',today:'2026-12-29',rows:[{site:'webuy',route:new URL(cards[7].url).pathname,recent:{days:2,views:10,clicks:0}}]},
 line103:{days:90,configured:['webuy'],rows:[{ref,site:'webuy',sent:now}]},
 revenue106:{at:now,count:12,missing:0,groups:cards.map(({site})=>({site,matched:1,pending:0,cost:200,seo:500,roi:150}))}};
const run=()=>diagnose114(cards,data,now);
const a=run();
assert.equal(a.length,12);
assert(Math.abs(a[5].seo.reach+a[5].seo.rate+40)<1e-8);
assert(Math.abs(a[7].seo.reach+a[7].seo.rate+7)<1e-8);
assert.equal(a[7].messages,1);assert.equal(a[4].messages,null);
assert.equal(a[7].guide.clicks,0);assert.deepEqual(a[7].rank,[4.06,3.53]);
assert(!JSON.stringify(a).includes(ref));
data.line103.rows.push({ref,site:'amphon',sent:now});assert.equal(run()[7].messages,0);
delete data.revenue106;
const report=analyse(cards,data,now);
assert.deepEqual([report.coverage,report.clicks,report.impressions,report.ranks,report.improved],[2,111,3537,2,1]);
assert.equal(analyse(cards,{},now).clicks,null);
assert.equal(run()[5].seo.stale,true);
const cells=['กำไร','อื่น','ยอดขาย','ยอดซื้อเข้า'].map(textContent=>({textContent}));
assert.deepEqual(shopOrder114(cells),[cells[2],cells[3],cells[0],cells[1]]);
assert.equal(diagnose114(cards,{})[7].messages,null);
const el=()=>({children:[],setAttribute(){},append(x){this.children.push(x)},replaceChildren(){this.children=[]}});
globalThis.document={createElement:el};
const root=el();render114(root,a);
assert.equal(root.children.length,15);assert(!JSON.stringify(root).includes(ref));
root.replaceChildren();
const app=mount(root,cards,analyse,true);
app.update(data);
for(const tab of [0,1,2,3]){
 app.show(tab);const html=JSON.stringify(root);
 assert(!/ROI|กำไรและลงทุน|รอต้นทุน/.test(html));
 if(tab===0)assert(html.includes('2 / 12')&&html.includes('111'));
 if(tab===3)assert(html.includes('4.06 → 3.53'));
}
app.update();assert(!JSON.stringify(root).includes('4.06 → 3.53'));
const src=build114();
assert.equal(src.split('\n').slice(2).join('\n'),build().replace('data-tab111="3">กำไรและลงทุน','data-tab111="3">อันดับ Google').split('\n').slice(2).join('\n') );
console.log('PASS Google clicks, ranking, shop order, LINE and view reset');
const client=JSON.parse(src.split('\n')[1].slice('const client='.length,-1));
new Function(client.slice(8,-9));
assert(client.includes('render114(box,audit)'));
assert(!src.includes('api.openai.com'));
console.log('PASS Worker client syntax and unchanged server code');
