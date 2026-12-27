import {serve} from './service.mjs';
import assert from 'node:assert/strict';
const env={DB:{},STAGE:'preview',READ_KEY:'f'.repeat(64)};
const call=(key=env.READ_KEY,method='GET')=>serve(new Request('https://local/v1/gsc',{method,headers:{authorization:'Bearer '+key}}),env,'');
assert.equal((await call('bad')).status,401);
assert.equal((await call(env.READ_KEY,'POST')).status,405);
env.STAGE='production';assert.equal((await call()).status,403);env.STAGE='preview';
assert.equal((await (await call()).json()).rows[0].state,'setup');
const pair=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
env.GSC_SERVICE_ACCOUNT_JSON=JSON.stringify({type:'service_account',client_email:'test@example.iam.gserviceaccount.com',private_key:Buffer.from(await crypto.subtle.exportKey('pkcs8',pair.privateKey)).toString('base64')});
let calls=0;
globalThis.fetch=async(url,opts)=>{
 calls++;assert.equal(opts.redirect,'manual');
 if(url==='https://oauth2.googleapis.com/token'){
  const parts=opts.body.get('assertion').split('.');
  assert.equal(JSON.parse(Buffer.from(parts[1],'base64url')).scope,'https://www.googleapis.com/auth/webmasters.readonly');
  assert.ok(await crypto.subtle.verify('RSASSA-PKCS1-v1_5',pair.publicKey,Buffer.from(parts[2],'base64url'),new TextEncoder().encode(parts.slice(0,2).join('.'))));
  return Response.json({access_token:'mock-secret'});
 }
 assert.equal(opts.headers.authorization,'Bearer mock-secret');
 if(url.endsWith('/sites'))return Response.json({siteEntry:[{siteUrl:'sc-domain:buyhubthai.com',permissionLevel:'siteRestrictedUser'},{siteUrl:'https://unrelated.invalid/',permissionLevel:'siteOwner'}]});
 assert.ok(url.includes('sc-domain%3Abuyhubthai.com'));
 const p=JSON.parse(opts.body);assert.equal(Date.parse(p.endDate)-Date.parse(p.startDate),27*86400000);
 return Response.json({rows:[{clicks:1,impressions:100,ctr:.01,position:7,keys:[p.dimensions[0]==='page'?'https://buyhubthai.com/page?private=1':'คำค้น']}]});
};
const data=await (await call()).json();assert.equal(calls,5);
assert.equal(data.rows.filter(x=>x.state==='permission').length,4);
const site=data.rows.find(x=>x.site==='buyhubthai');
assert.equal(site.pages[0].label,'/page');assert.equal(site.keywords[0].label,'คำค้น');assert.equal(site.ctr,1);
assert.doesNotMatch(JSON.stringify(data),/private|mock-secret|unrelated/);
console.log('PASS RC77 Google adapter, read-only scope, property isolation, ranking and redaction');
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
env.DB=database(':memory:');
env.DB.prepare(readFileSync(new URL('./rc74.sql',import.meta.url),'utf8')).bind().run();
env.OPENAI_API_KEY='sk-'+'z'.repeat(32);
const g=globalThis.fetch;
let paid=0,payload;
globalThis.fetch=async(url,opts)=>{
 if(url.startsWith('https://api.openai.com/')){
  paid++;payload=JSON.parse(opts.body);
  return Response.json({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:'test'}]}],usage:{input_tokens:1,output_tokens:1}});
 }
 if(url.includes('googleapis.com'))return g(url,opts);
 return new Response('',{status:503});
};
const day=new Date(Date.now()+25200000).toISOString().slice(0,10);
const ai=()=>serve(new Request('https://local/v1/ai',{method:'POST',headers:{authorization:'Bearer '+env.READ_KEY,'x-rc74-day':day,'x-rc76-mode':'seo','x-rc77-search':'yes'}}),env,'');
const account=env.GSC_SERVICE_ACCOUNT_JSON;
delete env.GSC_SERVICE_ACCOUNT_JSON;assert.equal((await ai()).status,409);assert.equal(paid,0);
env.GSC_SERVICE_ACCOUNT_JSON=account;
const result=await (await ai()).json();
assert.equal(result.state,'done');assert.equal(result.reserved,300);
assert.match(payload.instructions,/queryCandidates/);assert.doesNotMatch(JSON.stringify(payload),/คำค้น|mock-secret|private|\/page\b/);
await ai();assert.equal(paid,1);env.DB.close();
console.log('PASS RC77 opt-in metrics only, no charge on missing connection, daily cap');
import vm from 'node:vm';
const page=await serve(new Request('https://local/search-console'),env,'');
assert.equal(page.status,200);
const code=(await page.text()).split('<script>')[1].split('</script>')[0];
const ctx=vm.createContext({URL,document:{getElementById:()=>({})},window:{addEventListener(){}}});
vm.runInContext(code,ctx);
ctx.items=['sc-domain:a.com','https://a.com/','https://www.a.com/','https://b.com/','sc-domain:c.com'].map((siteUrl,i)=>({siteUrl,permissionLevel:i===4?'siteUnverifiedUser':'siteOwner'}));
const groups=vm.runInContext('groupSites(items)',ctx);
assert.equal(groups.primary.length,2);assert.equal(groups.denied.length,1);
console.log('PASS browser OAuth page, verified property grouping');
