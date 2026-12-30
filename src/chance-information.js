/* Three readings of one finite distribution; the shared host owns every animation. */
(function(root,factory){
  const node=typeof module==='object'&&module.exports,api=factory(node?require('./plot-view.js'):root.AtlasPlotView);
  if(node)module.exports=api;root.AtlasChanceInformation=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(Plot){
  'use strict';
  const finite=Number.isFinite,zero=value=>value===0?0:value,MAX_ENTROPY=Math.log2(3);
  const freeze=value=>{if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
  const fields=freeze([
    {key:'oneChance',label:'One-book probability q',value:.5,min:0,max:1,step:.01,unit:'probability'},
    {key:'twoShare',label:'Two-book share of remaining chance r',value:.5,min:0,max:1,step:.01,unit:'share'}
  ]);
  const setting='At one library check-in X is 0, 1 or 2 returned books. The assumed probabilities are p₀=(1−q)(1−r), p₁=q and p₂=(1−q)r. At q=1 no remaining chance is left to split, so r has no effect.';
  const definitions=freeze({
    'probability-distribution':{title:'Finite probability distributions',expression:'p₀ + p₁ + p₂ = 1',axis:'oneChance',primaryLabel:'Probability of two books',unit:'probability',views:['geometry','graph'],setting,limits:'This finite probability mass function assigns probabilities to whole outcomes 0, 1 and 2. Fractional input probabilities do not create fractional book outcomes. The second control splits only the probability left after the one-book outcome.'},
    'expected-value':{title:'Expected value',expression:'E[X] = ∑ xᵢpᵢ = 0p₀ + 1p₁ + 2p₂',axis:'twoShare',primaryLabel:'Expected returned books',unit:'books',views:['geometry','graph'],setting,limits:'The probability-weighted mean may be fractional although every outcome is a whole number. It describes the model average, not the next check-in or a guaranteed finite sample average. Repeated independent check-ins with this unchanged distribution motivate a long-run interpretation.'},
    entropy:{title:'Discrete Shannon entropy',expression:'H(X) = −∑ pᵢ log₂ pᵢ',axis:'oneChance',primaryLabel:'Entropy H(X)',unit:'bits',views:['geometry','graph'],setting,limits:'This finite Shannon entropy is expected self-information in bits, using base-2 logarithms. It depends on probabilities rather than the numerical spacing of book counts. A zero-probability term contributes zero by continuity; its self-information is not a finite value. This is not thermodynamic entropy or an exact codeword length.'}
  });
  const has=slug=>typeof slug==='string'&&Object.hasOwn(definitions,slug);
  const definition=slug=>{if(!has(slug))throw new RangeError('Unknown chance and information model.');return definitions[slug];};
  function defaults(slug){definition(slug);return Object.fromEntries(fields.map(({key,value})=>[key,value]));}
  function controls(slug){definition(slug);return fields.map(({value,...field})=>({...field}));}
  function specs(slug){const meta=definition(slug);return{...meta,views:[...meta.views],rendererId:slug+'-visual-model',sweeps:controls(slug).map(({key,label,min,max,step})=>({key,label,min,max,step})),readout:(p,r,context)=>readout(slug,p,r,context)};}
  function validateParams(slug,input){
    const parameters={},errors=[],fail=message=>({valid:false,parameters,errors:[{field:'parameters',message}],warnings:[]});
    if(!has(slug))return fail('Unknown model.');if(input===undefined)input={};if(!input||typeof input!=='object'||Array.isArray(input))return fail('Parameters must be an object.');
    for(const key of Object.keys(input))if(!fields.some(field=>field.key===key))errors.push({field:key,message:'Unknown parameter.'});
    for(const field of fields){const value=Object.hasOwn(input,field.key)?input[field.key]:field.value;
      if(typeof value!=='number'||!finite(value))errors.push({field:field.key,message:'Enter a finite probability or share.'});
      else if(value<0||value>1)errors.push({field:field.key,message:'Use a value from 0 to 1, including both endpoints.'});
      else parameters[field.key]=zero(value);
    }
    return{valid:errors.length===0,parameters,errors,warnings:[]};
  }
  function evaluate(slug,input){
    const checked=validateParams(slug,input);if(!checked.valid)return{...checked,status:'invalid_parameters',output:null};
    const{oneChance:q,twoShare:r}=checked.parameters,probabilities=[zero((1-q)*(1-r)),q,zero((1-q)*r)];
    if((1-q>0&&1-r>0&&probabilities[0]===0)||(1-q>0&&r>0&&probabilities[2]===0))return{...checked,valid:false,status:'numeric_precision',output:null,unit:definition(slug).unit,errors:[{field:'parameters',code:'numeric_precision',message:'A positive outcome probability is too small to represent. Move the probabilities farther from these endpoints.'}]};
    const rows=probabilities.map((probability,outcome)=>{const surprisal=probability===0?null:zero(-Math.log2(probability)),entropyContribution=probability===0?0:zero(probability*surprisal);return{outcome,probability,weightedValue:zero(outcome*probability),surprisal,surprisalLabel:surprisal===null?'Impossible outcome':fmt(surprisal)+(surprisal===1?' bit':' bits'),entropyContribution};});
    const massTotal=probabilities.reduce((sum,p)=>sum+p,0),mean=rows.reduce((sum,row)=>sum+row.weightedValue,0),entropy=zero(rows.reduce((sum,row)=>sum+row.entropyContribution,0));
    const result={probabilities,rows,p0:probabilities[0],p1:probabilities[1],p2:probabilities[2],massTotal,mean,entropy,c0:rows[0].weightedValue,c1:rows[1].weightedValue,c2:rows[2].weightedValue,h0:rows[0].entropyContribution,h1:rows[1].entropyContribution,h2:rows[2].entropyContribution,maxEntropy:MAX_ENTROPY,supportSize:probabilities.filter(p=>p>0).length,distributionLabel:probabilities.map(fmt).join(', '),meanLabel:fmt(mean),entropyLabel:fmt(entropy),surprisal0Label:rows[0].surprisalLabel,surprisal1Label:rows[1].surprisalLabel,surprisal2Label:rows[2].surprisalLabel};
    return{...checked,...result,output:slug==='probability-distribution'?result.p2:slug==='expected-value'?mean:entropy,status:'valid',unit:definition(slug).unit};
  }
  function curveValue(slug,input,value){if(!has(slug)||!finite(value))return null;const r=evaluate(slug,{...input,[definition(slug).axis]:value});return r.valid?r.output:null;}
  function readout(slug,p,r,{format:f=fmt}={}){
    if(!r.valid)return{expression:'Choose supported inputs',stats:[],insight:r.errors.map(error=>error.message).join(' ')};
    if(slug==='probability-distribution')return{expression:'P(X=2) = (1 − '+f(p.oneChance)+') × '+f(p.twoShare)+' = '+f(r.p2),stats:[{label:'NO BOOKS',value:r.p0,note:'P(X=0)'},{label:'ONE BOOK',value:r.p1,note:'P(X=1)'},{label:'TWO BOOKS',value:r.p2,note:'P(X=2)'}],insight:'The three masses add to 1. q reserves the one-book chance; r sends its stated share of the remaining chance to two books. Bars stay at whole outcomes as their heights change.'};
    if(slug==='expected-value')return{expression:'E[X] = 0 × '+f(r.p0)+' + 1 × '+f(r.p1)+' + 2 × '+f(r.p2)+' = '+f(r.mean)+' books',stats:[{label:'ONE-BOOK CONTRIBUTION',value:r.c1,note:'1 × p₁ books'},{label:'TWO-BOOK CONTRIBUTION',value:r.c2,note:'2 × p₂ books'},{label:'MODEL MEAN',value:r.mean,note:'books per check-in, on average'}],insight:'Probability is the mass at each possible count. The mean marks their balance point. An expected value such as 1.25 books need not be a possible single outcome.'};
    return{expression:'H(X) = '+f(r.h0)+' + '+f(r.h1)+' + '+f(r.h2)+' ≈ '+f(r.entropy)+' bits',stats:[{label:'UNCERTAINTY',value:r.entropy,note:'expected self-information in bits'},{label:'MAXIMUM FOR 3 OUTCOMES',value:MAX_ENTROPY,note:'log₂ 3 bits, at equal probabilities'},{label:'POSSIBLE OUTCOMES',value:r.supportSize,note:'positive-probability book counts'}],insight:'For a possible outcome, surprise is −log₂ p. Weight each surprise by its chance, then add. Impossible outcomes contribute zero. Certainty gives zero entropy; the uniform distribution reaches log₂ 3 bits.'};
  }
  const C={bg:'#101e2b',grid:'#294352',ink:'#eef8f4',muted:'#a0b5bc',cyan:'#77d8e8',mint:'#c6f276',gold:'#f5cf78',violet:'#b8a1ff'};
  const colors=[C.cyan,C.mint,C.gold],sub=['₀','₁','₂'];
  const probabilityKeys=index=>'probabilities outcomes p'+index+' oneChance'+(index===1?'':' twoShare');
  const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const n=value=>Number(value.toFixed(6));
  function fmt(value){return finite(value)?String(Number(value.toPrecision(5))).replace('-','−'):'unavailable';}
  const pct=value=>fmt(value*100)+'%';
  const scope=value=>'chance-'+Array.from(String(value??'scene')).map(char=>/^[a-zA-Z0-9-]$/.test(char)?char:'_'+char.codePointAt(0).toString(16)+'_').join('');
  const text=(x,y,value,color=C.muted,size=15,extra='')=>`<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" ${extra}>${esc(value)}</text>`;
  const line=(x,y,xx,yy,color=C.grid,extra='')=>`<line x1="${n(x)}" y1="${n(y)}" x2="${n(xx)}" y2="${n(yy)}" stroke="${color}" ${extra}/>`;
  const rect=(x,y,width,height,color,extra='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0,width))}" height="${n(Math.max(0,height))}" fill="${color}" ${extra}/>`;
  const circle=(x,y,radius,color,extra='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(radius)}" fill="${color}" ${extra}/>`;
  const group=(keys,part,body)=>`<g class="story-cue" data-quantity="${esc(keys)}" data-story-part="${part}">${body}</g>`;
  const dimensions=(o,height)=>({width:o.compact?360:760,height});
  function frame(slug,body,o,description,d){const id=scope(o.id||slug);return`<figure class="visualization-frame chance-information-scene" data-chance-model="${slug}"><svg class="visual-scene" viewBox="0 0 ${d.width} ${d.height}" role="group" aria-labelledby="${id}-title ${id}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${id}-title">${esc(definition(slug).title)}</title><desc id="${id}-desc">${esc(description)}</desc><rect width="${d.width}" height="${d.height}" rx="16" fill="${C.bg}"/><g font-family="system-ui,sans-serif">${body}</g></svg><figcaption class="visual-caption">${esc(description)}</figcaption></figure>`;}
  function rail(slug,p,o,w,y){if(o.sceneControl===false)return'';const field=controls(slug).find(field=>field.key===definition(slug).axis),bounds=o.controlBounds?.[field.key];if(bounds){const low=finite(bounds.min)?Math.max(0,bounds.min):0,high=finite(bounds.max)?Math.min(1,bounds.max):1;if(high>low){field.min=low;field.max=high;}}const left=28,right=w-28,at=left+(p[field.key]-field.min)/(field.max-field.min)*(right-left);return group(field.key,'input',`<g class="scene-handle" role="slider" tabindex="0" style="cursor:ew-resize;touch-action:none" data-drag-param="${field.key}" data-drag-min="${field.min}" data-drag-max="${field.max}" data-drag-x0="${left}" data-drag-x1="${right}" data-drag-step="${field.step}" aria-label="${esc(field.label)}. Drag horizontally or use arrow keys." aria-valuemin="${field.min}" aria-valuemax="${field.max}" aria-valuenow="${p[field.key]}">${line(left,y,right,y,C.muted,'stroke-width="3"')}${circle(at,y,22,'transparent','pointer-events="all"')}${circle(at,y,7,C.cyan)}${text(w/2,y+24,(field.key==='oneChance'?'One-book chance q':'Two-book share r')+' · '+pct(p[field.key]),C.cyan,14,'text-anchor="middle"')}</g>`);}
  function baseline(slug,o){const result=o.baseline&&evaluate(slug,o.baseline);return result?.valid?result:null;}
  function probabilityStrip(r,x,y,width,height,extra=''){let offset=x;return r.rows.map(row=>{const keys=probabilityKeys(row.outcome)+(row.outcome===2?' output':''),body=rect(offset,y,width*row.probability,height,colors[row.outcome],`data-role="probability-strip" data-outcome="${row.outcome}" data-probability="${row.probability}" ${extra}`);offset+=width*row.probability;return group(keys,'intermediate',body);}).join('');}
  // The narrow balance and mass charts share columns. Keep the fixed tick
  // labels in the gap between the first two bars, clear of all moving values.
  const bookX=k=>42+138*k;
  function massScale(bottom,height){
    return [0,.5,1].map(level=>{
      const y=bottom-height*level;
      return line(16,y,85,y)+line(137,y,344,y)+text(111,y+5,pct(level),C.muted,15,'text-anchor="middle"');
    }).join('');
  }
  function shortPercent(value){
    if(value>0&&value<.0001)return '<0.01%';
    if(value<1&&value>.9999)return '>99.99%';
    return Number((100*value).toFixed(2))+'%';
  }
  // Paint the background first so grid lines stay behind the moving reading.
  function massLabel(x,y,row,o){
    const halo=o.compact?` paint-order="stroke fill" stroke="${C.bg}" stroke-width="3" stroke-linejoin="round"`:'';
    return text(x,y,o.compact?shortPercent(row.probability):pct(row.probability),
      colors[row.outcome],16,'text-anchor="middle"'+halo);
  }
  function probabilityGeometry(p,r,o){
    const base=o.compact?412:380,d=dimensions(o,base+(o.sceneControl===false?0:60)),w=d.width,left=22,plotRight=o.compact?w-22:426,span=plotRight-left,barBottom=o.compact?335:322,barTop=211,barHeight=barBottom-barTop,barWidth=o.compact?58:74,b=baseline('probability-distribution',o);
    let body=text(22,30,'One check-in, three outcomes',C.ink,o.compact?21:27)+group('p2 output','output',text(22,70,'P(X=2) = '+pct(r.p2),C.gold,o.compact?26:31))+text(22,99,'0, 1 or 2 returned books',C.muted,16);
    body+=rect(left,125,span,30,C.grid)+probabilityStrip(r,left,125,span,30)+text(left,179,'0%',C.muted,o.compact?15:13)+text(plotRight,179,'100% total',C.muted,o.compact?15:13,'text-anchor="end"');
    if(o.compact)body+=massScale(barBottom,barHeight);
    else for(const level of [0,.5,1])body+=line(left,barBottom-barHeight*level,plotRight,barBottom-barHeight*level,C.grid)+text(left,barBottom-barHeight*level-5,pct(level),C.muted,11);
    r.rows.forEach(row=>{const x=o.compact?bookX(row.outcome):left+span*(row.outcome+.5)/3,keys=probabilityKeys(row.outcome)+(row.outcome===2?' output':'');body+=group(keys,'intermediate',rect(x-barWidth/2,barBottom-row.probability*barHeight,barWidth,row.probability*barHeight,colors[row.outcome],`data-role="probability-mass" data-outcome="${row.outcome}" data-probability="${row.probability}"`)+massLabel(x,barBottom-row.probability*barHeight-10,row,o)+text(x,barBottom+25,row.outcome+' book'+(row.outcome===1?'':'s'),C.ink,16,'text-anchor="middle"'));if(b)body+=line(x-barWidth/2-5,barBottom-b.probabilities[row.outcome]*barHeight,x+barWidth/2+5,barBottom-b.probabilities[row.outcome]*barHeight,C.violet,'stroke-width="2" stroke-dasharray="4 3" data-role="baseline-probability"');});
    const tx=o.compact?22:477,ty=o.compact?389:172;
    if(o.compact)body+=group('massTotal','reference',text(tx,ty,'p₀ + p₁ + p₂ = 1',C.ink,18));
    else body+=group('oneChance p1','input',text(tx,ty,'Reserve the one-book chance',C.mint,18)+text(tx,ty+28,'p₁ = q = '+fmt(p.oneChance),C.mint,21))+group('twoShare p0 p2','intermediate',text(tx,ty+68,'Split the remainder 1−q',C.ink,18)+text(tx,ty+98,'p₀ = (1−q)(1−r) = '+fmt(r.p0),C.cyan,17)+text(tx,ty+126,'p₂ = (1−q)r = '+fmt(r.p2),C.gold,17))+group('massTotal','reference',text(tx,ty+163,'p₀ + p₁ + p₂ = 1',C.ink,18));
    body+=rail('probability-distribution',p,o,w,base+19);
    return frame('probability-distribution',body,o,'Strip widths and bar heights show the same probabilities. Watch chance move among the fixed book counts while the total stays at 100%.',d);
  }
  function expectedGeometry(p,r,o){
    const base=o.compact?490:402,d=dimensions(o,base+(o.sceneControl===false?0:60)),w=d.width,left=42,right=o.compact?w-42:430,span=right-left,px=value=>left+span*value/2,top=154,bottom=274,height=120,barWidth=o.compact?42:72,b=baseline('expected-value',o);
    let body=text(22,30,o.compact?'Where the distribution balances':'The distribution has a balance point',C.ink,o.compact?18:27)+group('mean output','output',text(22,70,'E[X] = '+fmt(r.mean)+(o.compact&&r.mean===1?' book':' books'),C.gold,o.compact?26:31))+text(22,100,'A model average per check-in',C.muted,16);
    if(o.compact)body+=massScale(bottom,height);
    else for(const level of [0,.5,1])body+=line(left-18,bottom-height*level,right+18,bottom-height*level,C.grid)+text(left-18,bottom-height*level-5,pct(level),C.muted,11);
    r.rows.forEach(row=>body+=group(probabilityKeys(row.outcome)+' c'+row.outcome,'intermediate',rect(px(row.outcome)-barWidth/2,bottom-row.probability*height,barWidth,row.probability*height,colors[row.outcome],`data-role="probability-mass" data-outcome="${row.outcome}" data-probability="${row.probability}"`)+massLabel(px(row.outcome),bottom-row.probability*height-10,row,o)+text(px(row.outcome),bottom+25,row.outcome,C.ink,17,'text-anchor="middle"')));
    body+=line(left,bottom+37,right,bottom+37,C.muted,'stroke-width="2"')+group('mean output','output',`<path d="M${n(px(r.mean))} ${bottom+31} l-8 15 h16 Z" fill="${C.gold}" data-role="mean-balance" data-mean="${r.mean}"/>`+text(o.compact?Math.max(65,Math.min(295,px(r.mean))):px(r.mean),bottom+73,'μ = '+fmt(r.mean),C.gold,19,'text-anchor="middle"'));
    if(b)body+=line(px(b.mean),bottom+31,px(b.mean),bottom+62,C.violet,'stroke-width="2" stroke-dasharray="4 3" data-role="baseline-mean"');
    const tx=o.compact?22:487,ty=o.compact?385:181,contributionWidth=o.compact?w-44:245;
    body+=text(tx,ty,'Weight each book count',C.ink,17)+group('c0 c1 c2 mean output','intermediate',text(tx,ty+27,fmt(r.c0)+' + '+fmt(r.c1)+' + '+fmt(r.c2)+' = '+fmt(r.mean),C.gold,o.compact?17:19));
    let offset=tx;r.rows.forEach(row=>{const width=contributionWidth*row.weightedValue/2;body+=group('c'+row.outcome+' mean output','output',rect(offset,ty+42,width,23,colors[row.outcome],`data-role="mean-contribution" data-outcome="${row.outcome}" data-value="${row.weightedValue}"`));offset+=width;});body+=rect(tx,ty+42,contributionWidth,23,'none','stroke="'+C.muted+'"')+text(tx,ty+85,'0',C.muted,o.compact?15:12)+text(tx+contributionWidth,ty+85,'2 books',C.muted,o.compact?15:12,'text-anchor="end"');
    if(!o.compact)body+=text(tx,ty+121,'Each term is xᵢ × pᵢ.',C.muted,17)+text(tx,ty+150,'The whole bar is their sum.',C.muted,17)+text(tx,ty+179,'Purple keeps the pinned mean.',C.violet,15);
    body+=rail('expected-value',p,o,w,base+19);
    return frame('expected-value',body,o,'Probability supplies the mass at each count. Gold marks the balance point. The contribution strip adds each count times its chance on a fixed books scale.',d);
  }
  function entropyGeometry(p,r,o){
    const base=o.compact?484:424,d=dimensions(o,base+(o.sceneControl===false?0:60)),w=d.width,left=22,span=w-44,b=baseline('entropy',o),start=142,rowGap=o.compact?80:65;
    let body=text(22,30,'Chance → surprise → contribution',C.ink,o.compact?18:27)+group('entropy output','output',text(22,70,'H(X) ≈ '+fmt(r.entropy)+' bits',C.gold,o.compact?25:30))+text(22,100,'Three weighted surprises add up',C.muted,16);
    if(o.compact){
      body+=text(left,126,'Chance',C.muted,15)+text(180,126,'Surprise (bits)',C.muted,15,'text-anchor="middle"')+
        text(w-22,126,'pᵢ × Iᵢ (bits)',C.muted,15,'text-anchor="end"');
    }else body+=text(left,123,'CHANCE pᵢ',C.muted,11)+text(300,123,'SURPRISE Iᵢ',C.muted,11)+text(w-22,123,'pᵢ × Iᵢ',C.muted,11,'text-anchor="end"');
    r.rows.forEach(row=>{const y=start+row.outcome*rowGap,col=o.compact?180:300;body+=group(probabilityKeys(row.outcome),'input',text(left,y+10,'p'+sub[row.outcome]+' = '+(o.compact?shortPercent(row.probability):pct(row.probability)),colors[row.outcome],o.compact?16:17))+group('surprisal'+row.outcome+'Label','intermediate',text(col,y+10,row.surprisal===null?'Impossible':fmt(row.surprisal)+(o.compact?'':' bits'),C.ink,o.compact?16:18,o.compact?'text-anchor="middle"':''))+group('h'+row.outcome+' entropy output','output',text(w-22,y+10,fmt(row.entropyContribution)+(o.compact?'':' bits'),colors[row.outcome],o.compact?16:17,'text-anchor="end"')+rect(left,y+25,span*row.entropyContribution/MAX_ENTROPY,15,colors[row.outcome],`data-role="entropy-contribution" data-outcome="${row.outcome}" data-probability="${row.probability}" data-value="${row.entropyContribution}"`)+line(left,y+43,w-22,y+43,C.grid));});
    const sumY=o.compact?414:355;body+=text(22,sumY-15,'H(X) = h₀ + h₁ + h₂',C.gold,18);
    let offset=left;r.rows.forEach(row=>{const width=span*row.entropyContribution/MAX_ENTROPY;body+=group('h'+row.outcome+' entropy output','output',rect(offset,sumY,width,25,colors[row.outcome],`data-role="entropy-sum-part" data-outcome="${row.outcome}" data-value="${row.entropyContribution}"`));offset+=width;});body+=rect(left,sumY,span,25,'none','stroke="'+C.muted+'"')+text(left,sumY+48,'0 bits',C.muted,o.compact?15:13)+text(w-22,sumY+48,'log₂ 3 ≈ 1.585 bits',C.muted,o.compact?15:13,'text-anchor="end"');
    if(b){const x=left+span*b.entropy/MAX_ENTROPY;body+=line(x,sumY-6,x,sumY+31,C.violet,'stroke-width="2" stroke-dasharray="4 3" data-role="baseline-entropy"');}
    body+=rail('entropy',p,o,w,base+19);
    return frame('entropy',body,o,'Follow each probability through its surprise into a weighted contribution. Add the colored lengths on one fixed bits scale. Impossible outcomes contribute zero.',d);
  }
  function distributionGraph(p,r,o){
    const base=378,d=dimensions(o,base+(o.sceneControl===false?0:60)),w=d.width,left=52,right=w-33,bottom=284,top=130,span=right-left,px=value=>left+span*value/2,b=baseline('probability-distribution',o);
    let body=text(22,30,'Probability mass at whole outcomes',C.ink,o.compact?18:26)+group('p2 output','output',text(22,69,'P(X=2) = '+pct(r.p2),C.gold,28))+text(left,97,'Probability',C.mint,16);
    for(const probability of [0,.5,1]){const y=bottom-(bottom-top)*probability;body+=line(left,y,right,y,C.grid)+text(left-10,y+5,fmt(probability),C.muted,14,'text-anchor="end"');}
    r.rows.forEach(row=>{const x=px(row.outcome),y=bottom-(bottom-top)*row.probability;body+=group(probabilityKeys(row.outcome)+(row.outcome===2?' output':''),'output',line(x,bottom,x,y,colors[row.outcome],`stroke-width="4" data-role="pmf-stem" data-outcome="${row.outcome}" data-probability="${row.probability}"`)+circle(x,y,6,colors[row.outcome],'data-role="pmf-point" data-outcome="'+row.outcome+'" data-probability="'+row.probability+'"')+text(x,y-12,pct(row.probability),colors[row.outcome],16,'text-anchor="middle"')+text(x,bottom+27,row.outcome,C.ink,17,'text-anchor="middle"'));if(b)body+=circle(x,bottom-(bottom-top)*b.probabilities[row.outcome],10,'none','stroke="'+C.violet+'" stroke-width="2" stroke-dasharray="3 2" data-role="baseline-probability"');});
    body+=text((left+right)/2,bottom+60,'Returned books x ∈ {0,1,2}',C.cyan,17,'text-anchor="middle"')+text((left+right)/2,bottom+86,'No probability curve between counts',C.muted,14,'text-anchor="middle"')+rail('probability-distribution',p,o,w,base+19);
    return frame('probability-distribution',body,o,'Each stem is the exact mass P(X=x) at a possible whole book count. No line connects the counts into a continuous density. Purple rings retain the pinned masses. The q control redistributes mass while the horizontal outcome positions remain fixed.',d);
  }
  function relationshipGraph(slug,p,r,o){
    const axis=definition(slug).axis,entropyView=slug==='entropy',b=baseline(slug,o),samples=[...new Set([...Array.from({length:121},(_,i)=>i/120),p[axis],...(entropyView&&p.twoShare===.5?[1/3]:[])])].sort((a,b)=>a-b),series=[{id:entropyView?'entropy':'mean',label:entropyView?'H(X)':'E[X]',quantity:entropyView?'oneChance entropy output':'twoShare mean output',color:C.gold,points:samples.map(value=>({x:value,y:curveValue(slug,p,value)}))}],current=[{x:p[axis],y:r.output,label:entropyView?'Selected entropy':'Selected mean',quantity:axis+' '+(entropyView?'entropy':'mean')+' output',color:C.mint,draggable:o.sceneControl!==false}];
    if(entropyView)series.push({id:'maximum',label:'Maximum for 3 outcomes: log₂ 3',quantity:'maxEntropy',color:C.muted,dashed:true,points:[{x:0,y:MAX_ENTROPY},{x:1,y:MAX_ENTROPY}]});
    if(b){const comparisonKey=entropyView?'twoShare':'oneChance';series.push({id:'baseline-curve',label:'Pinned distribution family',quantity:comparisonKey+' '+(entropyView?'entropy':'mean'),color:C.violet,dashed:true,points:samples.map(value=>({x:value,y:curveValue(slug,b.parameters,value)}))});current.push({x:b.parameters[axis],y:b.output,label:'Pinned '+(entropyView?'entropy':'mean'),quantity:entropyView?'entropy output':'mean output',color:C.violet});}
    return Plot.render({title:entropyView?'How probability changes uncertainty':'How the remaining share changes the mean',description:entropyView?'This is H(X) versus q, with r held fixed. The book outcomes remain discrete; the distribution parameter changes continuously. The dashed upper bound log₂ 3 is reached only at q=1/3 and r=1/2. At q=1 the one-book outcome is certain, so entropy is zero.':'This is the model mean versus the remaining two-book share r, holding q fixed. The straight line is E[X]=q+2(1−q)r. It is a relationship between a continuous probability parameter and an average, not a continuous set of book outcomes.',x:{key:axis,label:entropyView?'One-book probability q':'Two-book share r',min:0,max:1,step:.01,value:p[axis]},y:{label:entropyView?'Entropy H(X), bits':'Expected books E[X]',min:0,max:entropyView?1.65:2},series,current,notes:[]},o);
  }
  function render(slug,input,o={}){if(!has(slug))return'';const result=evaluate(slug,input);if(!result.valid)return frame(slug,text(22,48,'Choose valid inputs',C.gold,24)+text(22,89,result.status==='numeric_precision'?'A positive mass is below numeric precision.':'Both probabilities and shares range from 0 to 1.',C.ink,o.compact?13:20),o,result.errors.map(error=>error.message).join(' '),dimensions(o,135));if(o.view==='graph')return slug==='probability-distribution'?distributionGraph(result.parameters,result,o):relationshipGraph(slug,result.parameters,result,o);return slug==='probability-distribution'?probabilityGeometry(result.parameters,result,o):slug==='expected-value'?expectedGeometry(result.parameters,result,o):entropyGeometry(result.parameters,result,o);}
  return Object.freeze({has,defaults,controls,specs,validateParams,evaluate,curveValue,render});
});
