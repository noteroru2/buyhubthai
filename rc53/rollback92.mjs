import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {prepare} from './rollback84.mjs';
import {readFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync(new URL('release92.json',import.meta.url)));
const row=rows.find(x=>x.site===process.argv[2]);
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'});
const commit=git('rev-parse','HEAD').trim();
if(!row||!row.commit||(row.retry2||row.retry||row.commit)!==commit||git('rev-parse',row.commit+'^').trim()!==row.base)throw Error('Release drift');
let parent=row.commit;
for(const sha of [row.retry,row.retry2].filter(Boolean)){
 if(git('rev-parse',sha+'^').trim()!==parent||git('rev-parse',sha+'^{tree}').trim()!==git('rev-parse',parent+'^{tree}').trim())throw Error('Retry drift');
 parent=sha;
}
const paths=Object.keys(row.hashes).sort();
if(git('diff','--name-only',row.base,commit).trim()!==paths.join('\n'))throw Error('Unexpected changes');
for(const file of paths){
 const digest=createHash('sha256').update(git('show',commit+':'+file)).digest('hex');
 if(digest!==row.hashes[file])throw Error('Content drift');
}
const patch=prepare({base:row.base,commit,paths},git);
execFileSync('git',['apply','--check','--index','-'],{input:patch});
process.stdout.write(patch);
