/* Mathematical Expression Atlas: curated content, allowlisted models, private experiments. */
(function () {
'use strict';
const C=globalThis.AtlasCatalog, M=globalThis.AtlasModels, N=globalThis.AtlasNotebook, V=globalThis.AtlasVisuals, P=globalThis.AtlasPlayground, D=globalThis.AtlasModelRegistry, LS=globalThis.AtlasStoryLibrary, L=globalThis.AtlasLifeStory, Modules=globalThis.AtlasModules, WorkspacePanel=globalThis.AtlasWorkspacePanel, WorkspaceStore=globalThis.AtlasWorkspaceStore, WorkspaceRuntime=globalThis.AtlasWorkspaceRuntime, WorkspaceSession=globalThis.AtlasWorkspaceSession, WorkspaceStarters=globalThis.AtlasWorkspaceStarters, WorkspaceOverlay=globalThis.AtlasWorkspaceOverlay, WorkspaceLibrary=globalThis.AtlasWorkspaceLibrary, Previews=globalThis.AtlasCardPreviews, ConceptAtlas=globalThis.AtlasConceptAtlas, AtlasExplorer=globalThis.AtlasExplorer, MathIndex=globalThis.AtlasMathIndex, Search=globalThis.AtlasSearch;
const main=document.getElementById('main');
if(!globalThis.AtlasStructures||!globalThis.AtlasStructureStories||!globalThis.AtlasReasoning||!globalThis.AtlasReasoningStories||!globalThis.AtlasBookFoundations||!globalThis.AtlasBookFoundationStories||!globalThis.AtlasDataIteration||!globalThis.AtlasDataIterationStories||!globalThis.AtlasMathDisplay||!C||!M||!N||!V||!P||!D||!LS||!L||!Modules||!WorkspacePanel||!WorkspaceStore||!WorkspaceRuntime||!WorkspaceSession||!WorkspaceStarters||!WorkspaceOverlay||!WorkspaceLibrary||!Previews||!ConceptAtlas||!AtlasExplorer||!MathIndex||!Search||!globalThis.AtlasExploreCollection||!globalThis.AtlasExploreBrowser||!globalThis.AtlasExploreNavigation||!globalThis.AtlasExploreCard||!globalThis.AtlasLessonNavigation||!globalThis.AtlasNotebookView||!globalThis.AtlasGaps||!globalThis.AtlasGapStories||!globalThis.AtlasLocalChange||!globalThis.AtlasLocalChangeStories||!globalThis.AtlasMathNotation||!globalThis.AtlasCalculusFields||!globalThis.AtlasCalculusFieldStories||!globalThis.AtlasLinearWorkflows||!globalThis.AtlasLinearWorkflowStories||!globalThis.AtlasLinearAlgebra||!globalThis.AtlasLinearAlgebraStories||!globalThis.AtlasModelData||!globalThis.AtlasSemanticLinks||!globalThis.AtlasSymbolBindings||!globalThis.AtlasMotion||!globalThis.AtlasReadableValues||!globalThis.AtlasStoryLinks||!globalThis.AtlasStoryJourney||!globalThis.AtlasCalculationFlow||!globalThis.AtlasDiscovery||!globalThis.AtlasDiscoveryStories||!globalThis.AtlasFrontier||!globalThis.AtlasFrontierStories||!globalThis.AtlasFoundations||!globalThis.AtlasFoundationStories||!globalThis.AtlasSceneInspector||!globalThis.AtlasFractalLens||!globalThis.AtlasChaosTrace||!globalThis.AtlasSpatial||!globalThis.AtlasExperiments||!globalThis.AtlasSceneInput){main.textContent='The application files could not load. Open dist/index.html from the complete ZIP.';return;}
const cards=globalThis.AtlasLearningOrder.order(C.cards);
const bySlug=slug=>cards.find(c=>c.slug===slug);
const atlasData=AtlasExplorer.create({cards:C.cards,sources:C.sources,coverage:C.coverage});
// The expensive source cross-linking belongs to tools/build_math_index.cjs.
if(!globalThis.AtlasMathIndexData){main.textContent='The reference data is missing. Run python tools/build.py, then reopen START_HERE.html.';return;}
if(!globalThis.AtlasFormulaData||globalThis.AtlasFormulaData.formatVersion!==1){main.textContent='Prepared formula data is missing. Run python tools/build.py and reopen the application.';return;}
const mathIndex=MathIndex.hydrate(globalThis.AtlasMathIndexData);
const subjectInventory=globalThis.AtlasSubjectInventory&&globalThis.AtlasSubjectInventoryData?globalThis.AtlasSubjectInventory.create({data:globalThis.AtlasSubjectInventoryData,cards:C.cards}):null;
const searchData=Search.create({cards:C.cards,index:mathIndex,atlas:atlasData,subjects:subjectInventory});
const exploreCollection=globalThis.AtlasExploreCollection.create({cards,areas:atlasData.areas});
const exploreNavigation=globalThis.AtlasExploreNavigation.create({collection:exploreCollection,search:query=>searchData.search(query,{kind:'card',limit:cards.length}).map(hit=>hit.id)});
const headerSearch=searchData.mount(document.querySelector('[data-site-search]'),{compact:true,onOpen:openHeaderSearch,onFollow:followHeaderDestination});
function followHeaderDestination(href){
 if(href!==location.hash){pendingHeaderTarget=href;return;}
 const target=href.startsWith('#search/')?main.querySelector('[data-search-input]'):href.startsWith('#index/')?main.querySelector('[data-index-detail]'):null;
 if(target){target.focus();target.scrollIntoView?.({block:'start'});}
 else{restoreRouteFocus(null,true);document.activeElement?.scrollIntoView?.({block:'start'});}
}
function openHeaderSearch(query){const href='#search/'+encodeURIComponent(query);followHeaderDestination(href);if(location.hash!==href)location.hash=href;}
let storage;try{storage=localStorage;}catch(_){storage=null;}
const notebook=N.createNotebook({storage,models:M,catalog:C});
const savedWorkspaces=WorkspaceStore.createStore({storage,modules:Modules});
const activeStudios=new Set();
let exploreController=null,lastRoutedHash=null,lessonHandoff=null,subjectState=null,searchState=null,pendingHeaderTarget=null,activeLesson=null;
let workspaceSession=null,workspaceReadPacer=null,workspaceLastPaint=null,workspaceOverlayEnabled=true,workspacePeerRevision=0,workspaceLinkRefreshing=false;
let workspaceLinker=null,workspaceLibrary=null,workspaceRuntime=null,selectedWorkspaceId=null,atlasController=null,indexController=null,searchController=null,subjectController=null,notebookController=null;
function clearStudios(){syncWork();if(activeLesson){rememberLesson();states[activeLesson.slug]={...lessonMemory[activeLesson.slug].parameters};activeLesson=null;}headerSearch.close();if(subjectController)subjectState=subjectController.getState();subjectController?.destroy();subjectController=null;indexController?.destroy();indexController=null;if(searchController)searchState=searchController.getState();searchController?.destroy();searchController=null;atlasController?.destroy();atlasController=null;notebookController?.destroy();notebookController=null;workspaceLibrary?.destroy();workspaceLibrary=null;workspaceRuntime=null;workspaceLinker?.destroy();workspaceLinker=null;workspaceSession?.destroy();workspaceSession=null;workspaceLastPaint=null;activeStudios.forEach(studio=>studio.destroy());activeStudios.clear();exploreController=null;lessonHandoff=null;}
let observe=false, capture=null;
const states={},lessonMemory={};let workspaceActiveSlot='work-0';let work=WorkspaceStarters.compositionPair(M);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readable=s=>String(s??'').replace(/\\circ/g,'∘').replace(/\\log_b/g,'logᵦ').replace(/\\ln/g,'ln').replace(/\\ne/g,'≠').replace(/\\approx/g,'≈').replace(/\\to/g,'→').replace(/\\infty/g,'∞').replace(/\\in/g,'∈').replace(/\\quad/g,' ').replace(/\\,/g,' ').replace(/\\iff/g,'⇔').replace(/\\times/g,'×').replace(/\\Delta/g,'Δ').replace(/\\operatorname\{([^}]+)\}/g,'$1');
const e=v=>esc(readable(v));
const fmt=v=>v===null||v===undefined?'Undefined':!Number.isFinite(v)?'Unavailable':V.formatNumber(v);
const getState=s=>states[s]||(states[s]=M.defaults(s));
function message(t,{announce=true}={}){const el=document.getElementById('toast');el.setAttribute('aria-live',announce?'polite':'off');el.textContent=t;el.hidden=false;clearTimeout(message.timer);message.timer=setTimeout(()=>{el.hidden=true;},4000);}
function download(name,text,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function updateCount(){document.getElementById('note-count').textContent=notebook.list().length;}
function math(slug,small=false){
 const markup=globalThis.AtlasFormulaData.bySlug[slug];
 if(typeof markup!=='string')throw new RangeError('Prepared formula unavailable for '+slug);
 if(!small)return markup;
 const end=markup.indexOf('>'),opening=markup.slice(0,end).replace(' display="block"',' display="inline"').replace(' class="tml-display"','').replace(' style="display:block math;"','');
 return opening+markup.slice(end);
}

function mini(slug){return Previews.render(slug,{id:'tile-'+slug,title:bySlug(slug).title});}
function explore(path=[]){clearStudios();main.innerHTML=`<section class="experience-hero"><div class="hero-copy"><p class="eyebrow"><span class="live-dot"></span> A playground for mathematical intuition</p><h1>Don’t just solve it.<br><em>See it happen.</em></h1><p>Stretch a number. Follow its transformation. Watch a small change become something unexpected.</p><p class="hero-support">Mathematics makes more sense when you can feel how it moves.</p><div class="hero-actions"><a class="button" href="#card/function-composition">Enter the playground <span aria-hidden="true">↗</span></a><a class="text-link" href="#atlas">Explore the math atlas ↗</a><a class="text-link" href="#workbench">Open the shared playground →</a></div><div class="hero-footnote"><span>01 — Change an input</span><span>02 — Watch the shape</span><span>03 — Follow your curiosity</span></div></div><div class="hero-studio"><div class="demo-kicker"><span><i class="live-dot"></i> LIVE SKETCH / COMPOSITION</span><span>TRY IT ↓</span></div><div class="demo-equation"></div><div class="demo-scene"></div><div class="demo-control"><label for="demo-x">Move the input <span>x</span></label><input id="demo-x" type="range" min="0" max="4" step=".05" value="2" aria-label="Live sketch input x"><output for="demo-x" id="demo-value">2</output></div><div class="demo-footer"><span>Area grows with the value. See the difference?</span><a href="#card/function-composition" aria-label="Open composition playground">↗</a></div></div></section><div data-explore-browser></div><aside class="explore-note"><span class="symbol" aria-hidden="true">↔</span><div><strong>What changes? What stays the same?</strong><p>Bring ideas into one playground. Switch modules, connect a quantity, and keep what you discover.</p></div><a href="#workbench">Open the workbench →</a></aside><p class="fine">An evolving atlas · ${cards.length} available lessons · ${cards.reduce((sum,card)=>sum+card.examples.length,0)} worked examples. Mathematical review and historical research remain in progress.</p>`;
const demo={...M.defaults('function-composition'),x:2}, ref={...demo,x:4};let demoPhase=0;const demoPacer=globalThis.AtlasReadableValues.createPacer();
const drawDemo=(d,meta={dt:0})=>{demoPhase+=(meta.dt||0)/1000;const settled=meta.settled!==false,showText=demoPacer.take({settled}),reading={settled},Readable=globalThis.AtlasReadableValues;const stage=main.querySelector('.demo-scene');P.renderInto(stage,V.render('function-composition',d,{id:'hero',reference:ref,compact:matchMedia('(max-width:600px)').matches}),{preserveText:!showText,formatText:text=>Readable.formatText(text,reading)});globalThis.AtlasMotion.paintGradients(stage,d,demoPhase,matchMedia('(prefers-reduced-motion: reduce)').matches);const handle=stage.querySelector('[data-drag-param]');if(handle){handle.dataset.dragMin='0';handle.dataset.dragMax='4';handle.dataset.dragStep='.05';handle.setAttribute('aria-valuemin','0');handle.setAttribute('aria-valuemax','4');}if(showText){P.renderInto(main.querySelector('.demo-equation'),'x → 2x + 1 → (2x + 1)² <span>'+(settled?'= ':'≈ ')+Readable.format(M.evaluate('function-composition',d).output,reading)+'</span>');Readable.writeText(document.getElementById('demo-value'),Readable.format(d.x,reading));}};
const demoMotion=globalThis.AtlasMotion.createFollower({initial:demo,onFrame:drawDemo,reducedMotion:()=>matchMedia('(prefers-reduced-motion: reduce)').matches});
document.getElementById('demo-x').step='any';document.getElementById('demo-x').onchange=()=>demoMotion.settle();document.getElementById('demo-x').oninput=ev=>{demo.x=Number(ev.target.value);demoMotion.setTarget(demo);};drawDemo(demo);const demoInput=globalThis.AtlasSceneInput.bind(main.querySelector('.demo-scene'),{getValue:key=>demo[key],onChange:(key,value,meta)=>{demo[key]=value;document.getElementById('demo-x').value=value;demoMotion.setTarget(demo,{immediate:meta?.source==='keyboard'});}});activeStudios.add({destroy(){demoInput.destroy();demoMotion.destroy();}});
mountExploreBrowser(path);}
function mountExploreBrowser(path=[]){
const browser=globalThis.AtlasExploreBrowser.mount(main.querySelector('[data-explore-browser]'),{
 collection:exploreCollection,
 initialState:exploreNavigation.restore(history.state,location.hash)?.state||globalThis.AtlasExploreBrowser.stateFromPath(path),
 search:query=>searchData.search(query,{kind:'card',limit:cards.length}).map(hit=>hit.id),
 renderCard:card=>globalThis.AtlasExploreCard.render(card,{index:cards.indexOf(card)+1,preview:mini(card.slug),summary:LS.forSlug(card.slug)?.summary||card.purpose}),
 onNavigate:navigateExplore
});exploreController=browser;activeStudios.add(browser);
const host=main.querySelector('[data-explore-browser]');host.addEventListener('click',openExploreCard);
activeStudios.add({destroy(){host.removeEventListener('click',openExploreCard);}});
return browser;}

function navigateExplore(_path,state,meta={}){
 const hash=exploreNavigation.hashFor(state),entry=exploreNavigation.browseEntry(history.state,state);
 const deliberate=['section','topic','home'].includes(meta.kind);
 if(deliberate&&hash!==location.hash&&!exploreNavigation.restore(history.state,location.hash)){
  const previous=globalThis.AtlasExploreBrowser.stateFromPath(location.hash.slice(1).split('/').slice(1));
  history.replaceState(exploreNavigation.browseEntry(history.state,previous),'',exploreNavigation.hashFor(previous));
 }
 const push=deliberate&&hash!==location.hash;
 history[push?'pushState':'replaceState'](entry,'',hash);lastRoutedHash=hash;
}
function plainNavigation(event,link){return !event.defaultPrevented&&(event.button===undefined||event.button===0)&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey&&!link.hasAttribute('download')&&(!link.getAttribute('target')||link.getAttribute('target')==='_self');}
function openExploreCard(event){
 const link=event.target.closest('[data-explore-card]');if(!link||!main.contains(link)||!exploreController||!plainNavigation(event,link))return;
 const state=exploreController.getState(),slug=link.dataset.exploreCard,entry=exploreNavigation.lessonEntry(null,state,slug);if(!entry)return;
 event.preventDefault();history.replaceState(exploreNavigation.browseEntry(history.state,state,slug),'',exploreNavigation.hashFor(state));
 history.pushState(entry,'','#card/'+slug);route();
}
function navigateLessonSection(event){
 const link=event.target.closest('a[href]');if(!link||!main.contains(link)||!plainNavigation(event,link))return;
 const current=location.hash.slice(1).split('/'),target=String(link.getAttribute('href')||'').slice(1).split('/');
 if(current[0]!=='card'||link.getAttribute('href')?.[0]!=='#'||target[0]!=='card'||target[1]!==current[1]||!['section','example'].includes(target[2])||!target[3])return;
 const leaf=globalThis.AtlasLessonNavigation.decodeLeaf(target.slice(3).join('/')),card=bySlug(current[1]);
 if(!globalThis.AtlasLessonNavigation.targetFor(card,leaf))return;
 event.preventDefault();
 if(link.getAttribute('href')===location.hash){lessonHandoff?.(leaf);return;}
 const back=exploreNavigation.returnFor(history.state,current[1]);
 history.pushState(back?exploreNavigation.lessonEntry(null,back.state,current[1]):null,'',link.getAttribute('href'));route();
}

function focusLessonSection(id){
 const target=document.getElementById(id)||main.querySelector('#card-title');if(!target)return false;
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});return true;
}
function revealLessonTarget(card,id,openLab,{scroll=true}={}){
 const leaf=globalThis.AtlasLessonNavigation.targetFor(card,id);if(!leaf)return false;
 const target=document.getElementById(leaf);if(!target||!main.contains(target))return false;
 if(leaf==='lab')openLab?.();else if(target.tagName==='DETAILS')target.open=true;
 if(leaf==='vocabulary'){const fold=target.querySelector('details.card-vocabulary');if(fold)fold.open=true;}
 markLessonSection(globalThis.AtlasLessonNavigation.sectionFor(card,leaf));focusLessonSection(leaf);
 if(scroll)target.scrollIntoView({block:'start'});return true;
}
function installLessonHandoff(card,openLab){
 let alive=true;const handoff=(id,options)=>alive&&revealLessonTarget(card,id,openLab,options);lessonHandoff=handoff;
 activeStudios.add({destroy(){alive=false;if(lessonHandoff===handoff)lessonHandoff=null;}});return handoff;
}
function enterLesson(leaf,handoff){
 if(leaf&&handoff(leaf))return;
 if(leaf)message('That section or example is unavailable.');focusLessonSection('card-title');
 if(leaf!==null&&leaf!==undefined){const title=document.getElementById('card-title')||main.querySelector('#card-title');title?.scrollIntoView({block:'start'});}
}
function exploreReturnMarkup(slug){
 const back=exploreNavigation.returnFor(history.state,slug);
 return back?'<a class="breadcrumb" data-explore-return href="'+esc(back.href)+'">← Back to '+esc(back.label)+'</a>':'<a class="breadcrumb" href="#explore">← All ideas</a>';
}
function returnToExplore(event){
 const link=event.target.closest('[data-explore-return]');if(!link||!main.contains(link)||!plainNavigation(event,link))return;
 const parts=location.hash.slice(1).split('/'),back=parts[0]==='card'?exploreNavigation.returnFor(history.state,parts[1]):null;if(!back)return;
 event.preventDefault();history.pushState(exploreNavigation.browseEntry(null,back.state,back.focusSlug),'',back.href);route();
}
function restoreExplorePosition(parts){
 const restored=exploreNavigation.restore(history.state,location.hash);
 if(restored?.focusSlug&&exploreController?.focusCard(restored.focusSlug))return;
 if(restored){const heading=main.querySelector(restored.state.mode==='overview'?'#explore-directory-title':'#explore-results-title');heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'start'});return;}
 if(parts[1]==='browse'||(parts[1]==='section'&&parts[2]==='cards'))main.querySelector('[data-explore-browser]')?.scrollIntoView({block:'start'});
}

