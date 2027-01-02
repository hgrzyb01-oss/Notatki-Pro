const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const script=[...html.matchAll(/<script(?![^>]*type="module")[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('const workspace='));
const nav=script.slice(script.indexOf('const workspace='),script.indexOf('function renderNotes()'));
const elements=new Map(),buttons=['pen','high','erase'].map(quickTool=>({dataset:{quickTool},setAttribute(n,v){this[n]=v}}));
function el(id){if(!elements.has(id))elements.set(id,{hidden:false,dataset:{},value:'',open:false,setAttribute(n,v){this[n]=v},addEventListener(n,f){this[n]=f},focus(){this.focused=true},scrollIntoView(){this.scrolled=true},click(){this.clicks=(this.clicks||0)+1;this.onclick?.()},getBoundingClientRect(){return {top:100,bottom:400}}});return elements.get(id)}
let library=true,compact=true,scrolls=0;
const main={dataset:{},classList:{contains:()=>library}},mq={get matches(){return compact},addEventListener(){}};
const c={document:{querySelector:s=>s==='main'?main:el(s),querySelectorAll:()=>buttons},window:{matchMedia:()=>mq,scrollTo(){scrolls++},innerHeight:800},requestAnimationFrame:f=>f(),data:{books:[{id:'a',name:'Anatomia'}],notes:[{id:'n',book:'a'}]},book:'a',note:'n',pinnedOnly:false,$:el,home(){library=true},console};
vm.createContext(c);vm.runInContext(nav+';initWorkspace();syncWorkspace()',c);
assert.equal(el('workspaceNav').hidden,true);
library=false;vm.runInContext("setPanel('notes')",c);assert.equal(main.dataset.panel,'notes');assert.equal(el('workspaceNav').hidden,false);assert.equal(el('focus').textContent,'Edytor');
el('toggleBooks').onclick();assert.equal(main.dataset.panel,'books');el('focus').onclick();assert.equal(main.dataset.panel,'none');el('focus').onclick();assert.equal(main.dataset.panel,'books');el('toggleNotes').onclick();assert.equal(main.dataset.panel,'notes');
compact=false;vm.runInContext('syncWorkspace()',c);assert.equal(el('focus').textContent,'Skupienie');
buttons[1].onclick();assert.equal(el('npDrawTool').value,'high');assert.equal(el('npDrawing').open,true);assert.equal(buttons[1]['aria-pressed'],'true');el('quickUndo').onclick();assert.equal(el('npUndo').clicks,1);el('quickRedo').onclick();assert.equal(el('npRedo').clicks,1);el('quickText').onclick();assert.equal(el('npDrawing').open,false);assert.equal(el('body').focused,true);
c.data.notes[0].locked={};vm.runInContext('syncWorkspace()',c);assert.equal(el('quickTools').hidden,true);
assert.equal(el('editorBook').textContent,'Anatomia');console.log('PASS: 0.9 panel transitions, compact labels, drawing shortcuts, protected note tools (DOM mock)');
