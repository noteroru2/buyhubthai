import {database,server} from './local.mjs';
import {randomBytes,randomUUID} from 'node:crypto';
import assert from 'node:assert/strict';
const key=()=>randomBytes(32).toString('hex');
const env={READ_KEY:key(),STAGE:'preview',DB:database(':memory:')};
const sites=['korat','khonkaen','ubon','camera','buyhubthai'];
for(const site of sites)env['WRITE_'+site.toUpperCase()]=key();
const app=server(env);
await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+app.address().port;
const today=new Date(Date.now()+25200000).toISOString().slice(0,10);
const payload={site:'korat',event:'line_click',contact_method:'line',id:randomUUID(),page_path:'/กล้อง/',page_type:'detail',product_group:'camera',cta_location:'sticky',device_context:'mobile'};
const report=(key=env.READ_KEY,day=today)=>fetch(url+'/v1/report?from='+day+'&to='+day,{headers:{authorization:'Bearer '+key}});
const write=(data,k=env.WRITE_KORAT)=>fetch(url+'/v1/click',{method:'POST',headers:{authorization:'Bearer '+k,'content-type':'application/json'},body:JSON.stringify(data)}).then(r=>r.status);
try{
  const html=await (await fetch(url)).text();
  assert.ok(html.includes('ฐานข้อมูลกลาง')&&!html.includes(env.READ_KEY));
  new Function(html.split('<script>')[1].split('</script>')[0]);
  assert.equal((await report(env.WRITE_KORAT)).status,401);
  assert.equal((await report(env.READ_KEY,'2026-02-31')).status,400);
  assert.equal(await write(payload,env.READ_KEY),401);
  assert.equal(await write({...payload,site:'ubon'}),401);
  for(const o of [{page_path:'/?q=private'},{message:'private'},{page_path:'/0811111111'},{id:'invalid'},{device_context:'unknown'}])
    assert.equal(await write({...payload,...o}),400);
  for(const site of sites){
    const record={...payload,site};
    const codes=await Promise.all([1,2,3].map(()=>write(record,env['WRITE_'+site.toUpperCase()])));
    assert.deepEqual(codes,[204,204,204]);
  }
  let data=await (await report()).json();
  assert.equal(data.stage,'preview');assert.equal(data.rows.length,5);
  assert.equal(data.rows.reduce((n,x)=>n+x.clicks,0),5);
  assert.ok(!JSON.stringify(data).includes(payload.id));
  assert.equal(await write({...payload,id:randomUUID()}),204);
  assert.equal((await (await report()).json()).rows.find(x=>x.site==='korat').clicks,2);
  assert.equal((await (await report(env.READ_KEY,'2000-01-01')).json()).rows.length,0);
  for(const page_path of ['/index.html','/']){
    assert.equal(await write({...payload,page_path,id:randomUUID()}),204);
  }
  const home=(await (await report()).json()).rows.filter(x=>x.page_path==='/'||x.page_path==='/index.html');
  assert.equal(home.length,1);
  assert.equal(home[0].page_path,'/');
  assert.equal(home[0].clicks,2);
  env.WRITE_UBON=env.WRITE_KORAT;
  assert.equal(await write(payload),401);
  console.log('RC53 HTTP + SQLite PASS');
}finally{app.close();env.DB.close()}
