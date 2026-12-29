import {build} from './build111.mjs';
import {diagnose114,render114} from './diagnostics114.mjs';
export function build114(){
 const lines=build().split('\n');
 const unpack=s=>JSON.parse(s.slice(s.indexOf('=')+1,-1));
 const panel=unpack(lines[0]),client=unpack(lines[1]);
 const anchor='<div class="o111" id="owner111"></div>', hook='function show100(data={}){app.update(data);';
 if(panel.split(anchor).length!==2||client.split(hook).length!==2)throw Error('Integration drift');
 lines[0]='const panel='+JSON.stringify(panel.replace(anchor,anchor+'<section id="audit114" class="o111 paper111" hidden></section>'))+';';
 const view=`${diagnose114.toString()}
 ${render114.toString()}
 let expiry114;
 ${hook}
 clearTimeout(expiry114);
 const audit=$('audit114');
 audit.hidden=!data.evidence98;audit.replaceChildren();
 if(!audit.hidden){
  try{
   render114(audit,diagnose114(cards,data));
   const limit=data.revenue106?.at+1200000-Date.now();
   expiry114=setTimeout(()=>{audit.replaceChildren();audit.hidden=true},limit>0?Math.min(limit,900000):900000);
  }catch{audit.textContent='ตรวจรายงานไม่ได้ กรุณาอ่านผลใหม่'}
 }
 `;
 lines[1]='const client='+JSON.stringify(client.replace(hook,()=>view))+';';
 return lines.join('\n');
}
