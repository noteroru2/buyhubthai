import assert from 'node:assert/strict';
import {sites} from './seo80.mjs';
import {growth86} from './service.mjs';
import {patch86} from './seo86.mjs';
const now=Date.parse('2026-12-27T15:00:00Z');
assert.equal(Object.keys(sites).length,12);
for(const [site,{host,repo}] of Object.entries(sites)){
 const live=path=>({path,checked:now,status:200,h1:1,blocked:false,canonical:'https://'+host+path,links:[]});
 const source=live('/guide/'),target=live('/next/');
 const row={keys:['วิธีดูรุ่นเครื่อง',source.canonical],impressions:80,position:6,clicks:1};
 const rank=rows=>growth86(host,rows);
 assert.equal(rank([row,row]).length,1);
 for(const keys of [['โทร 091-234-5678',source.canonical],['รุ่นมือถือ','https://other.invalid/page/'],['ขายมือถือ','https://'+host+'/'],['รุ่นสินค้า',source.canonical+'?x=private'],['รุ่นสินค้า','https://'+host+'/admin/']])assert.equal(rank([{...row,keys}]).length,0);
 for(const invalid of [{clicks:4},{position:21},{impressions:29},{position:3},{clicks:-1}])assert.equal(rank([{...row,...invalid}]).length,0);
 const marker='## เตรียมเครื่อง';
 const e={site,repo,source,target,path:'src/content/blog/guide.md',query:row,head:'a'.repeat(40),base:'a'.repeat(40),day:'2026-12-24',conflict:false,before:'---\nslug: guide\n---\n'+marker+'\n',marker,intro:'ตรวจชื่อรุ่นและสภาพเครื่องให้ครบก่อนถ่ายภาพประกอบ ดูรายละเอียดที่',anchor:'คู่มือการเตรียมอุปกรณ์'};
 assert.ok(patch86(e,now).includes('(/next/)'));
 for(const change of [{head:'b'.repeat(40)},{conflict:true},{target:source},{day:'2026-12-21'},{path:'src/layouts/Global.astro'},{anchor:'<script>'},{source:{...source,links:['/next']}},{target:{...target,blocked:true}},{target:{...target,status:307}},{source:{...source,checked:0}},{before:e.before+marker}])assert.throws(()=>patch86({...e,...change},now));
}
console.log('PASS RC86 query eligibility, privacy, links, scope and conflict checks across 12 sites');
