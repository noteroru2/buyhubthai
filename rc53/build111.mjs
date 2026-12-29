import fs from 'node:fs';
import {analyse,mount} from './owner111.mjs';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
export const css=read('owner111.css');
export const cards=JSON.parse(read('cards111.json'));
export const functions='const analyse='+analyse.toString()+';const mount='+mount.toString()+';const cards='+JSON.stringify(cards).replaceAll('<','\\u003c')+';';
function one(s,old,f){
 if(s.split(old).length!==2)throw Error('Review RC106 integration '+old.slice(0,45));
 return s.replace(old,()=>f);
}
function home(){
 const $=id=>document.getElementById(id),owner=$('owner17'),root=$('home111');
 if(!owner||!root)return;
 const legacy=document.createElement('details'),summary=document.createElement('summary');
 summary.className='old111';summary.textContent='ดูแนวโน้มและรายละเอียดร้าน';
 owner.before(legacy);legacy.append(summary,owner);
 const sync=()=>{
  const stats=Array.from(owner.querySelectorAll('#exec17 .stats17 div')).slice(0,4);
  $('metrics111').replaceChildren(...stats.map(cell=>{
   const block=document.createElement('div');
   for(const child of cell.children){const e=document.createElement(child.tagName==='STRONG'?'strong':'small');e.textContent=child.textContent;block.append(e)}
   return block;
  }));
  $('date111').textContent=$('stamp17')?.textContent||'รอรายงานร้าน';
 };
 new MutationObserver(sync).observe(owner,{childList:true,subtree:true,characterData:true});sync();
 document.querySelectorAll('[data-tab111]').forEach(a=>a.onclick=()=>app.show(Number(a.dataset.tab111)));
 window.addEventListener('hashchange',()=>{if(['#owner16','#health','#daily'].includes(location.hash))legacy.open=true});
}
const top='<div id="home111" class="o111"><div class="band111"><small>AMPHON　/　ภาพรวมกิจการ</small><h2>วันนี้ร้านเป็นอย่างไร</h2><div id="date111"></div></div><div id="metrics111" class="grid111"></div><div class="switch111"><a href="#ai" data-tab111="0">งาน AI และเว็บไซต์</a><a href="#ai" data-tab111="1">ตรวจแบบ 12 เว็บ</a><a href="#ai" data-tab111="2">SEO และ LINE</a><a href="#ai" data-tab111="3">กำไรและลงทุน</a></div></div>';
export function build(){
 let src=read('command106.mjs');
 const [p,c,...rest]=src.split('\n');
 const unpack=line=>JSON.parse(line.slice(line.indexOf('=')+1,-1));
 let panel=unpack(p),client=unpack(c);
 const parts=panel.split('<article>');
 if(parts.length<5)throw Error('panel');
 const access=parts[3].split('</article>')[0];
 panel=parts[0].replace('AI Command Center','งาน AI และเว็บไซต์')+'<style>'+css+'</style><div class="o111" id="owner111"></div>'+
 '<details class="legacy111" id="accessBox111"><summary>เปิดรายงานด้วยคีย์ส่วนตัว</summary><article id="access111">'+access.replace('<div id="reports99"></div>','<details><summary>ข้อมูลทางเทคนิค</summary><div id="reports99"></div></details>')+'</article></details>'+
 '<details class="legacy111"><summary>รายงานเดิมและเครื่องมือตรวจยอด</summary><article>'+parts[1]+'<article>'+parts[2]+'<article>'+parts.slice(4).join('<article>').slice(0,-6)+'</details></div>';
 client=one(client,'function business(){',functions+'const app=mount(document.getElementById("owner111"),cards,analyse);('+home.toString().replace('function home()', 'function home(app)')+')(app);function business(){');
 client=one(client,'function show100(data={}){','function show100(data={}){app.update(data);');
 let worker=rest.join('\n').replace('>AI Center</a>','>AI และเว็บไซต์</a>');
 const old=worker.match(/<p><a href="#ai".*?<\/a><\/p>/)?.[0];
 if(!old)throw Error('home');
 worker=one(worker,old,top);
 worker=one(worker,'return new Response(out,{headers});',`const updated=out.replace('RC26　•　อ่านอย่างเดียว','ข้อมูลร้าน · อ่านอย่างเดียว').replace('งานพัฒนา</a>','ประวัติงานเดิม</a>').replace('data-label="งานพัฒนา" hidden>', 'data-label="ประวัติงานเดิม" hidden><div class="o111"><a href="#ai" data-tab111="1">ดูงานพัฒนา 12 เว็บไซต์ →</a></div>');
  return new Response(updated,{headers});`);
 return 'const panel='+JSON.stringify(panel)+';\nconst client='+JSON.stringify(client)+';\n'+worker;
}
if(process.argv[2])fs.writeFileSync(process.argv[2],build(),{flag:'wx'});
