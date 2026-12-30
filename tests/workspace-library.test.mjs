import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const Library=require('../src/workspace-library.js');
const Store=require('../src/workspace-store.js');
const Modules=require('../src/playground-modules.js');
const clone=value=>JSON.parse(JSON.stringify(value));

class Node{
  constructor(tag='span'){this.tagName=tag.toUpperCase();this.childNodes=[];this.listeners=new Map();this.hidden=false;this.disabled=false;this.dataset={};this._value='';this.open=false;this.focusCalls=[];}
  get textContent(){return this.childNodes.map(child=>child.nodeType===3?child.nodeValue:child.textContent).join('');}
  set textContent(value){this.childNodes=[{nodeType:3,nodeValue:String(value)}];}
  get value(){return this._value;}
  set value(value){const next=String(value);this._value=this.tagName==='SELECT'&&!this.childNodes.some(child=>child.value===next)?'':next;}
  set innerHTML(_value){throw new Error('Workspace prose must never be parsed as markup.');}
  append(node){this.childNodes.push(node);if(this.tagName==='SELECT'&&this.childNodes.length===1)this._value=node.value;}
  replaceChildren(...nodes){this.childNodes=[];this._value='';for(const node of nodes)this.append(node);}
  addEventListener(event,handler){if(!this.listeners.has(event))this.listeners.set(event,new Set());this.listeners.get(event).add(handler);}
  removeEventListener(event,handler){this.listeners.get(event)?.delete(handler);}
  trigger(event){if(event==='click'&&(this.hidden||this.disabled))return Promise.resolve();return Promise.all([...(this.listeners.get(event)||[])].map(handler=>handler({target:this})));}
  click(){return this.trigger('click');}
  focus(options){if(this.hidden||this.disabled)return;this.ownerDocument.activeElement=this;this.focusCalls.push(options);}
  listenerCount(){return [...this.listeners.values()].reduce((sum,listeners)=>sum+listeners.size,0);}
}
function disk(initial=null){const data=new Map(initial?[ [Store.storageKey,initial] ]:[]);return{getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};}
function request(title='A measured connection'){
  const slot=(id,moduleId,extra={})=>{const module=Modules.get(moduleId);return{id,module_id:moduleId,module_version:module.version,parameters:module.defaults(),view:module.defaultView,camera:.65,baseline:null,inspector:null,...extra};};
  return{title,slots:[slot('work-0','pythagorean-theorem',{camera:.8}),slot('work-1','quadratic-optimization',{view:'graph',baseline:{width:4,perimeter:20}})],connection:{sourceSlotId:'work-0',sourcePortId:'output:output',targetSlotId:'work-1',targetPortId:'input:width'}};
}
function fixture({store=Store.createStore({storage:disk(),modules:Modules}),capture,onRestore,selectedId}={}){
  const names=['name','details','summary','select','save','restore','delete','undo','export','import','file','recovery','status','warning','compatibility','raw','raw-details','reload'];
  const nodes=Object.fromEntries(names.map(name=>[name,new Node(name==='select'?'select':['save','restore','delete','undo','export','import','recovery','reload'].includes(name)?'button':['details','raw-details'].includes(name)?'details':name==='name'||name==='file'?'input':'span')]));
  const host=new Node('section');host.matches=selector=>selector==='.workspace-library';host.querySelector=selector=>nodes[selector.slice('[data-workspace-'.length,-1)]||null;
  const document={activeElement:null,body:new Node('body'),createElement:tag=>Object.assign(new Node(tag),{ownerDocument:document})};document.activeElement=document.body;
  for(const node of [host,document.body,...Object.values(nodes)])node.ownerDocument=document;
  const downloads=[],messages=[],restores=[];let captures=0;
  const panel=Library.mount(host,{store,selectedId,capture:()=>{captures++;return capture?capture():request();},onRestore:workspace=>{restores.push(workspace);return onRestore?onRestore(workspace):{ok:true};},download:(...args)=>downloads.push(args),onMessage:message=>messages.push(message)});
  return{host,nodes,store,panel,downloads,messages,restores,get captures(){return captures;},save:()=>nodes.save.trigger('click')};
}

test('queued writes block duplicate actions, preserve typed names and cancel safely on disposal',async()=>{
  let release,requests=0;
  const store=Store.createStore({storage:disk(),modules:Modules,lockManager:{request(_name,_options,action){requests++;return new Promise(resolve=>{release=()=>resolve(action());});}}});
  const view=fixture({store});view.nodes.name.value='Original typed name';
  const pending=view.save();assert.equal(view.nodes.save.disabled,true);assert.equal(view.nodes.name.disabled,true);
  await view.save();assert.equal(view.captures,1);assert.equal(requests,1);
  view.panel.destroy();release();await pending;
  assert.equal(store.list().length,0);assert.equal(view.nodes.name.value,'Original typed name');
});

