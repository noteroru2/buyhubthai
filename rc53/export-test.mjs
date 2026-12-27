import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('./dashboard.html',import.meta.url),'utf8');
class El{
 children=[];style={};value='';
 add(x){this.append(x)}
 append(x){this.children.push(x)}
 replaceChildren(){this.children=[]}
 setAttribute(){}
}
const nodes=Object.fromEntries(Array.from(html.matchAll(/id="(\w+)"/g),m=>[m[1],new El]));
const ctx=vm.createContext({document:{getElementById:k=>nodes[k],createElement:()=>new El},window:{addEventListener(){}},Option:El,URLSearchParams,AbortSignal,setInterval(){}});
const run=s=>vm.runInContext(s,ctx);
run(html.split('<script>')[1].split('</script>')[0]);
let file,name,downloads=0;
Object.assign(ctx,{Blob,URL:{createObjectURL(b){file=b;return 'blob:local'},revokeObjectURL(){}},setTimeout:f=>f()});
El.prototype.click=function(){name=this.download;downloads++};
const content=async()=>{
 const bytes=Buffer.from(await file.arrayBuffer());
 assert.equal(bytes.subarray(0,3).toString('hex'),'efbbbf');
 return bytes.subarray(3).toString('utf8').trimEnd().split('\r\n');
};
nodes.demo.onclick();
nodes.export67.onclick();assert.match(name,/RC71-DEMO-monitor/);
let lines=await content();assert.equal(lines.length,6);
assert.ok(lines.slice(1).every(l=>l.startsWith('"DEMO",')));
assert.ok(lines.some(l=>l.includes('BuyHubThai')&&l.includes('เร่งตรวจ')));
nodes.site65.value='camera';nodes.site65.onchange();nodes.incidents67.onclick();
assert.match(name,/DEMO-incidents-camera/);lines=await content();assert.equal(lines.length,2);
assert.match(lines[1],/รับซื้อกล้องมือสอง.*กลับมาปกติ/);
nodes.site65.value='ubon';nodes.site65.onchange();
assert.equal(nodes.incidents67.disabled,true);nodes.incidents67.onclick();assert.equal(downloads,2);
nodes.site65.value='';nodes.site65.onchange();
run('show65({...demo65(),incidents:Array(11).fill(demo65().incidents[0])},true)');
nodes.incidents67.onclick();assert.equal((await content()).length,12);
assert.equal(run('stamp67(Date.UTC(2026,11,26,18,15,5))'),'2026-12-27 01:15:05');
assert.match(ctx.csv67([['=1','a"b,c']]),/"'=1","a""b,c"/);
run("stage='production';secret='sample-private-value';show66({latest:{checked:0,checks:[]}},null)");
nodes.export67.onclick();assert.match(name,/PRODUCTION-monitor/);
lines=await content();assert.ok(lines.slice(1).every(l=>l.includes('ข้อมูลไม่ครบ')&&!l.includes('sample-private-value')));
run("stage='preview';show66(null,{checked:0,sites:[]})");nodes.export67.onclick();assert.match(name,/PREVIEW-monitor/);
nodes.stop.onclick();assert.ok(nodes.export67.disabled&&nodes.incidents67.disabled);
const n=downloads;nodes.export67.onclick();nodes.incidents67.onclick();assert.equal(downloads,n);
console.log('PASS RC67 Thai CSV, stage, filter, all pages, stale, escaping and logout');
