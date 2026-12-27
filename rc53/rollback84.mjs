import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {releases84} from './service.mjs';
export function prepare(x,git){
 if(!x||git('rev-parse','HEAD').trim()!==x.commit||git('status','--porcelain').trim())throw Error('Unknown release, changed HEAD or dirty checkout');
 if(git('rev-parse','--show-prefix').trim())throw Error('Run at repository root');
 git('merge-base','--is-ancestor',x.base,x.commit);
 const patch=git('diff','--no-ext-diff','--no-textconv','--binary',x.commit,x.base,'--',...x.paths);
 if(!patch.trim())throw Error('Empty patch');
 return patch;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [, ,site,option]=process.argv;
 const x=releases84.find(r=>r.site===site);
 if(option&&!(option==='--main'&&x?.main))throw Error('Invalid option');
 const patch=prepare(option?{...x,...x.main}:x,(...args)=>execFileSync('git',args,{encoding:'utf8'}));
 execFileSync('git',['apply','--check','--index','-'],{input:patch});
 process.stdout.write(patch);
}
