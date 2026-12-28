import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
const entries=JSON.parse(fs.readFileSync(new URL('./rc102-sites.json',import.meta.url)));
const data=entries.map(f=>{
 const source=execFileSync('git',['-C',process.argv[2]+'/'+f.repo,'show',f.preview+':'+f.path],{encoding:'utf8'});
 return {...f,url:source.match(/id="guide-line95" href="([^"]+)"/)[1],account:f.line,scripts:[...source.matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)].map(m=>m[1]).slice(-2)}
});
assert.equal(data.length,12);
for(const [i,f] of data.entries()){
 for(const privacy of [false,true]){
 const calls=[],events=[],timers=[],link={dataset:{},href:f.url,addEventListener(k,cb){events.push(cb)}},plain={href:f.url},box={hidden:true};
 const document={getElementById:id=>({'guide-line95':link,plain102:plain,origin102:box})[id],visibilityState:'visible',addEventListener(){},removeEventListener(){}};
 const ctx=vm.createContext({document,location:{origin:'https://'+f.host,pathname:f.route},navigator:{globalPrivacyControl:privacy},crypto,window:{crypto,addEventListener(){}},matchMedia:()=>({matches:true}),fetch:async(url,o)=>{calls.push(o.body)},setTimeout:fn=>timers.push(fn)});
 for(const s of f.scripts)vm.runInContext(s,ctx);
 const click=isTrusted=>events.forEach(cb=>cb({isTrusted}));
 click(false);assert.equal(link.href,f.url);
 click(true);assert.equal(plain.href,f.url);
 if(privacy){assert.equal(link.href,f.url);assert.equal(calls.length,0);assert(box.hidden);continue}
 const first=link.href;assert(first.startsWith('https://line.me/R/oaMessage/'+encodeURIComponent(f.account)+'/?'));
 assert.match(decodeURIComponent(first),new RegExp('AM'+String(i+1).padStart(2,'0')+'-[0-9A-F]{16}$'));
 click(true);assert.notEqual(first,link.href);
 assert.deepEqual(calls,['view:small','line:small']);timers.forEach(fn=>fn());assert.equal(link.href,f.url)
 }}
console.log('12 sites, 24 scenarios OK')