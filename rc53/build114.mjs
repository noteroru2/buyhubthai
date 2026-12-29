import {build,functions,cards} from './build111.mjs';
import {analyse,mount,shopOrder114} from './owner114.mjs';
import {diagnose114,render114} from './diagnostics114.mjs';
export function build114(){
 const lines=build().split('\n');
 const client=JSON.parse(lines[1].slice('const client='.length,-1));
 const stats="Array.from(owner.querySelectorAll('#exec17 .stats17 div')).slice(0,4)";
 if(client.split(functions).length!==2||client.split(stats).length!==2)throw Error('Integration drift');
 const code=[diagnose114,render114,shopOrder114,analyse,mount].join('\n')+'\nconst cards='+JSON.stringify(cards).replaceAll('<','\\u003c')+';';
 lines[1]='const client='+JSON.stringify(client.replace(functions,()=>code).replace(stats,()=> 'shopOrder114('+stats.split('.slice')[0]+')'))+';';
 return lines.join('\n').replace('data-tab111="3">กำไรและลงทุน','data-tab111="3">อันดับ Google');
}
