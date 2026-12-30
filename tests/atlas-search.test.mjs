import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const Search=require('../src/atlas-search.js');
const cards=[{slug:'function',title:'Function',purpose:'Follow an input through a rule.',grammar:{symbols:[{token:'+',meaning:'Addition combines quantities.'}]}},{slug:'chaos-theory',title:'Chaos theory',purpose:'Compare nearby starting values.'},{slug:'derivative',title:'Derivative',purpose:'A limit describing local rate of change.'}];
const terms=[
  {id:'plus',title:'Addition',symbols:['+'],aliases:['plus','add'],definition:'Combine quantities.',usedBy:[{slug:'function'}]},
  {id:'times',title:'Multiplication',symbols:['×'],aliases:['*','times'],definition:'Multiply quantities.',usedBy:[{slug:'function'}]},
  {id:'delta-small',title:'Lowercase delta',symbols:['δ'],aliases:['delta'],definition:'A small change or tolerance, according to context.',usedBy:[{slug:'chaos-theory'}]},
  {id:'delta-capital',title:'Capital delta',symbols:['Δ'],aliases:['delta'],definition:'A change in a quantity.',usedBy:[{slug:'derivative'}]}
];
const index={search(query){return terms.filter(entry=>entry.symbols.includes(query)||entry.title.toLowerCase().includes(query.toLowerCase())||entry.aliases.includes(query.toLowerCase()));}};
const atlas={areas:{search:query=>query.toLowerCase().includes('linear')?[{id:'structures:linear-algebra',regionId:'structures',shortId:'linear-algebra',title:'Linear algebra',description:'Vectors and linear maps.',availableCount:6}]:[]}};
const model=Search.create({cards,index,atlas});
const MathIndex=require('../src/math-index.js');
const realCards=fs.readdirSync(new URL('../content/cards/',import.meta.url)).filter(name=>name.endsWith('.json')).map(name=>JSON.parse(fs.readFileSync(new URL('../content/cards/'+name,import.meta.url),'utf8')));
let realData;
function realFixture(){
  if(!realData){
    const realIndex=MathIndex.create({cards:realCards}),realAreas=require('../src/atlas-regions.js').create({cards:realCards});
    realData={realIndex,realSearch:Search.create({cards:realCards,index:realIndex,atlas:{areas:realAreas}})};
  }
  return realData;
}

test('search adapter loads offline without DOM, storage or model evaluation',()=>{
  const context=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../src/atlas-search.js',import.meta.url),'utf8'),context);
  assert.equal(typeof context.AtlasSearch.create,'function');assert.ok(Object.isFrozen(Search));
});

test('deferred example and symbol text yield the same ranked results as full lessons',()=>{
  const full=[...cards,{slug:'example',title:'Example lesson',grammar:{symbols:[{meaning:'aperture'}]},
    examples:[{id:'a',title:'snowfall',setting:'cabins',interpretation:'freeze'}]}];
  const original=Search.create({cards:full,index});
  const summaries=[...cards,{slug:'example',title:'Example lesson',examples:[{id:'a'}]}];
  let reads=0;
  const web=Search.create({cards:summaries,index,searchDetails:card=>{
    reads++;
    return full.find(source=>source.slug===card.slug);
  }});
  web.search('');
  web.search('plus',{kind:'term'});
  assert.equal(reads,0);
  for(const word of ['aperture','snowfall','cabins','freeze','function']){
    const expected=original.search(word,{kind:'card'});
    assert.ok(expected.length);
    assert.deepEqual(web.search(word,{kind:'card'}),expected);
  }
  assert.equal(reads,full.length);
});

