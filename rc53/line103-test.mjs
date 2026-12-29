import worker from './line103.mjs';
import {createHmac,randomBytes} from 'node:crypto';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
const db=new DatabaseSync(':memory:'); db.exec(fs.readFileSync(new URL('./line103.sql',import.meta.url),'utf8'));
const DB={prepare:sql=>({bind:(...args)=>({run:()=>db.prepare(sql).run(...args),all:()=>({results:db.prepare(sql).all(...args)})})}),batch:ops=>ops.map(x=>x.run())};
const token=randomBytes(32).toString('hex');
const env={DB,AUTH:{fetch:async(u,o)=>Response.json({stage:o.headers.authorization==='Bearer '+token?'production':'preview'})}};
const req=(path,o)=>new Request('https://test.invalid/'+path,o),send=async(channel,events,secret=env['LINE_'+channel.toUpperCase()])=>{
 const body=JSON.stringify({events}),sig=createHmac('sha256',secret).update(body).digest('base64');
 return worker.fetch(req('line/'+channel,{method:'POST',body,headers:{'x-line-signature':sig}}),env)
};
const report=async()=> (await worker.fetch(req('report',{headers:{Authorization:'Bearer '+token}}),env)).json();
assert.equal((await send('buyhub',[],'disabled')).status,503);
for(const k of ['BUYHUB','WEBUY'])env['LINE_'+k]=randomBytes(24).toString('hex');
assert.equal((await send('buyhub',[])).status,200);
assert.equal((await send('buyhub',[],'invalid')).status,403);
assert.equal((await worker.fetch(req('report'),env)).status,403);
assert.equal((await send('webuy',[])).status,200);
assert.equal(db.prepare("select count(*) n from line103_check where channel='webuy'").get().n,1);
assert.equal((await send('camera',[],'wrong')).status,403);
assert.equal((await send('camera',[],env.LINE_WEBUY)).status,200);
const channels=['buyhub','buyhub','buyhub','webuy','buyhub',...Array(7).fill('webuy')];
const base={type:'message',source:{type:'user',userId:'do-not-store'},timestamp:Date.now()};
for(const [i,c] of channels.entries()){
 const message={type:'text',text:'private AM'+String(i+1).padStart(2,'0')+'-0123456789ABCDEF',id:'msg'+i};
 const e={...base,message};
 assert.equal((await send(c,[e,e])).status,200);
 await send(c==='buyhub'?'webuy':'buyhub',[e]);
 await send(c,[{...e,message:{...message,id:'repost'+i}}, {...e,source:{type:'group'},message:{...message,id:'group'+i}}])
}
assert.equal((await report()).rows.length,12);
assert.equal(db.prepare('select count(*) n from line103').get().n,24);
assert(!/private|do-not-store|0123456789ABCDEF|msg0/.test(JSON.stringify(db.prepare('select * from line103').all())));
for(const messageId of ['msg0','repost0','future'])await send('buyhub',[{...base,type:'unsend',unsend:{messageId}}]);
await send('buyhub',[{...base,message:{type:'text',id:'future',text:'AM01-0123456789ABCDEF'}}]);
assert.equal((await report()).rows.length,11);
db.exec('update line103 set sent=0');await worker.scheduled({},env);
assert.equal(db.prepare('select count(*) n from line103').get().n,0);
console.log('LINE103 tests passed');
const specific=randomBytes(32).toString('hex');
const scoped=k=>worker.fetch(req('report',{headers:{Authorization:'RC106 '+k}}),env);
assert.equal((await scoped(specific)).status,403);
env.RC106_LINE_SHA256=(await import('node:crypto')).createHash('sha256').update(specific+'\n').digest('hex');
assert.equal((await scoped(token)).status,403);
assert.equal((await scoped(specific)).status,200);
assert.equal((await report()).rows.length,0);
console.log('RC106 scoped report OK');

// Existing QA rows remain intact. Both report authorization paths exclude the same refs.
const qaInsert=db.prepare('INSERT INTO line103(message,ref,site,sent) VALUES(?,?,?,?)');
qaInsert.run('qa-webuy','496c0b9a82d2eb2729d49222fa4c77013715c651a18782816c58bd5f6613cd88','webuy',Date.now());
qaInsert.run('qa-buyhub','b11e463d7a928e6f2b2a5dc2fcb104ae3136123418e4e8b2ce95bf126a0c55ec','buyhubthai',Date.now());
for(const [channel,prefix] of [['webuy','AM08'],['buyhub','AM05']]){
 const ref=prefix+'-FA123456789ABCDE';
 const event=(id,text)=>({...base,message:{type:'text',id,text}});
 assert.equal((await send(channel,[event('test','RC106 TEST '+prefix+'-0000000000000000')])).status,200);
 assert.equal((await send(channel,[event('buyer',ref),event('copy',ref)])).status,200);
}
const expected=['buyhubthai','webuy'];
const publicRows=(await report()).rows;
assert.deepEqual(publicRows.map(x=>x.site).sort(),expected);
assert.deepEqual((await (await scoped(specific)).json()).rows,publicRows);
assert.equal(db.prepare("select count(*) n from line103 where message like 'qa-%'").get().n,2);
assert.equal(db.prepare('select count(*) n from line103').get().n,6);
console.log('RC106.1 both reader paths exclude tests and retain distinct customer codes');
