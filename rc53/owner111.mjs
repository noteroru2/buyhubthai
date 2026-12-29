// The only input is the existing authenticated, aggregate RC106 response.
export function analyse(cards,data={},now=Date.now()){
 const today=new Date(now+25200000).toISOString().slice(0,10);
 const month=today.slice(0,7),snap=data.revenue106;
 const fresh=data.month===month&&Number.isSafeInteger(snap?.at)&&now>=snap.at&&now-snap.at<1200000&&
  snap.groups?.length===12&&cards.every((s,i)=>snap.groups[i]?.site===s.site)&&
  Number.isSafeInteger(snap.missing)&&snap.missing>=0&&snap.groups.reduce((n,g)=>n+g.matched,snap.missing)===snap.count;
 const valid=x=>Number.isSafeInteger(x)&&x>=0;
 const rows=cards.map(s=>{
  const get=k=>data[k]?.rows?.find?.(r=>r.site===s.site);
  const guide=get('growth96'),lead=data.leads95?.today===today?get('leads95'):null;
  const good=p=>p?.ready===true&&p.coverage===28&&!p.invalid&&valid(p.views)&&p.views>=100&&valid(p.clicks)&&p.clicks<=p.views;
  const rate=p=>100*p.clicks/p.views;
  const g=fresh?snap.groups.find(r=>r.site===s.site):null;
  const ok=g&&valid(g.matched)&&g.matched>0&&g.pending===0&&Number.isSafeInteger(g.seo)&&valid(g.cost)&&g.cost>0&&Number.isFinite(g.roi);
  const net=ok?g.seo-g.cost:null,roi=ok?100*net/g.cost:null;
  const reason=!fresh?'รอยอดรอบปัจจุบัน':!g.matched?'ยังจับคู่ไม่ได้':g.pending?'รอยืนยันที่มา':!Number.isSafeInteger(g.seo)?'รอกำไรจาก SEO':!g.cost?'รอต้นทุน SEO':'ตรวจข้อมูล';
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
  return {...s,action,delta,live:counts?live:null,draft:get('drafts88'),plan,
   matched:g?.matched,net,roi,reason,cost:g?.cost,seo:g?.seo};
 });
 const ranked=rows.filter(x=>x.roi!==null).sort((a,b)=>b.net-a.net||b.roi-a.roi);
 return {rows,ranked,fresh,month};
}

