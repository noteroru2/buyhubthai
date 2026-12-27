import {serve,scheduled} from './service.mjs';
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const DB=database(':memory:');
DB.prepare(readFileSync(new URL('./rc74.sql',import.meta.url),'utf8')).bind().run();
const env={DB,STAGE:'production',OPENAI_API_KEY:'sk-'+'x'.repeat(30),READ_KEY:'b'.repeat(64)};
const run=()=>scheduled({cron:'42 8 * * 1',scheduledTime:Date.now()},env);
const read=(key=env.READ_KEY)=>serve(new Request('https://local/v1/seo79',{headers:{authorization:'Bearer '+key}}),env,'');
let count=0,broken=false;
globalThis.HTMLRewriter=class {
 on(k,h){if(k==='title')h.text({text:'ชื่อเว็บทดสอบ'});return this}
 transform(r){return r}
};
globalThis.fetch=async (url,opt)=>{
 if(!url.includes('api.openai.com')){
  assert.equal(opt.headers,undefined);assert.ok(!url.includes('xn--82c8abc5bq8c2alb1e0nc'));
  assert.ok(!url.includes('xn--82c8aaex2b0cc4bb4e0fya6jc'));if(broken&&url.includes('amphontd'))return new Response('',{status:503});
  return new Response('sensitive body',{headers:{'content-type':'text/html'}});
 }
 count++;
 const b=JSON.parse(opt.body);assert.equal(b.store,false);assert.ok(!b.input.includes('sensitive'));
 const list=JSON.parse(b.input);assert.equal(list.length,broken?11:12);
 const items=list.map(x=>({site:x.site,title:'ชื่อเว็บที่ปรับแล้ว '+x.site,description:'คำอธิบายตัวอย่างสำหรับหน้าแรกของเว็บไซต์',reason:'ทดสอบเนื้อหา'}));
 if(broken)items[0].title='<script>alert(1)</script>';
 return Response.json({status:'completed',usage:{input_tokens:1,output_tokens:2},output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({items})}]}]});
};
assert.equal((await read('invalid')).status,401);
env.STAGE='preview';await run();assert.equal(count,0);env.STAGE='production';
await Promise.all([run(),run()]);await run();
let data=await (await read()).json();
assert.equal(count,1);assert.equal(data.state,'done');assert.equal(data.report.rows.length,12);assert.equal(data.reserve,300);
const month=data.report.day.slice(0,7);
DB.prepare('DELETE FROM rc74_usage').bind().run();
DB.prepare("INSERT INTO rc74_usage VALUES (?,44800,'done',NULL,NULL,NULL)").bind(month+'-00').run();
await run();assert.equal(count,1);
DB.prepare('DELETE FROM rc74_usage').bind().run();broken=true;await run();
data=await (await read()).json();assert.equal(data.state,'partial');assert.equal(data.report.rows.filter(x=>x.state==='draft').length,10);
assert.equal(count,2);assert.ok(!JSON.stringify(data).includes('script>'));DB.close();
console.log('PASS RC79 12 hosts, budget, single dispatch, missing sites and unsafe proposals');
