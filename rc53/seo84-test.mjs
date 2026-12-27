import assert from 'node:assert/strict';
import {serve} from './service.mjs';
import {sites} from './seo80.mjs';
const env={STAGE:'preview',READ_KEY:'a'.repeat(64),DB:{prepare(){return {bind(){return this},async all(){return {results:[]}}}}}};
const get=(path,method='GET',key=env.READ_KEY)=>serve(new Request('https://local/v1/'+path,{method,headers:{authorization:'Bearer '+key}}),env,'');
import {releases84} from './service.mjs';
import {prepare} from './rollback84.mjs';
assert.equal(releases84.length,12);
for(const x of releases84){
 assert.match(x.commit,/^[0-9a-f]{40}$/);
 assert.throws(()=>prepare(x,()=>x.base));
 assert.throws(()=>prepare(x,k=>k==='rev-parse'?x.commit:'dirty'));
 assert.ok(!x.paths.some(p=>/wrangler|package/.test(p)));
}
assert.equal((await get('rollout84','GET','bad')).status,401);
assert.equal((await get('rollout84','POST')).status,405);
globalThis.fetch=async(url,opts)=>{
 assert.equal(opts.redirect,'manual');assert.equal(opts.credentials,'omit');assert.ok(!opts.headers);
 const i=releases84.findIndex(x=>url==='https://'+sites[x.site].host+'/');
 if(i===1)return new Response('',{status:302});
 if(i===2)throw Error();
 return new Response('ok',{headers:{'content-type':'text/html','x-index':String(i),'x-robots-tag':i===3?'noindex':'index'}});
};
globalThis.HTMLRewriter=class{
 entries=[];
 on(k,h){this.entries.push([k,h]);return this}
 transform(r){
  const i=Number(r.headers.get('x-index')),x=releases84[i];
  const [title,content]=i===0?x.old:x.next;
  const attrs={name:'description',content,rel:'canonical',href:i===4?'https://example.org/':'https://'+sites[x.site].host};
  for(const [k,h] of this.entries){
   h.element({getAttribute:n=>attrs[n]});h.text?.({text:title});
   if(i===5&&k==='h1')h.element();
  }
  return r;
 }
};
const {rows}=await (await get('rollout84')).json();
assert.deepEqual(rows.map(x=>x.state),['previous','hold','unknown','hold','hold','hold',...Array(6).fill('live')]);
console.log('PASS RC84');