test('card search text is prepared once only for a nonempty card or combined query',()=>{
  const context=vm.createContext({});
  vm.runInContext(`globalThis.normalizedInputs=[];const originalNormalize=String.prototype.normalize;String.prototype.normalize=function(...args){normalizedInputs.push(String(this));return originalNormalize.apply(this,args);};`,context);
  vm.runInContext(fs.readFileSync(new URL('../src/atlas-search.js',import.meta.url),'utf8'),context);
  const fixtureCards=[{slug:'fixture',title:'CARD_CORPUS Reader',aliases:['CARD_CORPUS Alias'],purpose:'CARD_CORPUS needle payload',definition:{nested:['A retained explanation.']}}];
  const queried=[];
  const fixtureIndex={search(query){queried.push(query);return[{id:'needle',title:'Needle definition',readAs:'needle definition',symbols:[],aliases:[],definition:'A complete definition.',usedBy:[]}];},isNotation:()=>false};
  const fixtureAtlas={areas:{search:()=>[{id:'map:needle',regionId:'map',shortId:'needle',title:'Needle map',description:'A mapped area.',availableCount:1}]}};
  const fixtureSubjects={books:[],search:()=>[{id:'needle-subject',label:'Needle subject',status:'planned',scopeNote:'A separately attributed subject.'}]};
  const local=context.AtlasSearch.create({cards:fixtureCards,index:fixtureIndex,atlas:fixtureAtlas,subjects:fixtureSubjects});
  const corpusNormalizations=()=>context.normalizedInputs.filter(text=>text.includes('CARD_CORPUS')).length;
  assert.equal(corpusNormalizations(),0,'Creation does not build card rows.');
  assert.deepEqual(JSON.parse(JSON.stringify(local.search(''))),[]);
  assert.deepEqual(JSON.parse(JSON.stringify(local.search('   ',{kind:'card'}))),[]);
  assert.deepEqual(JSON.parse(JSON.stringify(local.search(null,{kind:'all'}))),[]);
  assert.equal(queried.length,0,'Empty and non-string queries do not reach the reference.');
  for(const kind of ['term','area','subject']){
    assert.equal(local.search('needle',{kind})[0].kind,kind);
    assert.equal(corpusNormalizations(),0,kind+' queries do not normalize card text.');
  }
  const host=fixture(),view=local.mount(host.host,{compact:true});
  assert.equal(corpusNormalizations(),0,'An empty header search does not build card rows.');
  view.destroy();
  assert.deepEqual(JSON.parse(JSON.stringify(local.search('needle',{kind:'card'}))).map(hit=>hit.id),['fixture']);
  assert.equal(corpusNormalizations(),3,'First card query folds title, alias and complete card text.');
  assert.ok(local.search('needle',{kind:'all'}).some(hit=>hit.kind==='card'&&hit.id==='fixture'));
  assert.equal(local.search('no matching card',{kind:'card'}).length,0);
  assert.equal(corpusNormalizations(),3,'Later card and combined queries reuse the same rows.');
});

