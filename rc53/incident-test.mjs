import {recordIncidents,serve} from './service.mjs';
import {database} from './local.mjs';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
const DB=database(':memory:'),env={DB,STAGE:'preview',READ_KEY:randomBytes(32).toString('hex')};
const start=Math.floor(Date.now()/300000)-20;
async function add(n,a,b='ok'){
 const slot=start+n;
 DB.prepare('INSERT INTO rc59_round VALUES(?,?,?)').bind(slot,slot*300000,JSON.stringify([{site:'ubon',state:a},{site:'camera',state:b}])).run();
 await recordIncidents(DB,slot);await recordIncidents(DB,slot);
}
const history=async()=> (await (await serve(new Request('https://local/v1/history',{headers:{authorization:'Bearer '+env.READ_KEY}}),env,'')).json()).incidents;
await add(1,'network');await add(3,'unavailable');
assert.deepEqual(await history(),[]);
await add(4,'network','unexpected');await add(5,'network','network');
assert.equal((await history()).length,2);
await add(6,'ok');await add(7,'network');
assert.deepEqual((await history()).map(r=>r.site),['ubon','camera']);
assert.equal((await history())[0].recovered,null);
await add(8,'ok');await add(10,'ok');assert.equal((await history())[0].recovered,null);
await add(11,'retry_ok');assert.ok((await history()).every(r=>r.recovered));
await recordIncidents(DB,start+4);assert.equal((await history()).length,2);
await add(12,'network');await add(13,'unavailable');
assert.equal((await history()).length,3);assert.equal((await history()).filter(r=>!r.recovered).length,1);
await recordIncidents(DB,start+9000);
assert.equal((await history()).length,1);
assert.equal(DB.prepare('SELECT COUNT(*) n FROM rc53_click').bind().all().results[0].n,0);
DB.close();console.log('RC60 PASS: gaps, duplicate rounds, flapping, concurrent incidents, confirmed recovery, recurrence, retention');
