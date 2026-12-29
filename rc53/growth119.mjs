export function shop119(x){
 if(!x||!['buy','sale','refund'].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0))return null;
 return {buy:x.buy,sale:x.sale,refund:x.refund};
}
export function terms116(tsv){
 const best=new Map();
 for(const line of tsv.split(/\r?\n/)){
  const [q,c,i,p,...rest]=line.split('\t').map(x=>x.trim());
  if(rest.length||!q||q.length>90||!/^\d+$/.test(c)||!/^\d+$/.test(i)||!/^\d+(\.\d+)?$/.test(p))continue;
  if(!Number.isSafeInteger(+i)||+i<30||+c>+i||+p<=10||+p>20)continue;
  const score=(i-c)/(p-9);
  if(!best.has(q)||best.get(q).score<score)best.set(q,{q,c:+c,i:+i,p:+p,score});
 }
 return [...best.values()].sort((a,b)=>b.score-a.score).slice(0,5);
}
export function growth119(root,cards,data){
 root.replaceChildren();
 const tips={
 korat:'ก่อนส่ง ให้ยืนยันชื่อผู้รับและเงื่อนไขส่งคืนเป็นข้อความ แล้วเก็บเลขติดตามไว้จนตรวจเครื่องเสร็จ',
 khonkaen:'แจ้งย่านและเวลาที่สะดวกสองช่วง รอยืนยันจุดนัดก่อนออกเดินทาง',
 ubon:'แยกว่าโทรเข้าแล้วยังมีเสียงหรือสั่นหรือไม่ แจ้งอาการพร้อมรุ่นโดยไม่ส่งรหัสปลดล็อก',
 camera:'เทียบภาพมุมกว้างกับภาพซูมจากจุดเดียวกันในแสงเดียวกัน และเก็บไฟล์ต้นฉบับไว้',
 buyhubthai:'แยกรายการตามรุ่น แรม และจำนวนเครื่องที่เปิดติด ระบุเครื่องที่ขาดอะแดปเตอร์แยกต่างหาก',
 amphon:'เปิดเมนูเกี่ยวกับ Mac เครื่องนี้ จดชื่อชิปและหน่วยความจำ แล้วดูพื้นที่จัดเก็บแยกอีกครั้ง',
 trading:'แจ้งชนิดพอร์ตและระบุว่าอุปกรณ์ชาร์จได้แต่ส่งข้อมูลไม่ได้ หรือไม่ตอบสนองทั้งสองอย่าง',
 webuy:'เลือกจุดที่มีโต๊ะและปลั๊ก ถ้าไม่มีปลั๊กให้ชาร์จแบตล่วงหน้าและตกลงวิธีทดสอบที่ชาร์จ',
 winner:'ระบุรุ่น iPad และรุ่นคีย์บอร์ดแยกกัน แจ้งปุ่มที่กดไม่ติดและสภาพบานพับ',
 notebook:'ถ่ายเฉพาะชื่อรุ่นใต้เครื่อง ปิดเลขประจำเครื่องและบาร์โค้ดก่อนส่งรูป',
 iphone:'แจ้งสีและตำแหน่งเส้นบนหน้าจอ พร้อมระบุว่ายังสัมผัสบริเวณนั้นได้หรือไม่',
 werab:'ขอราคาแยกชิ้นและราคารวมชุดสำหรับรายการเดียวกัน แล้วเทียบหลังหักค่าส่ง'
 };
 const el=(p,t,v,cls)=>{const e=document.createElement(t);if(cls)e.className=cls;e.textContent=v;p.append(e);return e};
 const report=diagnose114(cards,data);
 const rows=report.filter(r=>r.seo).sort((a,b)=>(a.seo.b-a.seo.a)-(b.seo.b-b.seo.a));
 const sum=k=>rows.reduce((t,r)=>t+r.seo[k],0);
 el(root,'h2','แนวโน้มร้านและเว็บไซต์');
 const grid=el(root,'div','','grid111');
 const box=el(grid,'div','','note111');
 grid.style.gridTemplateColumns='repeat(auto-fit,minmax(min(100%,260px),1fr))';
 el(box,'strong','คลิก Google เข้าหน้าแรก');
 if(rows.length){
  el(box,'p',sum('a')+' → '+sum('b')+' คลิก · '+rows.length+'/12 เว็บ');
  el(box,'small','สองช่วง 28 วันถึง '+rows[0].seo.end+(rows.some(r=>r.seo.stale)?' · ข้อมูลย้อนหลัง':''));
 }else el(box,'p','รอรายงาน Google');
 const shop=el(grid,'div','','note111'),snap=data.revenue106,totals=shop119(snap?.shop119);
 const now=Date.now(),left=snap?.at+1200000-now;
 const clear=()=>{shop.replaceChildren();el(shop,'p','เปิดรายงานสมุดเงินสดเดือนปัจจุบันเพื่อดูยอดรวม')};
 if(totals&&left>0&&left<=1200000&&data.month===new Date(now+25200000).toISOString().slice(0,7)){
  el(shop,'strong','สมุดเงินสด '+data.month+' · บาท');
  for(const [k,label] of [['buy','ซื้อเข้า'],['sale','ขายออกก่อนคืน'],['refund','คืนสินค้า']])el(shop,'div',label+' '+(totals[k]/100).toLocaleString('th-TH',{minimumFractionDigits:2}));
  setTimeout(clear,left);
 }else clear();
 el(root,'small','ยอดร้านรวมทุกช่องทาง ช่วงเวลาต่างจาก Google จึงสรุปยอดที่เกิดจาก SEO โดยตรงไม่ได้');
 el(root,'h3','เลือกเว็บเพื่อดูร่างคู่มือและคำค้น');
 const select=el(root,'select','');select.setAttribute('aria-label','เว็บไซต์ที่ต้องการวิเคราะห์');
 for(const r of [...rows,...report.filter(r=>!r.seo)])el(select,'option',r.host+(r.seo?' · '+(r.seo.b-r.seo.a)+' คลิก':'')).value=r.site;
 const detail=el(root,'div','');
 function show(){
  detail.replaceChildren();
  const c=cards.find(c=>c.site===select.value)||cards[0],r=report.find(r=>r.site===c.site);
  if(r.seo)el(detail,'p',r.seo.advice+' · แสดงผล '+r.seo.i+' → '+r.seo.j+' ครั้ง');
  const card=el(detail,'article','','sample111');
  el(card,'small','ร่างสำหรับ '+c.host+' · ยังไม่เผยแพร่');
  el(card,'h3',c.title);el(card,'p',tips[c.site]);
  const list=el(card,'ul','');for(const x of c.items)el(list,'li',x);
  el(card,'strong',c.cta,'cta111');
  el(detail,'h3','คำค้นที่มีโอกาสเข้า Top 10');
  const label=el(detail,'label','วาง 4 คอลัมน์จาก Search Console ของ '+c.host+' คั่นด้วยแท็บตามลำดับ คำค้น คลิก การแสดงผล อันดับเฉลี่ย');
  const input=el(label,'textarea','');input.maxLength=100000;input.style.width='100%';
  el(detail,'small','ประมวลผลในหน้านี้เท่านั้น • คัดอันดับเกิน 10 ถึง 20 แสดงผลอย่างน้อย 30 ครั้ง เรียงตามจำนวนครั้งที่ไม่เกิดคลิกและระยะถึงอันดับ 10');
  const out=el(detail,'ol','');
  input.oninput=()=>{out.replaceChildren();const terms=terms116(input.value);for(const x of terms)el(out,'li',x.q+' · อันดับ '+x.p+' · '+x.c+' คลิก จาก '+x.i+' ครั้ง');if(!terms.length)el(out,'li','ยังไม่มีคำที่เข้าเกณฑ์')};
 }
 select.onchange=show;show();
}