test('lazy card rows preserve recursive text coverage, ranking, symbol scope and result limits',()=>{
  const definitionOnly={slug:'recursive',title:'Nested fixture',purpose:'purposeword',meaning:'meaningword',branches:['branchword'],definition:{outer:[{inner:['deepdefinitionneedle']}]},grammar:{symbols:[{token:'x',role:{inner:['deepgrammarneedle']}}]},examples:[{title:'exampletitleneedle',setting:'examplesettingneedle',interpretation:'exampleinterpretationneedle'}]};
  const emptyIndex={search:()=>[],isNotation:()=>false};
  const recursive=Search.create({cards:[definitionOnly],index:emptyIndex});
  for(const query of ['purposeword','meaningword','branchword','deepdefinitionneedle','deepgrammarneedle','exampletitleneedle','examplesettingneedle','exampleinterpretationneedle'])
    assert.deepEqual(recursive.search(query,{kind:'card'}).map(hit=>hit.id),['recursive'],query);
  const rankedCards=[{slug:'fallback',title:'Zeta bridge'},{slug:'body-beta',title:'Beta prose',purpose:'The target appears in this prose.'},{slug:'partial',title:'Target calibration'},{slug:'alias',title:'Alias match',aliases:['target']},{slug:'body-alpha',title:'Alpha prose',purpose:'The target appears in this prose.'},{slug:'exact',title:'Target'}];
  const entry={id:'target',title:'Target',readAs:'target',symbols:[],aliases:[],definition:'A separately linked definition.',usedBy:[{slug:'fallback'}]};
  const ranked=Search.create({cards:rankedCards,index:{search:()=>[entry],isNotation:()=>false}});
  const ids=options=>ranked.search('target',options).map(hit=>hit.id);
  assert.deepEqual(ids({kind:'card'}),['exact','alias','partial','body-alpha','body-beta','fallback']);
  assert.deepEqual(ids({kind:'card',limit:2}),['exact','alias']);
  assert.deepEqual(ids({kind:'all',limit:2}),['target','exact'],'Definitions retain their position before ranked cards.');
  assert.deepEqual(ids({kind:'card',limit:0}),[]);
  assert.deepEqual(ids({kind:'card',limit:-1}),[]);
  const symbol=Search.create({cards:rankedCards,index:{search:()=>[{...entry,symbols:['δ'],usedBy:[{slug:'fallback'}]}],isNotation:()=>true}});
  assert.deepEqual(symbol.search('δ',{kind:'card'}).map(hit=>hit.id),['fallback'],'Notation uses exact linked evidence rather than unrelated prose.');
  const many=Search.create({cards:Array.from({length:305},(_,i)=>({slug:'card-'+i,title:'Target '+String(i).padStart(3,'0')})),index:emptyIndex});
  assert.equal(many.search('target',{kind:'card',limit:10000}).length,305,'Explore can retrieve the entire matching collection');
  assert.equal(many.search('target',{kind:'card',limit:1.5}).length,100);
});

