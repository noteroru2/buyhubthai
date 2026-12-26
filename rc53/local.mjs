import {DatabaseSync} from 'node:sqlite';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {serve} from './service.mjs';
export function database(file){
  const db=new DatabaseSync(file);
  db.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
  return {close:()=>db.close(),prepare(sql){const stmt=db.prepare(sql);return {bind(...args){
    return {run:()=>stmt.run(...args),all:()=>({results:stmt.all(...args)})}
  }}}};
}
export function server(env){
  const html=readFileSync(new URL('./dashboard.html',import.meta.url),'utf8');
  return createServer(async(req,res)=>{
    try{
      if(!/^127\.0\.0\.1:\d+$/.test(req.headers.host))return res.writeHead(403).end();
      let body='';
      req.setEncoding('utf8');
      for await(const chunk of req){body+=chunk;if(body.length>2048)return res.writeHead(413).end()}
      let input=new Request('http://127.0.0.1'+req.url,{method:req.method,headers:req.headers,body:body||undefined});
      let r=await serve(input,env,html);
      res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));
    }catch{res.writeHead(400).end()}
  });
}
if(import.meta.main){
  if(!/^[a-f0-9]{64}$/.test(process.env.READ_KEY||''))throw Error('Set READ_KEY first');
  server({...process.env,STAGE:'preview',DB:database('preview.sqlite')}).listen(5353,'127.0.0.1',()=>console.log('http://127.0.0.1:5353'));
}
