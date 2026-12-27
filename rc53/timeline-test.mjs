import assert from 'node:assert/strict';
import {timeline65,serve} from './service.mjs';
import {database} from './local.mjs';
const q=900000,now=Date.now(),slot=Math.floor(now/q);
const keys=['korat','ubon','camera','khonkaen','buyhubthai'];
const row=(i,state='ok')=>({slot:slot-i,checked:now-i*q,checks:JSON.stringify(keys.map((site,k)=>({site,state:k?'ok':state})))});
const series=(...rows)=>timeline65(rows,now);
assert.equal(series().rounds,0);
assert.equal(series(row(0,'script')).totals[0].single,1);
assert.equal(series(row(0,'tag'),row(2,'route')).incidents.length,0);
const data=series(row(0,'route'),row(1,'site'),row(2),row(3,'tag'),row(4,'home'),row(6,'line'),row(7,'script'),row(672,'tag'));
assert.deepEqual(data.incidents.map(i=>i.status),['open','restored','gap']);
assert.equal(data.rounds,7);
assert.equal(data.incidents[0].started,now-q);
assert.equal(data.incidents[0].confirmed,now);
assert.equal(data.incidents[0].reason,'route');
assert.equal(data.incidents[1].restored,now-2*q);
assert.equal(data.incidents[2].restored,null);
assert.equal(series(row(3,'tag'),row(4,'home')).incidents[0].status,'gap');
assert.equal(series(row(0,'script'),row(1,'script'),row(2,'script')).incidents[0].failures,3);
assert.equal(data.totals.find(x=>x.site==='camera').passed,7);
const DB=database(':memory:'),env={DB,STAGE:'preview',READ_KEY:'d'.repeat(64)};
const request=key=>serve(new Request('https://test.invalid/v1/homepage-history',{headers:{authorization:'Bearer '+key}}),env,'');
try{
 for(let i=0;i<673;i++){
  const r=row(i,i>=100&&i<102?'route':'ok');
  DB.prepare('INSERT INTO rc64_home VALUES(?,?,?)').bind(r.slot,r.checked,r.checks).run();
 }
 assert.equal((await request('invalid')).status,401);
 const report=await (await request(env.READ_KEY)).json();
 assert.equal(report.count,96);
 assert.equal(report.sites[0].passed,96);
 assert.equal(report.timeline.rounds,672);
 assert.equal(report.timeline.incidents.length,1);
 assert.equal(report.timeline.incidents[0].status,'restored');
 assert.equal(report.timeline.totals[0].passed,670);
 assert.equal(report.timeline.first,now-671*q);
}finally{DB.close()}
console.log('RC65 PASS: auth, 24 h vs 7 d, first sample, consecutive failures, gaps, recovery, changing reasons, stale and per-site totals');
