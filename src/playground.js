/* Interaction layer: the mathematical models and SVG renderers remain independent. */
(function (root, factory) {
  'use strict';
  const api = factory(typeof module === 'object' && module.exports ? require('./experiment-panel.js') : root.AtlasExperimentPanel);
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasPlayground = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (ExperimentPanel) {
  'use strict';
  const escape = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const format = (v, options) => globalThis.AtlasReadableValues.format(v, options);
  function copyViewData(value,active=new Set()){
    if(value===null||typeof value==='string'||typeof value==='boolean'||typeof value==='number'&&Number.isFinite(value))return value;
    if(!value||typeof value!=='object')throw new TypeError('View state must contain finite, ordinary data.');
    const prototype=Object.getPrototypeOf(value);
    if(!Array.isArray(value)&&prototype!==null&&Object.getPrototypeOf(prototype)!==null)throw new TypeError('View state must use plain records.');
    if(active.has(value))throw new TypeError('View state cannot contain cycles.');
    active.add(value);const result=Array.isArray(value)?[]:{};
    for(const key of Reflect.ownKeys(value)){
      if(Array.isArray(value)&&key==='length')continue;
      if(typeof key!=='string'||['__proto__','prototype','constructor'].includes(key))throw new TypeError('Unsafe view state key.');
      const descriptor=Object.getOwnPropertyDescriptor(value,key);
      if(!Object.hasOwn(descriptor,'value')||!descriptor.enumerable)throw new TypeError('View state cannot contain accessors or hidden fields.');
      result[key]=copyViewData(descriptor.value,active);
    }
    active.delete(value);return result;
  }
  // A tool may narrow a declared replay, never change its parameter or bounds.
  function resolveReplay(module,parameters,request){
    try{
      const declared=copyViewData(module?.replay),path=copyViewData(request===undefined?declared:request);
      if(!declared||!path||Array.isArray(path)||Object.keys(path).some(key=>!['key','from','to','mode'].includes(key)))return null;
      if(path.key!==declared.key||path.mode!=='once'||declared.mode!=='once'||!Number.isFinite(path.from)||!Number.isFinite(path.to)||path.from>=path.to||path.from<declared.from||path.to>declared.to)return null;
      if(!module.controls?.some(control=>control.key===path.key&&control.type!=='select'))return null;
      for(const value of [path.from,path.to]){
        const candidate={...parameters,[path.key]:value},checked=module.validateParams(candidate);
        if(!checked?.valid||checked.parameters?.[path.key]!==value)return null;
      }
      return {key:path.key,from:path.from,to:path.to,mode:'once'};
    }catch{return null;}
  }
  function moduleFor(id){const entry=globalThis.AtlasModules?.get(id);if(!entry)throw new RangeError('Unknown playground module: '+id);return entry;}
  function controlMarkup(field,p,slot){
    const id=slot+'-'+field.key,label=field.label+(field.unit?' · '+field.unit:''),value=p[field.key];
    if(field.type==='select')return '<div class="control full"><label class="fine" for="'+escape(id)+'">'+escape(label)+'</label><select id="'+escape(id)+'" data-param="'+escape(field.key)+'">'+field.options.map(option=>'<option value="'+escape(option.value)+'" '+(value===option.value?'selected':'')+'>'+escape(option.label)+'</option>').join('')+'</select></div>';
    const step=field.discrete===true&&Number.isFinite(field.step)?field.step:'any';
    const bounds=Number.isFinite(field.min)&&Number.isFinite(field.max)?' min="'+field.min+'" max="'+field.max+'"':'';
    return '<div class="control"><div class="control-top"><label for="'+escape(id)+'">'+escape(label)+'</label><input id="'+escape(id)+'" type="number" data-param="'+escape(field.key)+'" value="'+escape(value)+'"'+bounds+' step="'+step+'" aria-label="'+escape(label)+' numeric value"></div>'+(bounds?'<input type="range" data-param="'+escape(field.key)+'"'+bounds+' step="'+step+'" value="'+escape(value)+'" aria-label="'+escape(label)+' slider">':'')+'</div>';
  }
  function markup(id,parameters,options={}){
    const module=moduleFor(id),p=parameters||module.defaults(),slot=options.slot||id;
    let controls=module.controls.filter(field=>!field.group).map(field=>controlMarkup(field,p,slot)).join('');
    for(const group of new Set(module.controls.map(field=>field.group).filter(Boolean)))controls+='<details><summary>'+escape(group)+'</summary>'+module.controls.filter(field=>field.group===group).map(field=>controlMarkup(field,p,slot)).join('')+'</details>';
    if(module.presets?.length)controls+='<div class="preset-buttons full">'+module.presets.map(preset=>'<button class="button secondary small" data-preset="'+escape(preset.id)+'">'+escape(preset.label)+'</button>').join('')+'</div>';
    const intro=module.controls.length?'<p class="eyebrow">YOU’RE IN CONTROL</p><h3>Pull a thread.</h3><p>Drag a slider or enter a precise value.</p>':'<p class="eyebrow">LOOK CLOSER</p><h3>Inspect the model.</h3><p>Explore the views or pin a comparison.</p>';
    return '<div class="panel lab" data-slot="'+escape(slot)+'" data-slug="'+escape(id)+'"><div class="lab-header"><div class="lab-title"><strong>The visual playground</strong><span class="lab-subtitle">'+(module.controls.length?'Change one thing. Follow what happens.':'Look closely. Explore another perspective.')+'</span></div><button class="button secondary small" data-reset>Reset</button></div><div class="lab-body"><div class="lab-visual"><div class="lab-surface"></div><details class="numeric-detail"><summary>Inspect the numbers &amp; tables</summary><div class="output"></div></details></div><div class="lab-controls"><div class="control-intro">'+intro+'</div>'+controls+'<button class="button full" data-capture>'+escape(options.captureLabel||'Keep experiment')+' ↗</button></div></div><div class="domain"><strong>Setting.</strong> '+escape(module.setting||module.title)+'<br>'+escape(module.limits||'Use this module’s declared parameter ranges.')+'</div></div>';
  }
  // Preserve SVG elements between updates so geometry transitions and particle phases continue.
  function reconcile(current, next, options = {}) {
    if (current.nodeType !== next.nodeType || current.nodeName !== next.nodeName) {
      current.replaceWith(next.cloneNode(true)); return;
    }
    if (current.nodeType === 3) { if (!options.preserveText && current.nodeValue !== next.nodeValue) current.nodeValue = next.nodeValue; return; }
    if (current.nodeType !== 1) return;
    const preserveOpen=current.nodeName==='DETAILS'&&next.nodeName==='DETAILS'&&current.namespaceURI==='http://www.w3.org/1999/xhtml'&&next.namespaceURI==='http://www.w3.org/1999/xhtml'&&next.hasAttribute('data-preserve-open');
    for (const attr of Array.from(current.attributes)) if (!next.hasAttribute(attr.name)) {
      if(preserveOpen&&attr.name==='open')continue;
      // StoryLinks owns this state. Keep it on a semantic SVG mark so the
      // next paint does not remove and reapply its highlight on every frame.
      if(attr.name==='data-story-active'&&current.namespaceURI==='http://www.w3.org/2000/svg'&&next.hasAttribute('data-story-part'))continue;
      current.removeAttribute(attr.name);
    }
    for (const attr of Array.from(next.attributes)) if (!(preserveOpen&&attr.name==='open')&&current.getAttribute(attr.name) !== attr.value) current.setAttribute(attr.name, attr.value);
    let i = 0;
    while (i < next.childNodes.length || i < current.childNodes.length) {
      const a = current.childNodes[i], b = next.childNodes[i];
      if (!b) { a.remove(); continue; }
      if (!a) current.append(b.cloneNode(true)); else reconcile(a, b, options);
      i++;
    }
  }
  function updateScene(container, html, options = {}) {
    const focused=container.contains(document.activeElement)?document.activeElement.closest?.('[data-drag-param]')?.dataset.dragParam:null;
    const next = document.createElement('div'); next.innerHTML = html;
    // A worked example already specifies precision, significant zeros and
    // typeset mathematics. Only live numeric labels use the moving formatter.
    if (options.formatText && !next.firstElementChild?.classList?.contains('guided-concept')) {
      const formatNodes = node => { if (node.nodeType === 3) node.nodeValue = options.formatText(node.nodeValue); else for (const child of node.childNodes) formatNodes(child); };
      formatNodes(next);
    }
    // On first paint the prepared nodes can move straight into the empty host.
    // Subsequent updates reconcile in place to preserve focus and drag handles.
    if(container.nodeName==='DIV'&&!container.firstChild&&container.replaceChildren){
      container.replaceChildren(...next.childNodes);
      return;
    }
    for(const attr of container.attributes)next.setAttribute(attr.name,attr.value);
    reconcile(container, next, options);
    // reconcile() compares attributes too; keep the container's structural class.
    if(focused){const handle=container.querySelector('[data-drag-param="'+focused+'"]');if(handle&&handle!==document.activeElement)handle.focus({preventScroll:true});}
  }

  // Closed disclosures can retain layout boxes in Chromium. Their descendants
  // are still excluded from native Tab order, as are disabled and inert fields.
  function focusTargets(root) {
    return Array.from(root.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex]')).filter(element=>{
      if(element.tabIndex<0||element.matches(':disabled')||element.closest('[hidden],[inert]')||!element.getClientRects().length)return false;
      for(let parent=element.parentElement;parent;parent=parent.parentElement){
        if(parent.tagName==='DETAILS'&&!parent.open){
          const summary=Array.from(parent.children).find(child=>child.tagName==='SUMMARY');
          if(!summary?.contains(element))return false;
        }
      }
      return !['hidden','collapse'].includes(getComputedStyle(element).visibility);
    });
  }

  function mount(root, options) {
    const {slug, parameters:p, onChange, onCapture}=options,module=moduleFor(slug);
    const M={evaluate:(_id,parameters)=>module.evaluate(parameters),defaults:()=>module.defaults()};
    const I=globalThis.AtlasSceneInput, Motion=globalThis.AtlasMotion, Readable=globalThis.AtlasReadableValues;
    const instance=globalThis.AtlasModules.createInstance(slug,{slot:root.dataset.slot});
    const parameterKeys=new Set(Object.keys(module.defaults()));
    const renderNumeric=options.renderNumeric||((host,parameters)=>{const result=module.evaluate(parameters);host.innerHTML='<p>'+escape(module.title)+' · '+escape(Readable.format(result.output,{settled:true}))+'</p><dl>'+Object.entries(parameters).map(([key,value])=>'<dt>'+escape(key)+'</dt><dd>'+escape(typeof value==='number'?Readable.format(value,{settled:true}):value)+'</dd>').join('')+'</dl>';});
    const surface=root.querySelector('.lab-surface'), selected=module.sweeps.map(field=>[field.key,field.label,field.min,field.max,field.direction||1]), stories=module.experiments||[];
    const compactMedia=matchMedia('(max-width:600px)');
    const reducedMedia=matchMedia('(prefers-reduced-motion:reduce)');
    let view=module.defaultView, explicitView=false, camera=.65, restoringView=false,replayPath=null;
    let pinned=null, playing=false, pausedMode=false, frame=0, last=0, direction=1, speed=1, disposed=false, interacting=false;
    let sweep=selected.find(field=>field[0]===module.primarySweep)||selected[0], lastAnnounced=0, selectedStory=stories[0], prediction=null, phase='ready', storyPath=null, scalePath=null, lessonElapsed=0, sweepPosition=null;
    let experimentBackup=null,transferRevealed=false,transferOpen=false,experimentNotice='';
    let focused=false, focusReturn=null, originalOverflow='', inertElements=[], focusAttributes=[];
    surface.innerHTML=`<div class="visual-toolbar"><div class="view-switch" role="group" aria-label="Visualization mode">${module.views.map(item=>'<button type="button" data-view="'+escape(item.id)+'">'+escape(item.label)+'</button>').join('')}</div><button type="button" class="focus-toggle" aria-expanded="false" aria-label="Expand playground">⤢ Focus</button></div><div class="studio-metadata"><span class="scale-chip">${module.presentationKind==='guided'?'Guided reasoning':'Linked to your expression'}</span><span class="interaction-hint">${escape(module.interactionHint||'Grab a glowing handle · arrow keys work too')}</span></div><div class="visual-stage"></div><div class="camera-control"><label>Rotate the view <input type="range" min="0.15" max="1" step=".01" value=".65" aria-label="Spatial viewing angle"></label><span>Same values. Another perspective.</span></div><div class="lab-transport"><button class="button motion-toggle" type="button" aria-pressed="false">▶ Animate</button><label class="sweep-label">Vary <select class="sweep-select" aria-label="Variable to animate">`+selected.map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')+`</select></label><label class="speed-label"><span class="sr-only">Animation speed</span><select class="speed-select" aria-label="Animation speed"><option value="0.5">½×</option><option value="1" selected>1×</option><option value="2">2×</option></select></label><button class="button secondary pin-toggle" type="button" aria-pressed="false">◎ Pin comparison</button></div><div class="timeline"><div><span class="timeline-label">Scrub the input</span><output class="timeline-value" aria-live="off"></output></div><input type="range" min="0" max="100" step=".1" value="0" aria-label="Scrub the experiment"></div><div class="journey-status" hidden></div><div class="live-readout"></div><p class="lab-insight"></p><details class="model-data"><summary>Read the model as data</summary><p class="model-data-status"></p><div class="model-data-content"></div></details><section class="experiment-deck" aria-label="Guided experiments"><div class="deck-heading"><div><p class="eyebrow">FOLLOW A QUESTION</p><h3>What do you think will happen?</h3></div><span>Predict. Play. Notice.</span></div><div class="story-tabs" role="group" aria-label="Choose an experiment">`+stories.map((story,i)=>'<button type="button" data-story="'+story.id+'" aria-pressed="'+(i===0)+'"><span>0'+(i+1)+'</span>'+escape(story.title)+'</button>').join('')+`</div><div class="story-content"></div></section><p class="sr-only lab-status" role="status" aria-live="polite"></p>`;
    const stage=surface.querySelector('.visual-stage'), playButton=surface.querySelector('.motion-toggle'), pinButton=surface.querySelector('.pin-toggle');
    const numeric=root.querySelector('.output'), timeline=surface.querySelector('.timeline input'), storyContent=surface.querySelector('.story-content');
    // A static module has views and results, without inventing an input to animate.
    if(!selected.length){
      for(const selector of ['.motion-toggle','.sweep-label','.speed-label','.timeline']){const node=surface.querySelector(selector);node.hidden=true;node.style.display='none';}
      for(const selector of ['.motion-toggle','.sweep-select','.speed-select','.timeline input'])surface.querySelector(selector).disabled=true;
    }
    if(!module.controls.length){const hint=surface.querySelector('.interaction-hint');hint.hidden=true;hint.style.display='none';}
    let displayed={...p}, motionPhase=0, pendingAnnounce=false, readoutExpression='', referenceKey='', referenceValue,semanticKeys=[];
    const textPacer=Readable.createPacer(), numericScratch=document.createElement('div');let inspector=null;
    const dataDetails=surface.querySelector('.model-data'),dataContent=surface.querySelector('.model-data-content'),dataStatus=surface.querySelector('.model-data-status');let dataKey='',dataAvailable=false;
    if(!globalThis.AtlasModelData)dataDetails.hidden=true;
    function paintData(resting){
      if(!dataDetails.open||!globalThis.AtlasModelData)return;
      if(!resting){Readable.writeText(dataStatus,'Readings held while the shape moves. Pause or release the control to update the table.');return;}
      const key=JSON.stringify(displayed);
      if(key!==dataKey){const data=globalThis.AtlasModelData.sample(module,displayed);dataAvailable=data.valid;updateScene(dataContent,globalThis.AtlasModelData.markup(data));dataKey=key;}
      Readable.writeText(dataStatus,dataAvailable?'Settled readings. The highlighted row is the current input.':'Choose supported inputs to read a table.');
    }
    const activeView=()=>module.views.find(item=>item.id===view);
    const usesInspector=()=>!!inspector&&activeView()?.inspector!==false;
    const follower=Motion.createFollower({initial:p,reducedMotion:()=>reducedMedia.matches,
      canInterpolate:(from,to)=>module.canInterpolate?module.canInterpolate(from,to):module.evaluate(from).valid&&module.evaluate(to).valid,
      onFrame:(values,state)=>{displayed=values;motionPhase+=state.dt/1000;paint(state.settled);}});
    root.dataset.motion='paused';

    function legalValue(key,value){
      const control=module.controls.find(item=>item.key===key),range=module.sweeps.find(item=>item.key===key);
      if(!(range?.discrete||control?.discrete))return value;
      const min=range?.min??control.min,max=range?.max??control.max,step=range?.step??control.step;
      if(!Number.isFinite(step)||step<=0)return value;
      const last=min+Math.floor((max-min)/step)*step;
      const snapped=Math.min(last,Math.max(min,min+Math.round((value-min)/step)*step));
      const checked=module.validateParams({...p,[key]:snapped});
      return checked.valid?checked.parameters[key]:p[key];
    }
    function reference() {
      const peers=options.peerParameters?options.peerParameters():[];
      const sources=[displayed,...peers.filter(peer=>peer!==p),...(scalePath?[scalePath.start,scalePath.finish]:[])];
      const shared=options.sharedScale?.()||false;
      const key=JSON.stringify([sources,shared,sweep,scalePath]);
      if(key===referenceKey)return referenceValue;
      referenceKey=key;
      const ranges=shared?selected.map(item=>[item[0],item[2],item[3]]):scalePath?scalePath.sweep?[[scalePath.sweep.key,scalePath.sweep.from,scalePath.sweep.to]]:[]:sweep?[[sweep[0],sweep[2],sweep[3]]]:[];
      const candidates=[...sources,...ranges.flatMap(range=>sources.flatMap(source=>Array.from({length:21},(_,i)=>({...source,[range[0]]:legalValue(range[0],range[1]+(range[2]-range[1])*i/20)}))))];
      surface.querySelector('.scale-chip').textContent=shared?'Shared scale · same topic':scalePath?'Experiment viewing scale':'One scale throughout the change';
      const weight=module.referenceWeight||((_p,result)=>Math.abs(result.output||0));
      // Shared axes sample every sweep for both slots. Score each sample once,
      // retaining the first winner on ties.
      let bestWeight;
      referenceValue=null;
      for(const candidate of candidates){
        const score=weight(candidate,M.evaluate(slug,candidate));
        if(!referenceValue||score>bestWeight){referenceValue=candidate;bestWeight=score;}
      }
      return referenceValue;
    }

    function syncControls(showText=true,settled=true) {
      root.querySelectorAll('[data-param]').forEach(input=>{
        if(document.activeElement===input||input.type==='number'&&!showText)return;
        const value=input.type==='number'?displayed[input.dataset.param]:p[input.dataset.param];
        const next=typeof value==='number'&&Number.isFinite(value)?input.type==='number'?format(value,{settled}).replace(/,/g,'').replace('−','-'):String(value):typeof value==='string'?value:'';
        if(input.value!==next)input.value=next;
      });
      const key=storyPath?.sweep?.key||sweep?.[0];
      let t;
      if(storyPath)t=storyPath.sweep?(p[key]-storyPath.sweep.from)/(storyPath.sweep.to-storyPath.sweep.from):Object.entries(storyPath.finish).every(([name,value])=>p[name]===value)?1:0;
      else if(sweep)t=(p[key]-sweep[2])/(sweep[3]-sweep[2]);
      timeline.value=Number.isFinite(t)?Math.max(0,Math.min(100,t*100)):0;
      surface.querySelector('.timeline-label').textContent=storyPath?'Scrub this experiment':sweep?'Scrub '+sweep[1]:'';
      const inputLabel=module.controls.find(field=>field.key===key)?.label||selected.find(field=>field[0]===key)?.[1]||key;
      if(showText){
        const reading=storyPath&&!storyPath.sweep?(t===1?'After':'Before'):key?inputLabel+' = '+format(displayed[key],{settled}):'';
        Readable.writeText(surface.querySelector('.timeline-value'),reading);
        timeline.setAttribute('aria-valuetext',reading);timeline.setAttribute('aria-label',storyPath?'Scrub this experiment':'Scrub '+inputLabel);
      }
      surface.querySelectorAll('[data-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
      surface.querySelector('.view-switch').setAttribute('aria-label','Visualization mode. '+activeView().label+' selected.');
      surface.querySelector('.sweep-select').value=sweep?.[0]||'';
      surface.querySelector('.camera-control').hidden=!activeView().camera;
      inspectorHost.hidden=!usesInspector();
      // A number field can settle between pointer down and click. Keep the
      // button's text node in place so WebKit can finish the same tap.
      Readable.writeText(pinButton,pinned?'◉ Clear comparison':'◎ Pin comparison');pinButton.setAttribute('aria-pressed',String(!!pinned));
    }
    function readout(result,parameters,settled){
      const f=value=>Readable.format(value,{settled});
      const baseline=pinned?module.evaluate(pinned):null;
      const data=module.readout?module.readout(parameters,result,{view,format:f,baseline}):{expression:(module.expression||module.title)+' → '+f(result.output),stats:[{label:'OUTPUT',value:result.output,note:module.unit||''}],insight:''};
      readoutExpression=module.readout&&typeof data.expression==='string'?data.expression.trim():'';
      let insight=data.insight||'';
      if(result.errors?.length)insight=result.errors.map(error=>error.message).join(' ');
      if(pinned){
        const comparison=result.valid&&baseline?.valid?data.comparison:null;
        const semantic=comparison&&typeof comparison.baselineValue==='string'&&comparison.baselineValue.trim()&&typeof comparison.change==='string'&&comparison.change.trim();
        insight+=' Pinned output: '+(semantic?comparison.baselineValue:f(baseline.output))+'. Change: '+(semantic?comparison.change:f(result.output!=null&&baseline.output!=null?result.output-baseline.output:null))+'.';
      }
      updateScene(surface.querySelector('.live-readout'),'<div class="readout-equation">'+escape(data.expression)+'</div><div class="readout-stats">'+(data.stats||[]).map(stat=>'<div class="readout-stat"><span>'+escape(stat.label)+'</span><strong>'+escape(f(stat.value))+'</strong><small>'+escape(stat.note||'')+'</small></div>').join('')+'</div>');
      Readable.writeText(surface.querySelector('.lab-insight'),insight);
    }
    function paint(settled=true) {
      if(disposed)return;
      const checked=instance.setParameters(displayed),r=checked.valid?instance.evaluate():module.evaluate(displayed),renderer=module.views.find(item=>item.id===view);
      const resting=settled&&!playing&&!interacting, showText=textPacer.take({settled:resting});
      const inspection=usesInspector()?inspector.viewOptions():{};
      const graphPeers=view==='graph'&&typeof options.graphPeers==='function'?options.graphPeers({slug,slot:root.dataset.slot,parameters:{...displayed},result:r,baseline:pinned,view}):undefined;
      const graphReference=reference(),renderContext={id:root.dataset.slot,baseline:pinned,reference:graphReference,compact:compactMedia.matches,camera,...inspection,graphPeers};
      updateScene(stage,(checked.valid?instance.render(view,renderContext):renderer.render(displayed,{...renderContext,view})),{preserveText:!showText,formatText:text=>Readable.formatText(text,{settled:resting})});
      Motion.paintGradients(stage,displayed,motionPhase,reducedMedia.matches);
      if(semanticKeys.length)globalThis.AtlasSemanticLinks.paint(stage,semanticKeys);
      stage.dataset.following=String(!settled);
      root.dataset.motion=playing?'playing':!settled||stage.dataset.dragging?'interacting':'paused';
      if(showText){readout(r,displayed,resting);inspector?.update(displayed,{settled:resting});}syncControls(showText,resting);
      if(showText&&renderNumeric&&(!numeric.hasChildNodes()||numeric.parentElement.open)){
        renderNumeric(numericScratch,displayed);
        updateScene(numeric,numericScratch.innerHTML,{formatText:text=>Readable.formatText(text,{settled:resting})});
      }
      paintData(resting);
      if(pendingAnnounce&&settled&&performance.now()-lastAnnounced>300){surface.querySelector('.lab-status').textContent=readoutExpression?readoutExpression+'.':'Current output '+format(r.output)+'.';lastAnnounced=performance.now();pendingAnnounce=false;}
      // A workspace can add an inert comparison layer after its host paints.
      options.onPaint?.({stage,slug,slot:root.dataset.slot,parameters:{...displayed},result:r,view,camera,baseline:pinned,compact:compactMedia.matches,settled:resting,showText,graphPeers,graphReference});
    }
    function draw(announce=false,notify=true,immediate=false) {
      if(disposed)return;
      pendingAnnounce=pendingAnnounce||announce;
      follower.setTarget(p,{immediate:immediate||!!playing});
      if(notify&&onChange)onChange();
    }
    function experimentTransport(){return {sweepKey:sweep?.[0]??null,speed,direction};}
    function checkedExperimentTransport(input){
      if(!input||Object.keys(input).length!==3||!['sweepKey','speed','direction'].every(key=>Object.hasOwn(input,key))||![.5,1,2].includes(input.speed)||![-1,1].includes(input.direction))throw new TypeError('Unsupported experiment playback controls.');
      const field=selected.find(item=>item[0]===input.sweepKey);
      if(input.sweepKey!==null&&!field)throw new TypeError('The saved animation variable is unavailable.');
      return input;
    }
    function restoreExperimentTransport(input){
      const field=selected.find(item=>item[0]===input.sweepKey);
      if(field){sweep=field;surface.querySelector('.sweep-select').value=field[0];}
      speed=input.speed;direction=input.direction;surface.querySelector('.speed-select').value=String(speed);
    }
    function checkedExperimentParameters(input){
      const candidate=copyViewData(input);
      if(!candidate||Array.isArray(candidate)||Object.keys(candidate).length!==parameterKeys.size||[...parameterKeys].some(key=>!Object.hasOwn(candidate,key)))throw new TypeError('Complete experiment parameters are required.');
      const checked=module.validateParams(candidate);
      if(!checked?.valid||!checked.parameters)throw new TypeError('The experiment inputs are unsupported.');
      return copyViewData(checked.parameters);
    }
    function checkedExperimentBackup(input){
      const backup=copyViewData(input);
      if(!backup||Object.keys(backup).length!==4||!['parameters','viewState','semanticKeys','transport'].every(key=>Object.hasOwn(backup,key)))throw new TypeError('A complete experiment backup is required.');
      backup.parameters=checkedExperimentParameters(backup.parameters);
      const v=backup.viewState;
      if(!v||Array.isArray(v)||Object.keys(v).length!==4||!['view','camera','baseline','inspector'].every(key=>Object.hasOwn(v,key))||!module.views.some(view=>view.id===v.view)||!Number.isFinite(v.camera)||v.camera<.15||v.camera>1)throw new TypeError('The experiment view is unavailable.');
      if(v.baseline!==null)v.baseline=checkedExperimentParameters(v.baseline);
      const inspection=module.validateInspectorState?module.validateInspectorState(v.inspector):{valid:v.inspector===null};
      if(inspection!==true&&!inspection?.valid)throw new TypeError('The experiment inspector is unavailable.');
      if(!Array.isArray(backup.semanticKeys)||backup.semanticKeys.some(key=>typeof key!=='string'))throw new TypeError('Unsupported scene highlights.');
      checkedExperimentTransport(backup.transport);return backup;
    }
    function getExperimentState(){
      if(!selectedStory)return null;
      return copyViewData({version:1,storyId:selectedStory.id,prediction,phase,backup:experimentBackup,transferRevealed,transferOpen,transport:experimentTransport(),semanticKeys,scaleStoryId:scalePath?.id??null});
    }
    function restoreExperimentState(input){
      const invalid=message=>({valid:false,errors:[{field:'experimentState',message}]});
      if(disposed)return invalid('This playground has been removed.');
      if(input===null||input===undefined)return {valid:true,errors:[]};
      let state,story,backup;
      try{
        state=copyViewData(input);
        if(!state||Array.isArray(state)||Object.keys(state).length!==10||state.version!==1||!['version','storyId','prediction','phase','backup','transferRevealed','transferOpen','transport','semanticKeys','scaleStoryId'].every(key=>Object.hasOwn(state,key)))return invalid('Unsupported prediction state.');
        story=stories.find(item=>item.id===state.storyId);
        if(!story||state.prediction!==null&&!story.prediction.some(choice=>choice.id===state.prediction)||!['ready','running','complete','exploring'].includes(state.phase)||typeof state.transferRevealed!=='boolean'||typeof state.transferOpen!=='boolean')return invalid('This prediction is unavailable.');
        if(!Array.isArray(state.semanticKeys)||state.semanticKeys.some(key=>typeof key!=='string')||state.scaleStoryId!==null&&!stories.some(item=>item.id===state.scaleStoryId))return invalid('The saved visual connection is unavailable.');
        backup=state.backup===null?null:checkedExperimentBackup(state.backup);checkedExperimentTransport(state.transport);
      }catch(error){return invalid(error.message);}
      selectedStory=story;prediction=state.prediction;experimentBackup=backup;transferRevealed=state.transferRevealed;transferOpen=state.transferOpen;
      phase=state.phase==='running'?'exploring':state.phase;
      if(phase==='complete'&&Object.keys(story.finish).some(key=>p[key]!==story.finish[key]))phase='exploring';
      storyPath=null;scalePath=stories.find(item=>item.id===state.scaleStoryId)||null;restoreExperimentTransport(state.transport);experimentNotice='';semanticKeys=[...state.semanticKeys];
      paintStory();draw(false,false,true);return {valid:true,errors:[]};
    }
    function openExperiments(){
      if(disposed||!selectedStory)return false;
      const deck=surface.querySelector('.experiment-deck'),fold=deck.closest?.('details.workspace-guided-experiments');if(fold)fold.open=true;
      const target=surface.querySelector('[data-story="'+selectedStory.id+'"]')||deck;
      target.setAttribute('tabindex','0');target.focus({preventScroll:true});deck.scrollIntoView?.({block:'start',behavior:reducedMedia.matches?'auto':'smooth'});return true;
    }
    function permitExperiment(action){
      const permission=options.canRunExperiment?.(action);
      if(permission?.valid===false){experimentNotice=permission.reason||'Disconnect the other experiment before trying this example.';paintStory();Readable.writeText(surface.querySelector('.lab-status'),experimentNotice);return false;}
      experimentNotice='';return true;
    }
    function returnExperiment(){
      if(disposed||!experimentBackup||!permitExperiment('return'))return;
      const backup=experimentBackup;
      try{checkedExperimentBackup(backup);}catch(error){experimentNotice=error.message;paintStory();return;}
      pause(false);const restored=restoreViewState(backup.viewState);
      if(!restored.valid){experimentNotice=restored.errors?.[0]?.message||'Your settings could not be restored.';paintStory();return;}
      Object.assign(p,backup.parameters);semanticKeys=[...backup.semanticKeys];restoreExperimentTransport(backup.transport);
      experimentBackup=null;storyPath=null;scalePath=null;referenceKey='';phase='ready';transferRevealed=false;transferOpen=false;
      paintStory();draw(true,true,true);storyContent.querySelector('.story-run')?.focus({preventScroll:true});
    }
    function paintStory() {
      if(disposed)return;
      const active=storyContent.contains(document.activeElement)?document.activeElement:null;
      const priorFocus=active?.dataset.prediction?'[data-prediction="'+active.dataset.prediction+'"]':active?.classList.contains('story-run')?'.story-run':active?.hasAttribute?.('data-experiment-return')?'[data-experiment-return]':active?.hasAttribute?.('data-transfer-reveal')?'[data-transfer-reveal]':null;
      if(!selectedStory){surface.querySelector('.experiment-deck').hidden=true;return;}
      const story=selectedStory,outcome=(prediction?globalThis.AtlasExperiments?.outcome(slug,story.id,prediction):null)||ExperimentPanel.feedback(story,prediction),complete=phase==='complete';
      const status=surface.querySelector('.journey-status');status.hidden=phase!=='running'&&!complete;
      status.innerHTML='<div><span>'+(complete?'EXPERIMENT COMPLETE':'FOLLOW THE CHANGE')+'</span><strong>'+escape(story.title)+'</strong></div>'+(complete?'<button type="button" class="result-jump">What changed? ↓</button>':'<span class="journey-pulse" aria-hidden="true">●</span>');
      status.querySelector('.result-jump')?.addEventListener('click',()=>{if(disposed)return;const result=storyContent.querySelector('.story-result');if(result){result.focus({preventScroll:true});result.scrollIntoView({block:'center',behavior:reducedMedia.matches?'auto':'smooth'});}});
      storyContent.innerHTML=ExperimentPanel.markup(story,{prediction,phase,hasBackup:!!experimentBackup,transferRevealed,transferOpen,notice:experimentNotice,connectionViewLabel:module.views.find(item=>item.id===story.view)?.label?.replace(/^[^\p{L}\p{N}]+/u,'')},outcome);
      storyContent.querySelectorAll('[data-prediction]').forEach(button=>button.onclick=()=>{if(disposed)return;prediction=button.dataset.prediction;paintStory();});
      storyContent.querySelector('.story-run').onclick=runStory;
      const back=storyContent.querySelector('[data-experiment-return]');if(back)back.onclick=returnExperiment;
      const trace=storyContent.querySelector('[data-challenge-scene]');if(trace)trace.onclick=()=>{
        if(disposed)return;
        const suggested=Array.from(surface.querySelectorAll('[data-view]')).find(button=>button.dataset.view===story.view);if(suggested)suggested.onclick();
        semanticKeys=[...(story.connection?.focus||[])];globalThis.AtlasSemanticLinks.paint(stage,semanticKeys);
        stage.setAttribute('tabindex','-1');stage.focus({preventScroll:true});stage.scrollIntoView({block:'start',behavior:reducedMedia.matches?'auto':'smooth'});
      };
      const transfer=storyContent.querySelector('.challenge-transfer');if(transfer)transfer.ontoggle=()=>{if(!disposed)transferOpen=transfer.open;};
      const reveal=storyContent.querySelector('[data-transfer-reveal]');if(reveal)reveal.onclick=()=>{if(disposed)return;transferRevealed=!transferRevealed;transferOpen=true;paintStory();};
      if(priorFocus)storyContent.querySelector(priorFocus)?.focus({preventScroll:true});
      surface.querySelectorAll('[data-story]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.story===story.id)));
    }
    function pause(announce=true,settle=true) {
      if(playing)pausedMode=playing;playing=false;cancelAnimationFrame(frame);frame=0;root.dataset.motion='paused';
      playButton.textContent='▶ Animate';playButton.setAttribute('aria-pressed','false');if(settle){interacting=false;follower.settle();inspector?.settle?.();}if(announce)draw(true,true,true);
    }
    function manual(clearPath=true,changesMath=true) {
      pause(false,false);pausedMode=false;if(clearPath)storyPath=null;
      if(changesMath&&(phase==='running'||phase==='complete')){phase='exploring';transferRevealed=false;transferOpen=false;paintStory();}
    }
    function applyParameters(patch,settings={}) {
      const invalid=(message,field='parameters')=>({valid:false,parameters:{...p},errors:[{field,message}]});
      if(disposed)return invalid('This playground has been removed.');
      if(!patch||typeof patch!=='object'||Array.isArray(patch))return invalid('Parameters must be a plain object.');
      const prototype=Object.getPrototypeOf(patch);
      if(prototype!==null&&Object.getPrototypeOf(prototype)!==null)return invalid('Parameters must be a plain object.');
      const candidate={...p};
      for(const key of Reflect.ownKeys(patch)){
        if(!parameterKeys.has(key))return invalid('Unknown parameter.',typeof key==='string'?key:'parameters');
        const descriptor=Object.getOwnPropertyDescriptor(patch,key);
        if(!Object.hasOwn(descriptor,'value'))return invalid('Parameter accessors are unsupported.',key);
        const value=descriptor.value;
        if(!(typeof value==='number'?Number.isFinite(value):typeof value==='string'||typeof value==='boolean'))return invalid('A parameter needs a finite number or declared value.',key);
        candidate[key]=value;
      }
      const checked=module.validateParams({...candidate});
      if(!checked.valid)return {valid:false,parameters:{...p},errors:(checked.errors||[]).map(error=>({...error}))};
      const next=checked.parameters;
      if(!next||typeof next!=='object'||Object.keys(next).length!==parameterKeys.size||Object.keys(next).some(key=>!parameterKeys.has(key))||[...parameterKeys].some(key=>!Object.hasOwn(next,key)))return invalid('Validated parameters must preserve the module parameter keys.');
      for(const key of parameterKeys){const value=next[key];if(!(typeof value==='number'?Number.isFinite(value):typeof value==='string'||typeof value==='boolean'))return invalid('A parameter needs a finite number or declared value.',key);}
      // Incoming links use the same display follower as direct edits. Stopping
      // playback must not settle it on every write or bypass readable-value pacing.
      manual();interacting=false;Object.assign(p,next);draw(false,false,settings.immediate===true);
      return {valid:true,parameters:{...p},errors:[]};
    }
    function getViewState(){
      return copyViewData({view,camera,baseline:pinned,inspector:inspector?.getState?.()??null});
    }
    function restoreViewState(input){
      const invalid=message=>({valid:false,errors:[{field:'viewState',message}]});
      if(disposed)return invalid('This playground has been removed.');
      let state,baseline=null,inspection;
      try{
        state=copyViewData(input);
        if(!state||Array.isArray(state)||Object.keys(state).length!==4||!['view','camera','baseline','inspector'].every(key=>Object.hasOwn(state,key)))return invalid('A complete view state is required.');
        if(!module.views.some(item=>item.id===state.view))return invalid('The saved representation is unavailable.');
        if(!Number.isFinite(state.camera)||state.camera<.15||state.camera>1)return invalid('Use a camera angle from 0.15 to 1.');
        if(state.baseline!==null){
          const pin=state.baseline;
          if(!pin||typeof pin!=='object'||Array.isArray(pin)||Object.keys(pin).length!==parameterKeys.size||Object.keys(pin).some(key=>!parameterKeys.has(key))||[...parameterKeys].some(key=>!Object.hasOwn(pin,key)))return invalid('A comparison pin needs the complete declared parameters.');
          const checked=module.validateParams(copyViewData(pin));
          if(!checked?.valid||!checked.parameters)return invalid('The saved comparison pin is invalid.');
          baseline=copyViewData(checked.parameters);
          if(Object.keys(baseline).length!==parameterKeys.size||Object.keys(baseline).some(key=>!parameterKeys.has(key))||[...parameterKeys].some(key=>!Object.hasOwn(baseline,key)))return invalid('Comparison parameters must preserve the module keys.');
        }
        inspection=module.validateInspectorState?module.validateInspectorState(state.inspector):{valid:state.inspector===null,state:null,errors:[]};
        if(inspection!==true&&!inspection?.valid)return invalid(inspection?.errors?.[0]?.message||'The saved inspector settings are unavailable.');
        inspection=copyViewData(inspection===true?state.inspector:inspection.state);
        if(inspection!==null&&typeof inspector?.restoreState!=='function')return invalid('This inspector cannot restore saved settings.');
      }catch(error){return invalid(error.message||'The saved view state is invalid.');}
      if(inspector?.restoreState){
        let previous;
        try{
          previous=inspector.getState?.()??null;restoringView=true;
          const restored=inspector.restoreState(inspection);
          if(!restored?.valid){inspector.restoreState(previous);return invalid(restored?.errors?.[0]?.message||'The inspector settings could not be restored.');}
        }catch(error){try{if(previous!==undefined)inspector.restoreState(previous);}catch(_){}return invalid('The inspector settings could not be restored.');}
        finally{restoringView=false;}
      }
      manual(true,false);interacting=false;scalePath=null;referenceKey='';view=state.view;explicitView=true;camera=state.camera;pinned=baseline;
      surface.querySelector('.camera-control input').value=String(camera);
      draw(false,false,true);
      return {valid:true,errors:[]};
    }
    function startMotion(mode) {
      if(disposed||!sweep&&mode!=='lesson')return;
      follower.setTarget(p,{immediate:true});
      if(sweepPosition===null||pausedMode!==mode)sweepPosition=Number(p[mode==='lesson'?storyPath.sweep.key:mode==='once'?(replayPath||module.replay).key:sweep[0]]);
      playing=mode;pausedMode=false;last=performance.now();root.dataset.motion='playing';
      playButton.textContent='Ⅱ Pause';playButton.setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);
    }
    function runStory() {
      if(disposed||!selectedStory||!permitExperiment('run'))return;
      try{
        checkedExperimentParameters(p);checkedExperimentParameters(selectedStory.start);checkedExperimentParameters(selectedStory.finish);
        const path=selectedStory.sweep;
        if(path&&(!parameterKeys.has(path.key)||!Number.isFinite(path.from)||!Number.isFinite(path.to)||path.from===path.to||!Number.isFinite(path.durationMs)||path.durationMs<=0||selectedStory.start[path.key]!==path.from||selectedStory.finish[path.key]!==path.to))throw new TypeError('This example has an unsupported animation path.');
        if(!experimentBackup)experimentBackup=checkedExperimentBackup({parameters:{...p},viewState:getViewState(),semanticKeys:[...semanticKeys],transport:experimentTransport()});
      }catch{experimentNotice='This example could not start. Check the supported input ranges; your settings have been kept.';paintStory();Readable.writeText(surface.querySelector('.lab-status'),experimentNotice);return;}
      pause(false);pausedMode=false;Object.assign(p,selectedStory.start);pinned={...p};storyPath=selectedStory;scalePath=selectedStory;lessonElapsed=0;sweepPosition=null;transferRevealed=false;transferOpen=false;
      semanticKeys=[...(selectedStory.connection?.focus||[])];
      if(!explicitView||!activeView())view=module.views.some(item=>item.id===selectedStory.view)?selectedStory.view:module.defaultView;
      phase='running';
      if(selectedStory.sweep){
        const field=selected.find(item=>item[0]===selectedStory.sweep.key);
        if(field){sweep=field;surface.querySelector('.sweep-select').value=field[0];}
      }
      if(selectedStory.sweep&&!reducedMedia.matches){paintStory();draw(true,true,true);surface.querySelector('.visual-toolbar').scrollIntoView({block:'start',behavior:'smooth'});startMotion('lesson');playButton.focus({preventScroll:true});}
      else{Object.assign(p,selectedStory.finish);phase='complete';paintStory();draw(true,true,true);}
    }
    function tick(time) {
      if(!playing||disposed)return;if(!root.isConnected){pause(false);return;}
      {
        const elapsed=Math.min(time-last,100)*speed;last=time;
        motionPhase+=elapsed/1000;
        if(playing==='lesson'){
          const path=storyPath.sweep;lessonElapsed+=elapsed;
          const t=Math.min(1,lessonElapsed/path.durationMs), eased=(1-Math.cos(Math.PI*t))/2;
          p[path.key]=legalValue(path.key,path.from+(path.to-path.from)*eased);
          if(t===1){Object.assign(p,storyPath.finish);pause(false);pausedMode=false;phase='complete';paintStory();draw(true,true,true);return;}
        }else if(playing==='once'){
          const path=replayPath||module.replay,t=Math.min(1,(sweepPosition-path.from)/(path.to-path.from)+elapsed/9000);
          sweepPosition=path.from+(path.to-path.from)*t;p[path.key]=legalValue(path.key,sweepPosition);
          if(t===1){pause(false);pausedMode=false;draw(true,true,true);return;}
        }else{
          const [key,,min,max]=sweep;let value=Number.isFinite(sweepPosition)?sweepPosition:min;
          value+=direction*(max-min)*elapsed/9000;
          if(value>=max){value=max;direction=-1;}if(value<=min){value=min;direction=1;}sweepPosition=value;p[key]=legalValue(key,value);
        }
        draw();
      }
      frame=requestAnimationFrame(tick);
    }
    playButton.onclick=()=>{
      if(disposed||!sweep)return;
      if(playing){pause();return;}
      if(pausedMode==='lesson'&&phase==='running'&&storyPath?.sweep){startMotion('lesson');return;}
      if(pausedMode==='free'){startMotion('free');return;}
      if(pausedMode==='once'){startMotion('once');return;}
      manual();scalePath=null;const [key,,min,max]=sweep;if(!Number.isFinite(p[key])||p[key]<min||p[key]>max)p[key]=min;
      direction=sweep[4]||1;startMotion('free');
    };
    surface.querySelector('.sweep-select').onchange=event=>{if(disposed)return;const next=selected.find(item=>item[0]===event.target.value);if(!next)return;manual();scalePath=null;sweep=next;draw();};
    surface.querySelector('.speed-select').onchange=event=>{if(disposed)return;speed=Number(event.target.value);};
    let timelineKeyboard=false;
    timeline.onpointerdown=()=>{if(sweep)interacting=true;};
    timeline.onkeydown=event=>{timelineKeyboard=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key);};
    timeline.onkeyup=()=>{timelineKeyboard=false;interacting=false;follower.settle();};
    timeline.oninput=()=>{
      if(disposed||!sweep)return;
      manual(false);const t=Number(timeline.value)/100;
      if(storyPath){Object.assign(p,storyPath.start);if(storyPath.sweep)p[storyPath.sweep.key]=legalValue(storyPath.sweep.key,storyPath.sweep.from+(storyPath.sweep.to-storyPath.sweep.from)*t);else Object.assign(p,t<.5?storyPath.start:storyPath.finish);}
      else p[sweep[0]]=legalValue(sweep[0],sweep[2]+(sweep[3]-sweep[2])*t);
      draw(true,true,timelineKeyboard);
    };
    timeline.onchange=()=>{interacting=false;follower.settle();};
    surface.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>{
      if(disposed||!module.views.some(item=>item.id===button.dataset.view))return;
      manual(true,false);view=button.dataset.view;explicitView=true;draw();
      surface.querySelector('.lab-status').textContent=activeView().label+' view selected.';
    });
    surface.querySelector('.camera-control input').oninput=event=>{if(disposed)return;camera=Number(event.target.value);draw(false,false);};
    pinButton.onclick=()=>{if(disposed)return;if(!pinned&&!module.validateParams({...p}).valid){Readable.writeText(surface.querySelector('.lab-status'),'Enter supported inputs before pinning a comparison.');return;}follower.settle();pinned=pinned?null:{...p};draw(true,true,true);};
    surface.querySelectorAll('[data-story]').forEach(button=>button.onclick=()=>{if(disposed)return;manual();selectedStory=stories.find(story=>story.id===button.dataset.story);prediction=null;phase='ready';transferRevealed=false;transferOpen=false;experimentNotice='';paintStory();});
    const sceneInput=I.bind(stage,{getValue:key=>p[key],onStart:event=>{manual();interacting=event?.source==='pointer';},onChange:(key,value,event)=>{p[key]=value;draw(false,true,event?.source==='keyboard');},onEnd:()=>{interacting=false;draw(true,true,true);}});
    root.querySelectorAll('[data-param]').forEach(input=>{
      let keyboard=false;
      input.onkeydown=event=>{keyboard=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key);};
      input.onpointerdown=()=>{if(input.type==='range')interacting=true;};
      input.onkeyup=()=>{keyboard=false;interacting=false;follower.settle();};
      input.onchange=()=>{interacting=false;follower.settle();};
      input.oninput=()=>{
        if(disposed)return;
        manual();const key=input.dataset.param;p[key]=input.tagName==='SELECT'?input.value:input.value.trim()===''?NaN:Number(input.value);
        root.querySelectorAll('[data-param="'+key+'"]').forEach(other=>{if(other!==input&&other.type!=='number')other.value=Number.isFinite(p[key])||typeof p[key]==='string'?p[key]:'';});draw(true,true,input.type!=='range'||keyboard);
      };
    });
    root.querySelector('[data-reset]').onclick=()=>{if(disposed)return;manual();scalePath=null;Object.assign(p,M.defaults(slug));pinned=null;phase='ready';paintStory();draw(true,true,true);};
    root.querySelectorAll('[data-preset]').forEach(button=>button.onclick=()=>{
      if(disposed)return;
      manual();const preset=module.presets?.find(item=>item.id===button.dataset.preset);if(preset)Object.assign(p,preset.parameters);draw(true,true,true);
    });
    const focusButton=surface.querySelector('.focus-toggle');
    // Workbench already has a heading. Let its view and action groups
    // share one toolbar, wrapping as groups on narrower screens.
    const header=root.querySelector('.lab-header');
    header?.append?.(focusButton);
    if(options.workspace&&header)surface.querySelector('.visual-toolbar').append(header);
    function setFocus(next,{restoreFocus=true}={}) {
      if(disposed||focused===next)return;focused=next;
      if(next){
        focusReturn=document.activeElement;originalOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
        focusAttributes=['role','aria-modal','aria-label','tabindex'].map(name=>[name,root.getAttribute(name)]);
        root.classList.add('studio-focused');root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Expanded visual playground');
        root.setAttribute('tabindex','-1');
        let element=root;
        while(element.parentElement){for(const sibling of element.parentElement.children)if(sibling!==element){inertElements.push([sibling,sibling.inert]);sibling.inert=true;}element=element.parentElement;if(element===document.body)break;}
      }else{
        root.classList.remove('studio-focused');for(const [name,value] of focusAttributes){if(value===null)root.removeAttribute(name);else root.setAttribute(name,value);}focusAttributes=[];
        document.body.style.overflow=originalOverflow;inertElements.forEach(([element,value])=>element.inert=value);inertElements=[];
      }
      focusButton.textContent=next?'↙ Exit focus':'⤢ Focus';focusButton.setAttribute('aria-expanded',String(next));focusButton.setAttribute('aria-label',next?'Exit expanded playground':'Expand playground');
      if(next)focusButton.focus({preventScroll:true});
      else if(restoreFocus&&focusReturn?.isConnected&&!focusReturn.closest('[inert]')){
        focusReturn.focus();
        // The opener can still have focus when the panel returns to the page.
        if(focusReturn===focusButton)focusButton.scrollIntoView?.({block:'nearest',inline:'nearest'});
      }
      if(!next)focusReturn=null;
    }
    focusButton.onclick=()=>setFocus(!focused);
    const focusKeys=event=>{
      if(!focused)return;if(event.key==='Escape'){event.preventDefault();setFocus(false);return;}
      if(event.key==='Tab'){
        const targets=focusTargets(root);
        const first=targets[0],last=targets[targets.length-1];
        if(!first){event.preventDefault();root.focus({preventScroll:true});}
        else if(!targets.includes(document.activeElement)||event.shiftKey&&document.activeElement===first||!event.shiftKey&&document.activeElement===last){
          event.preventDefault();
          // Let native focus reveal the other end of the scrollable dialog.
          (event.shiftKey?last:first).focus();
        }
      }
    };
    root.addEventListener('keydown',focusKeys);
    root.querySelector('[data-capture]').onclick=()=>{if(disposed)return;pause(false);setFocus(false);onCapture?.();};
    dataDetails.ontoggle=()=>{if(dataDetails.open){pause(false);follower.settle();paintData(true);}};
    numeric.parentElement.ontoggle=()=>{if(numeric.parentElement.open&&renderNumeric){renderNumeric(numericScratch,displayed);updateScene(numeric,numericScratch.innerHTML);}};
    const endRange=()=>{if(interacting){interacting=false;follower.settle();}};
    const resize=()=>draw(),visibility=()=>{if(document.hidden&&(playing||interacting))pause(false);};
    const reducedChanged=()=>{if(disposed||!reducedMedia.matches)return;const wasPlaying=!!playing;pause(false);if(wasPlaying)Readable.writeText(surface.querySelector('.lab-status'),'Animation paused for reduced motion.');};
    compactMedia.addEventListener('change',resize);document.addEventListener('visibilitychange',visibility);document.addEventListener('pointerup',endRange);document.addEventListener('pointercancel',endRange);
    reducedMedia.addEventListener('change',reducedChanged);
    const inspectorHost=document.createElement('div');stage.after(inspectorHost);
    inspector=module.inspector?.(inspectorHost,{readable:Readable,models:M,getParameters:()=>({...p}),reducedMotion:()=>reducedMedia.matches,onViewChange:()=>{if(disposed||restoringView||!usesInspector())return;if(!inspector?.paintView?.(stage))paint(root.dataset.motion==='paused');},onParameters:next=>{if(disposed||restoringView)return;manual();Object.assign(p,next);draw(true,true);},onReplay:request=>{if(disposed||restoringView||!module.replay)return false;const path=resolveReplay(module,p,request);if(!path)return false;manual();replayPath=path;scalePath=null;sweep=selected.find(field=>field[0]===path.key)||selected[0];direction=1;sweepPosition=path.from;Object.assign(p,{[path.key]:reducedMedia.matches?path.to:path.from});draw(true,true,true);if(!reducedMedia.matches)startMotion('once');return true;}});
    if(!inspector)inspectorHost.hidden=true;
    const workspaceMedia=options.workspace?matchMedia('(max-width:760px)'):null;
    let workspaceControls=null,workspaceControlsHome=null;
    function placeWorkspaceControls(){
      if(!workspaceControls||disposed)return;
      const focused=workspaceControls.contains(document.activeElement)?document.activeElement:null;
      if(workspaceMedia.matches)stage.after(workspaceControls);
      else workspaceControlsHome.after(workspaceControls);
      focused?.focus?.({preventScroll:true});
    }
    if(workspaceMedia){
      workspaceControls=root.querySelector('.lab-controls');
      workspaceControlsHome=document.createComment('Module controls stay in this single host.');
      workspaceControls.before(workspaceControlsHome);
      placeWorkspaceControls();workspaceMedia.addEventListener('change',placeWorkspaceControls);
      if(stories.length){
        const deck=surface.querySelector('.experiment-deck'),fold=document.createElement('details'),summary=document.createElement('summary');
        fold.className='workspace-guided-experiments';summary.textContent='Follow a guided experiment';
        deck.before(fold);fold.append(summary,deck);
      }
    }
    root.querySelector('[data-capture]').disabled=typeof onCapture!=='function';
    paintStory();
    // WorkspaceSession restores the validated view synchronously during mount.
    // Let that call paint the requested axes and pin without a default frame.
    if(!options.workspace||!options.deferInitialDraw)draw();
    if(options.initialExperimentState)restoreExperimentState(options.initialExperimentState);
    return {slug,slot:root.dataset.slot,selectQuantities(keys){semanticKeys=Array.isArray(keys)?[...keys]:[];return globalThis.AtlasSemanticLinks.paint(stage,semanticKeys);},getParameters(){return {...p};},applyParameters,getViewState,restoreViewState,getExperimentState,restoreExperimentState,openExperiments,getBaseline(){return pinned;},destroy(){
      if(disposed)return;
      workspaceMedia?.removeEventListener('change',placeWorkspaceControls);
      setFocus(false,{restoreFocus:false});disposed=true;pause(false);
      // A detached control can still receive a queued event or be retained by
      // its caller. Release native handlers as well as delegated listeners.
      root.querySelectorAll('button,input,select,details').forEach(control=>{
        for(const event of ['click','input','change','keydown','keyup','pointerdown','toggle'])control['on'+event]=null;
      });
      dataDetails.ontoggle=null;numeric.parentElement.ontoggle=null;
      inspector?.destroy();instance.destroy();follower.destroy();sceneInput.destroy();root.removeEventListener('keydown',focusKeys);document.removeEventListener('visibilitychange',visibility);document.removeEventListener('pointerup',endRange);document.removeEventListener('pointercancel',endRange);compactMedia.removeEventListener('change',resize);reducedMedia.removeEventListener('change',reducedChanged);
    },pause(){pause();},redraw(){draw(false,false);},refresh(){if(disposed)return;manual();interacting=false;draw(true,true,true);}};
  }
  return Object.freeze({mount,markup,renderInto:updateScene,resolveReplay});
});
