const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const model=require('./advanced.js');
const source=fs.readFileSync('index.html','utf8');
class Element{constructor(){this.value='';this.children=[];this.dataset={};this.textContent='';this.disabled=false} append(...nodes){this.children.push(...nodes)} replaceChildren(...nodes){this.children=nodes}setAttribute(){}click(){this.onclick?.()} focus(){} select(){} }
let els={};const $=id=>els[id]??=new Element();
let saved=null,fail=false,opened=null,selected=null;
let data={books:[{id:'one',name:'Biologia'},{id:'two',name:'Anatomia'}],notes:[{id:'n',book:'one',title:'Pierwsza',body:'materiał',updated:1,extra:{ocr:'szukany tekst'}},{id:'secret',book:'two',title:'tajne',body:'tajemnicy',updated:2,locked:{}}]},book='one';
const c=vm.createContext({$,data,book,NP:{...model,isRecording:()=>false,report(){}},document:{createElement:()=>new Element()},Option:class{constructor(label,value){this.textContent=label;this.value=value}},uid:()=> 'new-id',save:()=>{if(fail)return false;saved=JSON.parse(JSON.stringify(data));return true},openBook:b=>{opened=b.id},setPanel(){},render(){},home(){return true}});
vm.runInContext(source.slice(source.indexOf('function dashSelectedBook'),source.indexOf('NP.init();initWorkspace();initDash();render();'))+'\ninitDash();renderDash();',c);
assert.equal($('dashRecentList').children.length,2);
assert.equal($('dashRecentList').children[0].children[1].children[0].textContent,'Chroniona notatka');
$('dashSearch').value='szukany';$('dashSearch').oninput();assert.equal($('dashRecentList').children.length,1);assert.equal($('dashRecentList').children[0].children[1].children[0].textContent,'Pierwsza');
$('dashDraft').value='Szybkie zapiski\nDruga linia';$('dashDraft').oninput();assert.equal(saved.scratch,'Szybkie zapiski\nDruga linia');
$('dashDraftBook').value='two';fail=true;$('dashConvert').click();assert.equal(data.notes.length,2);assert.equal(data.scratch,'Szybkie zapiski\nDruga linia');fail=false;$('dashConvert').click();assert.equal(data.notes.length,3);assert.equal(saved.notes.at(-1).book,'two');assert.equal(saved.scratch,'');assert.equal(opened,'two');
console.log('PASS: dashboard search incl OCR, locked note redaction, scratch save, failed conversion rollback, successful conversion into selected notebook');
