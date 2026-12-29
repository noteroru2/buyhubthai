// RC103. Receive only signed direct LINE messages. No outbound messages.
const sites=["korat","khonkaen","ubon","camera","buyhubthai","amphon","trading","webuy","winner","notebook","iphone","werab"];
const channels=["buyhub","buyhub","buyhub","camera","buyhub","webuy","webuy","webuy","webuy","webuy","webuy","webuy"];
// LINE @481hcgsb and @webuy are the basic and premium IDs of the same channel.
const owner=c=>c==='camera'?'webuy':c;
const enc=new TextEncoder(),ttl=90*86400000;
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s))),v=>v.toString(16).padStart(2,'0')).join('');
const headers={'cache-control':'no-store','x-content-type-options':'nosniff','content-type':'application/json'};
const reply=(status,data)=>new Response(data?JSON.stringify(data):null,{status,headers});
async function signed(secret,bytes,sig){
 if(!/^[A-Za-z0-9+/]{43}=$/.test(sig||''))return false;
 const k=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
 return crypto.subtle.verify('HMAC',k,Uint8Array.from(atob(sig),x=>x.charCodeAt(0)),bytes);
}
// Exclude both verified commissioning messages from every report, before grouping and limiting.
const testRefs106=[
 '496c0b9a82d2eb2729d49222fa4c77013715c651a18782816c58bd5f6613cd88',
 'b11e463d7a928e6f2b2a5dc2fcb104ae3136123418e4e8b2ce95bf126a0c55ec'
];
async function read(req,env){
 const token=req.headers.get('authorization')||'';
 if(token.startsWith('RC106 ')){
  if(!/^RC106 [a-f0-9]{64}$/.test(token)||!env.RC106_LINE_SHA256||
     await digest(token.slice(6)+'\n')!==env.RC106_LINE_SHA256)return reply(403);
 }else{
 if(!/^Bearer [0-9a-f]{64}$/.test(token)||!env.AUTH)return reply(403);
 const auth=await env.AUTH.fetch('https://amphon-rc53-production.amphon-ai-ops-sandbox.workers.dev/v1/evidence98',{headers:{authorization:token},redirect:'manual'});
 if(!auth.ok||(await auth.json()).stage!=='production')return reply(403);
 }
 const r=await env.DB.prepare('SELECT ref,site,MIN(sent) AS sent FROM line103 WHERE ref IS NOT NULL AND ref NOT IN (?,?) AND sent>=? GROUP BY ref,site ORDER BY sent DESC LIMIT 5001').bind(...testRefs106,Date.now()-ttl).all();
 if(r.results.length>5000)return reply(413);
 return reply(200,{rows:r.results,days:90,configured:[...new Set(channels)].filter(c=>!!env['LINE_'+owner(c).toUpperCase()])})
}
async function receive(req,env,channel){
 const secret=env['LINE_'+channel.toUpperCase()];
 if(!secret||secret.length<16)return reply(503);
 const n=Number(req.headers.get('content-length'));
 if(n>1048576)return reply(413);
 const raw=await req.arrayBuffer();
 if(raw.byteLength>1048576)return reply(413);
 if(!await signed(secret,raw,req.headers.get('x-line-signature')))return reply(403);
 let data;
 try{data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw))}catch{return reply(400)}
 if(!Array.isArray(data?.events)||data.events.length>100)return reply(400);
 const now=Date.now(),ops=[];
 if(!data.events.length)await env.DB.prepare('INSERT INTO line103_check(channel,checked) VALUES(?,?) ON CONFLICT(channel) DO UPDATE SET checked=excluded.checked').bind(channel,now).run();
 for(const e of data.events){
  if(e?.source?.type!=='user'||!Number.isSafeInteger(e.timestamp)||e.timestamp<now-ttl||e.timestamp>now+300000)continue;
  if(e.type==='unsend'&&typeof e.unsend?.messageId==='string'){
   const key=await digest(channel+'/'+e.unsend.messageId);
   ops.push(env.DB.prepare('INSERT INTO line103(message,sent) VALUES(?,?) ON CONFLICT(message) DO UPDATE SET ref=NULL,site=NULL,sent=excluded.sent').bind(key,now));
   continue
  }
  const m=e.message;
  if(e.type!=='message'||m?.type!=='text'||typeof m.id!=='string'||!m.id||typeof m.text!=='string')continue;
  if(/^RC106\s+TEST\s+AM(?:0[1-9]|1[0-2])-[0-9A-F]{16}$/i.test(m.text.trim()))continue;
  const refs=[...new Set(m.text.toUpperCase().match(/\bAM(?:0[1-9]|1[0-2])-[0-9A-F]{16}\b/g)||[])];
  if(refs.length!==1)continue;
  const idx=Number(refs[0].slice(2,4))-1;
  if(owner(channels[idx])!==channel)continue;
  const key=await digest(channel+'/'+m.id),ref=await digest('rc103/'+refs[0]);
  ops.push(env.DB.prepare('INSERT OR IGNORE INTO line103(message,ref,site,sent) VALUES(?,?,?,?)').bind(key,ref,sites[idx],e.timestamp))
 }
 if(ops.length)await env.DB.batch(ops);
 return reply(200,{ok:true})
}
export default {
 async fetch(req,env){
  try{
   const u=new URL(req.url);
   if(u.search||u.protocol!=='https:')return reply(404);
   if(req.method==='GET'&&u.pathname==='/report')return await read(req,env);
   const m=/^\/line\/(buyhub|webuy|camera)$/.exec(u.pathname);
   if(!m||req.method!=='POST')return reply(404);
   return await receive(req,env,owner(m[1]))
  }catch{return reply(503)}
 },
 async scheduled(event,env){await env.DB.prepare('DELETE FROM line103 WHERE sent<?').bind(Date.now()-ttl).run()}
};