import {diagnose114,render114} from './diagnostics114.mjs';
export function analyse(cards,data={},now=Date.now()){
 const today=new Date(now+25200000).toISOString().slice(0,10);
 const valid=x=>Number.isSafeInteger(x)&&x>=0;
 const rows=cards.map(s=>{
  const get=k=>data[k]?.rows?.find?.(r=>r.site===s.site);
  const guide=get('growth96'),lead=data.leads95?.today===today?get('leads95'):null;
  const good=p=>p?.ready===true&&p.coverage===28&&!p.invalid&&valid(p.views)&&p.views>=100&&valid(p.clicks)&&p.clicks<=p.views;
  const rate=p=>100*p.clicks/p.views;
  const live=lead?.live;
  const model=get('manager93'),manager=data.manager93;
  const plan=manager?.stale===false&&['done','partial'].includes(manager.state)&&model?.reason&&model?.next
    ?'AI · '+manager.day+' · '+model.reason+' → '+model.next:null;
  const counts=valid(live?.views)&&valid(live?.clicks)&&live.clicks<=live.views&&live.views>0;
  let action='เก็บข้อมูลเพิ่ม',delta=null;
  if(guide?.page===s.url&&good(guide.now)&&good(guide.old)){
   delta=rate(guide.now)-rate(guide.old);
   action=guide.now.clicks===0||delta<0?'ทดสอบปุ่มใหม่':'คงปุ่มเดิมไว้';
  }else if(lead?.action==='verify')action='ตรวจตัวนับคลิก';
  else if(['test','review'].includes(lead?.action)&&lead.recent?.days===7&&lead.recent.views>=100)action='ทดสอบปุ่มใหม่';
  return {...s,action,delta,live:counts?live:null,draft:get('drafts88'),plan};
 });
 const audit=diagnose114(cards,data,now);
 const measured=audit.filter(r=>r.seo), ranked=measured.filter(r=>r.rank);
 const total=k=>measured.length?measured.reduce((n,r)=>n+r.seo[k],0):null;
 return {rows,audit,coverage:measured.length,clicks:total('b'),impressions:total('j'),
  ranks:ranked.length,improved:ranked.filter(r=>r.rank[1]<r.rank[0]).length};
}

export function shopOrder114(cells){
 const weight=x=>/ซื้อเข้า|ยอดซื้อ|รับซื้อ|ขายออก|ยอดขาย/.test(x.textContent)?0:1;
 return cells.slice().sort((a,b)=>weight(a)-weight(b));
}

