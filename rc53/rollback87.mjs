import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {prepare} from './rollback84.mjs';

export const content87=[
 {
  "site": "korat",
  "repo": "buyitkkorat",
  "path": "src/pages/เกี่ยวกับเรา.astro",
  "source": "/เกี่ยวกับเรา",
  "target": "/รับซื้อโทรศัพท์มือถือ-โคราช",
  "anchor": "การประเมินโทรศัพท์มือถือในโคราช",
  "base": "1e562fc73a413c81e886d0da1cf89faef53c59a8",
  "head": "c5536db60b77acf66bb8a9545dd15014466d8ec8",
  "pr": 15,
  "commit": "5c0881b79581deb2d1e4abb00c17b1ccb3c4e51b",
  "original": "97d7603658e00132015572f9ab93f349333cfeed646b63dc3da5428ad83e8706",
  "candidate": "00e972dfb6ec03e6b1d0992da558336dc561d78ece3afc3141d973875be009c4"
 },
 {
  "site": "khonkaen",
  "repo": "buyitkhonkan",
  "path": "src/pages/[slug].astro",
  "source": "/รับซื้อมือถือ-ขอนแก่น/",
  "target": "/รับซื้อไอที-เมืองขอนแก่น/",
  "anchor": "การนัดประเมินสินค้าไอทีในอำเภอเมืองขอนแก่น",
  "base": "357de51869750ac92ed78f0c6060a28250915d45",
  "head": "62041ffb7e1a212bf4a0f475bdaa5c155770d8ae",
  "pr": 16,
  "commit": "52a5d5a30e5656e85fbde9d696339ca8364df9a0",
  "original": "39f023a28252fd9564ba665723557902db50665dd0a9f072f72b1e5c0329fb39",
  "candidate": "31dbdc5a349e76bcd7b648dae5b3c30e23c7869455de65da3641ec4f1b15d7a2"
 },
 {
  "site": "ubon",
  "repo": "rubsueubon",
  "path": "src/content/services/smartphone-ubon.md",
  "source": "/บริการ/รับซื้อมือถือ-อุบล/",
  "target": "/บทความ/sell-broken-phone/",
  "anchor": "มือถือจอแตก แบตเสื่อม หรือเปิดไม่ติดก่อนขาย",
  "base": "a548fca1767bc6abdfcc429d7566886fb6bbd28f",
  "head": "c5634d07b50cc7aa69e3385eea7134ff92cbea84",
  "pr": 19,
  "commit": "5edcc0dfcf4a9e8594375dd3c381c91773fcb620",
  "original": "143ba8387e24dab47f256909b283a0f10cfce77f986f7869bdafa536bf786d8e",
  "candidate": "9b93132d2396e55a7b27bf5c0929d58c02457091c5958d84d97c8fcca655e360"
 },
 {
  "site": "camera",
  "repo": "rubsuekongmuesong",
  "path": "src/layouts/ContentLayout.astro",
  "source": "/article/กล้องบริดจ์/",
  "target": "/article/กล้อง-dslr-คืออะไร/",
  "anchor": "หลักการทำงานและข้อจำกัดของกล้อง DSLR",
  "base": "b99e6d72d1d1914e8dfada6688fbb8fd6daf3fc0",
  "head": "66fc1b18c4189bd5317ebcd72596cbb1df9457ec",
  "pr": 20,
  "commit": "b780ae13a44bd3eaef1f67d2aafe6a331637b53a",
  "original": "66cdc5509677eca22238540fef49dbeb121ec3ad0075be2c5a41f05e28a198be",
  "candidate": "328a6e6491ae162ef55e773a41ef5d3e29eed59236566f15065ab808df7cad7f"
 },
 {
  "site": "amphon",
  "repo": "amphon.co.th",
  "path": "src/content/services/รับซื้อ-mac-mini.md",
  "source": "/บริการ/รับซื้อ-mac-mini",
  "target": "/blog/imac-mac-mini-มือสอง-ขายอย่างไรให้ประเมินง่าย",
  "anchor": "วิธีเตรียมสเปกและรูปถ่ายของ Mac mini และ iMac ก่อนขาย",
  "base": "75e6e154191aac6e0c863416dc97a9da764a1a62",
  "head": "2f09d15c02fb789e48bb44c41192b45cf1719222",
  "pr": 98,
  "commit": "ca90227700702aa631c6734ab4fac522f7e367d0",
  "release": {
   "base": "a9827483cb5c6753e58318fdfe38fe47cd78d178",
   "commit": "9fe0120044cc85e5b391bfc0734ec57106207b18",
   "pr": 100
  },
  "original": "a62ee9a0add824b508dd7ffaa68079b76a717f55d468d6697556226776476ca7",
  "candidate": "2bbec036cea704c71a5a9acd837bfcc9d93e20bdb29d608843b9efba2d700816"
 },
 {
  "site": "trading",
  "repo": "amphontd",
  "path": "src/pages/[slug].astro",
  "source": "/fixmobile-ubon/",
  "target": "/fix-com-ubon/",
  "anchor": "แนวทางตรวจอาการและซ่อมคอมพิวเตอร์ในอุบล",
  "base": "9607fb28e5854c204414a9538ad9ee4e0764a066",
  "head": "f70ab9d34d837ee31a0d01f61903717e6916ac75",
  "pr": 6,
  "commit": "327dc5c90ea1987049f10834255a3f41bbdfa68b",
  "original": "554516b65849d95e82ad4c2a2c483b37b2e7b123551e6c57be4e6f9751155653",
  "candidate": "065a9c647b503c69ed14fde8fb1d2230a86afeac5f5bfe5bdeafa523a44d6b78"
 },
 {
  "site": "webuy",
  "repo": "webuy",
  "path": "src/components/pages/LocationView.tsx",
  "source": "/locations/bangkok/",
  "target": "/services/sell-ipad-bangkok/",
  "anchor": "การขาย iPad ในกรุงเทพฯ",
  "base": "9162c65593178595b809bb644966b4149d39f1e9",
  "head": "68b00994510c2b239951ca6a6b6485ab233cc013",
  "pr": 9,
  "commit": "74064fecbabdbea3b14266b8d69e0952af496b4a",
  "original": "76340d327098e9883e32dd7d63e5b5b40f5edc1ee1697fa488d7222c999661e8",
  "candidate": "fb51c2ea9d7c82e62c9ad1dd5df53780de67b3b4f5e19fbe8481332f3a6018d0"
 },
 {
  "site": "iphone",
  "repo": "shopbuyiphone-thai",
  "path": "src/pages/ตีราคาไอโฟน.astro",
  "source": "/ตีราคาไอโฟน/",
  "target": "/รับซื้อไอโฟน/จอเป็นเส้น/",
  "anchor": "การประเมินไอโฟนจอเป็นเส้น",
  "base": "b84cc814879b1bc55dad66b60783f2e218ba88ef",
  "head": "aca7951aa2e03a43180ded3444a33d94b3bc4ede",
  "pr": 6,
  "commit": "af4c57207c97753a72f3955f2f9250e04daa8414",
  "original": "3f990a19e197d6a3bf76e3e218fbd74d373517b2091c5ad605a23f2e2acc57eb",
  "candidate": "4649c9e4f84e93911c1a5c89d744178530efda836423ee10a55c0d4060c8612e"
 }
];
export function reverse87(site,variant,git){
 const row=content87.find(x=>x.site===site);
 if(!row||!['live','main'].includes(variant))throw Error('Unknown rollout');
 const {base,commit}=variant==='live'&&row.release?row.release:row;
 const current=git('rev-parse','HEAD').trim();
 if(!/^[a-f0-9]{40}$/.test(current)||(commit&&current!==commit)||git('rev-parse','HEAD^').trim()!==base)throw Error('Release drift');
 if(git('-c','core.quotePath=false','diff','--name-only',base,current).trim()!==row.path)throw Error('Unexpected changes');
 const sum=ref=>createHash('sha256').update(git('show',ref+':'+row.path)).digest('hex');
 if(sum(base)!==row.original||sum(current)!==row.candidate)throw Error('Unexpected file');
 return prepare({base,commit:current,paths:[row.path]},git);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const patch=reverse87(process.argv[2],process.argv[3]||'live',(...args)=>execFileSync('git',args,{encoding:'utf8'}));
 execFileSync('git',['apply','--check','--index','-'],{input:patch});
 process.stdout.write(patch);
}
