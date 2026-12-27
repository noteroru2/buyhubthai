import {sites,run,patch} from './seo80.mjs';
import assert from 'node:assert/strict';
const day=new Date(Date.now()+25200000).toISOString().slice(0,10);
const rows=Object.entries(sites).map(([site,{host}])=>({site,host,state:'unavailable'}));
const old={title:'Original page title',description:'Existing homepage description'};
const proposed={title:'New homepage title',description:'Updated homepage description for customer review'};
const source='<Layout title="'+old.title+'" description="'+old.description+'">';
const row=Object.assign(rows[0],{old,proposed,state:'draft'});
let writes=[];
function mock(method,path,data){
 if(method!=='GET')writes.push(method);
 if(path.includes('contents/'))return method==='PUT'?{commit:{sha:'next'}}:{content:Buffer.from(path.endsWith('=next')?patch(row,source,sites):source).toString('base64')};
 if(path.includes('pulls?'))return [];
 if(path.endsWith('pulls')){assert.equal(data.draft,true);return {html_url:'draft'}}
 return {object:{sha:path.endsWith('main')?'base':'next'}};
}
assert.equal(run({day,rows},false,mock)[0].status,'ready');
assert.deepEqual(writes,[]);
const result=run({day,rows},true,mock);
assert.equal(result[0].url,'draft');
assert.equal(result.length,12);
assert.ok(!Object.hasOwn(sites,'pawnphone'));
assert.deepEqual(writes,['POST','PUT','POST']);
assert.throws(()=>run({day,rows:rows.slice(1)},true,mock));
assert.throws(()=>run({day:'2000-01-01',rows},true,mock));
assert.throws(()=>patch(row,source+source,sites));
assert.throws(()=>patch({...row,host:'wrong'},source,sites));
for(const title of ['<script>unsafe here','New title @fake','New title "unsafe"'])assert.throws(()=>patch({...row,proposed:{...proposed,title}},source,sites));
console.log('PASS RC80 fleet, dry run, stale data, drift, unsafe text and draft only');
for(const [item,expected] of [
 [{state:'open',head:{ref:'codex/rc80-home-seo-old'}},'existing'],
 [{state:'open',head:{ref:'codex/rc81-home-seo-new'}},'existing'],
 [{state:'closed',head:{ref:'codex/rc81-home-seo-old'},merged_at:new Date().toISOString()},'cooldown'],
 [{state:'closed',head:{ref:'codex/rc80-home-seo-old'},closed_at:new Date().toISOString()},'review'],
 [{state:'open',head:{ref:'other'},number:12},'conflict']
]){
 const guarded=(m,p,d)=>p.includes('pulls?')?[item]:p.includes('/files?')?[{filename:sites[row.site].path}]:mock(m,p,d);
 writes.length=0;assert.equal(run({day,rows},true,guarded)[0].status,expected);assert.deepEqual(writes,[]);
}
console.log('PASS RC81 existing drafts, cooldown, rejection and conflicts');