export function mount(root,cards,analyse,offline=false){
 const el=(parent,tag,txt,cls)=>{
  const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;parent.append(e);return e;
 };
 const money=x=>Number.isFinite(x)?(x/100).toLocaleString('th-TH',{maximumFractionDigits:2})+' ฿':'—';
 const btn=(p,t,fn)=>{const b=el(p,'button',t);b.type='button';b.onclick=fn;return b};
 let selected=0,tab=0,after=true,data={};
 const tabs=['ภาพรวมเว็บ','พัฒนาเว็บ','SEO และ LINE','อันดับ Google'];
 const nav=el(root,'div',null,'switch111'),body=el(root,'div');
 const buttons=tabs.map((name,i)=>btn(nav,name,()=>{tab=i;render()}));
 function render(){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));
  body.replaceChildren();
  const {rows,audit,coverage,clicks,impressions,ranks,improved}=analyse(cards,data,offline?Date.parse('2026-12-29T10:15Z'):Date.now());
  const row=rows[selected];
  const open=(i,k)=>{selected=i;tab=k;render();nav.scrollIntoView({block:'nearest'})};
  if(tab===0){
   const top=el(body,'div',null,'band111');
   el(top,'small',offline?'ข้อมูลตัวอย่างจากรอบตรวจ 29 ธ.ค. 2569':'งานเว็บไซต์ของร้าน');
   el(top,'h2','การเข้าชมและอันดับ Google');
   el(top,'div',coverage?'หน้าแรก '+coverage+' / 12 เว็บ · 28 วันถึง '+data.seo79.feedback.end+(audit.some(r=>r.seo?.stale)?' · ข้อมูลย้อนหลัง':''):'เปิดรายงานด้านล่างเพื่อดูข้อมูล Google');
   el(top,'small','จำนวนคลิกและวิวอาจมาจากคนเดิมหลายครั้ง');
   const grid=el(body,'div',null,'grid111');
   const metric=(name,value)=>{const b=btn(grid,'',()=>open(selected,3));el(b,'small',name);el(b,'strong',value??'—')};
   metric('คลิกจาก Google',clicks?.toLocaleString('th-TH'));
   metric('ครั้งที่แสดงผล',impressions?.toLocaleString('th-TH'));
   metric('อันดับดีขึ้นจาก 28 วันก่อน',ranks?improved+' / '+ranks+' เว็บ':null);
   const guides=audit.filter(r=>r.guide);
   metric('วิวคู่มือ 7 วัน · '+guides.length+' เว็บ',guides.length?guides.reduce((n,r)=>n+r.guide.views,0).toLocaleString('th-TH'):null);
   const tracked=audit.filter(r=>r.messages!==null);
   metric('รหัส LINE ไม่ซ้ำ 90 วัน · '+tracked.length+'/12 เว็บ',tracked.length?tracked.reduce((n,r)=>n+r.messages,0):null);
   const top10=audit.filter(r=>r.rank&&r.rank[1]<=10);
   metric('หน้าแรกอันดับเฉลี่ย 1–10',ranks?top10.length+' / '+ranks+' เว็บ':null);
   const work=el(body,'div',null,'paper111');
   el(work,'h3','งานที่ควรตรวจวันนี้');
   el(work,'small','รหัส LINE ใช้ติดตามที่มา จำนวนลูกค้าและยอดขายต้องยืนยันแยกกัน');
   const dated=audit.some(r=>r.seo?.stale);
   if(dated)el(work,'p','ข้อมูล Google ย้อนหลัง ให้ตรวจรอบใหม่ก่อนปรับเว็บ','note111');
   const queue=audit.map((r,i)=>{
    const g=r.guide,s=r.seo;
    if(g&&(g.clicks>g.views||(g.days===7&&g.views>=100&&!g.clicks)))
     return {i,priority:2,score:g.views,task:g.clicks>g.views?'ตรวจตัวนับ LINE':'ทดสอบปุ่ม LINE บนมือถือ'};
    if(!s||Math.min(s.i,s.j)<30)return null;
    if(s.a>s.b)return {i,priority:1,score:s.a-s.b,task:'คลิกลด '+(s.a-s.b)+' ครั้ง · '+s.advice};
    if(r.rank&&r.rank[1]>10&&r.rank[1]<=20)
     return {i,priority:0,score:s.j,task:'ตรวจคำค้นใกล้หน้าแรก · อันดับเฉลี่ย '+r.rank[1].toFixed(1)};
    return null;
   }).filter(Boolean).sort((a,b)=>b.priority-a.priority||b.score-a.score);
   for(const x of queue.slice(0,3)){
    const item=el(work,'div',null,'note111');
    el(item,'b',rows[x.i].host);
    el(item,'p',x.task);
    btn(item,'ดูข้อมูล →',()=>{
     open(x.i,3);
     const detail=Array.from(body.querySelectorAll('details')).find(d=>d.querySelector('summary')?.textContent.startsWith(rows[x.i].host+' · '));
     if(detail){detail.open=true;detail.scrollIntoView({block:'nearest'})}
    });
    btn(item,'ตรวจแบบคู่มือ →',()=>open(x.i,1));
   }
   if(!queue.length)el(work,'p',coverage===12?'ยังไม่มีคำเตือนตามเกณฑ์จากข้อมูลที่อ่านได้':'รอข้อมูลเพิ่มเติมก่อนจัดลำดับงาน');
   const plans=rows.filter(r=>r.plan);
   el(work,'p',plans.length?'แผน AI พร้อมตรวจ '+plans.length+'/12 เว็บ':'ยังไม่มีแผน AI ล่าสุดที่ยืนยันได้');
   el(work,'p','ดูยอดซื้อเข้าและขายออกรวมที่หน้าภาพรวมร้าน โดยไม่ต้องจับคู่รหัส LINE');
   if(data.ai?.report)el(work,'p',String(data.ai.report).slice(0,2000),'note111');
   el(work,'small','งบ AI เดือนละ 500 บาท · ใช้งานจริง 450 · ทดสอบ 50'+(Number.isFinite(data.evidence98?.reserve)?' · กันงบใช้งานจริงแล้ว '+money(data.evidence98.reserve):''));
   return;
  }
  const box=el(body,'div',null,'paper111');
  if(tab===1){
   el(box,'h3','ตรวจแบบก่อนเผยแพร่');
   const select=el(box,'select');select.setAttribute('aria-label','เลือกเว็บไซต์');
   rows.forEach((r,i)=>{el(select,'option',(i+1)+' · '+r.host).value=i});select.value=selected;
   select.onchange=()=>{selected=Number(select.value);render()};
   const toggles=el(box,'div',null,'switch111');
   ['ก่อนแก้','หลังแก้'].forEach((n,i)=>btn(toggles,n,()=>{after=!!i;render()}).setAttribute('aria-pressed',after===!!i));
   const card=el(box,'div',null,'sample111');
   el(card,'small','ตัวอย่างเฉพาะส่วนที่แก้ · '+row.host);
   el(card,'h2',row.title);
   if(after){const aside=el(card,'div',null,'note111');el(aside,'b','เตรียมข้อมูล · '+row.topic);const ul=el(aside,'ul');row.items.forEach(v=>el(ul,'li',v))}
   el(card,'p','เนื้อหาคู่มือเดิม …');
   el(card,'strong',after?row.cta:row.before,'cta111');
   const seoBox=el(box,'div',null,'note111');
   el(seoBox,'b',after?'คำอธิบายผลค้นหาที่เสนอ':'คำอธิบายผลค้นหาเดิม');
   el(seoBox,'div',after?row.snippet:row.description);
   el(box,'small','แยกทดสอบคำอธิบายกับปุ่ม LINE ทีละอย่าง เพื่อวัดผลได้ชัดเจน');
   el(box,'p','ปลายทางเดิม '+row.line+' · ตัวอย่างนี้ไม่ส่งข้อความ');
   el(box,'p','คำแนะนำจากข้อมูลคลิก · '+row.action);
   const a=el(box,'a','เปิดคู่มือที่ใช้งานจริง ↗');a.href=row.url;a.target='_blank';a.rel='noopener noreferrer';
   btn(box,'เว็บถัดไป →',()=>open((selected+1)%rows.length,1));
   if(row.plan)el(box,'p',row.plan,'note111');
   if(row.draft){const det=el(box,'details');el(det,'summary','ร่างบทความ · '+row.draft.title);el(det,'p',row.draft.body||'เปิดรายงานจริงเพื่ออ่านเนื้อหา','note111')}
   return;
  }
  if(tab===3){render114(box,audit);return}
  el(box,'h3','คนอ่านคู่มือแล้วกด LINE เท่าไร');
  el(box,'p','ยอดวันที่ '+(data.leads95?.today||'รอรายงาน')+' · คลิกยังไม่ยืนยันการขาย');
  if(!rows.some(x=>x.plan))el(box,'div','รอคำแนะนำ AI รอบใหม่ · ข้อเสนอด้านล่างมาจากเกณฑ์วัดคลิก','note111');
  el(box,'small','เทียบอัตราคลิกสองช่วง ช่วงละ 28 วัน อย่างน้อย 100 วิวต่อช่วง เมื่อข้อมูลไม่พอจะดูสัญญาณ 7 วันจากรายงานเดิม');
  const list=rows;
  list.forEach((r,i)=>{
   const b=btn(box,'',()=>open(rows.indexOf(r),1));b.className='line111';
   const left=el(b,'div');el(left,'b',r.host);
   el(left,'small',r.live?r.live.views+' วิว · '+r.live.clicks+' คลิก LINE':'—');
   if(r.plan)el(left,'small',String(r.plan));
   const right=el(b,'div');
   el(right,'b',r.action);
   el(right,'small',r.delta===null?'ดูแบบ →':r.delta.toFixed(2)+' จุดเปอร์เซ็นต์');
  });
 }
 function update(input={}){
  const {seo79,line103,growth96,leads95,drafts88,manager93,evidence98,ai}=input;
  data={seo79,line103,growth96,leads95,drafts88,manager93,evidence98,ai};
  render();
 }
 update();
 return {update,show(i){tab=i;render()}};
}
