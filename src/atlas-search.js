/* One search adapter for definitions, real cards, mapped areas and attributed
   subject plans. No storage or clocks. Planned subjects retain their own kind. */
(function(root,factory){
  const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.AtlasSearch=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const words=value=>String(value??'').normalize('NFKC').toLowerCase().replace(/[\s_-]+/g,' ').trim();
  const textValues=value=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(textValues):value&&typeof value==='object'?Object.values(value).flatMap(textValues):[];
  let nextId=0;
  function create({cards=[],index,atlas,subjects}={}){
    if(!Array.isArray(cards)||!index||typeof index.search!=='function')throw new TypeError('Search needs cards and a definition index.');
    let cachedCardRows=null;
    // The first card/all query pays this one-time text projection. Definition,
    // map and subject lookups keep using their complete independent providers.
    // A first combined query also prepares the reference index's lazy rows.
    function cardRows(){
      if(cachedCardRows)return cachedCardRows;
      cachedCardRows=cards.map(card=>({card,title:words(card.title),aliases:(card.aliases||[]).map(words),text:words([card.title,card.purpose,card.meaning,...(card.aliases||[]),...(card.branches||[]),...textValues(card.definition),...textValues(card.grammar?.symbols),...(card.examples||[]).flatMap(example=>[example.title,example.setting,example.interpretation])].join(' '))}));
      return cachedCardRows;
    }
    function search(query,{kind='all',limit=100}={}){
      if(typeof query!=='string')return[];
      const raw=query.trim().slice(0,160),q=words(raw)||raw;if(!raw)return[];
      const terms=index.search(raw),exactSymbol=terms.filter(entry=>(entry.symbols||[]).includes(raw)||(entry.lookupAliases||[]).includes(raw)||(entry.aliases||[]).includes(raw));
      const directTerms=terms.filter(entry=>(entry.symbols||[]).includes(raw)||(entry.lookupAliases||[]).includes(raw)||words(entry.title)===q||words(entry.readAs)===q||(entry.aliases||[]).some(alias=>words(alias)===q));
      const exactNotation=raw.startsWith('\\')||(!/\s/.test(raw)&&terms.some(entry=>(entry.symbols||[]).includes(raw)||(entry.lookupAliases||[]).includes(raw)||(entry.usedBy||[]).some(card=>(card.contexts||[]).some(context=>['grammar','parameter'].includes(context.via)&&context.token===raw))));
      const notation=Boolean(index.isNotation?.(raw))||exactNotation||terms.some(entry=>(entry.usedBy||[]).some(card=>(card.contexts||[]).some(context=>context.token===raw&&context.via==='notation')))||(!/[A-Za-z]{2}/.test(raw)&&raw.length<=5);
      const symbolsInCards=new Set((exactSymbol.length?exactSymbol:notation?terms:[]).flatMap(entry=>(entry.usedBy||[]).map(card=>card.slug)));
      const directTermCards=new Set(directTerms.flatMap(entry=>(entry.usedBy||[]).map(card=>card.slug)));
      const tokens=q.split(' ');
      const results=[];
      if(kind==='all'||kind==='term')for(const entry of terms)results.push({kind:'term',id:entry.id,title:entry.title,symbols:entry.symbols||[],description:entry.definition,href:'#index/'+encodeURIComponent(entry.id)+(notation?'/search/'+encodeURIComponent(raw):''),entry});
      if(kind==='all'||kind==='card'){
        const matched=cardRows().map(row=>({row,score:notation?(symbolsInCards.has(row.card.slug)?50:0):row.title===q?100:row.aliases.includes(q)?95:row.title.includes(q)?80:tokens.every(token=>row.text.includes(token))?50:directTermCards.has(row.card.slug)?35:0})).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.row.card.title.localeCompare(b.row.card.title));
        for(const {row} of matched)results.push({kind:'card',id:row.card.slug,title:row.card.title,description:row.card.purpose||row.card.meaning||'',href:'#card/'+row.card.slug});
      }
      if((kind==='all'||kind==='area')&&atlas?.areas?.search){
        const areas=notation?(atlas.areas.topics||[]).filter(topic=>(topic.availableCards||[]).some(card=>symbolsInCards.has(card.slug))):atlas.areas.search(raw);
        for(const topic of areas)results.push({kind:'area',id:topic.id,title:topic.title,description:topic.description,href:'#atlas/map/'+topic.regionId+'/'+topic.shortId,availableCount:topic.availableCount});
      }
      if((kind==='subject'||kind==='all'&&!notation&&q.length>=4)&&subjects?.search){
        const subjectWords=value=>words(value).normalize('NFKD').replace(/\p{M}/gu,''),subjectTokens=subjectWords(q).split(' '),bookMatch=(subjects.books||[]).some(book=>subjectTokens.every(token=>subjectWords([book.title,...(book.authors||[])].join(' ')).includes(token)));
        const labelMatch=concept=>subjectTokens.every(token=>subjectWords(concept.label+' '+concept.id).includes(token));
        const matches=subjects.search(raw).filter(concept=>kind==='subject'||bookMatch||labelMatch(concept));
        if(kind==='all')matches.sort((a,b)=>Number(labelMatch(b))-Number(labelMatch(a)));
        const states={'draft-introduction':'Draft introduction',precursor:'Preparation only',planned:'Planned lesson'};
        for(const concept of matches.slice(0,kind==='subject'?300:8))results.push({kind:'subject',id:concept.id,title:concept.label,description:(states[concept.status]||'Planning entry')+'. '+concept.scopeNote,href:'#subjects/'+encodeURIComponent(concept.id),availability:concept.status});
      }
      const count=Number.isInteger(limit)?Math.max(0,Math.min(limit,300)):100;return results.slice(0,count);
    }
    function resultView(query,{kind='all',compact=false}={}){
      const hits=search(query,{kind,limit:300});
      if(!query.trim())return{count:0,shown:0,html:compact?'':'<div class="search-start"><h2>Start with a symbol or a word.</h2><p>Try a notation you saw in a card, a mathematical term, or an area of the atlas.</p><div>'+['+','δ','fraction','derivative','matrix'].map(value=>'<a href="#search/'+encodeURIComponent(value)+'">'+esc(value)+'</a>').join('')+'</div></div>'};
      if(!hits.length)return{count:0,shown:0,html:'<p class="search-empty">No matches yet. Try a symbol, its name, or a shorter phrase.</p>'};
      const labels={term:'Definitions & notation',card:'Interactive cards',area:'Atlas areas',subject:'Reading roadmap'};
      let shown=0;
      const html='<p class="search-result-count">'+hits.length+' results</p>'+['term','card','area','subject'].map(group=>{
        const rows=hits.filter(hit=>hit.kind===group).slice(0,compact?3:100);if(!rows.length)return'';
        return'<section class="search-result-group"><h2>'+labels[group]+'</h2><ul>'+rows.map(hit=>{const first=shown++===0;return'<li><a data-search-hit href="'+esc(hit.href)+'"'+(!compact?' tabindex="'+(first?'0':'-1')+'"':'')+'><span class="search-hit-title">'+(hit.kind==='term'&&hit.symbols.length?'<span class="search-hit-symbol">'+esc(hit.symbols.slice(0,3).join(' '))+'</span>':'')+'<strong>'+esc(hit.title)+'</strong><span aria-hidden="true">↗</span></span><span class="search-hit-description">'+esc(String(hit.description||'').slice(0,compact?135:280))+'</span>'+(hit.kind==='area'?'<small>'+hit.availableCount+' available cards</small>':'')+'</a></li>';}).join('')+'</ul></section>';
      }).join('')+(compact?'<a class="search-all" data-search-hit href="#search/'+encodeURIComponent(query)+'" data-search-all>See all results →</a>':'');
      return{count:hits.length,shown,html};
    }
    function resultsMarkup(query,options){return resultView(query,options).html;}
    const supportedKind=kind=>['all','term','card','area',...(subjects?['subject']:[])].includes(kind)?kind:'all';
    function markup({query='',compact=false,id='search',kind='all'}={}){
      kind=supportedKind(kind);
      const scope='atlas-search-'+String(id).replace(/[^A-Za-z0-9_-]/g,'-');
      const status='<p class="search-status sr-only" data-search-status role="status" aria-live="polite" aria-atomic="true"></p>';
      return compact?'<div class="site-search" role="search" aria-label="Search all mathematics"><label class="sr-only" for="'+scope+'">Search all mathematics</label><input id="'+scope+'" data-search-input type="search" maxlength="160" autocomplete="off" placeholder="Search symbols, terms, cards…" value="'+esc(query)+'" aria-controls="'+scope+'-results" aria-describedby="'+scope+'-help">'+status+'<div id="'+scope+'-results" class="site-search-results" data-search-results role="region" aria-label="Search suggestions" hidden><p class="search-keyboard-help" id="'+scope+'-help">↓/↑ enters suggestions. Enter in the search field opens all results. Escape closes suggestions.</p><div data-search-content></div></div></div>':'<section class="search-page"><p class="eyebrow">Find the meaning. Follow the idea.</p><h1>Search the atlas.</h1><p>Look up notation, definitions, lessons, and places on the map'+(subjects?', or follow the reading roadmap':'')+'.</p><label class="search-input-label" for="'+scope+'">Search all mathematics</label><div class="search-input-row"><input id="'+scope+'" data-search-input type="search" maxlength="160" autocomplete="off" placeholder="A symbol, a word, or an idea…" value="'+esc(query)+'" aria-controls="'+scope+'-results" aria-describedby="'+scope+'-help"><button type="button" class="button secondary" data-search-clear'+(!query.trim()?' disabled':'')+'>Clear search</button></div><div class="search-kind-filter" role="group" aria-label="Search result type">'+[['all','Everything'],['term','Definitions'],['card','Cards'],['area','Map areas'],...(subjects?[['subject','Subjects']]:[])].map(([key,label])=>'<button type="button" data-search-kind="'+key+'" aria-pressed="'+(key===kind)+'">'+label+'</button>').join('')+'</div><p class="search-keyboard-help" id="'+scope+'-help">Enter in the search field reaches results. In results, use ↑/↓ or Home/End to browse; Tab continues to the next control. Escape clears the query.</p>'+status+'<div id="'+scope+'-results" data-search-results role="region" aria-label="Search results">'+resultsMarkup(query,{kind})+'</div></section>';
    }
    function mount(host,{query='',compact=false,kind:initialKind='all',onOpen,onNavigate,onFollow}={}){
      if(!host||typeof host.querySelector!=='function')throw new TypeError('Search needs a host element.');
      let kind=supportedKind(initialKind),destroyed=false,lastPaint='',lastStatus='',focusedHref=null,returningFocus=false;host.innerHTML=markup({query,compact,kind,id:'mount-'+(++nextId)});
      const input=host.querySelector('[data-search-input]'),results=host.querySelector('[data-search-results]'),content=compact?host.querySelector('[data-search-content]'):results,status=host.querySelector('[data-search-status]'),clear=compact?null:host.querySelector('[data-search-clear]');
      const links=()=>Array.from(results.querySelectorAll?.('[data-search-hit]')||[]);
      function setStatus(text){if(status&&status.textContent!==text)status.textContent=text;}
      function close(announce=false){if(!compact)return;const wasOpen=!results.hidden;results.hidden=true;if(announce&&wasOpen)setStatus('Suggestions closed.');else if(!announce)setStatus('');}
      function rove(target){if(!target)return;if(!compact)for(const link of links())link.tabIndex=link===target?0:-1;focusedHref=target.getAttribute('href');target.focus?.();}
      function paint(){
        if(destroyed)return;
        const signature=kind+'|'+input.value;
        if(signature!==lastPaint){
          const view=resultView(input.value,{kind,compact});content.innerHTML=view.html;lastPaint=signature;
          lastStatus=input.value.trim()?(view.count?view.shown+' '+(compact?'suggestions available':'results shown')+(view.shown<view.count?'; refine your search for more.':'.'):'No matching results.'):'Type a symbol or a word.';
          if(!compact){const nodes=links(),current=nodes.find(link=>link.getAttribute('href')===focusedHref)||nodes[0];for(const link of nodes)link.tabIndex=link===current?0:-1;}
        }
        if(clear)clear.disabled=!input.value.trim();
        if(compact)results.hidden=!input.value.trim();
        setStatus(compact?(input.value.trim()?lastStatus:''):lastStatus);
      }
      function changed(event){if(event.target!==input||returningFocus&&event.type==='focusin')return;paint();if(!compact&&event.type!=='focusin')onNavigate?.(input.value);}
      function click(event){
        const button=event.target?.closest?.('[data-search-kind],[data-search-clear]');
        if(button&&host.contains(button)){
          if(button.hasAttribute('data-search-clear')){input.value='';paint();onNavigate?.('');input.focus?.();}
          else{kind=supportedKind(button.getAttribute('data-search-kind'));host.querySelectorAll('[data-search-kind]').forEach(node=>node.setAttribute('aria-pressed',String(node===button)));paint();}
        }else{
          const link=event.target?.closest?.('a');if(!link||!host.contains(link))return;
          const target=link.getAttribute('target');
          if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.button>0||link.hasAttribute('download')||target&&target.toLowerCase()!=='_self')return;
          if(compact&&link.hasAttribute('data-search-all')&&typeof onOpen==='function'){event.preventDefault();close();onOpen(input.value);}
          else{if(compact)onFollow?.(link.getAttribute('href'));close();}
        }
      }
      function key(event){
        if(event.defaultPrevented||event.isComposing||event.altKey||event.ctrlKey||event.metaKey)return;
        if(event.key==='Escape'){
          event.preventDefault();
          if(compact){returningFocus=true;try{input.focus?.();}finally{returningFocus=false;}close(true);}
          else{input.value='';paint();onNavigate?.('');input.focus?.();}
          return;
        }
        if(event.target===input){
          if(event.key==='Enter'&&input.value.trim()){
            if(compact){event.preventDefault();close();onOpen?.(input.value);}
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
      function focusOut(event){if(compact&&!host.contains(event.relatedTarget))close();}
      const outside=event=>{if(!host.contains(event.target))close();};
      host.addEventListener('input',changed);host.addEventListener('focusin',changed);host.addEventListener('focusout',focusOut);host.addEventListener('click',click);host.addEventListener('keydown',key);
      if(compact&&typeof document!=='undefined')document.addEventListener('pointerdown',outside);
      return Object.freeze({close,getState:()=>({query:input.value,kind}),destroy(){if(destroyed)return;destroyed=true;host.removeEventListener('input',changed);host.removeEventListener('focusin',changed);host.removeEventListener('focusout',focusOut);host.removeEventListener('click',click);host.removeEventListener('keydown',key);if(compact&&typeof document!=='undefined')document.removeEventListener('pointerdown',outside);}});
    }
    return Object.freeze({search,resultsMarkup,markup,mount});
  }
  return Object.freeze({create});
});