function lab(c,p,slot){return P.markup(c.slug,p,{slot});}
function renderOutput(el,c,p){const r=M.evaluate(c.slug,p);let html='';if(r.errors?.length){el.innerHTML='<div class="error">'+r.errors.map(er=>esc(er.message)).join('<br>')+'</div>';return;}
if(D.isDiscovery(c.slug)){const meta=D.specs(c.slug);html='<div class="equation">'+math(c.slug)+'</div><div class="result-grid"><div><span>'+esc(meta.primaryLabel||'Current output')+'</span><strong>'+fmt(r.output)+' '+esc(meta.unit)+'</strong></div></div><p class="lab-summary">'+esc(c.interactive.description)+'</p>';}else if(D.has(c.slug)){html='<div class="equation">'+math(c.slug)+'</div><div class="result-grid"><div><span>Current output</span><strong>'+fmt(r.output)+' '+esc(r.unit)+'</strong></div><div><span>'+(c.slug==='ratio-scale'?'Per portion':c.slug==='linear-model'?'Added water':'Ideal image height')+'</span><strong>'+fmt(c.slug==='ratio-scale'?r.perServing:c.slug==='linear-model'?r.increment:r.height)+' '+esc(r.unit)+'</strong></div></div><p class="lab-summary">'+esc(c.interactive.description)+'</p>';}else if(c.slug==='function-composition'){const fg=p.order==='f_after_g',first=fg?'g':'f',second=fg?'f':'g';html='<div class="equation">'+(fg?'f(g('+fmt(p.x)+'))':'g(f('+fmt(p.x)+'))')+' = '+fmt(r.output)+'</div>'+'<div class="result-grid"><div><span>Intermediate · '+first+'('+fmt(p.x)+')</span><strong>'+fmt(r.intermediate)+'</strong></div><div><span>Composite output</span><strong>'+fmt(r.output)+'</strong><small>Polynomial evaluation</small></div></div><p class="lab-summary">Input '+fmt(p.x)+' passes through '+first+' first, giving '+fmt(r.intermediate)+'. Then '+second+' gives '+fmt(r.output)+'.</p><details><summary class="fine">View both orders as a table</summary><div class="table-wrap"><table><caption class="sr-only">Same input, two composition orders</caption><thead><tr><th>Order</th><th>Intermediate</th><th>Output</th></tr></thead><tbody><tr><td>g → f</td><td>'+fmt(r.both.f_after_g.intermediate)+'</td><td>'+fmt(r.both.f_after_g.output)+'</td></tr><tr><td>f → g</td><td>'+fmt(r.both.g_after_f.intermediate)+'</td><td>'+fmt(r.both.g_after_f.output)+'</td></tr></tbody></table></div></details>';
}else if(c.slug==='real-logarithm'){if(r.output===null||!r.valid){html='<div class="equation">'+math(c.slug)+'</div><div class="error">'+esc(r.message||r.status.replace(/_/g,' '))+' '+(p.base===1?'Every power of 1 is 1, so it cannot invert to give a unique exponent.':'The real logarithm requires a positive argument and a positive base other than 1.')+'</div><p class="lab-summary">No valid graph or previous answer is shown for this input.</p>';}else{html='<div class="equation">log<sub>'+fmt(p.base)+'</sub>('+fmt(p.argument)+') '+(r.exactDisplay!==null?'= '+esc(r.exactDisplay):'≈ '+fmt(r.output))+'</div>'+'<div class="result-grid"><div><span>Exponent y</span><strong>'+(r.exactDisplay!==null?esc(r.exactDisplay):fmt(r.output))+'</strong><small>'+(r.exactDisplay!==null?'Recognized exact identity':'Floating-point approximation')+'</small></div><div><span>Reconstruct x · bʸ</span><strong>'+fmt(r.inverse)+'</strong><small>Numerical inverse check</small></div></div><p class="lab-summary">'+(p.base>1?'Increasing':'Decreasing')+' for this fixed base. Equal ratios in x produce equal differences in the logarithm.</p><details><summary class="fine">Exponent ladder</summary><div class="table-wrap"><table><thead><tr><th>Exponent</th><th>Base to this power</th></tr></thead><tbody>'+[-2,-1,0,1,2,3].map(y=>'<tr><td>'+y+'</td><td>'+fmt(p.base**y)+'</td></tr>').join('')+'</tbody></table></div></details>';}}
else{html='<div class="equation">f(x) = '+({cubic:'x³',linear:'3x + 1',absolute:'|x|'})[p.preset]+'</div>'+'<div class="result-grid"><div><span>Secant · finite quotient</span><strong>'+fmt(r.output)+'</strong><small>'+(p.h===0?'Undefined: division by zero':'h = '+fmt(p.h)+' · finite calculation')+'</small></div><div><span>Analytic derivative at a</span><strong>'+fmt(r.analytic)+'</strong><small>'+(r.analytic===null?'Left slope −1 ≠ right slope +1':'Exact analytic formula evaluated numerically')+'</small></div></div>'+(p.h===0?'<div class="error">At h = 0 the finite quotient is undefined. The analytic derivative is evaluated independently.</div>':'')+(r.analytic===null?'<div class="error">At the absolute-value corner, the one-sided slopes disagree: left −1, right +1. No ordinary two-sided derivative exists.</div>':'')+'<p class="lab-summary">The secant joins (a, f(a)) to (a+h, f(a+h)). The dashed tangent uses an analytic derivative when it exists.</p><details><summary class="fine">Signed-step comparison table</summary><div class="table-wrap"><table><thead><tr><th>h</th><th>Secant</th><th>Analytic</th></tr></thead><tbody>'+[-.1,-.01,0,.01,.1].map(h=>{const v=M.evaluate(c.slug,{...p,h});return '<tr><td>'+h+'</td><td>'+fmt(v.output)+'</td><td>'+fmt(v.analytic)+'</td></tr>';}).join('')+'</tbody></table></div></details>';}
el.innerHTML=html+(r.warnings||[]).map(w=>'<p class="warning">'+esc(typeof w==='string'?w:w.message)+'</p>').join('');}
function wireLab(root,c,p,onChange,options={}){let studio;studio=P.mount(root,{slug:c.slug,parameters:p,onChange:()=>{if(onChange)onChange();if(root.dataset.slot.startsWith('work-'))activeStudios.forEach(other=>{if(other!==studio)other.redraw?.();});},sharedScale:()=>Modules.get(c.slug).shareScale!==false&&root.dataset.slot.startsWith('work-')&&work.filter(w=>w.slug===c.slug).length>1,peerParameters:root.dataset.slot.startsWith('work-')?()=>[...work.filter(w=>w.slug===c.slug).map(w=>w.parameters),...(workspaceSession?workspaceSession.getSlots().filter(slot=>slot.module.id===c.slug).map(slot=>slot.controller.getBaseline()):Array.from(activeStudios).filter(s=>s.slug===c.slug).map(s=>s.getBaseline?.())).filter(Boolean)]:null,onCapture:c.id?()=>openCapture(c,p):undefined,renderNumeric:c.id?(el,params)=>renderOutput(el,c,params):undefined,...options});activeStudios.add(studio);return studio;}
function vocabulary(c){
 const terms=mathIndex.forCard(c.slug),links=terms.map(term=>{const usage=term.usedBy.find(card=>card.slug===c.slug),symbols=[...new Set((usage?.contexts||[]).filter(context=>['grammar','formula','parameter'].includes(context.via)&&term.symbols?.includes(context.token)).map(context=>context.token))];return '<a href="#index/'+encodeURIComponent(term.id)+(symbols.length?'/search/'+encodeURIComponent(symbols[0]):'')+'">'+(symbols.length?'<span>'+esc(symbols.slice(0,2).join(' '))+'</span>':'')+esc(term.title)+'</a>';});
 return '<section id="vocabulary"><details class="card-vocabulary"><summary>Definitions used in this card · '+terms.length+'</summary><div><p>Look up a symbol or a mathematical word, then follow its meaning back to the cards that use it.</p><div class="card-term-links">'+links.join('')+'</div></div></details></section>';
}
function dossier(c){const sources=C.sources.filter(s=>JSON.stringify(c).includes(s.id));return '<div class="dossier"><section id="meaning"><h2>01 / What this lets you express</h2><p>'+esc(c.meaning)+'</p><div class="readable-math">'+math(c.slug)+'</div><h3>The formal setting</h3><p>'+esc(c.definition.setting)+'</p><ul>'+c.definition.conditions.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p class="fine">'+esc(c.definition.domain_notes)+'</p><details><summary class="fine">Definition TeX, signature and review status</summary><pre class="formal-tex">'+esc(c.definition.formal_latex)+'</pre><div class="table-wrap"><table><tbody>'+Object.entries(c.definition.signature).map(([k,v])=>'<tr><th>'+esc(k)+'</th><td>'+e(v)+'</td></tr>').join('')+'</tbody></table></div><p>'+esc(c.definition.proof_status)+'</p></details><h3>Properties and their conditions</h3>'+c.properties.map(p=>'<div class="property"><p><strong>'+e(p.claim)+'</strong></p><p class="fine">Conditions: '+e(p.conditions)+'<br>'+e(p.status)+'</p>'+(p.derivation?'<p>'+globalThis.AtlasMathDisplay.formula(p.derivation)+'</p>':'')+'</div>').join('')+'</section><section id="grammar"><h2>02 / Read the grammar</h2><p>'+esc(c.grammar.pronunciation)+'</p><div class="symbol-list">'+c.grammar.symbols.map((s,i)=>'<button class="symbol-button" data-symbol="'+i+'" aria-pressed="false">'+globalThis.AtlasMathDisplay.formula(s.token,{inline:true})+'</button>').join('')+'</div><div class="inspector" id="symbol-inspector">Select a symbol to inspect its role and input/output type.</div><h3>Formation and scope</h3><p>'+esc(c.grammar.formation_rule)+'</p><p>'+esc(c.grammar.precedence)+'</p><details><summary>Semantic expression outline</summary><p class="fine">'+esc(c.grammar.ast_coverage)+'</p><div class="table-wrap"><table><thead><tr><th>Semantic node</th><th>Role</th><th>Declared type</th></tr></thead><tbody id="ast-body"></tbody></table></div></details><h3>Tempting expressions to inspect</h3>'+c.grammar.parse_errors.map(er=>'<div class="property"><code>'+esc(er.input)+'</code><p class="fine">'+esc(er.status.replace(/_/g,' '))+' · '+esc(er.reason)+'</p></div>').join('')+'</section><section id="examples"><h2>03 / Worked examples <span class="badge">'+c.examples.length+' examples</span></h2><p>Each case has its own conditions, reasoning and limits.</p>'+c.examples.map((ex,i)=>'<details class="example" id="'+esc(ex.id)+'"><summary><span><span class="role">0'+(i+1)+' · '+esc(ex.role.replace(/_/g,' '))+'</span>'+esc(ex.title)+'</span></summary><div class="inside"><p>'+esc(ex.setting)+'</p><h3>Given</h3>'+globalThis.AtlasMathDisplay.inputs(c,ex.inputs)+(c.interactive.mode==='guided'?'':'<h3>Case assumptions</h3><ul>'+ex.assumptions.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ul>')+'<h3>Conditions to check</h3><ul>'+ex.conditions_to_check.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ul><ol class="steps">'+ex.steps.map(s=>'<li><div><code>'+globalThis.AtlasMathDisplay.formula(s.expression)+'</code><br><span class="fine">'+esc(s.reason)+'</span></div></li>').join('')+'</ol><div class="example-result">'+globalThis.AtlasMathDisplay.formula(ex.result.conclusion??ex.result.exact??ex.result.approximate??JSON.stringify(ex.result))+'</div><p>'+esc(ex.interpretation)+'</p><p class="fine"><strong>Independent check.</strong> '+esc(ex.independent_check.method)+' '+esc(ex.independent_check.expected)+'</p><p class="fine"><strong>Limit.</strong> '+esc(ex.limits)+'</p><div class="actions">'+(ex.preset?'<button class="button secondary small" data-example-preset="'+i+'">Load experiment</button>':'<span class="fine">Written example</span>')+'<a class="fine" href="#card/'+c.slug+'/example/'+encodeURIComponent(ex.id)+'">Link to this example</a></div></div></details>').join('')+'<h3>Application mappings</h3>'+c.applications.map(a=>'<div class="property"><strong>'+esc(a.context)+'</strong><p>'+esc(a.mapping)+'</p><p class="fine">'+esc(a.evidence_kind.replace(/_/g,' '))+' · '+esc(a.limitations)+'</p></div>').join('')+'</section><section id="connections"><h2>04 / Find your own connections</h2><label class="observe-toggle"><input type="checkbox" id="observe" '+(observe?'checked':'')+'> Observe first · hide curated explanations</label><p class="fine">Keep a possible connection in your notebook before revealing the proposed relationships.</p><div id="connections-content"></div></section><section id="history"><h2>05 / History and development</h2><span class="badge">'+esc(c.history.status.replace(/_/g,' ').toUpperCase())+'</span><p>'+esc(c.history.reader_text)+'</p>'+c.history.claims.map(h=>'<div class="property"><p class="eyebrow">'+esc(h.claim_kind)+' · '+esc(h.date.start_year)+'</p><p>'+esc(h.statement)+'</p><p class="fine">'+esc(h.evidence_status)+' · '+esc(h.locator)+'<br>'+esc(h.uncertainty)+'</p></div>').join('')+'<h3>Open research strands</h3><ul>'+c.history.research_tasks.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></section><section id="sources"><h2>06 / Sources and editorial status</h2>'+sources.map(s=>'<div class="source">'+(/^https:\/\//.test(s.url)?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+' ↗</a>':'<strong>'+esc(s.title)+'</strong>')+'<p>'+esc(s.locator)+'<br>'+esc(s.verification)+'</p></div>').join('')+'<p class="fine">Draft content · revision '+esc(c.revision)+'. '+(c.interactive.mode==='guided'?'Guided introduction available in this edition.':'Interactive model available in this edition.')+'</p><ul>'+c.review_gaps.filter(g=>!g.toLowerCase().includes('renderer not implemented')).map(g=>'<li>'+esc(g)+'</li>').join('')+'</ul><button class="button secondary small" id="export-card">Export canonical card JSON</button></section></div>';}
function markLessonSection(section){
 const links=Array.from(main.querySelectorAll('[data-lesson-section]'));if(!links.some(link=>link.dataset.lessonSection===section))return;
 links.forEach(link=>{if(link.dataset.lessonSection===section)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
}
function cardPage(slug,leaf){clearStudios();const c=bySlug(slug);if(!c)return missing();const p=getState(slug),story=LS.forSlug(slug),compact=!!story?.presentation?.compact||story?.presentation?.stage==='spatial',labFirst=story?.presentation?.playgroundFirst===true;const labMarkup='<details id="lab" class="card-playground"'+(labFirst?' open':'')+'><summary>'+esc(labFirst?'Interactive sandbox · actions, odds and replay':c.interactive.mode==='guided'?'Open the guide · stages and relationships':'Open the playground · other inputs and views')+'</summary><div data-card-playground></div></details>',storyMarkup=labFirst?'<details id="story" class="companion-story"><summary>Story and formulas · a path to this setup</summary><div class="life-story-host" data-card-story></div></details>':'<section id="story" class="life-story-host"></section>',experience=labFirst?labMarkup+storyMarkup:storyMarkup+labMarkup;main.innerHTML=exploreReturnMarkup(slug)+'<div class="page-head'+(compact?' page-head-compact':'')+'"><div><p class="eyebrow">'+esc(c.branches.join(' / '))+' <span class="badge">DRAFT</span></p><h1 id="card-title" tabindex="-1">'+esc(c.title)+'</h1>'+(compact?'':'<p>'+esc(c.purpose)+'</p>')+'</div>'+(compact?'<details class="card-options"><summary>Card options</summary>':'')+'<div class="actions"><a class="button secondary" href="#atlas/'+atlasData.pathForCard(slug).join('/')+'">Place on map ↗</a><button class="button secondary" id="compare-card">Compare ↔</button><button class="button" id="capture-top">Keep experiment ↗</button></div>'+(compact?'</details>':'')+'</div><div class="card-layout'+(compact?' card-layout-compact':'')+'">'+globalThis.AtlasLessonNavigation.markup(c,{leaf,labFirst})+'<div>'+experience+vocabulary(c)+dossier(c)+'</div></div>';
main.querySelector('[data-explore-return]')?.addEventListener('click',returnToExplore);
main.addEventListener('click',navigateLessonSection);activeStudios.add({destroy(){main.removeEventListener('click',navigateLessonSection);}});
const labFold=document.getElementById('lab');let labStudio=null;function openLab(){if(!labFold.isConnected)return null;if(!labStudio){const saved=lessonMemory[slug],target=labFold.querySelector('[data-card-playground]');target.innerHTML=lab(c,p,'card');labStudio=wireLab(target.querySelector('.lab'),c,p,()=>{rememberLesson();updateAst(c,p);syncSymbol(c,p);});activeLesson={slug,parameters:p,controller:labStudio,host:target.querySelector('.lab')};if(saved?.viewState)labStudio.restoreViewState(saved.viewState);rememberLesson();restoreEditorDraft(activeLesson.host,saved?.draft);}labFold.open=true;return labStudio;}labFold.addEventListener('toggle',()=>{if(!labFold.isConnected)return;if(labFold.open&&!labStudio)openLab();else if(!labFold.open)labStudio?.pause?.();});const handoff=installLessonHandoff(c,openLab);if(!story||labFirst)openLab();if(story){let storyStudio=null;const storyRoot=document.getElementById('story');function mountStory(){if(storyStudio||!storyRoot.isConnected)return;const target=labFirst?storyRoot.querySelector('[data-card-story]'):storyRoot;storyStudio=L.mount(target,{story:labFirst&&M.validateParams(slug,p).valid?(LS.forParameters?.(slug,p)||story):story,sources:C.sources,sourceRefs:c.source_refs,assumptions:c.definition.conditions,onExplore:params=>{Object.assign(p,params);openLab()?.refresh();handoff('lab',{scroll:false});updateAst(c,p);syncSymbol(c,p);document.getElementById('lab').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});},onCapture:params=>openCapture(c,params)});activeStudios.add(storyStudio);}if(labFirst)storyRoot.addEventListener('toggle',()=>{if(!storyRoot.isConnected)return;if(storyRoot.open)mountStory();else storyStudio?.pause?.();});else mountStory();}updateAst(c,p);document.getElementById('capture-top').onclick=()=>openCapture(c,p);document.getElementById('compare-card').onclick=()=>{if(!M.validateParams(slug,p).valid){message('Enter supported values before comparing this experiment.');return;}work=[{slug,parameters:{...p}},{slug,parameters:{...p,...(slug==='function-composition'?{order:p.order==='f_after_g'?'g_after_f':'f_after_g'}:{})}}];location.hash='workbench';};document.getElementById('export-card').onclick=()=>download(c.slug+'.json',JSON.stringify(c,null,2));document.getElementById('observe').onchange=ev=>{observe=ev.target.checked;connections(c);};connections(c);
main.querySelectorAll('[data-symbol]').forEach(b=>b.onclick=()=>{main.querySelectorAll('[data-symbol]').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-pressed','false');});b.classList.add('selected');b.setAttribute('aria-pressed','true');syncSymbol(c,p);});
main.querySelectorAll('[data-example-preset]').forEach(b=>b.onclick=()=>{const ex=c.examples[Number(b.dataset.examplePreset)];const next={...M.defaults(c.slug),...ex.preset};if(M.validateParams(c.slug,next).valid){Object.assign(p,next);cardPage(slug,'lab');}else message('This example is a written case, outside the installed model controls.');});enterLesson(leaf,handoff);}
function syncSymbol(c,p){
 const button=main.querySelector('[data-symbol].selected');if(!button)return;
 const symbol=c.grammar.symbols[Number(button.dataset.symbol)],keys=Modules.symbolKeys(c.slug,symbol.token);
 let count=0;activeStudios.forEach(studio=>{if(studio.slug===c.slug)count+=studio.selectQuantities?.(keys)||0;});
 const reverse=c.slug==='function-composition'&&p.order==='g_after_f',inspector=document.getElementById('symbol-inspector');
 if(inspector)inspector.textContent=symbol.token+' · '+(reverse&&symbol.token==='f'?'inner function in the current numeric order':reverse&&symbol.token==='g'?'outer function in the current numeric order':symbol.role)+' · '+symbol.type+(count?' · Matching scene marks are underlined or outlined.':' · This symbol is explained in the text; no separate scene mark is claimed.');
}
function updateAst(c,p){const body=document.getElementById('ast-body');if(!body)return;const variants=[c.grammar.ast,...(c.grammar.ast_variants||[])],id=c.interactive.expression_variants?.[p.order]||c.interactive.expression_id,ast=variants.find(x=>x.id===id)||c.grammar.ast;if(body.dataset.astId===id)return;body.dataset.astId=id;body.innerHTML=globalThis.AtlasMathDisplay.nodeRows(c,ast);}
function connectionTarget(connection){
 const target=cards.find(card=>card.id===connection.target);
 if(target)return '<a href="#card/'+esc(target.slug)+'">'+esc(target.title)+'</a>';
 const planned=C.coverage.find(item=>item.id===connection.target);
 return '<span>'+esc(planned?.title||connection.target.split(':').at(-1).replace(/[-_]/g,' '))+' · '+(connection.target_status==='external'?'related topic':'planned lesson')+'</span>';
}
function connections(c){
 const el=document.getElementById('connections-content');
 if(observe){el.innerHTML='<button class="button secondary" id="reveal-connections">Reveal curated explanations</button>';document.getElementById('reveal-connections').onclick=()=>{observe=false;document.getElementById('observe').checked=false;connections(c);};return;}
 el.innerHTML=c.prompts.map(prompt=>'<details class="property"><summary>'+esc(prompt.prompt)+'</summary><p>'+esc(prompt.answer)+'</p></details>').join('')+c.connections.map(connection=>
  '<div class="property"><strong>'+esc(connection.type.replace(/_/g,' '))+'</strong><p class="connection-target">'+connectionTarget(connection)+'</p><p>'+esc(connection.reason)+'</p><p class="fine">Conditions: '+esc(connection.conditions)+'</p><details class="connection-review"><summary>Review notes</summary><p class="fine">'+esc(connection.evidence_status.replace(/_/g,' '))+'</p></details></div>'
 ).join('');
}

function workContext(slug){
 const card=bySlug(slug);if(card)return card;
 const module=Modules.get(slug);return {slug,title:module.title,expressive_job:module.jobs||['explore'],definition:{setting:module.setting||module.title,conditions:[module.limits||'Use the declared control ranges.'],signature:module.signature||{output:module.unit||'Declared module output'}},interactive:{limits:[module.limits||'Use the declared control ranges.']},history:{reader_text:'Local module; no historical account is claimed.'}};
}
function workspaceSlots(){return workspaceSession?workspaceSession.getSlots().map((slot,index)=>({...slot,label:index?'B':'A',motion:workspaceSession.getActiveId()===slot.id?main.querySelector('[data-slot="'+slot.id+'"]')?.dataset.motion||'paused':'paused',indicator:main.querySelector('[data-link-badge="'+slot.id+'"]')})):[];}
function captureEditor(module,parameters,controller,previous,host){
 const checked=module.validateParams(parameters),valid=checked.valid&&Object.values(parameters).every(value=>typeof value!=='number'||Number.isFinite(value));
 // Transient editor values are private UI data, never a saved module record.
 const fields=host?Array.from(host.querySelectorAll('input[type="number"][data-param],select[data-param],input[type="checkbox"][data-param]')):[];
 const draft=valid?(host?null:previous?.draft||null):fields.length?fields.map(field=>({key:field.dataset.param,value:field.value,kind:field.tagName==='SELECT'?'select':field.type,checked:field.type==='checkbox'?field.checked:undefined})):previous?.draft||null;
 return{parameters:{...(valid?parameters:previous?.parameters||module.defaults())},viewState:controller.getViewState(),draft};
}
function restoreEditorDraft(host,draft){
 if(!host||!draft)return;
 // Restore finite fields before an unfinished number, using the same path as
 // an ordinary edit. The session itself is always created from valid inputs.
 const rank=item=>item.kind==='select'?0:item.value===''?2:1,ordered=[...draft].sort((a,b)=>rank(a)-rank(b));
 for(const item of ordered){const field=Array.from(host.querySelectorAll('[data-param]')).find(node=>node.dataset.param===item.key&&(node.tagName==='SELECT'||node.type==='number'||node.type==='checkbox'));if(!field)continue;if(field.type==='checkbox')field.checked=item.checked;else field.value=item.value;field.dispatchEvent(new Event('input',{bubbles:true}));if(field.tagName==='SELECT'||field.type==='checkbox')field.dispatchEvent(new Event('change',{bubbles:true}));}
}
function rememberLesson(){
 if(!activeLesson)return;const {slug,parameters,controller,host}=activeLesson;
 lessonMemory[slug]=captureEditor(Modules.get(slug),parameters,controller,lessonMemory[slug],host);
}
function syncWork(){
 if(!workspaceSession)return;
 // Retain ordinary in-memory data before a route destroys the one mounted host.
 // Reading a view includes inspector changes that do not edit any parameter.
 const previous=work;
 work=workspaceSession.getSlots().map((slot,index)=>({slug:slot.module.id,...captureEditor(slot.module,slot.parameters,slot.controller,previous[index]?.slug===slot.module.id?previous[index]:null,main.querySelector('#workspace-playground .lab[data-slot="'+slot.id+'"]'))}));
 const active=workspaceSession.getActiveId();if(active)workspaceActiveSlot=active;
}
function workspaceChanged(index){syncWork();refreshWorkspaceLinks('work-'+index);}
function workspacePeerDisplay(active,peer,painted){
 const state=workspaceLinker?.getState(),connection=state?.connection;
 if(!painted||state?.phase!=='linked'||connection?.sourceSlotId!==active.id||connection?.targetSlotId!==peer.id)return peer;
 const source=active.module.ports.find(port=>port.id===connection.sourcePortId),target=peer.module.ports.find(port=>port.id===connection.targetPortId);
 if(!source||!target||target.direction!=='input'||source.direction==='output'&&!painted.result.valid)return peer;
 const value=source.direction==='input'?painted.parameters[source.key]:painted.result[source.key];
 if(!Number.isFinite(value))return peer;
 const candidate={...peer.parameters,[target.key]:value},checked=peer.module.validateParams(candidate);
 return checked.valid&&checked.parameters?.[target.key]===value?{...peer,parameters:checked.parameters}:peer;
}
function workspaceGraphPeers(frame){
 if(!workspaceSession)return undefined;
 const slots=workspaceSlots(),selected=slots.find(slot=>slot.id===frame.slot&&slot.module.id===frame.slug);
 if(!selected)return undefined;
 const snapshots=[{...frame.parameters}];
 for(const slot of slots.filter(slot=>slot.module.id===frame.slug)){
  snapshots.push({...slot.parameters});
  const baseline=slot.controller.getBaseline();if(baseline)snapshots.push({...baseline});
  if(slot.id!==selected.id){const shown=workspacePeerDisplay(selected,slot,frame);snapshots.push({...shown.parameters});}
 }
 if(frame.baseline)snapshots.push({...frame.baseline});
 return snapshots;
}
function refreshWorkspaceScene(){
 if(!workspaceSession)return;
 if(workspaceLastPaint?.peerRevision!==workspacePeerRevision)workspaceSession.getActiveController()?.redraw();
 paintWorkspace();
}
function refreshWorkspaceLinks(changedSlot){
 const before=workspaceLinker?.getState().phase;
 workspaceLinkRefreshing=true;
 try{workspaceLinker?.refresh(changedSlot);}finally{workspaceLinkRefreshing=false;}
 if(before!==workspaceLinker?.getState().phase)workspacePeerRevision++;
 refreshWorkspaceScene();
}
function paintWorkspace(frame){
 if(!workspaceSession)return;
 const stage=main.querySelector('#workspace-playground .visual-stage');
 // Mounting paints before the session commits its selected slot. Retain that
 // frame only for the actual mounted stage; activation can then share its axes.
 if(frame){if(frame.stage!==stage)return;frame.peerRevision=workspacePeerRevision;workspaceLastPaint=frame;}
 const slots=workspaceSlots(),activeId=workspaceSession.getActiveId(),active=slots.find(slot=>slot.id===activeId),peer=slots.find(slot=>slot.id!==activeId);
 if(!active||!peer||frame&&frame.slot!==activeId)return;
 const painted=workspaceLastPaint?.slot===activeId&&workspaceLastPaint.slug===active.module.id&&workspaceLastPaint.stage===stage?workspaceLastPaint:null;
 const visiblePeer=workspacePeerDisplay(active,peer,painted);
 let overlay={available:false,reason:'Select Graph to see matching curves together.'};
 if(stage){
  const state=active.controller.getViewState(),peerState=peer.controller.getViewState();
  // A graph comparison requests the peer graph without changing its saved view.
  const peerGraph=peer.module.views.some(view=>view.id==='graph')?{...peerState,view:'graph'}:peerState;
  overlay=WorkspaceOverlay.paint(stage,{active:{...active,parameters:painted?.parameters||active.parameters,viewState:state,graphPeers:painted?.graphPeers,graphReference:painted?.graphReference},peer:{...visiblePeer,viewState:peerGraph},enabled:workspaceOverlayEnabled,compact:painted?.compact??matchMedia('(max-width:600px)').matches});
 }
 globalThis.AtlasReadableValues.writeText(main.querySelector('[data-work-intro]'),WorkspaceStarters.comparisonIntro(slots)||'Choose a module to inspect. Its inputs, views and pins stay with it when you switch. Connect a quantity to make one idea change another.');
 const toggle=main.querySelector('[data-work-overlay]'),status=main.querySelector('[data-work-overlay-status]');
 if(toggle){toggle.disabled=!overlay.available;toggle.checked=workspaceOverlayEnabled&&overlay.available;}
 globalThis.AtlasReadableValues.writeText(status,overlay.reason||('Graph '+peer.label+' shares these axes.'));
 main.querySelectorAll('[data-work-active]').forEach(button=>{const pressed=String(button.dataset.workActive===activeId),slot=slots.find(item=>item.id===button.dataset.workActive);if(button.getAttribute('aria-pressed')!==pressed)button.setAttribute('aria-pressed',pressed);const label='Inspect '+slot.label+' · '+slot.module.title;if(button.getAttribute('aria-label')!==label)button.setAttribute('aria-label',label);});
 main.querySelectorAll('[data-work-module]').forEach(node=>{const selected=String(node.dataset.workModule===activeId),overlaid=String(!!overlay.visible&&node.dataset.workModule===peer.id);if(node.dataset.active!==selected)node.dataset.active=selected;if(node.dataset.overlayPeer!==overlaid)node.dataset.overlayPeer=overlaid;});
 globalThis.AtlasReadableValues.writeText(main.querySelector('[data-work-current]'),'Inspecting '+active.label+' · '+active.module.title);
 const resting=painted?.settled??active.motion==='paused';
 if(workspaceReadPacer?.take({settled:resting})){
  for(const slot of slots){
   const result=painted?.slot===slot.id?painted.result:slot.module.evaluate(slot.id===peer.id?visiblePeer.parameters:slot.parameters),port=slot.module.ports.find(port=>port.direction==='output'&&port.key==='output'),unit=port?.unit==='1'?'':port?.unit||'';
   const label=WorkspaceStarters.resultLabel(slot.module.id,slot.parameters);
   const text=slot.module.presentationKind==='guided'?'Stage '+fmt(result.output):result.valid?(label?label+' = ':'')+globalThis.AtlasReadableValues.format(result.output,{settled:resting})+(unit?' '+unit:''):'Outside the model';
   globalThis.AtlasReadableValues.writeText(main.querySelector('[data-work-value="'+slot.id+'"]'),text);
  }
  comparison({[activeId]:painted?.parameters||active.parameters,[peer.id]:visiblePeer.parameters});
 }
}

function applyWorkspaceConfiguration(slots,connection){
 const viewing=workspaceSession?.getActiveId()||workspaceActiveSlot;
 const configuration=slots.map(slot=>({slug:slot.module_id,parameters:{...slot.parameters},viewState:{view:slot.view,camera:slot.camera,baseline:slot.baseline,inspector:slot.inspector}}));workbench(configuration);
 const selected=workspaceSession.activate(viewing);if(!selected.valid)throw new Error(selected.errors?.[0]?.message||'The selected module could not reopen.');
 const restored=workspaceLinker.restoreConnection(connection);if(!restored.restored)throw new Error(restored.error?.reason||'The saved connection could not be restored.');
 // Each slot restores quietly; refresh shared viewing references only after
 // both module pins and the connection are present.
 activeStudios.forEach(studio=>studio.redraw?.());comparison();return{ok:true};
}
function restoreSavedWorkspace(record){
 const libraryOpen=main.querySelector('[data-workspace-details]')?.open,focused=document.activeElement,fromLibrary=!!focused?.closest?.('.workspace-library');
 selectedWorkspaceId=record.id;const result=workspaceRuntime.restore(record);
 if(libraryOpen){const details=main.querySelector('[data-workspace-details]');if(details)details.open=true;}
 if(result.ok){message('Workspace restored in the shared playground. Both modules are paused.');if(fromLibrary)main.querySelector('[data-work-current]')?.focus();}
 else if(result.recovery){
  clearStudios();main.innerHTML='<section class="panel"><h1>The workspace could not reopen.</h1><p>Your previous configuration is available for recovery.</p><button class="button" id="recover-previous-workspace">Download previous workspace</button><p id="workspace-restore-error" role="alert"></p></section>';
  document.getElementById('workspace-restore-error').textContent=result.error;
  document.getElementById('recover-previous-workspace').onclick=()=>{const recovery=WorkspaceStore.createStore({storage:null,modules:Modules}),saved=recovery.add(result.recovery);download('expression-atlas-workspace-recovery.json',saved.ok?recovery.exportBackup():JSON.stringify({kind:'math-atlas-workspace-recovery',workspace:result.recovery}));};
  if(fromLibrary)document.getElementById('recover-previous-workspace').focus();
 }else{message(result.error||'The workspace could not be restored.');if(fromLibrary&&!focused.isConnected)main.querySelector('[data-work-current]')?.focus();}
 return result;
}
function workbench(configuration){
 clearStudios();if(configuration)work=configuration;const drafts=work.map(item=>item.draft?{slug:item.slug,fields:item.draft}:null);workspaceReadPacer=globalThis.AtlasReadableValues.createPacer();workspacePeerRevision=0;workspaceLinkRefreshing=false;
 const choices=Modules.list();
 main.innerHTML='<div class="page-head"><div><p class="eyebrow">A place to connect ideas</p><h1>One shared playground.</h1><p data-work-intro>Choose a module to inspect. Its inputs, views and pins stay with it when you switch. Connect a quantity to make one idea change another.</p></div></div><section class="work-shared" aria-label="Shared mathematical playground"><div class="work-modules" role="group" aria-label="Modules in this playground">'+work.map((w,i)=>'<section class="work-module" data-work-module="work-'+i+'"><div class="work-top"><label for="choose-'+i+'">MODULE '+(i?'B':'A')+'</label><select class="work-select" id="choose-'+i+'">'+choices.map(module=>'<option value="'+module.id+'" '+(w.slug===module.id?'selected':'')+'>'+esc(module.title)+'</option>').join('')+'</select></div><div class="work-module-bottom"><button class="button secondary small" type="button" data-work-active="work-'+i+'" aria-controls="workspace-playground" aria-pressed="false">Inspect '+(i?'B':'A')+'</button><output data-work-value="work-'+i+'" aria-live="off" aria-label="Module '+(i?'B':'A')+' current result"></output></div><div class="work-link-badge" data-link-badge="work-'+i+'" hidden></div></section>').join('')+'</div><div class="work-shared-heading"><p id="workspace-selection-status" tabindex="-1" data-work-current></p><label><input type="checkbox" data-work-overlay checked> Show matching graphs together</label></div><p class="fine work-overlay-status" data-work-overlay-status></p><div id="workspace-playground"></div></section><section class="workspace-actions" aria-label="Save and connect modules">'+WorkspaceLibrary.markup()+WorkspacePanel.markup()+'</section><details class="comparison"><summary>Compare the structure</summary><div id="comparison-content"></div></details>';
 workspaceSession=WorkspaceSession.create({modules:Modules,slots:work.map((item,index)=>({id:'work-'+index,module_id:item.slug,parameters:item.parameters,...(item.viewState?{viewState:item.viewState}:{})})),mount:slot=>{
  const host=main.querySelector('#workspace-playground'),card=workContext(slot.module.id);workspaceLastPaint=null;host.innerHTML=lab(card,slot.parameters,slot.id);
  const studio=wireLab(host.querySelector('.lab'),card,slot.parameters,()=>workspaceChanged(Number(slot.id.slice(-1))),{workspace:true,graphPeers:workspaceGraphPeers,onPaint:frame=>paintWorkspace(frame)}),destroy=studio.destroy.bind(studio);
  studio.destroy=()=>{activeStudios.delete(studio);destroy();};return studio;
 },onChange:(id,reason)=>{syncWork();if(id!==workspaceSession.getActiveId()&&['parameters','replace','view'].includes(reason))workspacePeerRevision++;if(workspaceLinkRefreshing)paintWorkspace();else refreshWorkspaceScene();}});
 function restoreDraft(id){const index=Number(id.slice(-1)),draft=drafts[index];drafts[index]=null;if(!draft||workspaceSession.getSlots()[index].module.id!==draft.slug)return;restoreEditorDraft(main.querySelector('#workspace-playground .lab[data-slot="'+id+'"]'),draft.fields);}
 const initial=workspaceSession.activate(workspaceActiveSlot);if(!initial.valid)throw new Error(initial.errors?.[0]?.message||'The shared playground could not open.');
 main.querySelectorAll('[data-work-active]').forEach(button=>button.onclick=()=>{
  const result=workspaceSession.activate(button.dataset.workActive);if(result.valid)restoreDraft(button.dataset.workActive);if(!result.valid)message(result.errors?.[0]?.message||'This module could not open.');
  syncWork();refreshWorkspaceLinks();
 });
 work.forEach((_,i)=>document.getElementById('choose-'+i).onchange=event=>replaceWorkPanel(i,event.target.value));
 main.querySelector('[data-work-overlay]').onchange=event=>{workspaceOverlayEnabled=event.target.checked;paintWorkspace();};
 workspaceLinker=WorkspacePanel.mount(main,{getSlots:workspaceSlots,onChange:()=>{workspacePeerRevision++;refreshWorkspaceScene();}});
 workspaceRuntime=WorkspaceRuntime.create({modules:Modules,getSlots:workspaceSlots,getConnection:()=>workspaceLinker.getState().connection,replace:applyWorkspaceConfiguration});
 workspaceLibrary=WorkspaceLibrary.mount(main,{store:savedWorkspaces,capture:()=>workspaceRuntime.capture(),onRestore:restoreSavedWorkspace,download,onMessage:text=>message(text,{announce:false}),selectedId:selectedWorkspaceId});restoreDraft(workspaceActiveSlot);paintWorkspace();
}
function replaceWorkPanel(index,slug){
 const changed=workspaceSession?.replaceModule('work-'+index,slug);if(!changed?.valid){message(changed?.errors?.[0]?.message||'This module could not open.');document.getElementById('choose-'+index).value=work[index].slug;return;}
 syncWork();refreshWorkspaceLinks();
}

function comparison(shown={}){const el=document.getElementById('comparison-content');if(!el)return;const [a,b]=work.map((item,index)=>({...item,parameters:shown['work-'+index]||item.parameters})),ca=workContext(a.slug),cb=workContext(b.slug),ra=Modules.get(a.slug).evaluate(a.parameters),rb=Modules.get(b.slug).evaluate(b.parameters);let text='';if(a.slug==='function-composition'&&b.slug===a.slug){const same=['a','b','c','m','n','x'].every(k=>a.parameters[k]===b.parameters[k]);text='<p class="lab-summary">'+(same?'Same input and function parameters. '+(a.parameters.order!==b.parameters.order?'Different operation orders. ':'Same operation order. '):'Input or function parameters also differ. ')+'Output A − output B = '+(ra.valid&&rb.valid?fmt(ra.output-rb.output):'unavailable')+'. '+(same&&a.parameters.order!==b.parameters.order&&ra.valid&&rb.valid&&ra.output!==rb.output?'This input is a counterexample to equality of these two composites.':'Matching sampled outputs alone do not establish equality of functions.')+'</p>';}
P.renderInto(el,text+'<div class="table-wrap"><table><thead><tr><th>Structure</th><th>Experiment A</th><th>Experiment B</th></tr></thead><tbody>'+[['Expressive job',ca.expressive_job.join(', '),cb.expressive_job.join(', ')],['Setting',ca.definition.setting,cb.definition.setting],['Input/output types',Object.entries(ca.definition.signature).map(([k,v])=>k+': '+v).join('; '),Object.entries(cb.definition.signature).map(([k,v])=>k+': '+v).join('; ')],['Conditions',ca.definition.conditions.join(' '),cb.definition.conditions.join(' ')],['Current output',fmt(ra.output),fmt(rb.output)],['Model limit',ca.interactive.limits[0],cb.interactive.limits[0]],['History',ca.history.reader_text,cb.history.reader_text]].map(row=>'<tr><th>'+esc(row[0])+'</th><td>'+e(row[1])+'</td><td>'+e(row[2])+'</td></tr>').join('')+'</tbody></table></div><p class="fine">Juxtaposition can suggest a question. It does not certify equivalence, a shared cause or a historical relationship.</p>');}
function openCapture(c,p){activeStudios.forEach(studio=>studio.pause?.());const r=M.evaluate(c.slug,p);if(!M.validateParams(c.slug,p).valid){message('Enter finite, supported parameters before capturing.');return;}capture={card:c,parameters:{...p}};document.getElementById('capture-context').textContent=c.title+' · '+c.revision+' · current model state will be preserved, including undefined outputs.';document.getElementById('note-text').value='';document.getElementById('capture-error').textContent='';document.getElementById('connection-target').innerHTML='<option value="">No specific card</option>'+cards.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.title)+'</option>').join('');['mapping','preserved','counterexample','unresolved'].forEach(k=>document.getElementById('connection-'+k).value='');document.querySelector('.connection-fields').open=false;document.getElementById('capture-dialog').showModal();document.getElementById('note-text').focus();}
function notebookPage(){notebookController=globalThis.AtlasNotebookView.mount(main,{notebook,cards,download,onReopen:reopen,onChange:updateCount,onMessage:text=>message(text,{announce:false})});}
function reopen(id){const note=notebook.get(id),snapshot=note?.snapshot,compatibility=notebook.compatibility(note);if(!snapshot||!compatibility.replayable){message(compatibility.reason||'This experiment cannot replay in the installed release.');return;}const card=cards.find(item=>item.id===snapshot.card_id);states[card.slug]={...snapshot.parameters};if(lessonMemory[card.slug])lessonMemory[card.slug]={...lessonMemory[card.slug],parameters:{...snapshot.parameters},draft:null};location.hash='card/'+card.slug+'/section/lab';}
function indexPage(path=[]){clearStudios();let query='',entryId;try{if(path[0]==='search')query=decodeURIComponent(path.slice(1).join('/'));else{entryId=path[0]?decodeURIComponent(path[0]):undefined;if(path[1]==='search')query=decodeURIComponent(path.slice(2).join('/'));}}catch(_){}if(!path.length)entryId='addition';indexController=mathIndex.mount(main,{query,entryId,onNavigate:state=>history.replaceState(null,'','#index/'+(state.entryId?encodeURIComponent(state.entryId)+(state.query?'/search/'+encodeURIComponent(state.query):''):'search/'+encodeURIComponent(state.query||'')))});}
function searchPage(path=[]){clearStudios();let query='';try{query=decodeURIComponent(path.join('/'));}catch(_){}searchController=searchData.mount(main,{query,kind:searchState?.query===query?searchState.kind:'all',onNavigate:value=>history.replaceState(null,'','#search/'+encodeURIComponent(value))});main.querySelector('[data-search-input]')?.focus({preventScroll:true});}
function atlasPage(path){clearStudios();atlasController=atlasData.mount(main,{path,onNavigate:next=>{const hash='#atlas'+(next.length?'/'+next.map(encodeURIComponent).join('/') :'');if(location.hash!==hash)history.pushState(null,'',hash);}});}

function subjectsPage(path=[]){clearStudios();if(!subjectInventory){missing();return;}let selected='';try{selected=decodeURIComponent(path.join('/'));}catch(_){}subjectController=subjectInventory.mount(main,{...subjectState,selected,onChange:state=>history.replaceState(null,'','#subjects'+(state.selected?'/'+encodeURIComponent(state.selected):''))});}
function onExplorePopState(){if(location.hash===lastRoutedHash&&/^#explore(?:\/|$)/.test(location.hash))route();}
function missing(){main.innerHTML='<div class="empty"><h1>This idea is not available yet.</h1><p>Browse the available ideas, including functions, limits, accumulation, chaos and fractals.</p><a href="#explore" class="button">Back to available ideas</a></div>';}
function reuseLessonRoute(parts){
 const before=String(lastRoutedHash||'').slice(1).split('/');
 if(parts[0]!=='card'||before[0]!=='card'||parts[1]!==before[1]||!lessonHandoff)return false;
 const card=bySlug(parts[1]),raw=parts[2]?parts.slice(3).join('/'):null;
 if(!card||parts[2]&&!['section','example'].includes(parts[2]))return false;
 const leaf=raw===null?null:globalThis.AtlasLessonNavigation.decodeLeaf(raw);
 if(raw!==null&&!globalThis.AtlasLessonNavigation.targetFor(card,leaf))return false;
 headerSearch.close();activeStudios.forEach(studio=>studio.pause?.());
 enterLesson(leaf,lessonHandoff);return true;
}
function restoreRouteFocus(previous,force=false){
 // Explicit lesson/Explore handoffs own their focus. Supply a fallback only
 // when navigation removed the focused content and left the document body.
 if(!force&&(!previous||previous.isConnected!==false))return;
 const current=document.activeElement;if(!force&&current&&current!==document.body&&current.isConnected!==false)return;
 const target=Array.from(main.querySelectorAll('h1')).find(heading=>heading.getClientRects().length&&!heading.closest('[hidden],[inert]'))||main;target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
}
function route(){const fromHeader=pendingHeaderTarget===location.hash;pendingHeaderTarget=null;const dialog=document.getElementById('capture-dialog');if(dialog?.open)dialog.close();capture=null;const previous=document.activeElement,parts=location.hash.slice(1).split('/');if(reuseLessonRoute(parts)){lastRoutedHash=location.hash;return;}clearStudios();lastRoutedHash=location.hash;const page=parts[0]||'explore';main.replaceChildren();document.querySelectorAll('[data-nav]').forEach(a=>a.setAttribute('aria-current',a.dataset.nav===(page==='card'?'explore':page)?'page':'false'));updateCount();if(page==='explore'){explore(parts.slice(1));}else if(page==='subjects')subjectsPage(parts.slice(1));else if(page==='atlas')atlasPage(parts.slice(1));else if(page==='index')indexPage(parts.slice(1));else if(page==='search')searchPage(parts.slice(1));else if(page==='card'){const raw=parts[2]?parts.slice(3).join('/'):null,leaf=raw===null?null:globalThis.AtlasLessonNavigation.decodeLeaf(raw);cardPage(parts[1],leaf);if(raw!==null&&leaf===null)window.scrollTo(0,0);}else if(page==='workbench')workbench();else if(page==='notebook')notebookPage();else missing();if(page==='index'||page==='search'||!parts[2])window.scrollTo(0,0);if(page==='explore')restoreExplorePosition(parts);document.title=(page==='card'?(bySlug(parts[1])?.title||'Unavailable idea'):page.charAt(0).toUpperCase()+page.slice(1))+' · Expression Atlas';restoreRouteFocus(previous,fromHeader&&!main.contains(document.activeElement));}
document.getElementById('cancel-capture').onclick=()=>document.getElementById('capture-dialog').close();document.getElementById('capture-form').onsubmit=ev=>{ev.preventDefault();if(!capture)return;const target=document.getElementById('connection-target').value;const values=['mapping','preserved','counterexample','unresolved'].map(k=>document.getElementById('connection-'+k).value);const connection=target||values.some(Boolean)?{target_card_id:target||null,role_mapping:values[0],preserved_features:values[1],counterexample_attempt:values[2],unresolved_conditions:values[3]}:undefined;const result=notebook.add({...capture,...(connection?{connection}:{}),text:document.getElementById('note-text').value.trim()||'Experiment snapshot without a written observation.',status:document.getElementById('note-status').value});if(result.ok){document.getElementById('capture-dialog').close();updateCount();message(result.warning||'Experiment saved. Export a notebook backup to keep a durable copy.');}else document.getElementById('capture-error').textContent=result.error||'The note could not be saved.';};
document.querySelector('.skip').onclick=ev=>{ev.preventDefault();main.focus();main.scrollIntoView();};window.addEventListener('hashchange',route);window.addEventListener('popstate',onExplorePopState);route();
})();
