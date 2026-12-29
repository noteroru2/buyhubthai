// Trusted, reviewed Astro source only. This harness is not a security sandbox.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const fleet=JSON.parse(fs.readFileSync(new URL('./rc102-sites.json',import.meta.url)));
for(const s of fleet){
 const source=fs.readFileSync(process.env.FIXTURES114?process.env.FIXTURES114+'/'+s.site+'.astro':process.env.CHECKOUTS114+'/'+s.repo+'/'+s.path,'utf8');
 const scripts=[...source.matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(x=>x.includes('guide-line95'));
 assert.equal(scripts.length,2,s.site);
 for(const mode of ['small','large','preview','privacy']){
  const calls=[],click=[],link={dataset:{},addEventListener(k,f){if(k==='click')click.push(f)}};
  const ctx={document:{visibilityState:'visible',getElementById:id=>id==='guide-line95'?link:{href:'plain'},addEventListener(){},removeEventListener(){}},
   location:{origin:mode==='preview'?'https://example.invalid':'https://'+s.host,pathname:s.route},navigator:{doNotTrack:mode==='privacy'?'1':'0'},
   matchMedia:()=>({matches:mode==='small'}),crypto,window:{crypto,addEventListener(){}},setTimeout(){},
   fetch:async(url,opts)=>calls.push([url,opts.body])};
  for(const script of scripts)vm.runInNewContext(script,ctx,{timeout:500});
  for(let i=0;i<2;i++)for(const fn of click)fn({isTrusted:true});
  if(['preview','privacy'].includes(mode)){assert.equal(calls.length,0);assert(!link.href);continue}
  const url='https://amphon-rc53-production.amphon-ai-ops-sandbox.workers.dev/v1/guide95/'+s.site;
  assert.deepEqual(calls,[[url,'view:'+mode],[url,'line:'+mode]]);
  assert(link.href.startsWith('https://line.me/R/oaMessage/'+encodeURIComponent(s.line)+'/?'));
  assert(decodeURIComponent(link.href).includes(s.id+'-'));
 }
 console.log('PASS',s.site);
}
