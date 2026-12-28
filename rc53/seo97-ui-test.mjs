import {serve} from './service.mjs';
import {database} from './local.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const DB=database(':memory:'),read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
DB.prepare(read('./rc97.sql')).bind().run();
const key='a'.repeat(64),env={STAGE:'preview',READ_KEY:key,DB};
const sites=JSON.parse(read('release92.json'));
const book='b'.repeat(64);
async function send(d=null,k=book,token=key){
 const body=d?JSON.stringify(d):undefined;
 return serve(new Request('https://test/v1/ledger97',{method:d?'POST':'GET',headers:{authorization:'Bearer '+token,'x-book-key':k,'content-type':'application/json','content-length':String(body?.length||0)},body}),env,'');
}
const readBook=async(k=book)=>(await send(null,k)).json();
assert.equal((await send(null,book,'no')).status,401);
assert.equal((await send(null,key)).status,403);
assert.equal((await send(null,'')).status,403);
const initial=await readBook();assert.equal(initial.sites.length,12);
import vm from 'node:vm';
const html=read('dashboard.html');
class El {
 children=[];style={};value='';hidden=false;
 append(child){this.children.push(child);child.parentElement=this}
 replaceChildren(){this.children=[]}
 add(x){this.append(x)}
 focus(){}select(){}setAttribute(){}
}
const nodes=Object.fromEntries(Array.from(html.matchAll(/id="(\w+)"/g),m=>[m[1],new El]));
const ctx=vm.createContext({document:{getElementById:k=>nodes[k],createElement:()=>new El},window:{addEventListener(){}},Option:El,URLSearchParams,AbortSignal,setInterval(){},crypto,confirm:()=>true});
const run=s=>vm.runInContext(s,ctx);
run(html.split('<script>')[1].split('</script>')[0]);
ctx.fetch=async (path,o)=>{
 assert.equal(path,'/v1/ledger97');assert.equal(o.credentials,'omit');
 assert.equal(o.headers.authorization,'Bearer '+key);
 return send(o.body?JSON.parse(o.body):null,o.headers['x-book-key']);
};
const root=nodes.ledger97;
const flat=n=>[n,...n.children.flatMap(flat)];
const find=text=>flat(root).find(n=>n.textContent===text);
const set=(label,v)=>{const el=find(label+' ').children[0];el.value=v;el.onchange?.()};
run("secret='a'.repeat(64);clear97();start97()");
find('สร้างคีย์สมุดใหม่').onclick();
const generated=root.children[2].children[0].value;
assert.match(generated,/^[a-f0-9]{64}$/);
await find('เปิดสมุด').onclick();
find('+ บันทึกดีลใหม่').onclick();
set('เว็บไซต์','amphon');set('ที่มาที่ลูกค้ายืนยัน','guide');
await find('บันทึก').onclick();
assert.equal((await readBook(generated)).rows.length,1);
find('แก้ไข').onclick();set('สถานะ','sold');
for(const k of ['วันที่รับซื้อ','วันที่ขาย'])set(k,initial.today);
set('ราคาซื้อ (บาท)','8900.75');set('ค่าใช้จ่ายตรง (บาท)','100');set('ราคาขาย (บาท)','11000');
await find('บันทึก').onclick();
assert.ok(find('1,999.25'));
find('ล็อกสมุด').onclick();assert.equal(run('book97'),null);assert.ok(!find('1,999.25'));
root.children[2].children[0].value=generated;await find('เปิดสมุด').onclick();
assert.ok(find('1,999.25'));find('แก้ไข').onclick();await find('ยกเลิกดีลที่ลงผิด').onclick();
assert.equal((await readBook(generated)).rows.length,0);
run('disconnect()');assert.ok(root.hidden);assert.equal(root.children.length,0);
DB.close();console.log('PASS RC97 UI create, reopen, sale, profit, void, lock and logout');