test('an asynchronous deletion reports memory warnings and never steals unrelated focus',async()=>{
  const underlying=Store.createStore({storage:disk(),modules:Modules});let release;
  const store={...underlying,removeAsync(id){return new Promise(resolve=>{release=()=>{const result=underlying.remove(id);resolve({...result,warning:'Stored bytes changed; pending deletion is exportable.'});};});}};
  const view=fixture({store});await view.save();view.nodes.delete.focus();const pending=view.nodes.delete.trigger('click');
  view.nodes.export.focus();release();await pending;
  assert.equal(view.host.ownerDocument.activeElement,view.nodes.export);
  assert.match(view.nodes.status.textContent,/pending deletion is exportable/);view.panel.destroy();
});

test('outside storage notices retain options and current focus until explicit reload',async()=>{
  const storage=disk(),events=new EventTarget(),first=Store.createStore({storage,modules:Modules}),store=Store.createStore({storage,modules:Modules,eventTarget:events});
  const view=fixture({store});view.nodes.name.value='Keep this unfinished title';view.nodes.name.focus();first.add(request('Other tab'));
  const event=new Event('storage');Object.defineProperty(event,'key',{value:Store.storageKey});events.dispatchEvent(event);
  assert.equal(view.nodes.reload.hidden,false);assert.equal(view.nodes.select.value,'');assert.equal(view.host.ownerDocument.activeElement,view.nodes.name);
  await view.nodes.reload.trigger('click');assert.equal(store.list().length,1);assert.equal(view.nodes.reload.hidden,true);assert.equal(view.nodes.name.value,'Keep this unfinished title');view.panel.destroy();
});

test('saving captures the complete workspace once and restores its copied state through the host callback',async t=>{
  const storage=disk(),store=Store.createStore({storage,modules:Modules}),view=fixture({store});t.after(()=>view.panel.destroy());
  assert.equal(view.nodes.details.open,false);assert.equal(view.nodes.restore.disabled,true);
  view.nodes.name.value='<img src=x onerror=alert(1)> saved comparison';await view.save();
  assert.equal(view.captures,1);assert.equal(store.list().length,1);assert.equal(view.nodes.details.open,true);
  const saved=store.list()[0];assert.equal(saved.title,view.nodes.name.value);assert.equal(view.nodes.select.childNodes[0].textContent,saved.title);
  assert.equal(view.nodes.summary.textContent,'Saved workspaces (1)');assert.equal(view.nodes.restore.disabled,false);
  assert.deepEqual(Store.createStore({storage,modules:Modules}).get(saved.id),saved,'A fresh store sees the same views, pins, modules, and link');
  await view.nodes.restore.trigger('click');assert.deepEqual(view.restores,[saved]);assert.match(view.nodes.status.textContent,/Both modules are paused/);
  view.restores[0].slots[0].parameters.a=99;assert.equal(store.get(saved.id).slots[0].parameters.a,3,'The restoring host receives a copy');
});

test('unavailable saved revisions stay readable and exportable while Restore is disabled',async t=>{
  const seed=Store.createStore({storage:disk(),modules:Modules});assert.equal(seed.add(request()).ok,true);
  const backup=JSON.parse(seed.exportBackup());backup.workspaces[0].slots[0].module_version='old-revision';
  const book=Store.createStore({storage:disk(),modules:Modules});assert.equal(book.importBackup(backup).ok,true);
  const view=fixture({store:book});t.after(()=>view.panel.destroy());
  assert.equal(view.nodes.restore.disabled,true);assert.match(view.nodes.compatibility.textContent,/matching saved module version is unavailable/);
  assert.match(view.nodes.raw.textContent,/old-revision/);await view.nodes.restore.trigger('click');assert.equal(view.restores.length,0);
  await view.nodes.export.trigger('click');assert.deepEqual(JSON.parse(view.downloads[0][1]),backup);assert.equal(view.downloads[0][2],'application/json');
});

test('backups round-trip through the importer without applying a workspace, and oversize files are rejected before reading',async t=>{
  const source=fixture(),target=fixture();t.after(()=>{source.panel.destroy();target.panel.destroy();});await source.save();await source.nodes.export.trigger('click');
  target.nodes.file.files=[{size:source.downloads[0][1].length,text:async()=>source.downloads[0][1]}];await target.nodes.file.trigger('change');
  assert.deepEqual(target.store.list(),source.store.list());assert.equal(target.restores.length,0);assert.equal(target.nodes.details.open,true);assert.match(target.nodes.status.textContent,/Choose Restore workspace/);
  const before=target.store.exportBackup();let reads=0;target.nodes.file.files=[{size:8*1024*1024+1,text:async()=>{reads++;return'{}';}}];await target.nodes.file.trigger('change');
  assert.equal(reads,0);assert.equal(target.store.exportBackup(),before);assert.match(target.nodes.status.textContent,/smaller than 8 MB/);
  target.nodes.file.files=[{size:12,text:async()=>'{not-json'}];await target.nodes.file.trigger('change');assert.equal(target.store.exportBackup(),before);assert.equal(target.nodes.status.dataset.error,'true');
});