test('ordinary title words and scoped notation can share a query without hiding either destination',()=>{
  const context=vm.createContext({});
  vm.runInContext(fs.readFileSync(new URL('../src/math-index-data.js',import.meta.url),'utf8'),context);
  const reference=MathIndex.hydrate(context.AtlasMathIndexData);
  const cards=require('../src/learning-order.js').order(realCards);
  const local=Search.create({cards,index:reference});
  for(const [word,slug] of [['point','derivative'],['area','triangle-measurement'],['real','real-logarithm'],['ratio','ratio-scale'],['mean','sampling-distribution']]){
    const hits=local.search(word,{kind:'card',limit:cards.length});
    const expected=cards.filter(card=>card.title.toLowerCase().split(/[^a-z]+/).includes(word));
    for(const card of expected)assert.ok(hits.some(hit=>hit.id===card.slug),word+' finds '+card.slug);
    for(const compact of [true,false]){
      const html=local.resultsMarkup(word,{compact});
      assert.ok(html.includes('href="#card/'+slug+'"'),word+' shows a top lesson immediately');
      assert.match(html,/href="#index\//);
    }
  }
  assert.equal(local.search('ratio',{kind:'card'})[0].id,'ratio-scale','ratio leads with the named lesson, ahead of enumeration');
  const terms=local.search('point',{kind:'term'});
  assert.ok(terms.some(hit=>hit.href.endsWith('/search/point')),'The local unit keeps its exact lookup');
  assert.ok(terms.some(hit=>hit.title.toLowerCase().includes('point')&&!hit.href.endsWith('/search/point')),'Title matches open outside the scoped filter');
});

test('large groups expose exact counts, reachable pages and a bounded preview for each result kind',()=>{
  const terms=Array.from({length:407},(_,i)=>({id:'subject-'+i,title:'Term '+i,definition:'Meaning'}));
  const cards=Array.from({length:367},(_,i)=>({slug:'lesson-'+i,title:'Sample lesson '+i}));
  const local=Search.create({cards,index:{search:()=>terms}});
  const html=local.resultsMarkup('sample');
  assert.match(html,/774 results · Showing 8/);
  assert.match(html,/See all 367 lessons/);
  assert.match(html,/See all 407 definitions/);
  assert.match(local.resultsMarkup('sample',{compact:true}),/774 results · Showing 6/);
  assert.equal(local.search('sample',{kind:'card',limit:cards.length}).length,367);
  assert.deepEqual(local.search('sample',{limit:2}).map(hit=>hit.kind),['term','card']);
  for(const [kind,count] of [['term',407],['card',367]]){
    const seen=new Set();
    for(let page=1;page<=Math.ceil(count/25);page++){
      const pageHtml=local.resultsMarkup('sample',{kind,page});
      assert.ok(pageHtml.includes('Page '+page+' of '+Math.ceil(count/25)));
      assert.equal((pageHtml.match(/tabindex="0"/g)||[]).length,1);
      const anchors=Array.from(pageHtml.matchAll(/data-search-hit href="([^"]+)"/g));
      assert.ok(anchors.length<=25);
      for(const [,href] of anchors)seen.add(href);
    }
    assert.equal(seen.size,count);
  }
  assert.match(local.resultsMarkup('sample',{kind:'card',page:999}),/Showing 351–367/);
  assert.match(local.resultsMarkup('sample',{kind:'card',page:-4}),/Showing 1–25/);
});

test('the first combined query prepares both complete lazy providers and later queries reuse them',()=>{
  const context=vm.createContext({});
  vm.runInContext(`globalThis.normalizedInputs=[];const originalNormalize=String.prototype.normalize;String.prototype.normalize=function(...args){normalizedInputs.push(String(this));return originalNormalize.apply(this,args);};`,context);
  for(const file of ['math-index.js','atlas-search.js'])vm.runInContext(fs.readFileSync(new URL('../src/'+file,import.meta.url),'utf8'),context);
  const prepared={formatVersion:1,cardSlugs:['fixture'],entries:[{id:'reference-reader',title:'REFERENCE_CORPUS Reader',category:'language',symbols:[],aliases:['REFERENCE_CORPUS Alias'],lookupAliases:[],readAs:'fixture reference',definition:'A retained diagonal explanation.',example:'A fixture example.',sources:[],relatedIds:[],contextual:false,usedBy:[{slug:'fixture',title:'Fixture',href:'#card/fixture',contexts:[{token:'x',meaning:'A complete retained meaning.',via:'grammar',location:'Grammar'}]}]}]};
  const reference=context.AtlasMathIndex.hydrate(prepared);
  const local=context.AtlasSearch.create({cards:[{slug:'fixture',title:'CARD_CORPUS Reader',aliases:['CARD_CORPUS Alias'],purpose:'A retained diagonal explanation.'}],index:reference});
  const count=prefix=>context.normalizedInputs.filter(text=>text.includes(prefix)).length;
  const referenceProseCount=()=>context.normalizedInputs.filter(text=>text.includes('REFERENCE_CORPUS')&&text.includes('A retained diagonal explanation.')).length;
  assert.equal(count('REFERENCE_CORPUS'),0);
  assert.equal(count('CARD_CORPUS'),0);
  assert.deepEqual(JSON.parse(JSON.stringify(local.search('diagonal'))).map(hit=>[hit.kind,hit.id]),[['term','reference-reader'],['card','fixture']]);
  assert.equal(referenceProseCount(),1,'First combined query prepares the complete definition text.');
  assert.equal(count('CARD_CORPUS'),3,'The same query also prepares complete card text.');
  assert.equal(local.search('no matching phrase').length,0);
  assert.equal(referenceProseCount(),1);
  assert.equal(count('CARD_CORPUS'),3);
});

test('notation lookup preserves delta case and links only actual cards using that exact symbol',()=>{
  assert.deepEqual(model.search('δ',{kind:'card'}).map(hit=>hit.id),['chaos-theory']);
  assert.deepEqual(model.search('Δ',{kind:'card'}).map(hit=>hit.id),['derivative']);
  assert.deepEqual(model.search('+',{kind:'card'}).map(hit=>hit.id),['function']);
  assert.equal(model.search('δ',{kind:'term'})[0].href,'#index/delta-small/search/%CE%B4');
  assert.deepEqual(model.search('plus',{kind:'card'}).map(hit=>hit.id),['function'],'A symbol name can locate cards through its exact definition entry');
  assert.deepEqual(model.search('*',{kind:'card'}).map(hit=>hit.id),['function'],'An authored keyboard variant resolves to the same operation');
});

test('cards, definitions and map areas keep their own result types and working destinations',()=>{
  assert.equal(model.search('Function',{kind:'card'})[0].href,'#card/function');
  assert.equal(model.search('linear')[0].href,'#atlas/map/structures/linear-algebra');
  assert.equal(model.search('linear')[0].kind,'area');
  assert.deepEqual(model.search(''),[]);assert.deepEqual(model.search(null),[]);
  assert.equal(model.search('delta',{limit:1}).length,1);
  assert.equal(model.search('delta',{limit:0}).length,0);
});

test('real dictionary symbol names, keyboard variants and scoped variable letters reach the right cards',()=>{
  const {realIndex,realSearch}=realFixture();
  assert.ok(realSearch.search('-',{kind:'card'}).length>0);
  assert.ok(realSearch.search('minus',{kind:'card'}).length>0);
  assert.ok(realSearch.search('plus',{kind:'card'}).length>5);
  assert.deepEqual(realIndex.search('m').find(entry=>entry.id==='variable').usedBy.map(hit=>hit.slug),['function-composition']);
  assert.ok(realSearch.search('m',{kind:'card'}).some(hit=>hit.id==='function-composition'),'The scalar parameter remains discoverable alongside metre units');
  for(const hit of realSearch.search('x',{kind:'card'})){
    const exactEvidence=realIndex.search('x').some(entry=>entry.usedBy.some(usage=>usage.slug===hit.id&&usage.contexts.some(context=>context.token==='x'&&context.via!=='term')));
    assert.ok(exactEvidence,hit.id+' has exact mathematical x evidence, including a formal dummy or a differently named UI input');
  }
  assert.ok(realSearch.search('x',{kind:'card'}).some(hit=>hit.id==='limit'));
  assert.ok(realSearch.search('x',{kind:'card'}).some(hit=>hit.id==='real-logarithm'));
  assert.deepEqual(realSearch.search('ε',{kind:'card'}).map(hit=>hit.id),realSearch.search('ϵ',{kind:'card'}).map(hit=>hit.id));
  assert.ok(!realSearch.search('Δ',{kind:'card'}).some(hit=>hit.id==='chaos-theory'));
});

test('results and search markup stay accessible and escape authored text',()=>{
  const html=model.markup({query:'"<script>',compact:true,id:'"<unsafe>'});
  assert.match(html,/Search all mathematics/);assert.match(html,/type="search"/);
  assert.doesNotMatch(html,/<script>|id=".*<unsafe>/);
  assert.match(model.resultsMarkup('+'),/Definitions & notation/);
  assert.match(model.resultsMarkup('+'),/<h2>Lessons<\/h2>/);
  assert.doesNotMatch(model.resultsMarkup('+'),/Interactive cards/);
  assert.match(model.resultsMarkup('linear'),/Atlas areas/);
  assert.match(model.resultsMarkup('nothing'),/No matches yet/);
});

test('two-letter forms retain matrix, network and literal-string meanings with their actual card links',()=>{
  const {realSearch}=realFixture();
  for(const token of ['AB','BA']){
    const ab=token==='AB';
    assert.deepEqual(realSearch.search(token,{kind:'card'}).map(hit=>hit.id).sort(),ab?['algebraic-structures','matrix-product','minimum-spanning-tree','telegraphy','writing-systems']:['algebraic-structures','matrix-product','writing-systems']);
    const definitions=realSearch.search(token,{kind:'term'});
    assert.deepEqual(definitions.map(hit=>hit.id).sort(),(ab?['matrix-product','minimum-spanning-tree-station-labels','local-symbol-writing-systems-4','local-symbol-telegraphy-5','local-symbol-algebraic-structures-3']:['matrix-product','local-symbol-writing-systems-5','local-symbol-algebraic-structures-4']).sort());
    assert.equal(definitions.find(hit=>hit.id==='matrix-product').href,'#index/matrix-product/search/'+token);
    assert.deepEqual(realSearch.search(token,{kind:'area'}).map(hit=>hit.id).sort(),(ab?['structures:algebraic-rules','structures:linear-algebra','computation:graphs-and-networks','computation:algorithms']:['structures:algebraic-rules','structures:linear-algebra','computation:graphs-and-networks']).sort());
  }
});

test('a unit letter and a locally declared parameter keep separate meanings and useful links',()=>{
  const scoped=MathIndex.create({cards:realCards,stories:[{slug:'vector',variables:[{key:'x',symbol:'x',unit:'m'}]}]});
  const all=Search.create({cards:realCards,index:scoped});
  assert.deepEqual(scoped.search('m').find(entry=>entry.id==='variable').usedBy.map(card=>card.slug),['function-composition']);
  const destinations=all.search('m',{kind:'card'}).map(hit=>hit.id);
  assert.ok(destinations.includes('vector'),'Metre units find the card actually declaring them');
  assert.ok(destinations.includes('function-composition'),'The parameter m retains its own card');
});

function fixture(){
  const listeners=new Map(),input={value:'',getAttribute:()=>null},results={innerHTML:'',hidden:true},outside=new Map();
  const host={innerHTML:'',querySelector:selector=>selector==='[data-search-input]'?input:results,querySelectorAll:()=>[],contains:target=>target===input,addEventListener(name,fn){listeners.set(name,fn);},removeEventListener(name,fn){if(listeners.get(name)===fn)listeners.delete(name);}};
  return{host,listeners,input,results,outside};
}

test('header search keeps its input, opens all results on Enter and removes its outside listener',t=>{
  const f=fixture(),previous=globalThis.document;globalThis.document={addEventListener:(name,fn)=>f.outside.set(name,fn),removeEventListener:(name,fn)=>{if(f.outside.get(name)===fn)f.outside.delete(name);}};
  t.after(()=>{if(previous===undefined)delete globalThis.document;else globalThis.document=previous;});
  const opened=[],view=model.mount(f.host,{compact:true,onOpen:query=>opened.push(query)}),input=f.input;
  input.value='δ';f.listeners.get('input')({target:input});assert.equal(f.results.hidden,false);assert.equal(f.input,input);assert.match(f.results.innerHTML,/Lowercase delta/);
  f.listeners.get('keydown')({target:input,key:'Enter',preventDefault(){}});assert.deepEqual(opened,['δ']);assert.equal(f.results.hidden,true);
  f.listeners.get('focusin')({target:input});assert.equal(f.results.hidden,false);
  f.outside.get('pointerdown')({target:{}});assert.equal(f.results.hidden,true);
  f.listeners.get('focusin')({target:input});
  input.focus=()=>f.listeners.get('focusin')({target:input});
  f.listeners.get('keydown')({target:{tagName:'A'},key:'Escape',preventDefault(){}});assert.equal(f.results.hidden,true,'Escape also dismisses results after keyboard focus enters a link');
  f.listeners.get('focusin')({target:input});f.listeners.get('focusout')({relatedTarget:{}});assert.equal(f.results.hidden,true);
  view.destroy();assert.equal(f.listeners.size,0);assert.equal(f.outside.size,0);view.destroy();
});
