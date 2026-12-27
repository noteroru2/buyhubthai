import {assess85} from './service.mjs';
import assert from 'node:assert/strict';
const now=Date.parse('2027-01-27T12:00:00Z');
const check=(a,end='2027-01-24')=>assess85(a,end,now).state;
const data=['2026-12-27',10,100,3,9,100,4];
assert.equal(check(data),'draft');
assert.equal(check(data,'2027-01-23'),'stale');
for(const [i,v,state] of [[0,null,'pending'],[0,'2026-12-28','waiting'],[0,'2026-02-30','pending'],[2,29,'low'],[1,101,'missing'],[6,5.1,'rank'],[4,11,'monitor'],[4,10,'monitor'],[4,-1,'missing'],[3,Infinity,'missing'],[5,0,'missing']]){
 const copy=[...data];copy[i]=v;assert.equal(check(copy),state);
}
assert.equal(check(null),'missing');
console.log('PASS RC85 freshness, partial information, deployment date, low volume and CTR');
