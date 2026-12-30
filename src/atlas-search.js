/* One search adapter for definitions, real cards, mapped areas and attributed
   subject plans. No storage or clocks. Planned subjects retain their own kind. */
(function(root,factory){
  const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.AtlasSearch=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const words=value=>String(value??'').normalize('NFKC').toLowerCase().replace(/[\s_-]+/g,' ').trim();
  const textValues=value=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(textValues):value&&typeof value==='object'?Object.values(value).flatMap(textValues):[];
  function definitionText(definition,extras){
    if(!extras)return textValues(definition);
    // Match the sorted keys of the complete catalog, including interleaved fields.
    const fields={...definition,...extras};
    return Object.keys(fields).sort().flatMap(key=>textValues(fields[key]));
  }
  const labels={term:'Definitions & notation',card:'Lessons',area:'Atlas areas',subject:'Reading roadmap'};
  const pageSize=25;
  function lessonScore(row,q,tokens,notation,word,symbols,direct){
    const linked=symbols.has(row.card.slug);
    // "point", "area" and "real" can name a local unit or variable and
    // also be a word in a title. Keep glyph and scoped-letter evidence exact.
    if(notation&&!word)return linked?50:0;
    if(row.title===q)return 100;
    if(row.aliases.includes(q)||row.card.slug===q)return 95;
    if(row.titleWords.includes(q))return row.titleWords[0]===q?90:85;
    if(notation)return linked?75:0;
    if(row.title.includes(q))return 70;
    if(tokens.every(token=>row.text.includes(token)))return 50;
    return direct.has(row.card.slug)?35:0;
  }
  let nextId=0;
  function create({cards=[],index,atlas,subjects,experiments,learningPaths,searchDetails=card=>card}={}){
    if(!Array.isArray(cards)||!index||typeof index.search!=='function')throw new TypeError('Search needs cards and a definition index.');
    let cachedCardRows=null;
    // The first card/all query pays this one-time text projection. Definition,
    // map and subject lookups keep using their complete independent providers.
    // A first combined query also prepares the reference index's lazy rows.
    function cardRows(){
      if(cachedCardRows)return cachedCardRows;
      cachedCardRows=cards.map(card=>{
        const questions=(experiments?.forSlug(card.slug)||[]).map(story=>({text:words([story.title,story.question].join(' ')),question:story.question}));
        const title=words(card.title),detail=searchDetails(card);
        return {card,questions,title,titleWords:title.split(/[^\p{L}\p{N}]+/u),aliases:(card.aliases||[]).map(words),
          text:words([card.title,card.purpose,card.meaning,...(card.aliases||[]),...(card.branches||[]),...definitionText(card.definition,detail.definitionExtras),...textValues(detail.grammar?.symbols),...(detail.examples||[]).flatMap(example=>[example.title,example.setting,example.interpretation]),...questions.map(question=>question.text)].join(' '))};
      });
      return cachedCardRows;
    }
    function lookup(query,kind){
      const groups={term:[],card:[],area:[],subject:[]};
      const raw=typeof query==='string'?query.trim().slice(0,160):'',q=words(raw)||raw;
      if(!raw)return groups;
      const terms=index.search(raw),exactSymbol=terms.filter(entry=>(entry.symbols||[]).includes(raw)||(entry.lookupAliases||[]).includes(raw)||(entry.aliases||[]).includes(raw));
      const directTerms=terms.filter(entry=>(entry.symbols||[]).includes(raw)||(entry.lookupAliases||[]).includes(raw)||words(entry.title)===q||words(entry.readAs)===q||(entry.aliases||[]).some(alias=>words(alias)===q));
      const exactNotation=raw.startsWith('\\')||(!/\s/.test(raw)&&terms.some(entry=>(entry.symbols||[]).includes(raw)||(entry.lookupAliases||[]).includes(raw)||(entry.usedBy||[]).some(card=>(card.contexts||[]).some(context=>['grammar','parameter'].includes(context.via)&&context.token===raw))));
      const notation=Boolean(index.isNotation?.(raw))||exactNotation||terms.some(entry=>(entry.usedBy||[]).some(card=>(card.contexts||[]).some(context=>context.token===raw&&context.via==='notation')))||(!/[A-Za-z]{2}/.test(raw)&&raw.length<=5);
      const symbolsInCards=new Set((exactSymbol.length?exactSymbol:notation?terms:[]).flatMap(entry=>(entry.usedBy||[]).map(card=>card.slug)));
      const directTermCards=new Set(directTerms.flatMap(entry=>(entry.usedBy||[]).map(card=>card.slug)));
      const tokens=q.split(' '),word=/^[a-z]{3,}$/i.test(raw);
      if(kind==='all'||kind==='term'){
        const addTerm=(entry,scoped)=>groups.term.push({kind:'term',id:entry.id,title:entry.title,symbols:entry.symbols||[],description:entry.definition,href:'#index/'+encodeURIComponent(entry.id)+(scoped?'/search/'+encodeURIComponent(raw):''),entry});
        for(const entry of terms)addTerm(entry,notation);
        // A definition found by its title outside the scoped notation lookup
        // opens normally, without carrying a conflicting symbol filter.
        if(notation&&word&&index.entries){
          const existing=new Set(terms.map(entry=>entry.id));
          for(const entry of index.entries){
            if(!existing.has(entry.id)&&words(entry.title).split(/[^\p{L}\p{N}]+/u).includes(q))addTerm(entry,false);
          }
        }
      }
      if(kind==='all'||kind==='card'){
        const starts=learningPaths?.startingPoints?.(q)||[];
        const matched=starts.length?starts.map(slug=>cardRows().find(row=>row.card.slug===slug)).filter(Boolean).map(row=>({row})):
          cardRows().map(row=>({row,score:lessonScore(row,q,tokens,notation,word,symbolsInCards,directTermCards)}))
          // Within equally good title hits keep the lesson sequence used by Explore.
          .filter(item=>item.score>0).sort((a,b)=>b.score-a.score||(a.score>=85?0:a.row.card.title.localeCompare(b.row.card.title)));
        for(const {row} of matched){const question=!notation&&row.questions.find(question=>tokens.every(token=>question.text.includes(token)));groups.card.push({kind:'card',id:row.card.slug,title:row.card.title,description:question?.question||row.card.purpose||row.card.meaning||'',capability:row.card.interactive?.mode==='guided'?'Worked guide':'Interactive model',href:'#card/'+row.card.slug});}
      }
      if((kind==='all'||kind==='area')&&atlas?.areas?.search){
        const areas=notation&&!word?[]:atlas.areas.search(raw);
        const linked=notation?(atlas.areas.topics||[]).filter(topic=>(topic.availableCards||[]).some(card=>symbolsInCards.has(card.slug))):[];
        for(const topic of new Set([...areas,...linked]))groups.area.push({kind:'area',id:topic.id,title:topic.title,description:topic.description,href:'#atlas/map/'+topic.regionId+'/'+topic.shortId,availableCount:topic.availableCount});
      }
      if((kind==='subject'||kind==='all'&&(!notation||word)&&q.length>=4)&&subjects?.search){
        const subjectWords=value=>words(value).normalize('NFKD').replace(/\p{M}/gu,''),subjectTokens=subjectWords(q).split(' '),bookMatch=(subjects.books||[]).some(book=>subjectTokens.every(token=>subjectWords([book.title,...(book.authors||[])].join(' ')).includes(token)));
        const labelMatch=concept=>subjectTokens.every(token=>subjectWords(concept.label+' '+concept.id).includes(token));
        const matches=subjects.search(raw);
        if(!bookMatch)matches.sort((a,b)=>Number(labelMatch(b))-Number(labelMatch(a)));
        const states={'draft-introduction':'Draft introduction',precursor:'Preparation only',planned:'Planned lesson'};
        for(const concept of matches)groups.subject.push({kind:'subject',id:concept.id,title:concept.label,description:(states[concept.status]||'Planning entry')+'. '+concept.scopeNote,href:'#subjects/'+encodeURIComponent(concept.id),availability:concept.status});
      }
      return groups;
    }
    function search(query,{kind='all',limit=100}={}){
      const groups=lookup(query,kind);
      let remaining=Number.isInteger(limit)?Math.max(0,limit):100;
      if(kind!=='all')return (Object.hasOwn(groups,kind)?groups[kind]:[]).slice(0,remaining);
      // For bounded mixed API calls, share the available slots. The UI
      // uses the complete groups directly for its counts and page controls.
      groups.subject=groups.subject.slice(0,8);
      const buckets=Object.values(groups).map(rows=>({rows,count:0}));
      while(remaining>0){
        const available=buckets.filter(group=>group.count<group.rows.length);
        if(!available.length)break;
        const share=Math.max(1,Math.floor(remaining/available.length));
        for(const group of available){
          const take=Math.min(remaining,share,group.rows.length-group.count);
          group.count+=take;
          remaining-=take;
        }
      }
      return buckets.flatMap(({rows,count})=>rows.slice(0,count));
    }
    function resultView(query,{kind='all',compact=false,page=1}={}){
      if(!query.trim())return{count:0,shown:0,html:compact?'':'<div class="search-start"><h2>Start with a symbol or a word.</h2><p>Try a notation you saw in a card, a mathematical term, or an area of the atlas.</p><div>'+['+','δ','fraction','derivative','matrix'].map(value=>'<a href="#search/'+encodeURIComponent(value)+'">'+esc(value)+'</a>').join('')+'</div></div>'};
      const groups=lookup(query,kind);
      const count=Object.values(groups).reduce((sum,rows)=>sum+rows.length,0);
      if(!count)return{count:0,shown:0,html:'<p class="search-empty">No matches yet. Try a symbol, its name, or a shorter phrase.</p>'+(!compact&&learningPaths?.paths.length?'<a href="#explore/paths">Choose a learning path</a>':'')};
      const preview=compact||kind==='all',size=compact?3:preview?4:pageSize;
      const pages=preview?1:Math.ceil(count/size);
      page=Number.isInteger(page)?Math.max(1,Math.min(page,pages)):1;
      const offset=(page-1)*size;
      const moreLabels={term:'definitions',card:'lessons',area:'map areas',subject:'subjects'};
      const order=/[A-Za-z]{3}/.test(query)&&!query.trim().startsWith('\\')
        ?['card','term','area','subject']:['term','card','area','subject'];
      let shown=0;
      const sections=order.map(group=>{
        const total=groups[group].length;
        if(!total)return'';
        const rows=groups[group].slice(offset,offset+size);
        const links=rows.map(hit=>{
          const first=shown++===0;
          return '<li><a data-search-hit href="'+esc(hit.href)+'"'+(!compact?' tabindex="'+(first?'0':'-1')+'"':'')+'><span class="search-hit-title">'+(hit.kind==='term'&&hit.symbols.length?'<span class="search-hit-symbol">'+esc(hit.symbols.slice(0,3).join(' '))+'</span>':'')+'<strong>'+esc(hit.title)+'</strong><span aria-hidden="true">↗</span></span><span class="search-hit-description">'+esc(String(hit.description||'').slice(0,compact?135:280))+'</span>'+(hit.kind==='area'?'<small>'+hit.availableCount+' available cards</small>':'')+'</a></li>';
        }).join('');
        const more=!compact&&preview&&total>size?'<button class="button secondary" type="button" data-search-show="'+group+'">See all '+total+' '+moreLabels[group]+'</button>':'';
        const tally=preview?'<span class="search-group-count">'+(total>size?rows.length+' of ':'')+total+'</span>':'';
        return '<section class="search-result-group"><div class="search-group-title"><h2>'+labels[group]+'</h2>'+tally+'</div><ul>'+links+'</ul>'+more+'</section>';
      }).join('');
      const pager=pages>1?'<div class="search-pager" role="group" aria-label="Result pages">'+
        '<button type="button" class="button secondary" data-search-page="'+(page-1)+'"'+(page===1?' disabled':'')+'>Previous</button>'+
        '<span>Page '+page+' of '+pages+'</span><button type="button" class="button secondary" data-search-page="'+(page+1)+'"'+(page===pages?' disabled':'')+'>Next</button></div>':'';
      const tally=count+(count===1?' result':' results')+(shown===count?'':preview?' · Showing '+shown:' · Showing '+(offset+1)+'–'+(offset+shown));
      const html='<p class="search-result-count">'+tally+'</p>'+sections+pager+(compact?'<a class="search-all" data-search-hit href="#search/'+encodeURIComponent(query)+'" data-search-all>See all results →</a>':'');
      return{count,shown,html,page,pages};
    }
    function resultsMarkup(query,options){return resultView(query,options).html;}
    const supportedKind=kind=>['all','term','card','area',...(subjects?['subject']:[])].includes(kind)?kind:'all';
    function markup({query='',compact=false,id='search',kind='all',page=1}={}){
      kind=supportedKind(kind);
      const scope='atlas-search-'+String(id).replace(/[^A-Za-z0-9_-]/g,'-');
      const status='<p class="search-status sr-only" data-search-status role="status" aria-live="polite" aria-atomic="true"></p>';
      const toggle='<button type="button" class="site-search-toggle" data-search-toggle aria-controls="'+scope+'-field" aria-expanded="false"><svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="8" r="6"/><path d="M12 12L18 18"/></svg>Search</button>';
      return compact?toggle+'<div id="'+scope+'-field" class="site-search" role="search" aria-label="Search all mathematics"><label class="sr-only" for="'+scope+'">Search all mathematics</label><input id="'+scope+'" data-search-input type="search" maxlength="160" autocomplete="off" placeholder="Search symbols, terms, lessons…" value="'+esc(query)+'" aria-controls="'+scope+'-results" aria-describedby="'+scope+'-help">'+status+'<div id="'+scope+'-results" class="site-search-results" data-search-results role="region" aria-label="Search suggestions" hidden><p class="search-keyboard-help" id="'+scope+'-help">↓/↑ enters suggestions. Enter in the search field opens all results. Escape closes suggestions.</p><div data-search-content></div></div></div>':'<section class="search-page"><p class="eyebrow">Find the meaning. Follow the idea.</p><h1>Search the atlas.</h1><p>Look up notation, definitions, lessons, and places on the map'+(subjects?', or follow the reading roadmap':'')+'.</p><label class="search-input-label" for="'+scope+'">Search all mathematics</label><div class="search-input-row"><input id="'+scope+'" data-search-input type="search" maxlength="160" autocomplete="off" placeholder="A symbol, a word, or an idea…" value="'+esc(query)+'" aria-controls="'+scope+'-results" aria-describedby="'+scope+'-help"><button type="button" class="button secondary" data-search-clear'+(!query.trim()?' disabled':'')+'>Clear search</button></div><div class="search-kind-filter" role="group" aria-label="Search result type">'+[['all','Everything'],['term','Definitions'],['card','Lessons'],['area','Map areas'],...(subjects?[['subject','Subjects']]:[])].map(([key,label])=>'<button type="button" data-search-kind="'+key+'" aria-pressed="'+(key===kind)+'">'+label+'</button>').join('')+'</div><p class="search-keyboard-help" id="'+scope+'-help">Enter in the search field reaches results. In results, use ↑/↓ or Home/End to browse; Tab continues to the next control. Escape clears the query.</p>'+status+'<div id="'+scope+'-results" data-search-results role="region" aria-label="Search results">'+resultsMarkup(query,{kind,page})+'</div></section>';
    }
    function mount(host,{query='',compact=false,kind:initialKind='all',page=1,onOpen,onNavigate,onFollow,waitForIndex}={}){
      if(!host||typeof host.querySelector!=='function')throw new TypeError('Search needs a host element.');
      let kind=supportedKind(initialKind),destroyed=false,lastPaint='',lastStatus='',focusedHref=null,returningFocus=false;
      host.innerHTML=markup({query,compact,kind,page,id:'mount-'+(++nextId)});
      const input=host.querySelector('[data-search-input]'),results=host.querySelector('[data-search-results]'),content=compact?host.querySelector('[data-search-content]'):results,status=host.querySelector('[data-search-status]'),clear=compact?null:host.querySelector('[data-search-clear]');
      const links=()=>Array.from(results.querySelectorAll?.('[data-search-hit]')||[]);
      const toggle=compact&&host.querySelector('[data-search-toggle]');
      const expanded=()=>toggle?.getAttribute?.('aria-expanded')==='true';
      function collapse(){
        close();
        if(expanded())toggle.setAttribute('aria-expanded','false');
      }
      function setStatus(text){if(status&&status.textContent!==text)status.textContent=text;}
      function close(announce=false){if(!compact)return;const wasOpen=!results.hidden;results.hidden=true;if(announce&&wasOpen)setStatus('Suggestions closed.');else if(!announce)setStatus('');}
      function rove(target){if(!target)return;if(!compact)for(const link of links())link.tabIndex=link===target?0:-1;focusedHref=target.getAttribute('href');target.focus?.();}
      function paint(){
        if(destroyed)return;
        if(compact&&input.value.trim()&&waitForIndex?.(content,()=>{if(!results.hidden)paint();},input)){
          lastPaint=null;results.hidden=false;setStatus('');return;
        }
        const signature=kind+'|'+page+'|'+input.value;
        if(signature!==lastPaint){
          const view=resultView(input.value,{kind,compact,page});
          page=view.page||1;
          content.innerHTML=view.html;lastPaint=kind+'|'+page+'|'+input.value;
          lastStatus=input.value.trim()?(view.count?view.shown+' '+(compact?'suggestions available':view.shown===1?'result shown':'results shown')+
            (view.shown<view.count?' of '+view.count:'')+'.'+(view.pages>1?' Page '+page+' of '+view.pages+'.':''):'No matching results.'):'Type a symbol or a word.';
          if(!compact){const nodes=links(),current=nodes.find(link=>link.getAttribute('href')===focusedHref)||nodes[0];for(const link of nodes)link.tabIndex=link===current?0:-1;}
        }
        if(clear)clear.disabled=!input.value.trim();
        if(compact)results.hidden=!input.value.trim();
        setStatus(compact?(input.value.trim()?lastStatus:''):lastStatus);
      }
      function changed(event){if(event.target!==input||returningFocus&&event.type==='focusin')return;if(event.type==='input')page=1;paint();if(!compact&&event.type!=='focusin')onNavigate?.(input.value);}
      function click(event){
        if(toggle&&toggle.contains(event.target)){
          if(expanded()){collapse();toggle.focus();}
          else{toggle.setAttribute('aria-expanded','true');input.focus();}
          return;
        }
        const button=event.target?.closest?.('[data-search-kind],[data-search-clear],[data-search-show],[data-search-page]');
        if(button&&host.contains(button)){
          if(button.hasAttribute('data-search-clear')){input.value='';paint();onNavigate?.('');input.focus?.();}
          else if(button.hasAttribute('data-search-page')){
            if(button.disabled)return;
            page=Number(button.getAttribute('data-search-page'));
            paint();rove(links()[0]);
          }else{
            const show=button.getAttribute('data-search-show');
            kind=supportedKind(show||button.getAttribute('data-search-kind'));page=1;
            host.querySelectorAll('[data-search-kind]').forEach(node=>node.setAttribute('aria-pressed',String(node.getAttribute('data-search-kind')===kind)));
            paint();if(show)rove(links()[0]);
          }
        }else{
          const link=event.target?.closest?.('a');if(!link||!host.contains(link))return;
          const target=link.getAttribute('target');
          if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.button>0||link.hasAttribute('download')||target&&target.toLowerCase()!=='_self')return;
          if(compact&&link.hasAttribute('data-search-all')&&typeof onOpen==='function'){event.preventDefault();collapse();onOpen(input.value);}
          else{if(compact)onFollow?.(link.getAttribute('href'));collapse();}
        }
      }
      function key(event){
        if(event.defaultPrevented||event.isComposing||event.altKey||event.ctrlKey||event.metaKey)return;
        if(event.key==='Escape'){
          event.preventDefault();
          if(expanded()&&results.hidden){collapse();toggle.focus();return;}
          if(compact){returningFocus=true;try{input.focus?.();}finally{returningFocus=false;}close(true);}
          else{input.value='';paint();onNavigate?.('');input.focus?.();}
          return;
        }
        if(event.target===input){
          if(event.key==='Enter'&&input.value.trim()){
            if(compact){event.preventDefault();collapse();onOpen?.(input.value);}
            else if(links().length){event.preventDefault();rove(links()[0]);}
          }else if(!event.shiftKey&&['ArrowDown','ArrowUp'].includes(event.key)&&input.value.trim()){
            paint();const nodes=links();if(nodes.length){event.preventDefault();rove(event.key==='ArrowUp'?nodes.at(-1):nodes[0]);}
          }
          return;
        }
        if(event.shiftKey)return;
        const link=event.target?.closest?.('[data-search-hit]');if(!link||!results.contains?.(link))return;
        const movement={ArrowDown:1,ArrowUp:-1,Home:-Infinity,End:Infinity}[event.key];if(movement===undefined)return;
        const nodes=links(),current=nodes.indexOf(link);if(current<0)return;event.preventDefault();
        if(compact&&event.key==='ArrowUp'&&current===0){input.focus?.();return;}
        rove(nodes[Math.max(0,Math.min(nodes.length-1,current+movement))]);
      }
      function focusOut(event){if(compact&&!host.contains(event.relatedTarget))collapse();}
      const outside=event=>{if(!host.contains(event.target))collapse();};
      host.addEventListener('input',changed);host.addEventListener('focusin',changed);host.addEventListener('focusout',focusOut);host.addEventListener('click',click);host.addEventListener('keydown',key);
      if(compact&&typeof document!=='undefined')document.addEventListener('pointerdown',outside);
      return Object.freeze({close:collapse,getState:()=>({query:input.value,kind,page}),destroy(){if(destroyed)return;destroyed=true;host.removeEventListener('input',changed);host.removeEventListener('focusin',changed);host.removeEventListener('focusout',focusOut);host.removeEventListener('click',click);host.removeEventListener('keydown',key);if(compact&&typeof document!=='undefined')document.removeEventListener('pointerdown',outside);}});
    }
    return Object.freeze({search,resultsMarkup,markup,mount});
  }
  return Object.freeze({create});
});