test('deletion undo restores the same record and cannot overwrite a newer externally added workspace',async t=>{
  const view=fixture();t.after(()=>view.panel.destroy());await view.save();const original=view.store.list()[0];
  await view.nodes.delete.trigger('click');assert.equal(view.store.list().length,0);assert.equal(view.nodes.undo.hidden,false);
  await view.nodes.undo.trigger('click');assert.deepEqual(view.store.get(original.id),original);assert.equal(view.nodes.undo.hidden,true);
  await view.nodes.delete.trigger('click');const newer=view.store.add(request('Newer work'));assert.equal(newer.ok,true);
  await view.nodes.undo.trigger('click');assert.equal(view.store.list().length,1);assert.equal(view.store.get(newer.workspace.id).title,'Newer work');assert.equal(view.store.get(original.id),null);assert.match(view.nodes.status.textContent,/cannot replace newer records/);
});

test('destroying controls cancels late import commits and safely ignores a restore that rebuilds the interface',async()=>{
  const source=fixture();await source.save();const raw=source.store.exportBackup();source.panel.destroy();
  let finish;const reading=new Promise(resolve=>{finish=resolve;});const view=fixture();view.nodes.file.files=[{size:raw.length,text:()=>reading}];
  const pending=view.nodes.file.trigger('change'),messageCount=view.messages.length;view.panel.destroy();finish(raw);await pending;
  assert.equal(view.store.list().length,0);assert.equal(view.messages.length,messageCount);assert.equal(Object.values(view.nodes).reduce((sum,node)=>sum+node.listenerCount(),0),0);
  await view.nodes.save.trigger('click');assert.equal(view.captures,0);
  let restoredView;restoredView=fixture({onRestore:()=>{restoredView.panel.destroy();return{ok:true};}});await restoredView.save();const before=restoredView.nodes.status.textContent;
  await restoredView.nodes.restore.trigger('click');assert.equal(restoredView.restores.length,1);assert.equal(restoredView.nodes.status.textContent,before,'A replaced component never writes its old nodes after restore');
});

test('corrupt stored bytes remain available through recovery and capture errors never add a record',async t=>{
  const book=Store.createStore({storage:disk('{broken workspace bytes'),modules:Modules}),view=fixture({store:book,capture:()=>{throw new Error('Pause failed safely.');}});t.after(()=>view.panel.destroy());
  assert.equal(view.nodes.warning.hidden,false);assert.equal(view.nodes.recovery.hidden,false);assert.equal(view.nodes.details.open,true);
  await view.nodes.recovery.trigger('click');assert.equal(view.downloads[0][1],'{broken workspace bytes');assert.match(view.downloads[0][0],/recovery\.json$/);
  await view.save();assert.equal(view.store.list().length,0);assert.match(view.nodes.status.textContent,/Pause failed safely/);assert.equal(view.nodes.status.dataset.error,'true');
});

test('library markup connects visible labels and compatibility, keeps a mounted atomic status, and excludes the proxy file input from Tab',()=>{
  const html=Library.markup();
  assert.match(html,/<span id="workspace-select-label">Choose a saved workspace<\/span><select aria-labelledby="workspace-select-label" aria-describedby="workspace-compatibility"/);
  assert.match(html,/id="workspace-compatibility" data-workspace-compatibility/);
  assert.match(html,/<button[^>]*aria-describedby="workspace-compatibility"[^>]*data-workspace-restore/);
  assert.match(html,/<p class="workspace-library-status" role="status" aria-live="polite" aria-atomic="true" data-workspace-status><\/p>/);
  assert.match(html,/<input[^>]*type="file"[^>]*tabindex="-1"/);
});

test('focused deletion hands off to Undo and successful undo returns to the saved selector without changing the saved state',async t=>{
  const view=fixture();t.after(()=>view.panel.destroy());await view.save();const original=view.store.list()[0];
  view.nodes.delete.focus();await view.nodes.delete.trigger('click');
  assert.equal(view.nodes.delete.disabled,true);assert.equal(view.host.ownerDocument.activeElement,view.nodes.undo);
  assert.deepEqual(view.nodes.undo.focusCalls,[{preventScroll:true}]);
  await view.nodes.undo.trigger('click');
  assert.equal(view.nodes.undo.hidden,true);assert.equal(view.host.ownerDocument.activeElement,view.nodes.select);
  assert.deepEqual(view.store.get(original.id),original);
});

