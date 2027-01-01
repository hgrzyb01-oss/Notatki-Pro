const assert=require('node:assert/strict');
const np=require('./advanced.js');
(async()=>{
 const n={id:'n1',book:'start',title:'Anatomia',body:'Stare notatki',updated:123};
 const legacy={books:[{id:'start',name:'Mój zeszyt',pinned:true,cover:3}],notes:[structuredClone(n)],dark:true};
 assert(np.validate(legacy)); const e=np.extra(n);
 assert.equal(n.body,'Stare notatki');assert.equal(e.chapter,'Ogólne');
 e.chapter='Układ krążenia';e.tags=['ważne'];e.ocr='mitochondrium';e.blocks.push({type:'check',text:'powtórka'});
 assert(np.matches(n,'MITOCHONDRIUM','Układ krążenia','ważne'));assert(np.matches(n,'powtórka'));assert(!np.matches(n,'mitochondrium','','inny'));
 const locked=await np.encrypt(n,'Test-PIN-123');assert(!JSON.stringify(locked).includes('Stare notatki'));assert(!np.matches(locked,'mitochondrium'));assert(np.validate({books:legacy.books,notes:[locked]}));assert.deepEqual(await np.decrypt(locked,'Test-PIN-123'),n);await assert.rejects(np.decrypt(locked,'wrong'));
 assert(!np.validate({books:[],notes:[{id:'bad'}]}));assert(!np.validate({books:legacy.books,notes:[{...n,extra:{pages:[{strokes:[{points:[[1,NaN]]}]}]}}]}));
 console.log('PASS: 0.7 compatibility, text search, OCR tags, encryption, validation');
})().catch(err=>{console.error(err);process.exit(1)});
