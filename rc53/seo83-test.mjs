import assert from 'node:assert/strict';
import {serve} from './service.mjs';
import {sites} from './seo80.mjs';
const env={STAGE:'preview',READ_KEY:'a'.repeat(64),DB:{prepare(){return {bind(){return this},async all(){return {results:[]}}}}}};
const get=(path,method='GET',key=env.READ_KEY)=>serve(new Request('https://local/v1/'+path,{method,headers:{authorization:'Bearer '+key}}),env,'');
const calls=new Map();
let site;
const {recovery83}=await (await get('seo79')).json();
assert.deepEqual(Object.keys(recovery83).sort(),Object.keys(sites).sort());
const approved=Object.values(recovery83).filter(x=>x.url);
assert.equal(approved.length,9);
globalThis.fetch=async(url,opts)=>{
 assert.equal(opts.redirect,'manual');assert.equal(opts.credentials,'omit');assert.ok(!opts.headers);
 assert.ok(approved.some(x=>x.url===url));
 const n=(calls.get(url)||0)+1;calls.set(url,n);
 if(url===recovery83.korat.url&&n===1)return new Response('',{status:503});
 if(url===recovery83.werab.url)return new Response('',{status:302,headers:{location:'https://example.org/'}});
 if(url===recovery83.ubon.url)return new Response('',{status:429});
 if(url===recovery83.camera.url)return new Response('',{status:403});
 return new Response('ok',{headers:{'content-type':'text/html','x-robots-tag':'noindex'}});
};
globalThis.HTMLRewriter=class{
 on(k,handler){
  const attrs={name:'description',content:'sample',rel:'canonical',href:'https://'+sites.korat.host+'/'};
  handler.element?.({getAttribute:n=>attrs[n]});handler.text?.({text:'sample'});return this;
 }
 transform(r){return r}
};
assert.equal((await get('recovery83','GET','bad')).status,401);
assert.equal((await get('recovery83','POST')).status,405);
assert.equal(calls.size,0);
const {rows}=await (await get('recovery83')).json();
assert.equal(rows.length,12);assert.equal(calls.size,9);
assert.equal(calls.get(recovery83.korat.url),2);assert.equal(calls.get(recovery83.ubon.url),1);
const status=k=>rows.find(x=>x.site===k).state;
assert.equal(status('korat'),'structure');assert.equal(status('webuy'),'review');
assert.equal(status('werab'),'redirect');assert.equal(status('camera'),'protected');
assert.equal(status('winner'),'temporary');assert.equal(status('amphon'),'ci');
assert.ok(!JSON.stringify(rows).includes('sample'));
console.log('PASS RC83 12 sites, 9 fixed targets, retry limit, auth, redirects and privacy');