export function mount(root,cards,analyse,offline=false){
 const el=(parent,tag,txt,cls)=>{
  const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;parent.append(e);return e;
 };
 const money=x=>Number.isFinite(x)?(x/100).toLocaleString('th-TH',{maximumFractionDigits:2})+' ฿':'—';
 const btn=(p,t,fn)=>{const b=el(p,'button',t);b.type='button';b.onclick=fn;return b};
 let selected=0,tab=0,after=true,data={},timeout;
 const tabs=['ภาพรวมเว็บ','พัฒนาเว็บ','SEO และ LINE','กำไรและลงทุน'];
 const nav=el(root,'div',null,'switch111'),body=el(root,'div');
 const buttons=tabs.map((name,i)=>btn(nav,name,()=>{tab=i;render()}));
 function render(){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));
  body.replaceChildren();
  const {rows,ranked,fresh,month}=analyse(cards,data,offline?Date.parse('2026-12-29T10:15Z'):Date.now());
  const row=rows[selected];
  const open=(i,k)=>{selected=i;tab=k;render();nav.scrollIntoView({block:'nearest'})};
  if(tab===0){
   const top=el(body,'div',null,'band111');
   el(top,'small',offline?'ข้อมูลตัวอย่างจากรอบตรวจ 29 ธ.ค. 2569':'งานเว็บไซต์ของร้าน');
   el(top,'h2',!data.evidence98?'ตรวจงานพัฒนาได้ทั้ง 12 เว็บ':!ranked.length?'ยังไม่ควรเพิ่มงบ SEO':ranked.some(x=>x.net>0)?'มีกำไรหลังหักค่า SEO '+ranked.filter(x=>x.net>0).length+' เว็บ':'ทบทวนต้นทุนก่อนเพิ่มงบ');
   el(top,'div',!data.evidence98?'เปิดรายงานด้านล่างเพื่อดูยอดและผล AI ที่ต้องใช้สิทธิ์':ranked.length+' จาก 12 เว็บมีข้อมูลคำนวณผลตอบแทนได้');
   const grid=el(body,'div',null,'grid111');
   const metric=(name,value,k)=>{const b=btn(grid,'',()=>open(selected,k));el(b,'small',name);el(b,'strong',value)};
   metric('แบบปรับปรุงที่รอตรวจ','12 เว็บ',1);
   metric('ร่างบทความ',data.drafts88?rows.filter(x=>x.draft).length+' เว็บ':'รอรายงาน',2);
   metric('จับคู่กับ LINE',fresh?(data.revenue106.count-data.revenue106.missing)+' / '+data.revenue106.count:'รอยอด',3);
   metric('คำนวณ ROI ได้',data.evidence98?ranked.length+' / 12':'รอรายงาน',3);
   const work=el(body,'div',null,'paper111');
   el(work,'h3','สิ่งที่ควรตรวจ');
   el(work,'p','ตรวจหัวข้อและปุ่ม LINE ของแต่ละเว็บก่อนเผยแพร่ โดยเฉพาะเว็บที่ปุ่มเดิมพูดถึงคนละเรื่องกับบทความ');
   btn(work,'ดูตัวอย่าง Webuy →',()=>open(7,1));
   el(work,'p','ยอดขายจากร้านจะผูกกับเว็บไซต์เมื่อยืนยันรหัส LINE ได้เท่านั้น ต้องมีที่มาและต้นทุน SEO ของเดือนเดียวกันก่อนจัดอันดับ');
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
  const profit=tab===3;
  el(box,'h3',profit?'จัดลำดับตามกำไร SEO สุทธิ':'คนอ่านคู่มือแล้วกด LINE เท่าไร');
  el(box,'p',profit?'เดือน '+month+' · หักค่า SEO แล้ว เรียงตามกำไรสุทธิ แล้วจึงดู ROI · ไม่มีการเพิ่มงบอัตโนมัติ':
    'ยอดวันที่ '+(data.leads95?.today||'รอรายงาน')+' · คลิกยังไม่ยืนยันการขาย · ขีดหมายถึงยังวัดไม่ได้');
  if(profit&&!ranked.length)el(box,'div','รอรายการที่จับคู่ได้ กำไรที่ยืนยันที่มา และต้นทุนจริงมากกว่าศูนย์','note111');
  if(!profit&&!rows.some(x=>x.plan))el(box,'div','รอคำแนะนำ AI รอบใหม่ · ข้อเสนอด้านล่างมาจากเกณฑ์วัดคลิก','note111');
  if(!profit)el(box,'small','เทียบอัตราคลิกสองช่วง ช่วงละ 28 วัน อย่างน้อย 100 วิวต่อช่วง เมื่อข้อมูลไม่พอจะดูสัญญาณ 7 วันจากรายงานเดิม');
  const list=profit?[...ranked,...rows.filter(x=>x.roi===null)]:rows;
  list.forEach((r,i)=>{
   const b=btn(box,'',()=>open(rows.indexOf(r),1));b.className='line111';
   const left=el(b,'div');el(left,'b',(profit&&r.roi!==null?(i+1)+'. ':'')+r.host);
   el(left,'small',profit?'กำไร SEO '+money(r.seo)+' · ต้นทุน '+money(r.cost):r.live?r.live.views+' วิว · '+r.live.clicks+' คลิก LINE':'—');
   if(!profit&&r.plan)el(left,'small',String(r.plan));
   const right=el(b,'div');
   el(right,'b',profit?r.roi===null?r.reason:money(r.net)+' · '+r.roi.toFixed(1)+'%':r.action);
   el(right,'small',profit?r.roi===null?'ยังไม่จัดอันดับ':r.net>0?'พิจารณาขยายในงบเดิม':'ทบทวนต้นทุน':r.delta===null?'ดูแบบ →':r.delta.toFixed(2)+' จุดเปอร์เซ็นต์');
  });
 }
 function update(input={}){
  clearTimeout(timeout);
  const {month,revenue106,growth96,leads95,drafts88,manager93,evidence98,ai}=input;
  data={month,revenue106,growth96,leads95,drafts88,manager93,evidence98,ai};
  if(!offline&&data.revenue106){
   const delay=data.revenue106.at+1200000-Date.now();
   if(delay>0)timeout=setTimeout(()=>update({...data,revenue106:null}),Math.min(delay,1200000));
  }
  render();
 }
 update();
 return {update,show(i){tab=i;render()}};
}
