(function(root,factory){
  'use strict';
  const api=factory(root.AtlasModels||(typeof require==='function'?require('./models.js'):null),root.AtlasStoryScenes||(typeof require==='function'?require('./story-scenes.js'):null),root.AtlasReadableValues||(typeof require==='function'?require('./readable-values.js'):null));
  if(typeof module==='object'&&module.exports)module.exports=api;
  root.AtlasLifeStory=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(M,Scenes,ReadableCore){
  'use strict';
  const clamp=v=>Math.max(0,Math.min(1,v));
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const format=v=>typeof v==='number'?(Number.isFinite(v)?Number(v.toPrecision(6)).toLocaleString('en-US',{maximumFractionDigits:20}):'Unavailable'):String(v??'Unavailable');
  function discreteValues(story,values){
    const next={...values};
    for(const variable of story.variables||[])if(variable.discrete&&Object.hasOwn(next,variable.key)&&Number.isFinite(next[variable.key])){
      const step=Number.isFinite(variable.step)&&variable.step>0?variable.step:1,origin=Number.isFinite(variable.min)?variable.min:0;
      const snapped=origin+Math.round((next[variable.key]-origin)/step)*step;
      next[variable.key]=Math.max(variable.min,Math.min(variable.max,snapped));
      if(next[variable.key]===0)next[variable.key]=0;
    }
    return next;
  }
  function playbackEnd(timeline,base){
    const limit=timeline.maxKey&&base[timeline.maxKey];
    return Number.isFinite(limit)?Math.min(timeline.to,limit):timeline.to;
  }
  function parametersAt(story,progress,base=story.parameters){
    const t=clamp(Number.isFinite(progress)?progress:0),s=story.timeline,end=playbackEnd(s,base);
    return discreteValues(story,{...base,[s.key]:t===1?end:t===0?s.from:s.from+(end-s.from)*t});
  }
  // Open explorations can reuse the model's categorical inputs. A fixed
  // question keeps its authored conditions, and trial events stay in replay.
  function storyChoices(story,controls=globalThis.AtlasModules?.get(story.slug)?.controls||[]){
    const authored=story.choices||[];
    if(story.goal?.kind!=='exploration')return authored;
    return authored.concat(controls.filter(c=>c.type==='select'&&c.group!=='Trial and replay'&&
      typeof story.parameters[c.key]==='string'&&!authored.some(a=>a.key===c.key)));
  }
  // Playback completion is separate from reaching an authored question's
  // settings. Exploration is explicit so a static, numerical conclusion from
  // an older question is never reused as feedback for arbitrary inputs.
  function goalState(story,parameters,values){
    if(story.presentation?.guided)return {kind:'guided',reached:parameters.stage===3};
    if(values?.valid===false)return {kind:'unavailable',reached:false};
    const goal=story.goal,target=goal?.parameters||story.parameters;
    if(goal?.kind==='exploration')return {kind:'exploration',reached:false};
    if(goal?.requiresPositive&&!(parameters[goal.requiresPositive]>0))return {kind:'unavailable',reached:false};
    const keys=story.goalKeys||Object.keys(target);
    return {kind:'target',reached:keys.length>0&&keys.every(key=>typeof target[key]==='number'?Number.isFinite(parameters[key])&&Math.abs(parameters[key]-target[key])<=1e-9:parameters[key]===target[key])};
  }
  // Companion stories use the chosen game setup, including its fixed inputs.
  function storyForSettings(story,values,library=globalThis.AtlasStoryLibrary){
    if(!story?.presentation?.playgroundFirst||!values||!M.validateParams(story.slug,values).valid)return story;
    return library?.forParameters?.(story.slug,values)||story;
  }
  function validInputs(story,candidate){
    if(!candidate||typeof candidate!=='object'||Array.isArray(candidate))return false;
    const keys=Object.keys(story.parameters);
    if(Object.keys(candidate).length!==keys.length||keys.some(key=>!Object.hasOwn(candidate,key)))return false;
    return story.variables.every(v=>Number.isFinite(candidate[v.key])&&candidate[v.key]>=v.min&&candidate[v.key]<=v.max)&&M.validateParams(story.slug,candidate).valid;
  }
  // A model may permit choices or fixed inputs that change the story's meaning.
  function canReplayStory(story,values,library){
    if(!story||!validInputs(story,values))return false;
    const resolved=storyForSettings(story,values,library),choices=storyChoices(resolved);
    return Object.keys(resolved.parameters).every(key=>{
      if(resolved.variables.some(v=>v.key===key))return true;
      const choice=choices.find(c=>c.key===key);
      return choice?choice.options.some(option=>option.value===values[key]):values[key]===resolved.parameters[key];
    });
  }
  function initialParameters(story,candidate){
    return validInputs(story,candidate)?{...candidate}:parametersAt(story,0);
  }
  function formatTemplate(template,values,options={}){
    if(!options.math||!ReadableCore)return String(template).replace(/\{\{([A-Za-z][A-Za-z0-9_]*)\}\}/g,(_,key)=>format(Object.hasOwn(values,key)?values[key]:undefined));
    const parts=templateParts(template),result=[];
    parts.forEach((part,i)=>{
      if(Object.hasOwn(part,'text'))result.push(ReadableCore.mathLiteral(part.text));
      else{
        const hasPrefix=Object.hasOwn(parts[i-1]||{},'text'),term=ReadableCore.mathTerm(Object.hasOwn(values,part.key)?values[part.key]:undefined,{settled:true,...options,prefix:hasPrefix?result.at(-1):'',precededByValue:i>1});
        if(hasPrefix)result[result.length-1]=term.prefix;
        result.push(term.text);
      }
    });
    return result.join('');
  }
  function templateParts(template){
    const parts=[];let start=0;
    for(const match of String(template).matchAll(/\{\{([A-Za-z][A-Za-z0-9_]*)\}\}/g)){
      if(match.index>start)parts.push({text:String(template).slice(start,match.index)});
      parts.push({key:match[1]});start=match.index+match[0].length;
    }
    if(start<String(template).length)parts.push({text:String(template).slice(start)});
    return parts;
  }
  function tokenRole(slug,key,variableKey){
    if(key===variableKey)return 'input';
    if(['amount','initial','baseServings','perServing','base'].includes(key))return 'reference';
    if(['intermediate','side','factor','increment','position','fa'].includes(key)||slug==='derivative'&&key==='output')return 'intermediate';
    return 'output';
  }
  // Preserve definitions and identities; only a final numerical evaluation is approximate.
  function formulaLiteral(text,nextRole,moving){return moving&&['intermediate','output'].includes(nextRole)?text.replace(/=\s*$/,value=>value.replace('=','≈')):text;}
  function presentation(story){
    const compact=!!story.presentation?.compact;
    return Object.freeze({compact,sceneReadout:compact&&story.presentation?.sceneReadout!==false,sceneControl:!compact,stepNavigation:!compact,timeline:!compact,replay:!compact});
  }
  function compactScene(width){return Number.isFinite(width)&&width>0&&width<480;}
  function sceneWidthChanged(story,previous,width){
    // Only spatial projections depend on the exact width within a layout.
    return compactScene(previous)!==compactScene(width)||(story.presentation?.stage==='spatial'&&Math.abs(width-previous)>1);
  }
  function sceneOptions(story,width){return {view:story.presentation?.stage==='spatial'?'spatial':story.view||'geometry',compact:compactScene(width),sceneControl:presentation(story).sceneControl,...(story.presentation?.stage==='spatial'?{storyStage:'spatial',stageReference:story.parameters,...(Number.isFinite(width)&&width>0?{storyWidth:width}:{})}:{})};}
  function markup(story,params,references='',assumptions=story.assumptions||[]){
    const policy=presentation(story),compact=policy.compact,guided=!!story.presentation?.guided;
    const goalId='life-goal-'+esc(story.slug);
    const given=story.scene==='recipe'?'<span class="life-given">'+esc(format(params.baseServings))+' portions use '+esc(format(params.amount))+' g of flour. </span>':'';
    const question=guided?'<h3 class="life-question" data-case-question hidden></h3>':
      story.question===story.title?'':'<h3 class="life-question" id="'+goalId+'">'+given+esc(story.question)+'</h3>';
    const steps='<ol class="life-steps">'+story.steps.map((s,i)=>'<li><button type="button" data-step="'+i+'" aria-label="Show step '+(i+1)+': '+esc(s.title)+'"><span class="life-step-number">0'+(i+1)+'</span><strong>'+esc(s.title)+'</strong><span aria-hidden="true">↗</span></button><p data-body="'+i+'"></p><div class="life-formula" data-formula="'+i+'"></div></li>').join('')+'</ol>';
    const answer='<div class="life-answer" aria-live="off">'+(compact?'':'<span class="life-answer-value"></span>')+'<span class="life-answer-note"></span></div>';
    const worked=compact?'<details class="life-work"><summary>'+esc(story.presentation?.workLabel||'Follow the calculation')+'</summary>'+steps+(guided?answer:'')+'</details>':steps+answer;
    const variables=story.variables.map((v,i)=>'<label class="life-variable">'+esc(v.label)+' <span><b data-variable-value="'+esc(v.key)+'"></b> '+(guided?'of 3':esc(v.unit))+'</span><input type="range" data-story-param="'+esc(v.key)+'" min="'+v.min+'" max="'+v.max+'" step="'+(v.discrete?esc(v.step||1):'any')+'" value="'+params[v.key]+'" aria-label="'+esc(v.label)+'"'+(!guided&&i===0?' aria-describedby="'+goalId+'"':'')+'></label>').join('');
    const choices=storyChoices(story).map(choice=>'<label class="life-choice">'+esc(choice.label)+'<select data-story-choice="'+esc(choice.key)+'">'+choice.options.map(option=>'<option value="'+esc(option.value)+'" '+(params[choice.key]===option.value?'selected':'')+'>'+esc(option.label)+'</option>').join('')+'</select></label>').join('');
    const stageControls=story.presentation?.stage==='spatial'?'<label class="life-camera">Viewing angle <input type="range" min="0" max="100" step="1" value="65" data-stage-camera aria-label="Viewing angle, changes the view only"><span>Turn the view; mathematical values stay fixed.</span></label>':'';
    const heading='<div class="life-heading"><p class="eyebrow">'+esc(story.presentation?.eyebrow||'A REAL-WORLD STORY · TRY IT AS YOU READ')+'</p><h2'+(!guided&&!question?' id="'+goalId+'"':'')+'>'+esc(story.title)+'</h2></div>';
    const introduction='<p class="life-context">'+esc(story.context)+'</p>'+(guided?'<div class="guided-case-context"><strong data-case-title></strong><p data-case-given></p></div>':'')+question;
    const reasoning=worked+'<details class="life-assumptions"><summary>'+esc(guided?'Conditions behind the general rule':'What this story assumes')+'</summary>'+(compact?'':'<p class="life-summary">'+esc(story.summary)+'</p>')+'<ul>'+assumptions.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ul><p class="fine">'+esc(guided?'Some worked cases intentionally change a condition. Check the selected givens and reasoning before applying the general rule.':'An illustrative scenario with chosen values.')+'</p><p class="fine">References for the underlying rules:<br>'+references+'</p></details>';
    const stage='<div class="life-stage-wrap"><div class="life-stage-header"><span><i class="live-dot"></i> '+esc(story.eyebrow)+'</span><span data-running>READY TO PLAY</span></div><div class="life-scene"></div>'+(policy.sceneReadout?'<p class="sr-only life-current-reading">'+(guided?'Current explanation stage: ':'Current result: ')+'<span data-result></span></p>':'<div class="life-readout"><span data-input></span><strong data-result></strong></div>')+'</div>';
    const controls='<div class="life-controls">'+stageControls+'<div class="life-playback"><button class="button" type="button" data-play>'+(story.presentation?.playLabel||(compact?'Play change':'Play whole story'))+' <span aria-hidden="true">▶</span></button>'+(policy.replay?'<button class="button secondary" type="button" data-replay>Start again ↺</button>':'')+(policy.timeline?'<span data-progress>0%</span>':'')+'</div>'+(policy.timeline?'<label class="life-timeline-label">Story timeline<input type="range" min="0" max="1" step="any" value="0" data-timeline aria-label="Story timeline"></label>':'')+(compact&&!guided?answer:'')+'<p class="life-hint">'+esc(story.presentation?.controlHint||'Drag to follow the highlighted variable. Tap a colored value in the explanation to find its mark in the scene.')+'</p><div class="life-actions"><button class="text-link" type="button" data-explore>Explore these values in the playground ↓</button><button class="text-link" type="button" data-keep>Keep this moment ↗</button></div></div>';
    const view='<div class="life-view"><div class="life-inputs">'+choices+variables+'</div>'+stage+controls+'</div>';
    // Put the first slider ahead of the worked steps in keyboard order, too.
    const layout='<div class="life-prompt">'+introduction+'</div>'+view+'<div class="life-copy">'+reasoning+'</div>';
    return heading+'<div class="life-layout">'+layout+'</div>';
  }
  function mount(host,options){
    const story=options.story,slug=story.slug,timeline=story.timeline,variable=story.variables.find(v=>v.key===timeline.key),params=initialParameters(story,options.initialParameters);
    const controlBounds=Object.fromEntries(story.variables.map(({key,min,max,step})=>[key,{min,max,step}]));
    const P=globalThis.AtlasPlayground,Motion=globalThis.AtlasMotion,Input=globalThis.AtlasSceneInput,Readable=globalThis.AtlasReadableValues,Links=globalThis.AtlasStoryLinks,Journey=globalThis.AtlasStoryJourney,Flow=globalThis.AtlasCalculationFlow;
    const link=Links.forSlug(slug),pacer=Readable.createPacer(),installedModule=globalThis.AtlasModules?.get(slug);
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const sourceRefs=Array.isArray(story.sourceRefs)?story.sourceRefs:Array.isArray(options.sourceRefs)?options.sourceRefs:[];
    const references=(options.sources||[]).filter(source=>sourceRefs.includes(source.id)&&/^https:\/\//.test(source.url)).map(source=>'<a href="'+esc(source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(source.title)+' ↗</a>').join('<br>');
    let destroyed=false,playing=false,clock=null,last=null,progress=0,playProgress=0,phase=0,display={...params},stageCamera=.65;
    let activeStep=0,focus=story.steps[0].focus||'reference',followProgress=false,displaySettled=true,interacting=false;
    let playKind='whole',stepRun=null,selectedQuantity=null,calculation=null,inspector=null,semanticKeys=[];
    const unit=story.unit??(slug==='derivative'?'m/s':slug==='function-composition'?'m²':slug==='real-logarithm'?'stops':slug==='ratio-scale'?'g':slug==='linear-model'?'L':'px');
    const assumptions=Array.isArray(story.assumptions)?story.assumptions:Array.isArray(options.assumptions)?options.assumptions:[];
    host.innerHTML=markup(story,params,references,assumptions);
    if(installedModule?.experiments?.length&&typeof options.onPredict==='function'){
      const predict=document.createElement('button');predict.type='button';predict.className='text-link life-predict-entry';
      const count=installedModule.experiments.length;
      predict.textContent='Make a prediction · '+count+(count===1?' challenge':' challenges');
      predict.onclick=()=>{if(destroyed)return;stop();options.onPredict();};host.querySelector('.life-actions').prepend(predict);
    }
    const scene=host.querySelector('.life-scene'),play=host.querySelector('[data-play]');
    // Stability also labels SVG samples with data-step. Only the story buttons navigate.
    const stepButtons=host.querySelectorAll('button[data-step]');
    const policy=presentation(story),compact=policy.compact,spatialStage=story.presentation?.stage==='spatial';if(spatialStage)host.dataset.storyStage='spatial';else delete host.dataset.storyStage;host.dataset.guided=String(!!story.presentation?.guided);host.dataset.presentation=compact?'compact':'full';
    const connection=document.createElement('div');connection.className='life-connection';
    connection.innerHTML='<div class="life-step-context"><span data-step-context></span><strong data-focus-title></strong></div><p data-focus-description></p><div class="life-link-keys" aria-label="Find a quantity in the scene">'+['reference','input','intermediate','output'].filter(role=>!story.presentation?.guided||role!=='reference').map(role=>'<button type="button" data-link-role="'+role+'" aria-pressed="false">'+esc(role==='input'?variable.symbol+' · '+link.variableLabel:role==='intermediate'?'The transformation':role==='output'?'The result':'The reference')+'</button>').join('')+'</div>';
    if(compact)host.querySelector('.life-work').insertBefore(connection,host.querySelector('.life-steps'));else host.querySelector('.life-view').append(connection);
    const reader=document.createElement('details');reader.className='life-reader';reader.open=matchMedia('(max-width:760px)').matches;
    reader.innerHTML='<summary>Read this step</summary>'+story.steps.map((step,i)=>'<div class="life-reader-step" data-story-index="'+i+'" '+(i?'hidden':'')+'><p class="life-reader-body"></p><div class="life-reader-formula life-formula"></div></div>').join('');
    const legend=connection.querySelector('.life-link-keys'),keyFold=document.createElement('details');keyFold.className='life-key-fold';keyFold.innerHTML='<summary>Scene key</summary>';keyFold.append(legend);
    const stepNav=document.createElement('div');stepNav.className='life-step-nav';stepNav.innerHTML='<button type="button" data-step-back aria-label="Previous story step">← Back</button><button type="button" data-play-step>Show the start</button><button type="button" data-step-next aria-label="Next story step">Next →</button>';
    const counter=document.createElement('span');counter.className='life-reader-counter';
    const traceHost=document.createElement('div');
    if(compact){reader.hidden=true;connection.append(traceHost,keyFold);}
    else connection.append(traceHost,reader,counter,stepNav,keyFold);
    calculation=Flow.mount(traceHost,{story,readable:Readable,quantityFor:key=>Links.quantityFor(slug,key),formatLiteral:formulaLiteral,reducedMotion:()=>media.matches,onPhase:stage=>{if(story.presentation?.guided){stop(false,false);followProgress=true;activeStep=['input','intermediate','output'].indexOf(stage.role);selectedQuantity=stage;focus=stage.role;update({stage:activeStep+1},true);}else{selectedQuantity=stage;focus=stage.role;paintLinks();}}});
    const status=document.createElement('p');status.className='sr-only life-step-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');host.append(status);
    const readingHint=document.createElement('p');readingHint.className='life-reading-hint';readingHint.textContent='Readings are rounded. Pause for more detail.';if(!compact)host.querySelector('.life-readout').after(readingHint);
    function beginTrace(options){if(story.presentation?.guided)calculation?.cancel();else calculation?.begin(options);}
    const tokens=[],formulaText=[],guidedFormulas=[];
    function compile(node,template){
      node.replaceChildren();
      if(story.presentation?.guided&&node.classList.contains('life-formula')){const key=/^\{\{([A-Za-z][A-Za-z0-9_]*)\}\}$/.exec(template)?.[1];if(key){node.innerHTML='';guidedFormulas.push({node,key,value:null});}else node.innerHTML=globalThis.AtlasMathDisplay.formula(template);return;}
      const parts=templateParts(template),isMath=node.classList.contains('life-formula');let prefix=null;
      for(let i=0;i<parts.length;i++){
        const part=parts[i],next=parts[i+1];
        if(Object.hasOwn(part,'text')){const literal=document.createTextNode(part.text);node.append(literal);prefix={node:literal,text:part.text,hasValue:!!next?.key,nextRole:next?.key?(Links.quantityFor(slug,next.key)?.role||tokenRole(slug,next.key,variable.key)):null};if(isMath)formulaText.push(prefix);continue;}
        const quantity=Links.quantityFor(slug,part.key),role=quantity?.role||tokenRole(slug,part.key,variable.key),button=document.createElement('button');button.type='button';button.className='life-token';button.dataset.tokenKey=part.key;button.dataset.linkRole=role;button.setAttribute('aria-pressed','false');
        const value=document.createElement('span');value.className='life-token-value';button.append(value);node.append(button);tokens.push({key:part.key,role,quantity,button,value,isMath,prefix,precededByValue:i>1});prefix=null;
      }
    }
    story.steps.forEach((step,i)=>{compile(host.querySelector('[data-body="'+i+'"]'),step.body);compile(host.querySelector('[data-formula="'+i+'"]'),step.formula);});
    const readerRows=Array.from(reader.querySelectorAll('.life-reader-step'));
    readerRows.forEach((row,i)=>{compile(row.querySelector('.life-reader-body'),story.steps[i].body);compile(row.querySelector('.life-reader-formula'),story.steps[i].formula);});
    const answer=host.querySelector('.life-answer');
    const inlineAnswer=compact&&!story.presentation?.guided;
    if(inlineAnswer)answer.hidden=!options.initialParameters;
    function focusInfo(){
      const step=story.steps[activeStep];
      if(selectedQuantity)return selectedQuantity;
      if(focus==='input')return {label:link.variableLabel,description:link.effectLabel};
      return focus===step.focus?{label:step.focusLabel||step.title,description:step.focusDescription||link.effectLabel}:link.steps.find(step=>step.focus===focus)||{label:link.variableLabel,description:link.effectLabel};
    }
    function paintLinks(){
      const info=focusInfo();calculation?.mark(focus);host.dataset.storyFocus=focus;Links.paint(scene,slug,focus,{showEffect:focus==='input'});
      globalThis.AtlasSemanticLinks.paint(scene,selectedQuantity?.key?[selectedQuantity.key]:semanticKeys);
      Readable.writeText(host.querySelector('[data-step-context]'),'STEP '+String(activeStep+1).padStart(2,'0')+' · '+story.steps[activeStep].title);
      Readable.writeText(host.querySelector('[data-focus-title]'),info.label);Readable.writeText(host.querySelector('[data-focus-description]'),info.description);
      host.querySelectorAll('[data-link-role]').forEach(button=>{const value=String(button.dataset.linkRole===focus);if(button.getAttribute('aria-pressed')!==value)button.setAttribute('aria-pressed',value);});
      story.steps.forEach((step,i)=>{const button=stepButtons[i],value=i===activeStep?'step':'false';button.closest('li').classList.toggle('is-current',i===activeStep);if(button.getAttribute('aria-current')!==value)button.setAttribute('aria-current',value);readerRows[i].hidden=i!==activeStep;});
      Readable.writeText(counter,'STEP '+(activeStep+1)+' OF '+story.steps.length);
      stepNav.querySelector('[data-step-back]').disabled=activeStep===0;stepNav.querySelector('[data-step-next]').disabled=activeStep===story.steps.length-1;
      Readable.writeText(stepNav.querySelector('[data-play-step]'),playing?'Pause ❚❚':activeStep===0?'Show the start':stepRun?.index===activeStep&&stepRun.elapsed<stepRun.duration?'Continue this step ▶':'Play this step ▶');
      host.dataset.playbackMode=playing?playKind:'paused';
    }
    function coordinate(p){
      const span=playbackEnd(timeline,p)-timeline.from;
      return span===0?1:clamp((p[timeline.key]-timeline.from)/span);
    }
    function frameAt(progress){return parametersAt(story,progress,params);}
    function answerNote(p,values=Scenes.values(slug,p),goal=goalState(story,p,values)){
      if(goal.kind==='guided')return [values.caseReason1,values.caseReason2,values.caseInterpretation][(p.stage||1)-1];
      if(goal.kind==='unavailable')return values.errors?.[0]?.message||story.goal?.unavailable||'Choose valid inputs to evaluate this case.';
      if(goal.kind==='exploration'||goal.reached)return story.conclusionTemplate?formatTemplate(story.conclusionTemplate,values):story.conclusion;
      if(story.goal?.hint)return story.goal.hint;
      const target=story.goal?.parameters||story.parameters,keys=story.goalKeys||Object.keys(target);
      const settings=keys.filter(key=>p[key]!==target[key]).map(key=>{
        const field=story.variables.find(v=>v.key===key);
        if(field)return field.label+' = '+format(target[key])+(field.unit?' '+field.unit:'');
        const choice=story.choices?.find(choice=>choice.key===key),option=choice?.options.find(option=>option.value===target[key]);
        return option?choice.label+' = '+option.label:null;
      });
      return settings.length&&settings.every(Boolean)?'For the original question, set '+settings.join('; ')+'.':'Use the original example settings to check the question.';
    }
    function completePlayback(reduced=false){
      play.setAttribute('aria-pressed','false');
      Readable.writeText(host.querySelector('[data-running]'),reduced?'FINAL STATE · REDUCED MOTION':'PLAYBACK COMPLETE');
      announce('Playback complete. '+answerNote(params));
    }
    // Keep the actual scene width between paints. Reading it after each SVG
    // update would force layout again before the browser can present the scene.
    const observeWidth=typeof ResizeObserver==='function';
    let lastSceneWidth,resizeFrame=null;
    function draw(p,meta={dt:0}){
      if(destroyed)return;display={...p};phase+=(meta.dt||0)/1000;
      if(followProgress){const index=Journey.stepAt(story,coordinate(p));if(index!==activeStep){activeStep=index;selectedQuantity=null;focus=story.steps[index].focus||Links.focusFor(slug,index).focus;if(playing)beginTrace({restart:true});}}
      const settled=!!story.presentation?.guided||!!meta.settled&&!playing&&!interacting,showText=pacer.take({settled,force:meta.forceText}),reading={settled};displaySettled=settled;
      if(!observeWidth||lastSceneWidth===undefined)lastSceneWidth=scene.clientWidth;
      P.renderInto(scene,Scenes.render(slug,p,{id:'life-'+slug,...sceneOptions(story,lastSceneWidth),storyFocus:focus,controlBounds,...(spatialStage?{camera:stageCamera,stepIndex:activeStep,storyProgress:coordinate(p)}:{}),...inspector?.viewOptions()}),{preserveText:!showText,formatText:text=>Readable.formatText(text,reading)});Motion.paintGradients(scene,p,phase,media.matches);paintLinks();
      if(!showText)return;
      inspector?.update(p,reading);
      const values=Scenes.values(slug,p);
      if(story.presentation?.guided){
        Readable.writeText(host.querySelector('[data-case-title]'),values.caseTitle);
        Readable.writeText(host.querySelector('[data-case-given]'),values.caseGiven);
        const question=host.querySelector('[data-case-question]');
        if(question){
          question.hidden=!values.caseQuestion;
          Readable.writeText(question,values.caseQuestion||'');
        }
        for(const part of guidedFormulas){
          const value=values[part.key];
          if(typeof value==='string'&&part.value!==value){
            part.node.innerHTML=globalThis.AtlasMathDisplay.formula(value);
            part.value=value;
          }
        }
      }
      calculation?.update(values,reading);
      const current=story.presentation?.guided?p.stage+' of 3':Readable.format(Scenes.primaryValue(slug,p),reading)+' '+unit;
      if(!policy.sceneReadout)Readable.writeText(host.querySelector('[data-input]'),story.presentation?.resultLabel||variable.symbol+(settled?' = ':' ≈ ')+Readable.format(p[variable.key],reading)+' '+variable.unit);
      Readable.writeText(host.querySelector('[data-result]'),(settled?'':'≈ ')+current);
      formulaText.forEach(part=>{if(part.hasValue)return;const value=Readable.mathLiteral(formulaLiteral(part.text,part.nextRole,!settled));if(part.node.nodeValue!==value)part.node.nodeValue=value;});
      tokens.forEach(token=>{
        const raw=Object.hasOwn(values,token.key)?values[token.key]:undefined,options=token.quantity?.precision?{settled:true,precision:token.quantity.precision}:reading;
        const term=token.isMath?Readable.mathTerm(raw,{...options,prefix:token.prefix?formulaLiteral(token.prefix.text,token.prefix.nextRole,!settled):'',precededByValue:token.precededByValue}):null;
        if(term&&token.prefix&&token.prefix.node.nodeValue!==term.prefix)token.prefix.node.nodeValue=term.prefix;
        const value=term?.signedText??Readable.format(raw,options);Readable.writeText(token.value,term?.text??value);
        const label=(token.quantity?.label||link.variableLabel)+' '+value+'. Show its place in the scene.';if(token.button.getAttribute('aria-label')!==label)token.button.setAttribute('aria-label',label);
      });
      if(!compact)Readable.writeText(answer.querySelector('.life-answer-value'),(settled?'Current reading: ':'Moving reading: ')+current);
      const goal=goalState(story,p,values);
      Readable.writeText(answer.querySelector('.life-answer-note'),answerNote(p,values,goal));
      answer.classList.toggle('is-solved',goal.reached);
      if(inlineAnswer&&settled&&(coordinate(p)>0||goal.kind==='unavailable'))answer.hidden=false;
      const pending=goal.kind==='target'||goal.kind==='guided';
      answer.setAttribute('data-goal-state',goal.reached?'reached':pending?'pending':goal.kind);
      story.variables.forEach(v=>{const value=Readable.format(p[v.key],v.precision?{settled:true,precision:v.precision}:reading);Readable.writeText(host.querySelector('[data-variable-value="'+v.key+'"]'),value);host.querySelector('[data-story-param="'+v.key+'"]').setAttribute('aria-valuetext',story.presentation?.guided?value+' of 3':value+(v.unit?' '+v.unit:''));});
      if(policy.timeline){const value=Math.round(coordinate(p)*100)+'%';Readable.writeText(host.querySelector('[data-progress]'),value);host.querySelector('[data-timeline]').setAttribute('aria-valuetext',value+' through the story');}
    }
    const follower=Motion.createFollower({initial:params,onFrame:draw,reducedMotion:()=>media.matches,canInterpolate:(a,b)=>M.validateParams(slug,a).valid&&M.validateParams(slug,b).valid&&story.variables.every(v=>!v.discrete||a[v.key]===b[v.key])&&(typeof installedModule?.canInterpolate!=='function'||installedModule.canInterpolate(a,b))});
    function sync(){progress=coordinate(params);if(policy.timeline)host.querySelector('[data-timeline]').value=progress;story.variables.forEach(v=>host.querySelector('[data-story-param="'+v.key+'"]').value=params[v.key]);}
    function update(next,immediate=false){Object.assign(params,discreteValues(story,next));sync();if(!playing||playKind!=='whole')playProgress=progress;follower.setTarget(params,{immediate});}
    function announce(text){Readable.writeText(status,text);}
    function stop(settle=true,cancelTrace=true){if(cancelTrace)calculation?.cancel();playing=false;if(clock!==null)cancelAnimationFrame(clock);clock=null;last=null;Readable.writeText(play,story.presentation?.guided?(progress>=1?'Follow stages again ▶':'Follow stages ▶'):compact?(progress>=1?'Replay change ▶':'Play change ▶'):'Play whole story ▶');play.setAttribute('aria-pressed','false');Readable.writeText(host.querySelector('[data-running]'),'PAUSED · TAKE YOUR TIME');if(settle){interacting=false;follower.settle();}else paintLinks();}
    function startClock(kind){beginTrace({restart:true});playKind=kind;playing=true;last=null;Readable.writeText(play,'Pause ❚❚');play.setAttribute('aria-pressed','true');Readable.writeText(host.querySelector('[data-running]'),kind==='step'?'PLAYING THIS STEP':'PLAYING THE WHOLE STORY');paintLinks();clock=requestAnimationFrame(tick);}
    function announceStepComplete(){
      const heading=activeStep===0?'Starting reference shown. ':'Step '+(activeStep+1)+' complete. '+story.steps[activeStep].title+'. ';
      announce(heading+(activeStep===story.steps.length-1?answerNote(params):'Choose Next when you are ready.'));
    }
    function tick(now){
      if(!playing||destroyed)return;
      // A frame can see the new preference before a media change event arrives.
      if(media.matches){reduced();return;}
      const elapsed=last===null?0:Math.max(0,now-last);last=now;phase+=elapsed/1000;
      if(playKind==='step'){
        stepRun.elapsed=Math.min(stepRun.duration,stepRun.elapsed+elapsed);
        const t=stepRun.elapsed/stepRun.duration,key=timeline.key;
        update(t===1?stepRun.to:{...stepRun.from,[key]:stepRun.from[key]+(stepRun.to[key]-stepRun.from[key])*t},true);
        if(t===1){stop();announceStepComplete();return;}
      }else{
        playProgress=clamp(playProgress+elapsed/timeline.durationMs);update(frameAt(playProgress),true);
        if(playProgress===1){stop();completePlayback();return;}
      }
      clock=requestAnimationFrame(tick);
    }
    function start(){
      if(story.presentation?.guided)calculation?.cancel();
      if(playing){stop();announce('Playback paused.');return;}
      stepRun=null;selectedQuantity=null;followProgress=true;
      if(progress>=1)update(frameAt(0),true);
      if(media.matches){update(frameAt(1),true);completePlayback(true);return;}
      startClock('whole');
    }
    function chooseStep(index){
      if(story.presentation?.guided){stop();activeStep=Journey.nextIndex(story,index,0);followProgress=true;selectedQuantity=null;focus=story.steps[activeStep].focus;update({stage:activeStep+1},true);return;}
      stop();stepRun=null;selectedQuantity=null;followProgress=false;activeStep=Journey.nextIndex(story,index,0);focus=story.steps[activeStep].focus;
      const path=Journey.itinerary(story,activeStep);paintLinks();update(frameAt(path.fromProgress));
      announce('Step '+(activeStep+1)+' of '+story.steps.length+': '+story.steps[activeStep].title+'. '+(activeStep?'Play this step to follow the change.':'This is the starting reference.'));
    }
    function playStep(){
      if(playing){stop();announce('Step playback paused.');return;}
      selectedQuantity=null;followProgress=false;focus=story.steps[activeStep].focus;
      if(activeStep===0){stepRun=null;update(frameAt(0));paintLinks();announceStepComplete();return;}
      if(stepRun?.index===activeStep&&stepRun.elapsed<stepRun.duration){startClock('step');return;}
      const path=Journey.itinerary(story,activeStep);
      stepRun={index:activeStep,from:frameAt(path.fromProgress),to:frameAt(path.toProgress),elapsed:0,duration:Math.max(2000,timeline.durationMs*(path.toProgress-path.fromProgress))};
      update(stepRun.from,true);
      if(media.matches){update(stepRun.to,true);stepRun.elapsed=stepRun.duration;paintLinks();announceStepComplete();return;}
      startClock('step');
    }
    function moveStep(button,delta){
      const held=document.activeElement===button;
      chooseStep(Journey.nextIndex(story,activeStep,delta));
      // At an endpoint the pressed navigation button becomes disabled. Keep
      // the next keyboard action on the persistent, enabled playback control.
      if(held&&button.disabled)stepNav.querySelector('[data-play-step]').focus({preventScroll:true});
    }
    play.onclick=start;
    stepNav.querySelector('[data-play-step]').onclick=playStep;
    stepNav.querySelector('[data-step-back]').onclick=event=>moveStep(event.currentTarget,-1);
    stepNav.querySelector('[data-step-next]').onclick=event=>moveStep(event.currentTarget,1);
    if(policy.replay)host.querySelector('[data-replay]').onclick=()=>chooseStep(0);
    if(policy.timeline)host.querySelector('[data-timeline]').oninput=ev=>{stop(false,false);beginTrace();stepRun=null;selectedQuantity=null;followProgress=true;update(frameAt(Number(ev.target.value)));};
    function manual(key=variable.key){if(inlineAnswer)answer.hidden=false;stop(false,false);if(story.presentation?.guided){calculation?.cancel();stepRun=null;selectedQuantity=null;followProgress=true;return;}if(!interacting)beginTrace();stepRun=null;const quantity=Links.quantityFor(slug,key);selectedQuantity=quantity?{...quantity,key}:null;followProgress=false;focus='input';}
    function endInteraction(){if(interacting){interacting=false;follower.settle();}}
    host.querySelectorAll('input[type=range]').forEach(input=>{if(input.dataset.stageCamera!==undefined)return;input.onpointerdown=()=>{interacting=true;beginTrace({restart:true});};input.onchange=()=>{interacting=false;follower.settle();};});
    host.addEventListener('pointerup',endInteraction);host.addEventListener('pointercancel',endInteraction);
    host.querySelectorAll('[data-story-choice]').forEach(select=>{select.onchange=()=>{manual(select.dataset.storyChoice);update({[select.dataset.storyChoice]:select.value},true);};});
    // A native range can serialize its upper endpoint a few ulps above 2π.
    // Use the authored bounds for both the HTML range and in-scene handles.
    function changeVariable(key,value,immediate=false){
      const v=story.variables.find(item=>item.key===key);
      if(v)update({[key]:Math.max(v.min,Math.min(v.max,value))},immediate);
    }
    host.querySelectorAll('[data-story-param]').forEach(input=>{input.oninput=()=>{manual(input.dataset.storyParam);changeVariable(input.dataset.storyParam,Number(input.value));};});
    stepButtons.forEach(button=>button.onclick=()=>chooseStep(Number(button.dataset.step)));
    const selectLink=event=>{
      const token=event.target.closest('[data-link-role]');if(!token||!host.contains(token))return;
      const row=token.closest('[data-body],[data-formula],[data-story-index]'),index=row?Number(row.dataset.body??row.dataset.formula??row.dataset.storyIndex):activeStep,key=token.dataset.tokenKey;
      if(row&&!reader.contains(token)&&event.type==='click'&&matchMedia('(max-width:760px)').matches)scene.scrollIntoView({block:'start',behavior:media.matches?'instant':'smooth'});
      if(token.dataset.linkRole===focus&&index===activeStep&&selectedQuantity?.key===key)return;
      calculation?.cancel();if(playing)stop();if(index!==activeStep)stepRun=null;
      const quantity=key?Links.quantityFor(slug,key):null;selectedQuantity=quantity?{...quantity,key}:null;
      if(story.presentation?.guided){const chosen=['input','intermediate','output'].indexOf(token.dataset.linkRole);if(chosen>=0){followProgress=true;activeStep=chosen;focus=token.dataset.linkRole;update({stage:chosen+1},true);return;}}
      followProgress=false;activeStep=index;focus=token.dataset.linkRole;draw(display,{settled:displaySettled});
    };
    host.addEventListener('click',selectLink);host.addEventListener('focusin',selectLink);
    host.querySelector('[data-explore]').onclick=()=>{stop();options.onExplore?.({...params});};
    host.querySelector('[data-keep]').onclick=()=>{stop();options.onCapture?.({...params});};
    const cameraControl=host.querySelector('[data-stage-camera]');if(cameraControl)cameraControl.oninput=()=>{if(destroyed)return;const value=Number(cameraControl.value);if(Number.isFinite(value)){stageCamera=clamp(value/100);draw(display,{settled:displaySettled});}};
    const input=Input.bind(scene,{getValue:key=>params[key],onStart:meta=>{interacting=meta.source==='pointer';manual();beginTrace({restart:meta.source==='pointer'});},onEnd:endInteraction,onChange:(key,value,meta)=>changeVariable(key,value,meta?.source==='keyboard')});
    const inspectorHost=document.createElement('div');scene.after(inspectorHost);
    inspector=globalThis.AtlasSceneInspector.mount(inspectorHost,{slug,readable:Readable,models:M,getParameters:()=>({...params}),reducedMotion:()=>media.matches,onViewChange:()=>{if(!globalThis.AtlasFractalLens.paint(scene,inspector.viewOptions().lens))draw(display,{settled:displaySettled});},onParameters:next=>{manual(Object.keys(next)[0]);beginTrace({restart:true});update(next);},onReplay:()=>{stop();stepRun=null;selectedQuantity=null;followProgress=true;update(frameAt(0),true);if(media.matches){update(frameAt(1),true);completePlayback(true);}else startClock('whole');}});
    const visibility=()=>{if(document.hidden){stop();inspector?.settle();}},reduced=()=>{stop();inspector?.settle();draw(params,{settled:true});};
    document.addEventListener('visibilitychange',visibility);media.addEventListener?.('change',reduced);
    followProgress=!!story.presentation?.guided;
    sync();draw(params,{settled:true});
    // Drawing can change the caption height. Let the resize notification
    // finish before painting the new width, especially during rotation.
    const resize=observeWidth?new ResizeObserver(()=>{
      if(destroyed||resizeFrame!==null||!sceneWidthChanged(story,lastSceneWidth,scene.clientWidth))return;
      resizeFrame=requestAnimationFrame(()=>{
        resizeFrame=null;
        if(destroyed)return;
        const width=scene.clientWidth;
        if(!sceneWidthChanged(story,lastSceneWidth,width))return;
        lastSceneWidth=width;
        draw(display,{settled:displaySettled,forceText:true});
      });
    }):null;
    resize?.observe(scene);
    function getViewState(){return {version:1,presentation:'story',camera:stageCamera,step:activeStep,focus,quantities:selectedQuantity?.key?[selectedQuantity.key]:[...semanticKeys],inspector:inspector?.getState()??null};}
    function restoreViewState(state){
      const fail=message=>({valid:false,errors:[{field:'storyView',message}]});
      if(destroyed)return fail('This story has been removed.');
      if(!state||state.version!==1||state.presentation!=='story'||Object.keys(state).length!==7||!Number.isFinite(state.camera)||state.camera<0||state.camera>1||!Number.isInteger(state.step)||state.step<0||state.step>=story.steps.length||!['reference','input','intermediate','output'].includes(state.focus)||!Array.isArray(state.quantities)||state.quantities.length>32||state.quantities.some(key=>typeof key!=='string'||key.length>160))return fail('This story view is unsupported.');
      const checked=globalThis.AtlasSceneInspector.validateState(slug,state.inspector);if(!checked.valid)return checked;
      stop();stageCamera=state.camera;activeStep=state.step;focus=state.focus;semanticKeys=[...state.quantities];selectedQuantity=null;followProgress=false;stepRun=null;
      const restored=inspector?.restoreState(state.inspector);if(restored?.valid===false)return restored;
      const camera=host.querySelector('[data-stage-camera]');if(camera)camera.value=String(stageCamera*100);
      draw(params,{settled:true,forceText:true});return {valid:true,errors:[]};
    }
    return {slug,slot:'life-'+slug,getViewState,restoreViewState,selectQuantities(keys){semanticKeys=Array.isArray(keys)?[...keys]:[];selectedQuantity=null;return globalThis.AtlasSemanticLinks.paint(scene,semanticKeys);},pause(){stop();inspector?.settle();},getParameters:()=>({...params}),destroy(){stop();destroyed=true;resize?.disconnect();if(resizeFrame!==null)cancelAnimationFrame(resizeFrame);calculation?.destroy();inspector?.destroy();follower.destroy();input.destroy();document.removeEventListener('visibilitychange',visibility);media.removeEventListener?.('change',reduced);host.removeEventListener('click',selectLink);host.removeEventListener('focusin',selectLink);host.removeEventListener('pointerup',endInteraction);host.removeEventListener('pointercancel',endInteraction);host.querySelectorAll('button,input,select').forEach(el=>{el.onclick=null;el.oninput=null;el.onchange=null;el.onpointerdown=null;});}};
  }
  return Object.freeze({mount,markup,presentation,sceneOptions,sceneWidthChanged,storyChoices,parametersAt,initialParameters,storyForSettings,canReplayStory,goalState,formatTemplate,templateParts,tokenRole,formulaLiteral});
});
