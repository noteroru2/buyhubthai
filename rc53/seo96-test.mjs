import {serve} from './service.mjs';
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const DB=database(':memory:'),read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
DB.prepare(read('./rc95.sql')).bind().run();
const key='a'.repeat(64),env={STAGE:'preview',READ_KEY:key,DB};
const sites=JSON.parse(read('release92.json'));
const growth=async (token=key,method='GET')=>serve(new Request('https://test/v1/growth96',{method,headers:{authorization:'Bearer '+token}}),env,'');
assert.equal((await growth('x')).status,401);
assert.equal((await growth(key,'POST')).status,405);
const initial=await (await growth()).json();
assert.equal(initial.rows.length,12);
assert.ok(initial.rows.every(x=>!x.now.ready&&x.now.rate===null));
const date=n=>new Date(Date.parse(initial.end+'T00:00:00Z')-86400000*n).toISOString().slice(0,10);
for(let i=-1;i<57;i++)for(const screen of ['small','large']){
 DB.prepare('INSERT INTO rc95_daily VALUES(?,?,?,?,?)').bind(date(i),'korat',screen,10,i<28?1:2).run();
}
DB.prepare('INSERT INTO rc95_daily VALUES(?,?,?,?,?)').bind(date(0),'camera','large',1,2).run();
const report=await (await growth()).json();
assert.equal(report.prior,date(55));assert.equal(report.start,date(27));
const row=report.rows.find(x=>x.site==='korat');
assert.equal(row.now.views,560);assert.equal(row.now.clicks,56);assert.equal(row.old.rate,20);
assert.ok(report.rows.find(x=>x.site==='camera').now.invalid);
DB.close();
import vm from 'node:vm';
const html=readFileSync(new URL('./dashboard.html',import.meta.url),'utf8');
class El{
 children=[];style={};value='';
 add(x){this.append(x)}
 append(x){this.children.push(x)}
 replaceChildren(){this.children=[]}
 setAttribute(){}
}
const nodes=Object.fromEntries(Array.from(html.matchAll(/id="(\w+)"/g),m=>[m[1],new El]));
const ctx=vm.createContext({document:{getElementById:k=>nodes[k],createElement:()=>new El},window:{addEventListener(k,f){this[k]=f}},location:{origin:'https://test'},Option:El,URLSearchParams,AbortSignal,setInterval(){}});
const run=s=>vm.runInContext(s,ctx);
run(html.split('<script>')[1].split('</script>')[0]);

ctx.fetch=async()=>Response.json(report);
await run('load96(seq79)');
assert.equal(run('session96.grid.children.length'),12);
assert.equal(run('estimate96({ready:true,clicks:56},"10","1000")'),5600);
assert.equal(run('estimate96({ready:true,clicks:56},"101","10")'),null);
assert.equal(run('estimate96({ready:false,clicks:56},"10","10")'),null);
assert.equal(run("assess96(session96.data.rows.find(x=>x.site==='korat'),null)[0]"),1);
const source={};ctx.source=source;run('session96.child=source');
const event={origin:'https://test',source,data:{kind:'growth96',end:report.end,rows:[{site:'korat',page:row.page,now:{clicks:2,impressions:100,position:3}}]}};
ctx.window.message({...event,origin:'https://invalid.test'});assert.equal(run('session96.metrics.size'),0);
ctx.window.message({...event,source:{}});assert.equal(run('session96.metrics.size'),0);
ctx.window.message(event);assert.equal(run('session96.metrics.size'),1);
event.data.rows[0].page+='/wrong';ctx.window.message(event);assert.equal(run('session96.metrics.size'),0);
run('clear96()');assert.equal(nodes.growth96.hidden,true);
const consolePage=await (await serve(new Request('https://test/search-console'),env,'')).text();
new vm.Script(consolePage.split('<script>').at(-1).split('</script>')[0]);
console.log('PASS RC96 exact URL, window boundaries, 12 cards, isolated browser messages, scenarios, auth and logout');
