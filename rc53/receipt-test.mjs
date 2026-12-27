import {serve} from './service.mjs';
import {database} from './local.mjs';
import {randomBytes} from 'node:crypto';
import assert from 'node:assert/strict';
const DB=database(':memory:'),env={DB,STAGE:'preview',READ_KEY:randomBytes(32).toString('hex')};
const key=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
const pub=await crypto.subtle.exportKey('jwk',key.publicKey);
const team='amphons-projects-bb1ec3bf';
const encode=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
const sign=async project=>{
 const now=Math.floor(Date.now()/1000);
 const body=encode({kid:'test',alg:'RS256'})+'.'+encode({iss:'https://oidc.vercel.com/'+team,aud:'https://vercel.com/'+team,sub:'owner:'+team+':project:'+project+':environment:preview',iat:now,exp:now+60});
 const sig=await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key.privateKey,new TextEncoder().encode(body));
 return body+'.'+Buffer.from(sig).toString('base64url');
};
globalThis.fetch=async (url,options)=>{assert.equal(options.redirect,'manual');assert.equal(url,'https://oidc.vercel.com/'+team+'/.well-known/jwks');return Response.json({keys:[{...pub,kid:'test'}]})};
const post=(b,k,e=env)=>{const body=JSON.stringify(b);return serve(new Request('https://test/v1/verify',{method:'POST',headers:{'content-type':'application/json','content-length':String(body.length),authorization:'Bearer '+k},body}),e,'')};
const get=k=>serve(new Request('https://test/v1/verify',{headers:{authorization:'Bearer '+k}}),env,'');
const b={site:'korat',kind:'build',device:'mobile',sha:'a'.repeat(40),placement:'hero'};
assert.equal((await post(b,'invalid')).status,401);
assert.equal((await post(b,await sign('buyhubthai'))).status,401);
assert.equal((await post(b,await sign('buyitkorat'),{...env,STAGE:'production'})).status,404);
assert.equal((await post({...b,extra:'x'},'bad')).status,400);
assert.equal((await get('bad')).status,401);
for(const [site,project] of Object.entries({korat:'buyitkorat',khonkaen:'buyitkhonkan',ubon:'rubsueubon',camera:'rubsuekongmuesong',buyhubthai:'buyhubthai'})){
 const k=await sign(project);
 for(const device of ['mobile','desktop'])for(const kind of ['build','hosted','hosted'])assert.equal((await post({...b,site,kind,device},k)).status,204);
}
assert.equal((await (await get(env.READ_KEY)).json()).length,20);
assert.equal(DB.prepare('SELECT count(*) n FROM rc53_click').bind().all().results[0].n,0);
DB.close();console.log('RC62 receipt isolation PASS');
