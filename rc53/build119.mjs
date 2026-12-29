import {build114} from './build114.mjs';
import {shop119,terms116,growth119} from './growth119.mjs';
export function build119(){
 const lines=build114().split('\n');
 const panel=JSON.parse(lines[0].slice('const panel='.length,-1));
 const client=JSON.parse(lines[1].slice('const client='.length,-1));
 const insert=(s,key,val)=>{if(s.split(key).length!==2)throw Error('integration drift '+key);return s.replace(key,()=>val)};
 const anchor='<div class="o111" id="owner111"></div>';
 lines[0]='const panel='+JSON.stringify(insert(panel,anchor,anchor+'<section id="growth119" class="o111 paper111"></section>'))+';';
 const hook='function show100(data={}){app.update(data);';
 const code=[shop119,terms116,growth119].join('\n')+'\n'+hook+"try{growth119($('growth119'),cards,data)}catch{$('growth119').replaceChildren()}";
 lines[1]='const client='+JSON.stringify(insert(client,hook,code))+';';
 const server=lines.slice(2).join('\n');
 return lines.slice(0,2).join('\n')+'\n'+shop119.toString()+'\n'+insert(server,'missing:d.missing,groups}', 'missing:d.missing,groups,shop119:shop119(d.shop119)}');
}
