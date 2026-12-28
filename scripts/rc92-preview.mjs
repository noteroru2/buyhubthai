import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {setTimeout as pause} from 'node:timers/promises';
import {existsSync} from 'node:fs';
const origin='http://127.0.0.1:4322';
const server=spawn(process.execPath,["node_modules/astro/bin/astro.mjs","preview","--host","127.0.0.1","--port","4322"],{stdio:'inherit'});
try{
for(let i=0;i<50;i++){if(server.exitCode!==null)throw Error('Preview failed');if(await fetch(origin).then(r=>r.ok).catch(()=>false))break;await pause(500)}
const path="/guides/office-pc-lot-reconciliation",target="/ขั้นตอนการขาย",site='https://buyhubthai.com';
for(const route of [path,target,'/']){
const res=await fetch(origin+route,{redirect:'manual'}),html=await res.text();
assert.equal(res.status,200,route);
assert.equal((html.match(/<h1\b/gi)||[]).length,1,route);
const canon=html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0].match(/href=["']([^"']+)["']/i)?.[1];
assert.equal(new URL(canon).href,new URL(site+route).href);
if(route===path){
 assert.ok(html.includes("เพิ่มช่องตรวจรับก่อนส่งมอบคอมบริษัท")&&html.includes("จำเป็นต้องส่งชื่อผู้ตรวจให้ผู้ประเมินหรือไม่"));
 assert.ok(html.includes('<table')&&html.includes('<details')&&html.includes('<ul'));
 assert.equal([...html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)].filter(m=>decodeURI(m[1])===target).length,1);
}
console.log('RC92 Preview OK',route);
}
}finally{server.kill()}
