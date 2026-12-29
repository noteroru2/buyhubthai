import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {domainToUnicode} from 'node:url';
const fleet=JSON.parse(fs.readFileSync(new URL('./rc102-sites.json',import.meta.url)));
const copy={
 korat:['ส่งมือถือจากโคราช','ชื่อร้านและผู้รับ','เงื่อนไขตรวจเครื่อง','วิธีคืนสินค้า','ถามเงื่อนไขก่อนส่งมือถือ'],
 khonkaen:['นัดรับมือถือในขอนแก่น','จุดสังเกต','เวลานัด','รุ่นมือถือ','สอบถามจุดนัดรับในขอนแก่น'],
 ubon:['แจ้งอาการ Android จอดำ','รุ่นมือถือ','เสียงหรือการสั่น','อาการบนหน้าจอ','แจ้งอาการจอดำก่อนขาย'],
 camera:['เทียบภาพจากกล้องบริดจ์','รุ่นกล้อง','ภาพมุมกว้าง','ภาพซูมจุดเดียวกัน','สอบถามวิธีส่งภาพทดสอบซูม'],
 buyhubthai:['ส่งรายการคอมบริษัท','รหัสเครื่อง','ภาพที่ตรงกับรหัส','รายการอุปกรณ์','สอบถามการประเมินคอมทั้งชุด'],
 amphon:['แจ้งสเปก Mac mini','รุ่นชิป','ความจุ SSD ภายใน','ไดรฟ์ที่รวมขาย','ส่งสเปก Mac mini ให้ร้านดู'],
 trading:['แจ้งปัญหา USB','รุ่นมือถือ','สายที่ทดสอบ','ผลเมื่อเชื่อมต่อคอม','สอบถามอาการต่อคอมไม่ขึ้น'],
 webuy:['นัดตรวจโน้ตบุ๊กในกรุงเทพฯ','รุ่นโน้ตบุ๊ก','บริเวณที่สะดวก','จุดเสียบปลั๊ก','สอบถามจุดนัดตรวจโน้ตบุ๊ก'],
 winner:['ขาย iPad พร้อมคีย์บอร์ด','รุ่น iPad','รุ่นคีย์บอร์ด','อุปกรณ์ที่รวมขาย','ส่งรายการ iPad และคีย์บอร์ด'],
 notebook:['เช็กรุ่นโน้ตบุ๊กที่เปิดไม่ติด','ยี่ห้อ','รหัสรุ่นบนฉลาก','สถานะที่ชาร์จ','แจ้งรุ่นและอาการโน้ตบุ๊ก'],
 iphone:['แจ้งอาการจอ iPhone เป็นเส้น','รุ่น iPhone','ตำแหน่งเส้น','ช่วงที่เกิดอาการ','สอบถามการประเมินจอเป็นเส้น'],
 werab:['เทียบราคาอุปกรณ์หลายชิ้น','รายการพร้อมจำนวน','อุปกรณ์ที่ใช้ร่วมกัน','รายการที่เก็บไว้','สอบถามราคาแบบเหมาและแยกชิ้น']
};
export function develop(s,src){
 const [topic,...items]=copy[s.site],cta=items.pop()+' ทาง LINE';
 const selector='<p><a id="guide-line95"';
 const canonical='https://'+s.host+s.route;
 const before=src.match(/<a id="guide-line95" [^>]+>([^<]+)<\/a>/)?.[1];
 const title=src.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
 if(!before||!title||!src.includes('"'+canonical+'"')||!src.includes("'"+s.id+"-'")||
    !src.includes('oaMessage/'+encodeURIComponent(s.line)+'/')||src.includes('brief109')||
    [selector,'</h1>','id="guide-line95"','</article>'].some(x=>src.split(x).length!==2))throw Error('Review source '+s.site);
 const field=s.site==='amphon'?' description="':'<meta name="description" content="';
 const description=src.split(field)[1]?.split('"')[0];
 if(!description||src.split(field).length!==2)throw Error('Review search description');
 const snippet=topic+' ควรเตรียมอะไรบ้าง ดูวิธีตรวจและแจ้งข้อมูลให้ร้าน ทั้ง'+items[0]+' '+items[1]+' และ'+items[2]+' ก่อนติดต่อทาง LINE';
 const search=src.replace(field+description+'"',field+snippet+'"');
 const css='<style>\n.brief109{margin:1.2rem 0;padding:1rem 1.25rem;border-radius:16px;background:#e9f6f2;color:#113e37;overflow-wrap:anywhere}\n.brief109 ul{display:flex;flex-wrap:wrap;gap:.5rem;list-style:none;padding:0;margin:.6rem 0 0}\n.brief109 li{padding:.3rem .7rem;border-radius:8px;background:white;color:#154840;margin:0}\n#guide-line95{box-sizing:border-box;min-height:48px;text-align:center;max-width:100%;overflow-wrap:anywhere}\n#guide-line95:focus-visible{outline:3px solid #1847ae;outline-offset:4px}\n@media(max-width:640px){#guide-line95{width:100%}}\n</style>';
 const block='<aside class="brief109"><strong>เตรียมข้อมูล · '+topic+'</strong><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul></aside>';
 const next=src.replace('</h1>','</h1>\n'+block).replace('>'+before+'</a>','>'+cta+'</a>').replace('</article>','</article>\n'+css);
 const scripts=x=>x.match(/<script[\s\S]*?<\/script>/g)?.join('');
 if(!scripts(src)||scripts(src)!==scripts(next)||!next.includes('>'+cta+'</a>'))throw Error('Tracking drift');
 return {next,search,card:{description,snippet,site:s.site,host:domainToUnicode(s.host),url:canonical,title,items,cta,before,topic,line:s.line,repo:s.repo,source:createHash('sha256').update(src).digest('hex')}};
}
// Accept either twelve checkouts or an isolated review fixture directory. Never write into a checkout.
export function generate(root,out,fixtures=false){
 const jobs=fleet.map(s=>{
  const source=path.join(root,fixtures?s.site+'.astro':path.join(s.repo,s.path));
  return {s,source,...develop(s,fs.readFileSync(source,'utf8'))};
 });
 fs.mkdirSync(out);
 for(const {s,source,next,search} of jobs){
  for(const [suffix,version] of [["",next],["-seo",search]]){
  const diff=spawnSync('diff',['-u','--label','a/'+s.path,'--label','b/'+s.path,source,'-'],{input:version,encoding:'utf8'});
  if(diff.status!==1)throw Error('diff failed');
  fs.writeFileSync(path.join(out,s.site+suffix+'.patch'),diff.stdout,{flag:'wx'});
  }
 }
 fs.writeFileSync(path.join(out,'cards.json'),JSON.stringify(jobs.map(j=>j.card),null,2));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)generate(process.argv[2],process.argv[3],process.argv[4]==='--fixtures');
