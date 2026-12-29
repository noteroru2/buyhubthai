// Same private response as RC111. Never retain message references in the view.
export function diagnose114(cards,d={},now=Date.now()){
 const day=new Date(now+25200000).toISOString().slice(0,10),month=day.slice(0,7);
 const valid=x=>Number.isSafeInteger(x)&&x>=0;
 const unique=(a,site)=>{const r=Array.isArray(a)?a.filter(x=>x?.site===site):[];return r.length===1?r[0]:null};
 const feedback=d.seo79?.feedback, line=d.line103, snap=d.revenue106;
 const fresh=d.month===month&&valid(snap?.at)&&now>=snap.at&&now-snap.at<1200000&&
 Array.isArray(snap.groups)&&snap.groups.length===12&&cards.length===12&&valid(snap.missing)&&valid(snap.count)&&
 cards.every(({site},i)=>snap.groups[i]?.site===site&&valid(snap.groups[i].matched)&&valid(snap.groups[i].pending))&&
 snap.groups.reduce((s,x)=>s+x.matched,snap.missing)===snap.count;
 const available=Array.isArray(line?.rows)&&Array.isArray(line.configured)&&line.days===90;
 const refs=new Map();
 if(available)for(const x of line.rows){
  if(!/^[a-f0-9]{64}$/.test(x?.ref)||!valid(x.sent)||x.sent>now||x.sent<now-90*86400000)continue;
  refs.set(x.ref,refs.has(x.ref)?null:x.site);
 }
 const counts=new Map();
 for(const site of refs.values())if(site)counts.set(site,1+(counts.get(site)||0));
 return cards.map(({site,host,line:oa,url})=>{
  const f=unique(feedback?.rows,site),[a,b]=Array.isArray(f?.clicks)?f.clicks:[],[i,j]=Array.isArray(f?.impressions)?f.impressions:[];
  let seo=null;
  if([a,b,i,j].every(valid)&&i&&j&&a<=i&&b<=j){
   const reach=(j-i)*a/i, rate=b-j*a/i;
   seo={a,b,i,j,reach,rate,delta:100*(b/j-a/i),end:feedback.end,stale:f.state==='stale',
    advice:Math.min(i,j)<30?'ฐานข้อมูลน้อย ควรเก็บเพิ่ม':b>=a?'ติดตามแนวโน้ม':rate<reach?'ตรวจคำค้น อุปกรณ์ และข้อความผลค้นหา':'ตรวจคำค้นที่เสียการแสดงผลและอันดับ'};
  }
  const lead=d.leads95?.stage==='production'&&d.leads95.today===day?unique(d.leads95.rows,site):null;
  const period=lead?.route===new URL(url).pathname?lead.recent:null;
  const guide=period&&[period.views,period.clicks,period.days].every(valid)&&period.days<=7?period:null;
  const channel=oa==='@buyhub'?'buyhub':'webuy';
  const messages=available&&line.configured.includes(channel)?counts.get(site)||0:null;
  const g=fresh?snap.groups.find(x=>x.site===site):null;
  const reason=!g?'รอรายงานร้านเดือนปัจจุบัน':!g.matched?'ยังไม่มียอดจับคู่':g.pending?'รอยืนยันที่มา':!Number.isSafeInteger(g.seo)?'รอยืนยันกำไร SEO':!valid(g.cost)||!g.cost?'รอต้นทุน SEO':!Number.isFinite(g.roi)||Math.abs(g.roi-100*(g.seo-g.cost)/g.cost)>0.00001?'ตรวจยอดกับต้นทุน':null;
  return {site,host,seo,guide,messages,matched:g?.matched??null,reason,net:reason?null:g.seo-g.cost,roi:reason?null:g.roi,missing:fresh?snap.missing:null};
 });
}
export function render114(root,rows){
 root.replaceChildren();
 const put=(p,tag,s)=>{const e=document.createElement(tag);e.textContent=s;p.append(e);return e};
 const number=x=>x==null?'—':x.toLocaleString('th-TH',{maximumFractionDigits:2});
 const signed=x=>(x>0?'+':'')+number(x);
 const sorted=rows.slice().sort((a,b)=>(a.seo?a.seo.b-a.seo.a:Infinity)-(b.seo?b.seo.b-b.seo.a:Infinity));
 put(root,'h3','ตรวจ SEO, LINE และยอดขายรายเว็บ');
 put(root,'small','หน้าแรก Google สองช่วง 28 วัน • คู่มือ 7 วันเต็มก่อนวันนี้ • รหัส LINE ไม่ซ้ำใน 90 วัน • ยอดร้านเดือนนี้');
 put(root,'small','ช่วงเวลาต่างกัน จึงใช้เทียบเป็นอัตราปิดการขายไม่ได้ • — หมายถึงยังไม่มีรายงาน');
 if(rows[0]?.missing!=null)put(root,'p','รายการที่ยังจับคู่ไม่ได้รวมทุกเว็บ '+number(rows[0].missing));
 for(const r of sorted){
  const panel=put(root,'details',''),s=r.seo,g=r.guide;
  put(panel,'summary',r.host+' · '+(s?signed(s.b-s.a)+' คลิก':'รอ Google')+' · '+(r.reason||'ROI '+number(r.roi)+'%'));
  if(s){
   put(panel,'p','ถึง '+s.end+(s.stale?' (ข้อมูลย้อนหลัง)':'')+' · คลิก '+s.a+' → '+s.b+' · แสดงผล '+number(s.i)+' → '+number(s.j)+' · CTR '+signed(s.delta)+' จุดเปอร์เซ็นต์');
   put(panel,'p','ประมาณการที่ CTR เดิม ผลจากยอดแสดงผล '+signed(s.reach)+' คลิก • ส่วนต่างจาก CTR '+signed(s.rate)+' คลิก • '+s.advice);
  }
  put(panel,'p',g?'คู่มือ '+g.views+' วิว · คลิก LINE '+g.clicks+' · '+(g.clicks>g.views?'ตรวจตัวนับ':g.days<7||g.views<100?'ข้อมูลยังน้อย ('+g.days+'/7 วันที่มีวิว)':!g.clicks?'ตรวจปุ่มและการติดตาม':'อัตราคลิก '+number(100*g.clicks/g.views)+'%'):'รอข้อมูลคู่มือ');
  put(panel,'p','รหัสที่รับทาง LINE '+number(r.messages)+' · รายการร้านที่จับคู่ '+number(r.matched)+' · '+(r.reason||'กำไรหลังหักค่า SEO '+number(r.net/100)+' บาท'));
 }
}