test('stale undo moves its focused action to newer saved work and cannot replace it',async t=>{
  const view=fixture();t.after(()=>view.panel.destroy());await view.save();
  view.nodes.delete.focus();await view.nodes.delete.trigger('click');
  const newer=view.store.add(request('Newer work')).workspace;
  await view.nodes.undo.trigger('click');
  assert.equal(view.nodes.undo.hidden,true);assert.equal(view.host.ownerDocument.activeElement,view.nodes.select);
  assert.equal(view.nodes.select.value,newer.id);assert.deepEqual(view.store.list(),[newer]);
  assert.equal(view.nodes.status.dataset.error,'true');
});

test('background refresh and actions do not steal focus from another control',async t=>{
  const view=fixture();t.after(()=>view.panel.destroy());await view.save();view.nodes.name.focus();
  view.panel.refresh();assert.equal(view.host.ownerDocument.activeElement,view.nodes.name);
  await view.nodes.delete.trigger('click');assert.equal(view.host.ownerDocument.activeElement,view.nodes.name);
  await view.nodes.undo.trigger('click');assert.equal(view.host.ownerDocument.activeElement,view.nodes.name);
  assert.deepEqual(view.nodes.undo.focusCalls,[]);assert.deepEqual(view.nodes.select.focusCalls,[]);
});

test('keyboard-initiated import focuses the saved selector on success and Import on errors or cancellation',async t=>{
  const source=fixture();await source.save();const raw=source.store.exportBackup();source.panel.destroy();
  const view=fixture();t.after(()=>view.panel.destroy());
  const start=async()=>{view.nodes.import.focus();await view.nodes.import.trigger('click');};
  await start();view.nodes.file.files=[{size:raw.length,text:async()=>raw}];await view.nodes.file.trigger('change');
  assert.equal(view.host.ownerDocument.activeElement,view.nodes.select);assert.equal(view.restores.length,0);assert.equal(view.nodes.details.open,true);
  await start();view.nodes.file.files=[{size:3,text:async()=>'{!'}];await view.nodes.file.trigger('change');
  assert.equal(view.host.ownerDocument.activeElement,view.nodes.import);assert.equal(view.nodes.status.dataset.error,'true');
  await start();view.nodes.file.files=[{size:8*1024*1024+1,text:()=>assert.fail('An oversized file must not be read')}];await view.nodes.file.trigger('change');
  assert.equal(view.host.ownerDocument.activeElement,view.nodes.import);
  await start();view.nodes.file.focus();await view.nodes.file.trigger('cancel');
  assert.equal(view.host.ownerDocument.activeElement,view.nodes.import);
  await start();view.nodes.file.files=[];view.nodes.file.focus();await view.nodes.file.trigger('change');
  assert.equal(view.host.ownerDocument.activeElement,view.nodes.import);
  assert.ok(view.messages.every(message=>typeof message==='string'),'The host message callback retains its string contract');
});

test('an asynchronous import commits without stealing focus after the user moves elsewhere',async t=>{
  const source=fixture();await source.save();const raw=source.store.exportBackup();source.panel.destroy();
  const view=fixture();t.after(()=>view.panel.destroy());let finish;
  view.nodes.import.focus();await view.nodes.import.trigger('click');
  view.nodes.file.files=[{size:raw.length,text:()=>new Promise(resolve=>{finish=resolve;})}];
  const pending=view.nodes.file.trigger('change');view.nodes.name.focus();finish(raw);await pending;
  assert.equal(view.store.list().length,1);assert.equal(view.host.ownerDocument.activeElement,view.nodes.name);
  assert.deepEqual(view.nodes.select.focusCalls,[]);
});

test('cancelling a later file choice invalidates an earlier import without committing or moving unrelated focus',async t=>{
  const source=fixture();await source.save();const raw=source.store.exportBackup();source.panel.destroy();
  const view=fixture();t.after(()=>view.panel.destroy());let finish;
  view.nodes.import.focus();await view.nodes.import.trigger('click');
  view.nodes.file.files=[{size:raw.length,text:()=>new Promise(resolve=>{finish=resolve;})}];
  const pending=view.nodes.file.trigger('change');await view.nodes.import.trigger('click');
  view.nodes.name.focus();await view.nodes.file.trigger('cancel');finish(raw);await pending;
  assert.equal(view.store.list().length,0);assert.equal(view.host.ownerDocument.activeElement,view.nodes.name);
});
