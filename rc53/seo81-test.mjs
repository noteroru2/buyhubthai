import {serve} from './service.mjs';
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
import {sites} from './seo80.mjs';
import assert from 'node:assert/strict';
const DB=database(':memory:');
const env={STAGE:'preview',READ_KEY:'b'.repeat(64),DB};
for(const f of ['rc74.sql','rc81.sql'])DB.prepare(readFileSync(new URL(f,import.meta.url),'utf8')).bind().run();
const read=(key=env.READ_KEY)=>serve(new Request('https://local/v1/seo79',{headers:{authorization:'Bearer '+key}}),env,'');
assert.equal((await read('invalid')).status,401);
const check=async()=> (await (await read()).json()).queue;
assert.equal(await check(),null);
const rows=Object.keys(sites).map((site,i)=>({site,status:i<5?'failed':'pending',number:i+1,repo:'untrusted',detail:'private'}));
const write=r=>DB.prepare('INSERT OR REPLACE INTO rc81_reviews(day,payload) VALUES (?,?)').bind('2026-12-27',JSON.stringify(r)).run();
write(rows);
const q=await check();
assert.equal(q.rows.length,12);assert.equal(q.rows.filter(x=>x.status==='failed').length,5);
for(const x of q.rows){assert.equal(x.repo,sites[x.site].repo);assert.ok(!x.detail)}
for(const item of [{site:'pawnphone'},{site:rows[1].site},{number:'invalid'},{status:'invalid'}]){
 write([{...rows[0],...item},...rows.slice(1)]);assert.equal(await check(),null);
}
write(rows.slice(1));assert.equal(await check(),null);
DB.close();console.log('PASS RC81 private queue, 12 approved repos, failed checks, duplicate and retired sites');
