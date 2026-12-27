import assert from 'node:assert/strict';
import {serve} from './service.mjs';
const ids=['korat','khonkaen','ubon','camera','buyhubthai'];
const env={STAGE:'preview',READ_KEY:'a'.repeat(64),DB:{}};
const run=(token=env.READ_KEY,method='GET')=>serve(new Request('https://example.test/v1/homepages',{method,headers:{authorization:'Bearer '+token}}),env,'');
let mode='ok',calls=0;
globalThis.HTMLRewriter=class{
 handlers={};
 on(sel,h){this.handlers[sel]=h;return this}
 transform(home){
  const site=home.headers.get('site');
  const emit=(sel,attrs)=>this.handlers[sel].element({getAttribute:k=>attrs[k]});
  const script=()=>emit('script[src]',{src:'/rc51-line.js','data-site':mode==='site'?'bad':site,'data-page':mode==='route'?'/index.html':'/'});
  script();if(mode==='tag')script();
  emit('a[href]',{href:mode==='line'?'https://line.me.example.org/ti/p/@buyhub':site==='camera'?'https://lin.ee/Nh7ZANi':'https://line.me/R/ti/p/%40buyhub'});
  return home;
 }
};
let hosts=new Map();
globalThis.fetch=async(url,opts)=>{
 calls++;assert.equal(opts.headers,undefined);assert.equal(opts.redirect,'manual');
 const {origin,pathname}=new URL(url);
 if(!hosts.has(origin))hosts.set(origin,ids[hosts.size]);
 if(pathname==='/')return new Response('',{status:mode==='home'?302:200,headers:{site:hosts.get(origin),'content-type':'text/html'}});
 assert.equal(pathname,'/rc51-line.js');
 return new Response(mode==='script'?'':'rc51IsLine /api/line-click line_click',{headers:{'content-type':'application/javascript'}});
};
assert.equal((await run('bad')).status,401);
assert.equal((await run(env.READ_KEY,'POST')).status,405);
assert.equal(calls,0);
for(mode of ['ok','home','tag','site','route','line','script']){
 const res=await run();assert.equal(res.status,200);
 assert.deepEqual((await res.json()).checks,ids.map(site=>({site,state:mode})));
}
assert.equal(hosts.size,5);assert.equal(calls,45);
console.log('PASS RC63: 35 homepage cases, access control and read-only probes');
