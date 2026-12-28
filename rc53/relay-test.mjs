import assert from 'node:assert/strict';
import fs from 'node:fs';
const src=fs.readFileSync(new URL('./webuy-relay.js',import.meta.url),'utf8');
const fn=new Function('events','ctx','fetch','raw','signature','console',src);
const sample={source:{type:'user'},type:'message',message:{type:'text',text:'AM04-1234567890abcdef'}};
for(const [events,n] of [[[],1],[[sample],1],[[{...sample,type:'unsend'}],1],[[{...sample,source:{type:'group'}}],0],[[{...sample,message:{type:'text',text:'hey'}}],0],[[sample,{type:'other'}],0]]){
 const tasks=[],raw=new TextEncoder().encode(JSON.stringify({events}));
 const calls=[];
 fn(events,{waitUntil:p=>tasks.push(p)},async(u,o)=>{calls.push([u,o]);throw Error('relay timeout')},raw,'signature',{warn(){}});
 await Promise.all(tasks);assert.equal(calls.length,n);
 if(n){const [u,o]=calls[0];assert.equal(u,'https://amphon-line-rc103.amphon-ai-ops-sandbox.workers.dev/line/webuy');assert.deepEqual(o.body,raw);assert.equal(o.redirect,'manual');assert.deepEqual(Object.keys(o.headers),['content-type','x-line-signature'])}
}
console.log('relay OK')
