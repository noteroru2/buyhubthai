import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {prepare} from './rollback84.mjs';
import {readFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync(new URL('release89.json',import.meta.url)));
const row=rows.find(x=>x.site===process.argv[2]);
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'});
const commit=git('rev-parse','HEAD').trim();
if(!row||row.commit&&commit!==row.commit||git('rev-parse','HEAD^').trim()!==(row.articleCommit||row.base)||row.articleCommit&&git('rev-parse','HEAD^^').trim()!==row.base)throw Error('Release drift');
const paths=Object.keys(row.hashes).sort();
if(git('diff','--name-only',row.base,commit).trim()!==paths.join('\n'))throw Error('Unexpected changes');
for(const file of paths){
 const digest=createHash('sha256').update(git('show',commit+':'+file)).digest('hex');
 if(digest!==row.hashes[file])throw Error('Content drift');
}
const patch=prepare({base:row.base,commit,paths},git);
execFileSync('git',['apply','--check','--index','-'],{input:patch});
process.stdout.write(patch);
